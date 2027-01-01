package main

import (
	"time"

	"github.com/egoist/mygo"
	"github.com/egoist/mygo/plugins/sfsymbols"
	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"
)

const (
	barHeight = 52 // of the title bar, which the toolbar fills

	sidebarMin, sidebarMax = 220, 480
	sidebarTime            = 180 * time.Millisecond // to slide in or out
)

// sidebarEase is AppKit's own way in and out.
var sidebarEase = ui.CubicBezier(0.42, 0, 0.58, 1)

var (
	fill     = s.Of(s.Width(s.Fill), s.Height(s.Fill))
	opaque   = s.Background(s.Palette.Background)
	clear    = s.Background(s.Transparent)
	iconOnly = s.Of(s.Width(32), s.Height(28), s.Padding(0), s.Align(s.Center), s.Justify(s.Center))

	searchRow = s.Of(s.Direction(s.Horizontal), s.Align(s.Center), s.Gap(4), s.Padding(0, 8, 8, 10), s.NoShrink(true))
	rowStyle  = s.Of(s.Padding(8, 10), s.Gap(3), s.Radius(6))
	rowTitle  = s.Of(s.MaxLines(2), s.FontWeight(s.Medium), s.LineHeight(1.35))
	// Faded rather than gray, to stay readable on the accent color of a chosen row.
	rowDetail = s.Of(s.Direction(s.Horizontal), s.Gap(8), s.FontSize(11), s.Opacity(0.6))

	toolbar  = s.Of(s.Direction(s.Horizontal), s.Height(barHeight), s.NoShrink(true), s.Align(s.Center), s.Gap(4))
	barTitle = s.Of(s.SingleLine(true), s.FontWeight(s.Semibold))
	barInfo  = s.Of(s.SingleLine(true), s.FontSize(11), s.TextColor(s.Palette.TextMuted))
)

// iconButton is a toolbar button showing an SF Symbol.
func iconButton(symbol, label string) ui.Element {
	b := ui.Button("").Label(label).Tooltip(label).Style(iconOnly, clear, s.BorderWidth(0),
		s.Hover(s.Background(s.Palette.Text.Alpha(0.07))), s.Pressed(s.Background(s.Palette.Text.Alpha(0.13))))
	b.Children(func() { sfsymbols.Symbol(symbol).Natural().Size(18).Color(s.Palette.TextMuted) })
	return b
}

// listTheme is the window's theme with a stronger gray for the chosen article while the
// keyboard is elsewhere, as in the article. mygo's own gray is made for a plain background
// and hardly shows on the sidebar's material.
func listTheme(c *ui.Context) func() *ui.Theme {
	return func() *ui.Theme {
		t := *c.Theme()
		if t.Dark {
			t.SurfacePressed = s.RGBA(255, 255, 255, 0.22)
		} else {
			t.SurfacePressed = s.RGBA(0, 0, 0, 0.17)
		}
		return &t
	}
}

func (a *app) view() {
	c := ui.Current()
	vibrant, bar := c.Vibrancy(), c.TitleBar()
	// The sidebar's material shows wherever nothing draws a background.
	c.Root().Style(s.Dynamic(func() s.Attr {
		if vibrant.Get() {
			return clear
		}
		return s.Attr{}
	}))

	// The sidebar slides out past the window's edge at its full width, the article growing
	// after it, and only then collapses. hidden is how far it has gone, from 0 to 1.
	hidden := ui.AnimateTo(func() float32 {
		if a.sidebarOff.Get() {
			return 1
		}
		return 0
	}, ui.Animation{Duration: sidebarTime, Ease: sidebarEase})
	collapsed := func() bool { return a.sidebarOff.Get() && hidden.Get() == 1 }
	ui.Box().Style(fill, s.Overflow(s.Clip)).Children(func() {
		ui.Split(a.sidebarWidth, a.sidebar, func() { a.reader(bar, hidden) }).
			Collapsed(collapsed).Reset(300).Label("Sidebar width").
			Limits(ui.SplitLimits{FirstMin: sidebarMin, FirstMax: sidebarMax, SecondMin: 420}).
			Style(s.Position(s.Absolute), s.Top(0), s.Right(0), s.Bottom(0), s.Left(func() s.Length {
				if collapsed() {
					return s.Offset(0)
				}
				width := min(max(a.sidebarWidth.Get(), sidebarMin), sidebarMax) + 1 // the divider
				return s.Offset(-hidden.Get() * width)
			}))
	})

	// Beside the traffic lights, whether the sidebar shows or not.
	iconButton("sidebar.left", "Toggle Sidebar").OnClick(a.toggleSidebar).
		Style(s.Position(s.Absolute), s.Top((barHeight-28)/2), s.Left(func() s.Length { return s.Px(bar.Get().Left + 8) }))

	ui.Watch(a.chosen.Get, func(slug, _ string) { a.open(slug) })
	ui.Watch(func() bool { return a.web.Get() != nil }, func(ready, _ bool) {
		if ready {
			a.open(a.chosen.Peek())
		}
	})
	ui.Watch(func() string { return a.shown().Title }, func(title, _ string) {
		if a.win != nil { // none in tests
			a.win.SetTitle(title)
		}
	})
}

func (a *app) sidebar() {
	listed := ui.NewMemoFunc(a.listed, nil)
	ui.Column().Style(fill, s.Align(s.Stretch)).Children(func() {
		ui.Box().Style(s.Height(barHeight), s.NoShrink(true)).DragWindow()

		ui.Row().Style(searchRow).Children(func() {
			field := ui.SearchField(a.query)
			field.Label("Search articles").Style(s.Grow(1), s.MinWidth(0))
			field.OnSubmit(func() {
				if list := listed.Peek(); len(list) > 0 {
					a.chosen.Set(list[0].Slug)
				}
			})
			a.searchField = field
			iconButton("arrow.up.arrow.down", "Sort").Menu(func(m *ui.Menu) {
				for _, by := range []struct{ id, label string }{{sortAdded, "Date Added"}, {sortPublished, "Date Published"}} {
					m.Item(by.label).Checked(a.sort.Peek() == by.id).OnClick(func() { a.sort.Set(by.id) })
				}
			})
		})

		var list *ui.ListElement[Article, string]
		ui.Themed(listTheme(ui.Current())).Style(clear, s.Grow(1), s.MinHeight(0), s.Align(s.Stretch)).Children(func() {
			list = ui.List(listed, func(r Article) string { return r.Slug }, a.row).
				Select(a.chosen).RowStyle(rowStyle).EstimatedRowHeight(52).
				RowLabel(func(r Article) string { return r.Title }).
				OnActivate(a.openOriginal).Label("Articles")
			list.Style(s.Grow(1), s.Padding(0, 8, 8, 8))
			list.Children(func() {
				ui.Text("No Results").Style(s.TextColor(s.Palette.TextMuted), s.TextAlign(s.Center), s.Padding(24))
			})
		})
		list.Focus() // the arrow keys work right away
		// Back, Forward and links choose articles too.
		ui.Watch(a.chosen.Get, func(slug, _ string) {
			for i, r := range listed.Peek() {
				if r.Slug == slug {
					list.ScrollTo(i, 0)
				}
			}
		})
	})
}

func (a *app) row(r Article, row ui.ListRow) {
	row.Element().ContextMenu(func(m *ui.Menu) {
		m.Item("Open Original in Browser").Disabled(r.Link == "").OnClick(func() { a.openOriginal(r) })
		m.Item("Copy Link").Disabled(r.Link == "").OnClick(func() { a.copyLink(r) })
		if r.Source != "" {
			m.Separator()
			m.Item("Show Only " + r.Source).OnClick(func() { a.query.Set(r.Source) })
		}
	})
	ui.Text(r.Title).Lang("zh-Hans").Style(rowTitle)
	ui.Row().Style(rowDetail, s.Dynamic(func() s.Attr {
		if row.Selected() {
			return s.Opacity(0.8) // on a darker background
		}
		return s.Attr{}
	})).Children(func() {
		ui.Text(r.Source).Style(s.SingleLine(true), s.Grow(1))
		ui.Text(r.date()).Style(s.NoWrap(true), s.NoShrink(true))
	})
}

// reader is the article under its toolbar.
func (a *app) reader(bar ui.Reader[ui.TitleBar], hidden *ui.Animated) {
	ui.Column().Style(fill, opaque, s.Align(s.Stretch)).Children(func() {
		ui.Row().DragWindow().Style(toolbar, s.Dynamic(func() s.Attr {
			// Clear of the traffic lights and the sidebar's button once the sidebar is gone.
			left := 12 + hidden.Get()*(bar.Get().Left+36)
			return s.Padding(0, 12, 0, left)
		})).Children(a.toolbar)
		ui.Divider()

		a.findBar = ui.FindBar(a.finding, a.find, a.matches.Get, a.match)
		ui.Watch(func() string {
			if !a.finding.Get() {
				return ""
			}
			return a.find.Get()
		}, func(string, string) {
			a.found = 0
			a.match.Set(0)
			a.search(mygo.FindOptions{})
		})
		ui.Watch(a.match.Get, func(now, _ int) {
			if now == a.found {
				return
			}
			n := a.matches.Peek() // the bar goes round the ends
			back := n > 2 && (a.found-now+n)%n == 1
			a.found = now
			a.search(mygo.FindOptions{FindNext: true, Backward: back})
		})

		ui.Dynamic(func() {
			if web := a.web.Get(); web != nil {
				ui.WebView(web).Label("Article").Style(s.Grow(1))
			}
		})
	})
}

func (a *app) toolbar() {
	can := func(fn func(p *mygo.Page) bool) func() bool {
		return func() bool {
			a.moved.Get()
			web := a.web.Get()
			return web == nil || !fn(web.Page())
		}
	}
	iconButton("chevron.left", "Back").Disabled(can((*mygo.Page).CanGoBack)).OnClick(a.page((*mygo.Page).GoBack))
	iconButton("chevron.right", "Forward").Disabled(can((*mygo.Page).CanGoForward)).OnClick(a.page((*mygo.Page).GoForward))

	ui.Column().Style(s.Grow(1), s.MinWidth(0), s.Padding(0, 8), s.Gap(1)).Children(func() {
		ui.Text(func() string { return a.shown().Title }).Lang("zh-Hans").Style(barTitle)
		ui.Text(func() string {
			r := a.shown()
			if r.Author != "" {
				return r.Author
			}
			return r.Source
		}).Style(barInfo)
	})

	ui.Dynamic(a.listenButtons)
	ui.Show(func() bool { return a.shown().Bilingual }, func() {
		// The page decides what shows, so the switch follows it.
		picked := ui.NewSignal(a.showing.Peek())
		ui.Watch(a.showing.Get, func(v, _ int) { picked.Set(v) })
		languages := ui.Segmented(picked, "双语", "English", "中文")
		languages.Label("Language").OnChange(func() { a.pickView(picked.Peek()) })
		languages.Choice(viewBoth).Disabled(func() bool { return !a.wide.Get() })
	})
}

// listenButtons start reading the article aloud, then pause and stop it.
func (a *app) listenButtons() {
	switch a.speech.Get() {
	case speaking:
		iconButton("pause.fill", "Pause").OnClick(func() { a.pauseListening(true) })
	case paused:
		iconButton("play.fill", "Resume").OnClick(func() { a.pauseListening(false) })
	default:
		listen := iconButton("headphones", "Listen")
		if a.showing.Get() != viewBoth || !a.shown().Bilingual {
			listen.OnClick(func() { a.listen(a.listenIn) })
			return
		}
		listen.Menu(func(m *ui.Menu) {
			m.Item("English").OnClick(func() { a.listen("en") })
			m.Item("中文").OnClick(func() { a.listen("zh") })
		})
		return
	}
	iconButton("stop.fill", "Stop Listening").OnClick(a.stopListening)
}
