# AI work in this project

Translation and summaries are done by Raku's `text-processor` subagent. Do not call an
AI API or add an API key, and do not translate or summarize in the main session.

## Import an article

When asked to import or translate a URL or a Markdown file:

1. Run `npm run import:url -- <url>` or `npm run import:markdown -- <file.md>`.
   It prints a list of task files and the finish command.
2. For each task file, call Raku's `subagent` tool (`mcp__raku__subagent` in Claude Code)
   with agent `text-processor` and this prompt: `Read <task file path> and do what it says.`
   Start them in one message so they run in parallel, at most 6 at a time.
3. Run the finish command. It checks every output before writing `content/<slug>/`.
   If it rejects one, send that task again. Use `--force` only after comparing the
   source and output yourself and finding the mismatch harmless.

If the `subagent` tool is not available, stop and say the project must be opened in Raku.

## Fill in missing summaries

Run `npm run generate:summaries`, delegate the task files the same way, then run
`npm run generate:summaries -- --apply`.
