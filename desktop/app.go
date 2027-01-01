package main

import (
	"cmp"
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"time"

	"github.com/egoist/mygo"
	"github.com/egoist/mygo/ui"
)

// Article is a row of the sidebar; articles.mjs writes them.
type Article struct {
	Slug      string `json:"slug"`
	Title     string `json:"title"`
	TitleEn   string `json:"titleEn"`
	Summary   string `json:"summary"`
	Author    string `json:"author"`
	Link      string `json:"link"`
	Source    string `json:"source"`
	Published string `json:"published"`
	Added     string `json:"added"`
	Bilingual bool   `json:"bilingual"`

	search string // all of the text above, in lower case
}

// date shows an ISO date, whose day may be unknown, as in "2023-07".
func (a Article) date() string {
	for layout, show := range map[string]string{"2006-01-02": "Jan 2, 2006", "2006-01": "Jan 2006"} {
		if t, err := time.Parse(layout, a.Published); err == nil {
			return t.Format(show)
		}
	}
	return a.Published
}

// The languages an article shows, in the order of the toolbar's switch.
const (
	viewBoth = iota
	viewEnglish
	viewChinese
)

var viewPaths = []string{"", "/en", "/zh"}

// Sort orders of the sidebar.
const (
	sortAdded     = "added"
	sortPublished = "published"
)

// PageState is what page.js reports of the article shown.
type PageState struct {
	Slug string `json:"slug"`
	View string `json:"view"`
	Wide bool   `json:"wide"` // enough room for both languages
}

// settings are kept between launches.
type settings struct {
	Article      string  `json:"article"`
	View         int     `json:"view"`
	Sort         string  `json:"sort"`
	Zoom         float64 `json:"zoom"`
	SidebarWidth float32 `json:"sidebarWidth"`
	SidebarOff   bool    `json:"sidebarOff"`
}

type app struct {
	win *mygo.Window
	web *ui.Signal[*mygo.WebView]

	articles []Article
	query    *ui.Signal[string]
	sort     *ui.Signal[string]
	chosen   *ui.Signal[string] // the slug chosen in the sidebar
	current  string             // the slug the page shows, or is loading
	loading  bool

	prefer  int              // the view the reader picked last, for the next article
	showing *ui.Signal[int]  // the view the page shows
	wide    *ui.Signal[bool] // both languages fit
	moved   *ui.Signal[int]  // changes as the page navigates

	sidebarWidth *ui.Signal[float32]
	sidebarOff   *ui.Signal[bool]
	zoom         float64

	finding *ui.Signal[bool]
	find    *ui.Signal[string]
	matches *ui.Signal[int]
	match   *ui.Signal[int]
	found   int // the match the page shows, from 0

	speech     *ui.Signal[int] // silent, speaking or paused
	reading    *reading        // the article read aloud, or nil
	listenIn   string          // the language picked last to listen to
	synthesize func(ctx context.Context, voice, text string) ([]byte, error)
	post       func(fn func()) // runs fn on the main thread

	searchField *ui.TextInputElement
	findBar     *ui.FindBarElement
}

func newApp() *app {
	a := &app{
		web:     ui.NewSignal[*mygo.WebView](nil),
		query:   ui.NewSignal(""),
		showing: ui.NewSignal(viewBoth),
		wide:    ui.NewSignal(true),
		moved:   ui.NewSignal(0),
		finding: ui.NewSignal(false),
		find:    ui.NewSignal(""),
		matches: ui.NewSignal(0),
		match:   ui.NewSignal(0),

		speech:     ui.NewSignal(silent),
		listenIn:   "zh",
		synthesize: edgeTTS,
	}
	a.post = func(fn func()) { a.win.Update(fn) }
	return a
}

func settingsPath() (string, error) {
	dir, err := mygo.App.Path(mygo.PathUserData)
	return filepath.Join(dir, "settings.json"), err
}

// load reads the articles and what the last launch left.
func (a *app) load(articles string) error {
	data, err := os.ReadFile(articles)
	if err != nil {
		return err
	}
	if err := json.Unmarshal(data, &a.articles); err != nil {
		return err
	}
	for i := range a.articles {
		r := &a.articles[i]
		r.search = strings.ToLower(strings.Join([]string{r.Title, r.TitleEn, r.Author, r.Source, r.Summary}, "\n"))
	}

	st := settings{Sort: sortAdded, Zoom: 1, SidebarWidth: 300}
	if file, err := settingsPath(); err == nil {
		if data, err := os.ReadFile(file); err == nil {
			if err := json.Unmarshal(data, &st); err != nil {
				log.Printf("settings: %v", err)
			}
		}
	}
	a.prefer, a.zoom = min(max(st.View, viewBoth), viewChinese), st.Zoom
	a.sort = ui.NewSignal(st.Sort)
	a.sidebarWidth = ui.NewSignal(st.SidebarWidth)
	a.sidebarOff = ui.NewSignal(st.SidebarOff)
	if _, ok := a.article(st.Article); !ok {
		if all := a.listed(); len(all) > 0 {
			st.Article = all[0].Slug
		}
	}
	a.chosen = ui.NewSignal(st.Article)
	return nil
}

func (a *app) save() {
	file, err := settingsPath()
	if err == nil {
		var data []byte
		data, err = json.Marshal(settings{
			Article: a.current, View: a.prefer, Sort: a.sort.Peek(), Zoom: a.zoom,
			SidebarWidth: a.sidebarWidth.Peek(), SidebarOff: a.sidebarOff.Peek(),
		})
		if err == nil {
			err = os.MkdirAll(filepath.Dir(file), 0o755)
		}
		if err == nil {
			err = os.WriteFile(file, data, 0o644)
		}
	}
	if err != nil {
		log.Printf("settings: %v", err)
	}
}

func (a *app) article(slug string) (Article, bool) {
	i := slices.IndexFunc(a.articles, func(r Article) bool { return r.Slug == slug })
	if i < 0 {
		return Article{}, false
	}
	return a.articles[i], true
}

// shown is the article chosen; the zero Article for none.
func (a *app) shown() Article {
	r, _ := a.article(a.chosen.Get())
	return r
}

// listed are the articles that match the search, newest first.
func (a *app) listed() []Article {
	words := strings.Fields(strings.ToLower(a.query.Get()))
	published := a.sort.Get() == sortPublished
	var list []Article
	for _, r := range a.articles {
		if !slices.ContainsFunc(words, func(w string) bool { return !strings.Contains(r.search, w) }) {
			list = append(list, r)
		}
	}
	// ISO dates sort as text.
	slices.SortStableFunc(list, func(x, y Article) int {
		byAdded, byPublished := cmp.Compare(y.Added, x.Added), cmp.Compare(y.Published, x.Published)
		if published {
			return cmp.Or(byPublished, byAdded)
		}
		return cmp.Or(byAdded, byPublished)
	})
	return list
}

// open shows an article in the language read last.
func (a *app) open(slug string) {
	web := a.web.Peek()
	r, ok := a.article(slug)
	if web == nil || !ok || slug == a.current {
		return
	}
	a.stopListening()
	a.current, a.loading = slug, true
	a.finding.Set(false)
	url := "/" + slug
	if r.Bilingual {
		url += viewPaths[a.prefer]
	}
	if err := web.Page().LoadURL(url); err != nil {
		log.Printf("open %s: %v", slug, err)
	}
}

// Reader is what page.js calls.
type Reader struct{ app *app }

// Report follows the page, which Back, Forward and links change too.
func (r *Reader) Report(p PageState) {
	r.app.win.Update(func() { r.app.follow(p) })
}

// follow makes the sidebar and toolbar show what the page shows.
func (a *app) follow(p PageState) {
	if a.loading && p.Slug != a.current {
		return // the article before, on its way out
	}
	a.loading = false
	if _, ok := a.article(p.Slug); !ok {
		return
	}
	a.current = p.Slug
	a.chosen.Set(p.Slug)
	view := max(slices.Index(viewPaths, strings.TrimSuffix("/"+p.View, "/")), viewBoth)
	if view == viewBoth && !p.Wide {
		view = viewChinese // what the page shows when both do not fit
	}
	a.showing.Set(view)
	a.wide.Set(p.Wide)
	if r := a.reading; r != nil && (r.slug != p.Slug || r.view != view) {
		a.stopListening() // its text is gone
	}
	a.moved.Update(func(n int) int { return n + 1 })
}

// run calls a function of page.js with an argument.
func (a *app) run(name string, arg any) {
	if web := a.web.Peek(); web != nil {
		data, _ := json.Marshal(arg)
		go web.Page().Eval(fmt.Sprintf("window.readerApp?.%s(%s)", name, data))
	}
}

// pickView switches the language, for this article and the next ones.
func (a *app) pickView(view int) {
	if view == viewBoth && !a.wide.Peek() {
		return
	}
	a.prefer = view
	if a.shown().Bilingual {
		a.run("setView", view)
	}
}

// page does fn to the article's page.
func (a *app) page(fn func(p *mygo.Page)) func() {
	return func() {
		if web := a.web.Peek(); web != nil {
			fn(web.Page())
		}
	}
}

func (a *app) setZoom(z float64) {
	a.zoom = min(max(z, 0.5), 2.5)
	a.page(func(p *mygo.Page) { p.SetZoomFactor(a.zoom) })()
}

// step chooses the article n rows below the one shown.
func (a *app) step(n int) {
	list := a.listed()
	i := slices.IndexFunc(list, func(r Article) bool { return r.Slug == a.chosen.Peek() })
	if i += n; i >= 0 && i < len(list) {
		a.chosen.Set(list[i].Slug)
	}
}

func (a *app) openOriginal(r Article) {
	if r.Link != "" {
		go mygo.Shell.OpenExternal(r.Link)
	}
}

// search looks for the text of the find bar, from the start or on from the match shown.
func (a *app) search(opts mygo.FindOptions) {
	web, text := a.web.Peek(), a.find.Peek()
	if web == nil {
		return
	}
	if !a.finding.Peek() || text == "" {
		a.matches.Set(0)
		web.Page().StopFindInPage()
		return
	}
	go func() {
		res, err := web.Page().FindInPage(text, opts)
		if err != nil {
			return // the page went away
		}
		a.win.Update(func() {
			if a.find.Peek() == text {
				a.matches.Set(res.Matches)
			}
		})
	}()
}

func (a *app) menu() *mygo.Menu {
	item := func(label, key string, fn func()) *mygo.MenuItem {
		return &mygo.MenuItem{Label: label, Accelerator: key, Click: func(*mygo.MenuItem, *mygo.Window) { fn() }}
	}
	return mygo.NewMenu([]*mygo.MenuItem{
		{Role: mygo.RoleAppMenu},
		{Label: "File", Submenu: []*mygo.MenuItem{
			item("Open Original in Browser", "Shift+Cmd+O", func() { a.openOriginal(a.shown()) }),
			item("Copy Link", "Shift+Cmd+C", func() { a.copyLink(a.shown()) }),
			mygo.Separator(),
			item("Print…", "Cmd+P", a.page(func(p *mygo.Page) { p.Print() })),
			mygo.Separator(),
			{Role: mygo.RoleClose},
		}},
		{Label: "Edit", Submenu: []*mygo.MenuItem{
			{Role: mygo.RoleUndo}, {Role: mygo.RoleRedo}, mygo.Separator(),
			{Role: mygo.RoleCut}, {Role: mygo.RoleCopy}, {Role: mygo.RolePaste}, {Role: mygo.RoleSelectAll},
			mygo.Separator(),
			item("Find in Article…", "Cmd+F", a.showFind),
			item("Search Articles", "Alt+Cmd+F", a.showSearch),
		}},
		{Label: "View", Submenu: []*mygo.MenuItem{
			item("Both Languages", "Cmd+1", func() { a.pickView(viewBoth) }),
			item("English", "Cmd+2", func() { a.pickView(viewEnglish) }),
			item("Chinese", "Cmd+3", func() { a.pickView(viewChinese) }),
			mygo.Separator(),
			item("Actual Size", "Cmd+0", func() { a.setZoom(1) }),
			item("Zoom In", "Cmd+Plus", func() { a.setZoom(a.zoom * 1.1) }),
			item("Zoom Out", "Cmd+-", func() { a.setZoom(a.zoom / 1.1) }),
			mygo.Separator(),
			item("Toggle Sidebar", "Ctrl+Cmd+S", a.toggleSidebar),
			{Role: mygo.RoleToggleFullScreen},
		}},
		{Label: "Speech", Submenu: []*mygo.MenuItem{
			item("Listen or Pause", "Shift+Cmd+L", a.listenOrPause),
			item("Stop Listening", "", a.stopListening),
		}},
		{Label: "Go", Submenu: []*mygo.MenuItem{
			item("Back", "Cmd+[", a.page((*mygo.Page).GoBack)),
			item("Forward", "Cmd+]", a.page((*mygo.Page).GoForward)),
			mygo.Separator(),
			item("Next Article", "Alt+Cmd+Down", func() { a.step(1) }),
			item("Previous Article", "Alt+Cmd+Up", func() { a.step(-1) }),
		}},
		{Role: mygo.RoleWindowMenu},
	})
}

func (a *app) copyLink(r Article) {
	if r.Link != "" {
		mygo.Clipboard.WriteText(r.Link)
	}
}

func (a *app) toggleSidebar() { a.sidebarOff.Set(!a.sidebarOff.Peek()) }

func (a *app) showSearch() {
	a.sidebarOff.Set(false)
	a.searchField.Focus()
}

func (a *app) showFind() {
	a.finding.Set(true)
	a.findBar.Focus()
}
