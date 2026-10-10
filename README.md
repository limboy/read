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

The importer accepts either a web URL or a local Markdown file. It translates the
article from English to Simplified Chinese and writes `en.md`, `zh.md`, and
`content.json` under `content/<article-slug>/`.

```sh
# Import from the web
npm run import:url https://example.com/article

# Import a local Markdown file
npm run import:markdown ./path/to/article.md
```

For local files, the title is read from frontmatter or the first Markdown heading,
falling back to the filename. A `source`, `url`, or `link` frontmatter field is
carried into `content.json` when present.

LLM requests stream their responses, time out after 60 seconds without any data,
and retry transient network or gateway errors twice by default. Override these
limits with `LLM_REQUEST_TIMEOUT_MS` and `LLM_MAX_RETRIES` in `.env`. Markdown is
split recursively only when the model reports a context-size/output-limit error
or returns an empty response.

Translation input chunks and model output limits are separate settings. They both
default to 30,000, measured in characters and tokens respectively:

```dotenv
TRANSLATION_CHUNK_SIZE="30000"
LLM_MAX_OUTPUT_TOKENS="30000"
```

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
