import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkCjkFriendly from "remark-cjk-friendly";
import { pairBlocks, splitHtmlBlocks } from "./bilingual-align.ts";
import { remarkYouTube } from "./remark-youtube.ts";

async function render(markdown: string): Promise<string> {
  const processor = await createMarkdownProcessor({
    remarkPlugins: [remarkCjkFriendly, remarkYouTube],
  });
  return (await processor.render(markdown)).code;
}

const URL = "https://www.youtube.com/watch?v=hNoS2BU6bbQ";

test("shows a link on its own as a video with a caption", async () => {
  const html = await render(`Before\n\n[“Your *name*, sir?”](${URL})\n\nAfter`);

  assert.deepEqual(splitHtmlBlocks(html).map((block) => block.kind), ["p", "figure", "p"]);
  assert.match(html, /<lite-youtube [^>]*videoid="hNoS2BU6bbQ"/);
  assert.match(html, /videotitle="“Your name, sir\?”"/);
  assert.match(html, /<img [^>]*slot="image"[^>]*src="https:\/\/i\.ytimg\.com\/vi\/hNoS2BU6bbQ\/hqdefault\.jpg"/);
  assert.match(html, /<figcaption><a href="[^"]+">“Your <em>name<\/em>, sir\?”<\/a><\/figcaption>/);
});

test("leaves out the caption when there is no title", async () => {
  for (const markdown of [`![](${URL})`, `<${URL}>`]) {
    const html = await render(markdown);
    assert.match(html, /videoid="hNoS2BU6bbQ"/);
    assert.doesNotMatch(html, /figcaption|videotitle/);
  }
});

test("knows the other addresses of a video, and where it starts", async () => {
  for (const [url, start] of [
    ["https://youtu.be/hNoS2BU6bbQ?si=abc&t=90", "90"],
    ["https://www.youtube.com/watch?list=PL1&v=hNoS2BU6bbQ&t=1m30s", "90"],
    ["https://www.youtube.com/embed/hNoS2BU6bbQ?start=90", "90"],
    ["https://m.youtube.com/shorts/hNoS2BU6bbQ", undefined],
  ] as const) {
    const html = await render(`![](${url})`);
    assert.match(html, /videoid="hNoS2BU6bbQ"/, url);
    assert.equal(html.match(/videostartat="(\d+)"/)?.[1], start, url);
  }
});

test("leaves other links alone", async () => {
  for (const markdown of [
    `Watch [this](${URL}) first`,
    `[The talk](${URL}).`,
    `- [In a list](${URL})`,
    `Text[^1]\n\n[^1]: [${URL}](${URL})`,
    "[A channel](https://www.youtube.com/@BBCStudios)",
    "[Elsewhere](https://example.com/watch?v=hNoS2BU6bbQ)",
    "![](https://example.com/picture.png)",
  ]) {
    assert.doesNotMatch(await render(markdown), /lite-youtube/, markdown);
  }
});

test("pairs the videos of real articles with the same ones in the translation", async () => {
  for (const [slug, count] of [
    ["how-comedy-sketches-work", 8],
    ["dancing-the-flip-flop", 4],
    ["what-makes-you-you", 1],
  ] as const) {
    const [en, zh] = await Promise.all(
      ["en", "zh"].map(async (lang) => render(await readFile(`content/${slug}/${lang}.md`, "utf8"))),
    );
    const idOf = (html: string) => html.match(/videoid="([^"]+)"/)?.[1];
    const rows = pairBlocks(splitHtmlBlocks(en), splitHtmlBlocks(zh)).filter(
      (row) => idOf(row.original) || idOf(row.translation),
    );

    assert.equal(rows.length, count, slug);
    for (const row of rows) assert.equal(idOf(row.original), idOf(row.translation), slug);
  }
});
