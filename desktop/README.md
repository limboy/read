# Mac app

The reading list as a native app for Apple Silicon, made with
[mygo](https://github.com/egoist/mygo). It needs Go and Bun. In this folder:

| Command | What it does |
| :-- | :-- |
| `bun run dev` | Opens "Read Dev", and restarts it as the app's code changes |
| `bun run install:app` | Builds the site and the app, and replaces `/Applications/Read.app` |
| `bun run build` | Only builds `build/darwin-arm64/Read.app` |
| `bun run test` | Runs the app's tests |

The articles are copied into the app, so install it again after importing new ones. `dev` shows
the site as last built; `bun run site` builds it again.

The sidebar, toolbar, find bar and menus are native (`view.go`, `app.go`). Only the article is a
web page; `page.js` and `page.css` adjust it inside the app and leave the website as it is.

## Listening

The headphones button (or ⇧⌘L) reads the article aloud from the first paragraph in sight, and
marks the paragraph being read. With both languages shown, it asks which one to read. The media
keys pause it too.

The voices are Microsoft Edge's: `en-US-AvaMultilingualNeural` for English and
`zh-CN-YunjianNeural` for Chinese, set in `speech.go`. The app gets them through
[edge-tts](https://github.com/rany2/edge-tts), which it runs with
[uv](https://docs.astral.sh/uv/) (`brew install uv`). It needs the internet, and sends the text
being read to Microsoft. edge-tts is unofficial: if listening starts to fail with a 403, raise
the version in `speech.go`. `READ_SPEECH=1 go test -run TestVoices -v .` tries both voices.
