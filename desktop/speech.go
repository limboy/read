package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"sync"
	"syscall"
	"time"

	"github.com/egoist/mygo"
	"github.com/egoist/mygo/audio"
	_ "github.com/egoist/mygo/audio/mp3"
)

// The voices articles are read in.
const (
	voiceEnglish = "en-US-AvaMultilingualNeural"
	voiceChinese = "zh-CN-YunjianNeural"
)

// edgeTTSPackage speaks to the service behind Edge's Read Aloud. Microsoft changes how
// Edge signs in there now and then; when speech fails with a 403, a newer version helps.
const edgeTTSPackage = "edge-tts==7.4.3"

// ahead is how many passages are made while one is read, so that no gap is heard.
const ahead = 2

// Whether an article is being read aloud.
const (
	silent = iota
	speaking
	paused
)

// Passage is a paragraph, heading or list item, as page.js finds them.
type Passage struct {
	Text string `json:"text"`
	Lang string `json:"lang"`
}

// Passages are those of the page, and the first one in sight.
type Passages struct {
	List  []Passage `json:"list"`
	Start int       `json:"start"`
}

func voiceOf(lang string) string {
	if strings.HasPrefix(lang, "zh") {
		return voiceChinese
	}
	return voiceEnglish
}

// uv finds the uv command. An app opened from the Finder does not have the shell's PATH.
func uv() (string, error) {
	if file, err := exec.LookPath("uv"); err == nil {
		return file, nil
	}
	home, _ := os.UserHomeDir()
	for _, dir := range []string{"/opt/homebrew/bin", "/usr/local/bin", filepath.Join(home, ".local/bin"), filepath.Join(home, ".cargo/bin")} {
		if file, err := exec.LookPath(filepath.Join(dir, "uv")); err == nil {
			return file, nil
		}
	}
	return "", errors.New("uv, which runs edge-tts, is not installed. Install it with “brew install uv”")
}

// edgeTTS returns text spoken by voice, as an MP3.
func edgeTTS(ctx context.Context, voice, text string) ([]byte, error) {
	uv, err := uv()
	if err != nil {
		return nil, err
	}
	ctx, cancel := context.WithTimeout(ctx, 90*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, uv, "tool", "run", "--quiet", "--from", edgeTTSPackage,
		"edge-tts", "--no-progress", "--voice", voice, "--file", "/dev/stdin")
	// uv passes this on to edge-tts, which a kill would leave running.
	cmd.Cancel = func() error { return cmd.Process.Signal(syscall.SIGTERM) }
	cmd.WaitDelay = 2 * time.Second
	var out, problems bytes.Buffer
	cmd.Stdin, cmd.Stdout, cmd.Stderr = strings.NewReader(text), &out, &problems
	if err := cmd.Run(); err != nil {
		if ctx.Err() != nil {
			return nil, ctx.Err()
		}
		lines := strings.Split(strings.TrimSpace(problems.String()), "\n")
		return nil, fmt.Errorf("edge-tts: %w: %s", err, lines[len(lines)-1])
	}
	return out.Bytes(), nil
}

// reading is an article being read aloud.
type reading struct {
	slug   string
	view   int
	cancel context.CancelFunc

	mu     sync.Mutex
	player *audio.Player // of the passage being read, nil while it is made
	paused bool
}

func (r *reading) pause(on bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.paused = on
	switch {
	case r.player == nil:
	case on:
		r.player.Pause()
	default:
		r.player.Play()
	}
}

// play plays a passage to its end, or until ctx is done.
func (r *reading) play(ctx context.Context, sound *audio.Sound) {
	ended := make(chan struct{})
	player := sound.NewPlayer()
	player.OnEnd(sync.OnceFunc(func() { close(ended) }))
	r.mu.Lock()
	r.player = player
	if !r.paused && ctx.Err() == nil {
		player.Play()
	}
	r.mu.Unlock()

	select {
	case <-ended:
	case <-ctx.Done():
	}
	r.mu.Lock()
	r.player = nil
	r.mu.Unlock()
	player.Pause()
}

type clip struct {
	sound *audio.Sound
	err   error
}

// speak has a passage spoken, trying again once, since connections do fail.
func (a *app) speak(ctx context.Context, p Passage) (c clip) {
	for range 2 {
		var data []byte
		if data, c.err = a.synthesize(ctx, voiceOf(p.Lang), p.Text); c.err == nil {
			c.sound, c.err = audio.DecodeSound(data)
		}
		if c.err == nil || ctx.Err() != nil {
			break
		}
	}
	return c
}

// readOn reads the passages from start on, making the next ones meanwhile.
func (a *app) readOn(ctx context.Context, r *reading, list []Passage, start int) error {
	clips := map[int]chan clip{}
	for i := start; i < len(list); i++ {
		for next := i; next <= i+ahead && next < len(list); next++ {
			if clips[next] == nil {
				made := make(chan clip, 1)
				clips[next] = made
				go func() { made <- a.speak(ctx, list[next]) }()
			}
		}
		a.post(func() {
			if a.reading == r {
				a.run("mark", i)
			}
		})
		select {
		case c := <-clips[i]:
			if c.err != nil {
				return c.err
			}
			r.play(ctx, c.sound)
		case <-ctx.Done():
		}
		if ctx.Err() != nil {
			return nil
		}
		delete(clips, i)
	}
	return nil
}

// listen reads the article shown from the first passage in sight, in "en" or "zh".
func (a *app) listen(lang string) {
	a.listenIn = lang
	web, slug := a.web.Peek(), a.current
	if web == nil || a.loading {
		return
	}
	if a.showing.Peek() != viewBoth || !a.shown().Bilingual {
		lang = "" // whichever the page shows
	}
	arg, _ := json.Marshal(lang)
	go func() {
		found, err := mygo.EvalAs[Passages](web.Page(), fmt.Sprintf("window.readerApp.passages(%s)", arg))
		if err != nil {
			log.Printf("listen: %v", err)
			return
		}
		a.post(func() {
			if a.current == slug {
				a.read(found)
			}
		})
	}()
}

// read starts reading passages aloud.
func (a *app) read(found Passages) {
	a.stopListening()
	if found.Start < 0 || found.Start >= len(found.List) {
		return
	}
	ctx, cancel := context.WithCancel(context.Background())
	r := &reading{slug: a.current, view: a.showing.Peek(), cancel: cancel}
	a.reading = r
	a.speech.Set(speaking)
	a.showPlaying()
	go func() {
		err := a.readOn(ctx, r, found.List, found.Start)
		a.post(func() {
			if a.reading != r {
				return
			}
			a.stopListening()
			if err != nil {
				log.Printf("listen: %v", err)
				go mygo.Dialog.Error("The article could not be read aloud", err.Error())
			}
		})
	}()
}

func (a *app) stopListening() {
	if a.reading == nil {
		return
	}
	a.reading.cancel()
	a.reading = nil
	a.speech.Set(silent)
	a.run("mark", -1)
	a.showPlaying()
}

func (a *app) pauseListening(on bool) {
	if a.reading == nil {
		return
	}
	a.reading.pause(on)
	a.speech.Set(map[bool]int{false: speaking, true: paused}[on])
	a.showPlaying()
}

// listenOrPause is the menu's command and its shortcut.
func (a *app) listenOrPause() {
	if a.reading == nil {
		a.listen(a.listenIn)
		return
	}
	a.pauseListening(a.speech.Peek() == speaking)
}

// showPlaying tells Control Center, which the media keys go through.
func (a *app) showPlaying() {
	if a.win == nil { // in tests
		return
	}
	state := mygo.PlaybackPlaying
	switch a.speech.Peek() {
	case silent:
		mygo.NowPlaying.Clear()
		return
	case paused:
		state = mygo.PlaybackPaused
	}
	r, _ := a.article(a.current)
	mygo.NowPlaying.Set(mygo.NowPlayingInfo{Title: r.Title, Artist: r.Author, State: state})
}

// mediaKey follows the media keys and Control Center.
func (a *app) mediaKey(key mygo.MediaCommand, _ time.Duration) {
	a.post(func() {
		switch key {
		case mygo.MediaPlay:
			a.pauseListening(false)
		case mygo.MediaPause:
			a.pauseListening(true)
		case mygo.MediaStop:
			a.stopListening()
		}
	})
}
