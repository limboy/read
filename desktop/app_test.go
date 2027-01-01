package main

import (
	"image/png"
	"os"
	"path/filepath"
	"slices"
	"testing"
	"time"

	"github.com/egoist/mygo/ui"
)

func testApp(t *testing.T) (*app, *ui.Tester) {
	t.Helper()
	t.Setenv("HOME", t.TempDir()) // no settings of the real app
	a := newApp()
	list := filepath.Join(t.TempDir(), "articles.json")
	data := `[
		{"slug":"old","title":"旧文","titleEn":"Old Essay","source":"a.com","link":"https://a.com/1","published":"2001-02-03","added":"2026-12-31","bilingual":true},
		{"slug":"new","title":"新文","titleEn":"New Essay","source":"b.com","link":"https://b.com/2","published":"2024-07","added":"2026-01-01","bilingual":true},
		{"slug":"zh-only","title":"中文文章","author":"Someone","published":"2010-05-06","added":"2025-01-01"}
	]`
	if err := os.WriteFile(list, []byte(data), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := a.load(list); err != nil {
		t.Fatal(err)
	}
	tt := ui.NewTester(a.view, 1420, 900)
	tt.SetTitleBar(ui.TitleBar{Height: barHeight, Left: 80, Bottom: 34})
	tt.Frame()
	return a, tt
}

func slugs(list []Article) (out []string) {
	for _, r := range list {
		out = append(out, r.Slug)
	}
	return out
}

func TestSortAndSearch(t *testing.T) {
	a, tt := testApp(t)
	if got := slugs(a.listed()); !slices.Equal(got, []string{"old", "new", "zh-only"}) {
		t.Errorf("by added: %v", got)
	}
	a.sort.Set(sortPublished)
	if got := slugs(a.listed()); !slices.Equal(got, []string{"new", "zh-only", "old"}) {
		t.Errorf("by published: %v", got)
	}
	if err := tt.Focus("Search articles"); err != nil {
		t.Fatal(err)
	}
	tt.Type("essay B.COM")
	tt.Frame()
	if got := slugs(a.listed()); !slices.Equal(got, []string{"new"}) {
		t.Errorf("searched: %v", got)
	}
	a.query.Set("nothing like it")
	tt.Frame()
	if !tt.HasText("No Results") {
		t.Errorf("no empty state in %q", tt.Texts())
	}
}

func TestFollowsPage(t *testing.T) {
	a, tt := testApp(t)
	a.follow(PageState{Slug: "new", View: "en", Wide: true})
	tt.Frame()
	if a.chosen.Peek() != "new" || a.showing.Peek() != viewEnglish || !tt.Checked("English") {
		t.Errorf("chosen %s, view %d", a.chosen.Peek(), a.showing.Peek())
	}
	a.follow(PageState{Slug: "new", Wide: false})
	tt.Frame()
	if a.showing.Peek() != viewChinese || !tt.Checked("中文") {
		t.Errorf("narrow window shows view %d", a.showing.Peek())
	}
	// The article before reports once more while the next one loads.
	a.current, a.loading = "old", true
	a.follow(PageState{Slug: "new", Wide: true})
	if a.current != "old" {
		t.Error("an old report changed the article")
	}
	a.follow(PageState{Slug: "zh-only", Wide: true})
	a.loading = false
	a.follow(PageState{Slug: "zh-only", Wide: true})
	tt.Frame()
	if tt.HasText("English") {
		t.Error("language switch on an article in one language")
	}
}

func TestKeysAndSidebar(t *testing.T) {
	a, tt := testApp(t)
	tt.Key(0, ui.KeyDown)
	tt.Frame()
	if a.chosen.Peek() != "new" {
		t.Errorf("Down chose %s", a.chosen.Peek())
	}
	if err := tt.Click("English"); err != nil || a.prefer != viewEnglish {
		t.Errorf("picked view %d, %v", a.prefer, err)
	}
	if err := tt.Click("Toggle Sidebar"); err != nil {
		t.Fatal(err)
	}
	tt.Frame()
	if !a.sidebarOff.Peek() {
		t.Error("sidebar still shows")
	}
	a.showSearch()
	tt.Frame()
	if a.sidebarOff.Peek() || !tt.Focused("Search articles") {
		t.Error("search did not bring the sidebar back")
	}
}

// TestPictures writes what the window looks like to $READ_PICTURES.
func TestPictures(t *testing.T) {
	dir := os.Getenv("READ_PICTURES")
	if dir == "" {
		t.Skip("READ_PICTURES is not set")
	}
	for _, dark := range []bool{false, true} {
		_, tt := testApp(t)
		tt.SetScale(2)
		tt.SetDark(dark)
		tt.SetFocused(true)
		tt.Click("Search articles") // the chosen article as it shows while the keys are elsewhere
		picture := func(name string) {
			f, err := os.Create(filepath.Join(dir, map[bool]string{false: "light", true: "dark"}[dark]+name+".png"))
			if err != nil {
				t.Fatal(err)
			}
			defer f.Close()
			if err := png.Encode(f, tt.Image()); err != nil {
				t.Fatal(err)
			}
		}
		picture("")
		tt.Click("Toggle Sidebar")
		tt.Advance(sidebarTime/2 - 16*time.Millisecond)
		picture("-sliding")
		tt.Advance(sidebarTime)
		tt.Frame()
		picture("-nosidebar")
	}
}

// TestSidebarSlides follows the toolbar and the sidebar as the sidebar goes and comes back.
func TestSidebarSlides(t *testing.T) {
	a, tt := testApp(t)
	left := func(label string) float32 {
		info, ok := tt.AccessNamed(label)
		if !ok {
			t.Fatalf("no %s", label)
		}
		return info.UnclippedBounds.X
	}
	shown, field := left("Back"), left("Search articles")
	// slide runs the animation, checking that Back moves one way only, and returns where it
	// was halfway.
	slide := func(way float32) (half float32) {
		last, start := left("Back"), tt.Now()
		a.toggleSidebar()
		for tt.Now().Sub(start) < sidebarTime+50*time.Millisecond {
			tt.Frame()
			x := left("Back")
			if (x-last)*way < 0 {
				t.Errorf("Back went from %v to %v", last, x)
			}
			last = x
			if half == 0 && tt.Now().Sub(start) >= sidebarTime/2 {
				half = x
			}
		}
		return half
	}
	half := slide(-1)
	gone := left("Back")
	if gone != 80+48 {
		t.Errorf("Back is at %v without the sidebar", gone)
	}
	if half <= gone+20 || half >= shown-20 {
		t.Errorf("Back was at %v halfway from %v to %v", half, shown, gone)
	}
	if _, ok := tt.AccessNamed("Search articles"); ok {
		t.Error("the hidden sidebar is still there for assistive technology")
	}
	half = slide(1)
	if half <= gone+20 || half >= shown-20 {
		t.Errorf("Back was at %v halfway from %v to %v", half, gone, shown)
	}
	if left("Back") != shown || left("Search articles") != field {
		t.Error("the sidebar did not come back to its place")
	}

	tt.SetReduceMotion(true)
	a.toggleSidebar()
	tt.Frame()
	if left("Back") != gone {
		t.Error("the sidebar slid under Reduce Motion")
	}
}
