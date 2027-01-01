// Read is the reading list as a Mac app. The sidebar, toolbar and menus are native;
// the article itself is a page of the site that `npm run build` makes, which ships in
// the app's resources.
package main

import (
	_ "embed"
	"encoding/json"
	"io/fs"
	"log"
	"os"
	"path"
	"path/filepath"
	"strings"

	"github.com/egoist/mygo"
	"github.com/egoist/mygo/ui"
)

var (
	//go:embed page.js
	pageJS string
	//go:embed page.css
	pageCSS string
)

// site serves the built pages. mygo answers a folder such as /some-article with
// a redirect to /some-article/, which its macOS web view does not follow, so a
// folder opens as its index.html here.
type site struct{ fs.FS }

func (s site) Open(name string) (fs.File, error) {
	if name != "." {
		if info, err := fs.Stat(s.FS, name); err == nil && info.IsDir() {
			name = path.Join(name, "index.html")
		}
	}
	return s.FS.Open(name)
}

func isWeb(url string) bool {
	return strings.HasPrefix(url, "https://") || strings.HasPrefix(url, "http://")
}

// preload is the script each article runs first, with the styles it adds.
func preload() string {
	css, _ := json.Marshal(pageCSS)
	return strings.Replace(pageJS, "PAGE_CSS", string(css), 1)
}

func main() {
	a := newApp()
	mygo.Bind(&Reader{a})
	mygo.App.WhenReady(func() {
		resources, err := mygo.App.Path(mygo.PathResources)
		if err != nil {
			log.Fatal(err)
		}
		mygo.SetFrontend(site{os.DirFS(filepath.Join(resources, "dist"))})
		if err := a.load(filepath.Join(resources, "articles.json")); err != nil {
			log.Fatal(err)
		}

		a.win = mygo.NewWindow(mygo.WindowOptions{
			Title:          "Read",
			Width:          1420, // room for both languages beside the sidebar
			Height:         900,
			MinWidth:       720,
			MinHeight:      420,
			StateKey:       "reader",
			TitleBarStyle:  mygo.TitleBarHiddenInset,
			TitleBarHeight: barHeight,
			Vibrancy:       mygo.VibrancySidebar,
			Content:        ui.View(a.view),
		})
		web, err := a.win.NewWebView(mygo.WebViewOptions{
			BackgroundColor: "light-dark(#ffffff, #18181b)",
			Page: mygo.PageOptions{
				PreloadScript:   preload(),
				SwipeNavigation: true,
				PinchZoom:       true,
				ZoomFactor:      a.zoom,
			},
		})
		if err != nil {
			log.Fatal(err)
		}
		// Articles link to other sites without target="_blank"; those open in the browser.
		web.Page().OnWillNavigate(func(e *mygo.NavigateEvent) {
			if isWeb(e.URL) {
				e.PreventDefault()
				go mygo.Shell.OpenExternal(e.URL)
			}
		})
		a.web.Set(web)
		mygo.App.SetMenu(a.menu())
		mygo.NowPlaying.OnCommand(a.mediaKey)
	})
	mygo.App.OnQuit(a.save)
	if err := mygo.App.Run(); err != nil {
		log.Fatal(err)
	}
}
