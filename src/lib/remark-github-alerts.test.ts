import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import remarkCjkFriendly from "remark-cjk-friendly";
import rehypeKatex from "rehype-katex";
import { remarkGithubAlerts } from "./remark-github-alerts.ts";

let processorPromise: ReturnType<typeof createMarkdownProcessor> | undefined;

async function render(markdown: string): Promise<string> {
  processorPromise ??= createMarkdownProcessor({
    remarkPlugins: [
      [remarkMath, { singleDollarTextMath: false }],
      remarkCjkFriendly,
      remarkGithubAlerts,
    ],
    rehypePlugins: [rehypeKatex],
  });

  const processor = await processorPromise;
  return (await processor.render(markdown)).code;
}

test("renders all five GitHub alert types", async () => {
  const markdown = [
    "> [!NOTE]\n> note",
    "> [!TIP]\n> tip",
    "> [!IMPORTANT]\n> important",
    "> [!WARNING]\n> warning",
    "> [!CAUTION]\n> caution",
  ].join("\n\n");

  const html = await render(markdown);

  for (const type of ["note", "tip", "important", "warning", "caution"]) {
    assert.match(html, new RegExp(`markdown-alert-${type}`));
  }
  assert.doesNotMatch(html, /<blockquote>/);
});

test("accepts lowercase markers and custom titles", async () => {
  const html = await render("> [!note] 注\n> 相关报道\n>\n> 正文");

  assert.match(html, /class="markdown-alert markdown-alert-note"/);
  assert.match(html, /class="markdown-alert-title">[\s\S]*>注<\/p>/);
  assert.match(html, /<p>相关报道<\/p>/);
  assert.match(html, /<p>正文<\/p>/);
  assert.doesNotMatch(html, /\[!note\]/);
});

test("leaves ordinary blockquotes unchanged", async () => {
  const html = await render("> [!note-taking]\n> ordinary quote");

  assert.match(html, /<blockquote>/);
  assert.doesNotMatch(html, /markdown-alert/);
  assert.match(html, /\[!note-taking\]/);
});

test("renders the callouts in the overprotected kid article", async () => {
  const markdown = await readFile("content/the-overprotected-kid/zh.md", "utf8");
  const html = await render(markdown);
  const alerts = html.match(/markdown-alert markdown-alert-note/g) ?? [];

  assert.equal(alerts.length, 4);
  assert.equal((html.match(/\[!note\]/g) ?? []).length, 0);
  assert.equal((html.match(/class="markdown-alert-title"/g) ?? []).length, 4);
  assert.match(html, /class="markdown-alert-title">[\s\S]*>注<\/p>/);
});
