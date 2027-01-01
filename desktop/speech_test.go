package main

import (
	"bytes"
	"context"
	"errors"
	"os"
	"slices"
	"sync"
	"testing"
	"time"

	"github.com/egoist/mygo/audio"
)

// quiet is a spoken passage without the speech.
func quiet(t *testing.T, length time.Duration) []byte {
	t.Helper()
	var wav bytes.Buffer
	if err := audio.NewSound(24000, 1, make([]float32, int(length.Seconds()*24000))).WriteWAV(&wav); err != nil {
		t.Fatal(err)
	}
	return wav.Bytes()
}

// until runs what goroutines post, as the main thread does, until done.
func until(t *testing.T, posted chan func(), done func() bool) {
	t.Helper()
	late := time.After(5 * time.Second)
	for !done() {
		select {
		case fn := <-posted:
			fn()
		case <-late:
			t.Fatal("timed out")
		}
	}
}

func TestListen(t *testing.T) {
	a, tt := testApp(t)
	posted := make(chan func(), 100)
	a.post = func(fn func()) { posted <- fn }
	wav := quiet(t, 40*time.Millisecond)
	var mu sync.Mutex
	var said []string
	a.synthesize = func(_ context.Context, voice, text string) ([]byte, error) {
		mu.Lock()
		defer mu.Unlock()
		said = append(said, voice+" "+text)
		return wav, nil
	}
	a.follow(PageState{Slug: "old", View: "zh", Wide: true})
	tt.Frame()

	a.read(Passages{List: []Passage{{"skipped", "en"}, {"Hello", "en"}, {"你好", "zh-Hans"}}, Start: 1})
	tt.Frame()
	if _, ok := tt.AccessNamed("Pause"); !ok {
		t.Error("no Pause while reading")
	}
	until(t, posted, func() bool { return a.reading == nil })
	slices.Sort(said) // they are made at the same time
	if want := []string{voiceEnglish + " Hello", voiceChinese + " 你好"}; !slices.Equal(said, want) {
		t.Errorf("said %q", said)
	}
	tt.Frame()
	if _, ok := tt.AccessNamed("Listen"); !ok {
		t.Error("no Listen at the end")
	}
}

func TestPauseAndLeave(t *testing.T) {
	a, tt := testApp(t)
	posted := make(chan func(), 100)
	a.post = func(fn func()) { posted <- fn }
	wav := quiet(t, 150*time.Millisecond)
	a.synthesize = func(context.Context, string, string) ([]byte, error) { return wav, nil }
	a.follow(PageState{Slug: "old", View: "en", Wide: true})
	a.read(Passages{List: []Passage{{"Hello", "en"}}})
	tt.Frame()
	if err := tt.Click("Pause"); err != nil {
		t.Fatal(err)
	}
	tt.Frame()
	time.Sleep(400 * time.Millisecond) // longer than the passage
	for len(posted) > 0 {
		(<-posted)()
	}
	if a.reading == nil || a.speech.Peek() != paused {
		t.Fatal("went on while paused")
	}
	if err := tt.Click("Resume"); err != nil {
		t.Fatal(err)
	}
	until(t, posted, func() bool { return a.reading == nil })

	// Another language or article takes the text away.
	a.read(Passages{List: []Passage{{"Hello", "en"}}})
	a.follow(PageState{Slug: "old", View: "en", Wide: true})
	if a.reading == nil {
		t.Error("the same page stopped it")
	}
	a.follow(PageState{Slug: "old", View: "zh", Wide: true})
	if a.reading != nil {
		t.Error("went on in a language no longer shown")
	}
}

func TestSpeakTriesAgain(t *testing.T) {
	a := newApp()
	tries := 0
	a.synthesize = func(context.Context, string, string) ([]byte, error) {
		if tries++; tries == 1 {
			return nil, errors.New("offline")
		}
		return quiet(t, time.Millisecond), nil
	}
	if c := a.speak(t.Context(), Passage{"Hello", "en"}); c.err != nil || tries != 2 {
		t.Errorf("%d tries, %v", tries, c.err)
	}
}

// TestVoices has the real service speak, when $READ_SPEECH is set.
func TestVoices(t *testing.T) {
	if os.Getenv("READ_SPEECH") == "" {
		t.Skip("READ_SPEECH is not set")
	}
	for lang, text := range map[string]string{
		"en":      "-- Each watch is <wound> by hand & kept running.",
		"zh-Hans": "每一只表都靠手上链。",
	} {
		t.Run(lang, func(t *testing.T) {
			t.Parallel()
			start := time.Now()
			data, err := edgeTTS(t.Context(), voiceOf(lang), text)
			if err != nil {
				t.Fatal(err)
			}
			sound, err := audio.DecodeSound(data)
			if err != nil || sound.Duration() < time.Second {
				t.Fatalf("%v, %v", sound, err)
			}
			t.Logf("%v of speech in %v", sound.Duration(), time.Since(start))
		})
	}
}

// Side by side, the button asks which language to read.
func TestPickLanguage(t *testing.T) {
	a, tt := testApp(t)
	a.follow(PageState{Slug: "old", Wide: true})
	tt.Frame()
	if err := tt.Click("Listen"); err != nil {
		t.Fatal(err)
	}
	if got := tt.Menu(); !slices.Equal(got, []string{"English", "中文"}) {
		t.Fatalf("menu: %q", got)
	}
	if err := tt.ChooseMenuItem("English"); err != nil || a.listenIn != "en" {
		t.Errorf("picked %q, %v", a.listenIn, err)
	}
	a.follow(PageState{Slug: "zh-only", Wide: true})
	tt.Frame()
	if tt.Click("Listen"); tt.Menu() != nil {
		t.Error("asked for the language of an article in one")
	}
}
