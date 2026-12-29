import assert from "node:assert/strict";
import { test } from "node:test";
import { pairBlocks, splitHtmlBlocks } from "./bilingual-align.ts";

const en = (words: number) => `<p>${"word ".repeat(words)}</p>`;
const zh = (chars: number) => `<p>${"字".repeat(chars)}</p>`;
const pair = (original: string[], translation: string[]) =>
  pairBlocks(
    splitHtmlBlocks(original.join("\n")),
    splitHtmlBlocks(translation.join("\n")),
  );

test("pairs blocks one to one when the structure matches", () => {
  const original = ["<h1>Title</h1>", en(80), "<hr>", en(20)];
  const translation = ["<h1>标题</h1>", zh(150), "<hr>", zh(40)];
  assert.deepEqual(
    pair(original, translation),
    original.map((block, i) => ({
      original: block,
      translation: translation[i],
    })),
  );
});

test("an extra paragraph does not shift the ones after it", () => {
  const original = [en(80), en(10), en(120), en(30)];
  const translation = [zh(150), zh(18), zh(90), zh(220), zh(56)];
  const rows = pair(original, translation);
  assert.deepEqual(rows.at(-1), {
    original: original[3],
    translation: translation[4],
  });
  assert.ok(
    rows.some(
      (row) =>
        row.original === original[2] && row.translation.endsWith(translation[3]),
    ),
  );
});

test("keeps merged paragraphs beside their source", () => {
  const original = [en(60), en(50), en(70), en(15)];
  const translation = [zh(110), zh(222), zh(28)];
  assert.deepEqual(pair(original, translation)[1], {
    original: original[1] + original[2],
    translation: translation[1],
  });
});

test("keeps everything after an attribute that contains markup", () => {
  const blocks = splitHtmlBlocks(
    '<p><a href="#" title="<em>Venice</em>">Venice</a></p>\n<p>After</p>',
  );
  assert.equal(blocks.length, 2);
  assert.equal(blocks[1].html, "<p>After</p>");
});
