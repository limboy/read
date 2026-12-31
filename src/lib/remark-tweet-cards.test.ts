import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkCjkFriendly from "remark-cjk-friendly";
import { splitHtmlBlocks } from "./bilingual-align.ts";
import { remarkTweetCards } from "./remark-tweet-cards.ts";

async function render(markdown: string): Promise<string> {
  const processor = await createMarkdownProcessor({
    remarkPlugins: [remarkCjkFriendly, remarkTweetCards],
  });
  return (await processor.render(markdown)).code;
}

const AVATAR = "![](https://substackcdn.com/x/https%3A%2F%2Fsubstack.com%2Fimg%2Favatars%2Fdefault-light.png)";
const CLOSING = "](https://twitter.com/ada/status/123?s=20)";

const embed = (...blocks: string[]) =>
  ["Before", "[", ...blocks, CLOSING, "After"].join("\n\n");

test("renders a tweet as one card between the paragraphs around it", async () => {
  const html = await render(
    embed(AVATAR, "Ada L@ada", "First *line*", "Second", "5:03 PM · Jul 23, 2017", "---", "3 Reposts · 29 Likes"),
  );

  assert.deepEqual(splitHtmlBlocks(html).map((block) => block.kind), ["p", "figure", "p"]);
  assert.match(html, /class="tweet-name">Ada L</);
  assert.match(html, /class="tweet-handle">@ada</);
  assert.match(html, /<p>First <em>line<\/em><\/p>\s*<p>Second<\/p>/);
  assert.match(html, /<a class="tweet-date" href="https:\/\/twitter\.com\/ada\/status\/123\?s=20">5:03 PM · Jul 23, 2017<\/a>/);
  assert.match(html, /class="tweet-counts">3 Reposts · 29 Likes</);
  assert.doesNotMatch(html, /\[<|\]\(|<hr|avatars/);
});

test("leaves brackets alone when they do not hold a tweet", async () => {
  for (const markdown of [
    embed("Just some text"),
    embed("No avatar", "Ada L@ada", "Text", "5:03 PM", "---", "3 Likes"),
    embed(AVATAR, "Ada L@ada", "Text", "5:03 PM", "---", "3 Likes").replace("twitter.com", "example.com"),
    "[\n\nNever closed",
  ]) {
    const html = await render(markdown);
    assert.doesNotMatch(html, /class="tweet/);
    assert.match(html, /<p>\[<\/p>/);
  }
});

test("renders the embedded tweets of real articles", async () => {
  for (const [slug, tweets, photos] of [
    ["familiarity-and-belonging", 1, 0],
    ["start-with-creation", 2, 2],
    ["childhoods-of-exceptional-people", 1, 0],
  ] as const) {
    for (const lang of ["en", "zh"]) {
      const html = await render(await readFile(`content/${slug}/${lang}.md`, "utf8"));
      const [card, ...others] = html.match(/<figure class="tweet">[\s\S]*?<\/figure>/g) ?? [];

      assert.ok(card, `${slug}/${lang}`);
      assert.equal(others.length, 0);
      assert.equal(card.match(/class="tweet-name"/g)?.length, tweets);
      assert.equal(card.match(/<img/g)?.length ?? 0, photos);
      assert.doesNotMatch(html, /<p>\[<\/p>|<p>\]\(/);
    }
  }
});
