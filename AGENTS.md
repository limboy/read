# AI work in this project

Translation and summaries are done by Raku's `text-processor` subagent. Do not call an
AI API or add an API key, and do not translate or summarize in the main session.

## Import an article

When asked to import or translate a URL or a Markdown file:

1. Run `npm run import:url -- <url>` or `npm run import:markdown -- <file.md>`.
   It prints a list of task files and the finish command.
   For several URLs from the same site, run the imports one after another with a pause of
   a few seconds, never in parallel: sites answer bursts with 429. If the output says
   `via Firecrawl`, the source probably contains page clutter such as subscribe boxes, so
   wait and import that URL again with `--service=defuddle` before delegating its tasks.
   If the slug changed, delete the Firecrawl job left in `.ai-tasks/import/`.
2. For each task file, call Raku's `subagent` tool (`mcp__raku__subagent` in Claude Code)
   with agent `text-processor` and this prompt: `Read <task file path> and do what it says.`
   Start them in one message so they run in parallel, at most 4 at a time (Raku rejects more).
3. Run the finish command. It checks every output before writing `content/<slug>/`.
   If it rejects one, send that task again. Use `--force` only after comparing the
   source and output yourself and finding the mismatch harmless.

If the `subagent` tool is not available, stop and say the project must be opened in Raku.

### Articles from ciechanow.ski

`import:url` keeps their interactive demos: `scripts/ciechanowski.mjs` converts the page and
saves the demo files under `public/demos/<slug>/`, and `src/lib/demos.ts` runs them. It has been
used on Mechanical Watch, Moon and Airfoil, and stops with an error on markup it does not know.
Extend the converter then, rather than passing `--service`, which would silently drop the demos.

Colored names match parts in the drawings, so every part of an article has to translate them the
same way. Before delegating, add a list of the article's terms and their translations to each
`translate-*.task.md`. Before running the finish command, check that the outputs follow it.

## Fill in missing summaries

Run `npm run generate:summaries`, delegate the task files the same way, then run
`npm run generate:summaries -- --apply`.
