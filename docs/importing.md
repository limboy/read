# Import and translate articles

Open this project in Raku and ask the agent to import a URL or a local Markdown
file, for example `import https://example.com/article`. The agent follows
[AGENTS.md](../AGENTS.md): the scripts fetch, split, and assemble the article, and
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

A YouTube link or image in a paragraph of its own is shown as a video, with the link's text
as the caption. Imports can lose the videos embedded in a page; add them back this way:
`[Caption](https://www.youtube.com/watch?v=...)`.

Two optional settings can go in `.env`: `FIRECRAWL_API_KEY`, used only when neither
defuddle option can fetch a page, and `TRANSLATION_CHUNK_SIZE`, the number of
characters per translation task (default 15,000).
