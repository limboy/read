# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Import and translate articles

Open this project in Raku and ask the agent to import a URL or a local Markdown
file, for example `import https://example.com/article`. The agent follows
[AGENTS.md](AGENTS.md): the scripts fetch, split, and assemble the article, and
Raku's `text-processor` subagent does the translation and summaries. No AI API key
is needed, but the translation step only works inside Raku.

The result is `en.md`, `zh.md`, and `content.json` under `content/<article-slug>/`.

| Command                                     | Action                                            |
| :------------------------------------------ | :------------------------------------------------ |
| `npm run import:url -- <url>`               | Fetch an article and write its AI task files      |
| `npm run import:markdown -- <file.md>`      | Same, from a local Markdown file                  |
| `npm run import:finish -- <slug>`           | Check the outputs and write `content/<slug>/`     |
| `npm run generate:summaries`                | Write AI task files for missing summaries         |
| `npm run generate:summaries -- --apply`     | Save those summaries into `content.json`          |

For local files, the title is read from frontmatter or the first Markdown heading,
falling back to the filename. A `source`, `url`, or `link` frontmatter field is
carried into `content.json` when present.

URLs are fetched with the first of these that works: the local `defuddle` package,
the hosted defuddle.md service (rate limited), then Firecrawl. Pass
`--service=defuddle`, `--service=defuddle.md`, or `--service=firecrawl` to use only
that one.

Articles from ciechanow.ski skip those services and keep their interactive demos, whose
scripts and models are saved under `public/demos/<slug>/`.

Two optional settings can go in `.env`: `FIRECRAWL_API_KEY`, used only when neither
defuddle option can fetch a page, and `TRANSLATION_CHUNK_SIZE`, the number of
characters per translation task (default 15,000).

## Mac app

The reading list as a native app for Apple Silicon, made with
[mygo](https://github.com/egoist/mygo). It needs Go. In `desktop/`:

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

### Listening

The headphones button (or ⇧⌘L) reads the article aloud from the first paragraph in sight, and
marks the paragraph being read. With both languages shown, it asks which one to read. The media
keys pause it too.

The voices are Microsoft Edge's: `en-US-AvaMultilingualNeural` for English and
`zh-CN-YunjianNeural` for Chinese, set in `speech.go`. The app gets them through
[edge-tts](https://github.com/rany2/edge-tts), which it runs with
[uv](https://docs.astral.sh/uv/) (`brew install uv`). It needs the internet, and sends the text
being read to Microsoft. edge-tts is unofficial: if listening starts to fail with a 403, raise
the version in `speech.go`. `READ_SPEECH=1 go test -run TestVoices -v .` tries both voices.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
