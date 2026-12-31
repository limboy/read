import assert from "node:assert/strict";
import { test } from "node:test";
import {
  pairBlocks,
  splitFootnotes,
  splitHtmlBlocks,
  splitListItems,
  splitQuote,
} from "./bilingual-align.ts";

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

test("pairs lists item by item, nested items included", () => {
  const rows = pair(
    [`<ul><li>${"word ".repeat(60)}<ul><li>One</li><li>Two</li></ul></li><li>Last</li></ul>`],
    [`<ul><li>${"字".repeat(100)}<ul><li>一</li><li>二</li></ul></li><li>末</li></ul>`],
  );
  assert.equal(rows.length, 4);
  assert.deepEqual(
    rows.slice(1).map((row) =>
      [row.original, row.translation].map((h) => h.replace(/<[^>]*>/g, "")),
    ),
    [["One", "一"], ["Two", "二"], ["Last", "末"]],
  );
  assert.deepEqual(rows.map((row) => row.continues), [true, true, true, undefined]);
});

test("list parts keep their level and number", () => {
  const parts = splitListItems(
    '<ol start="3"><li id="a">A<ul><li>B</li></ul>tail</li><li><p>C</p></li></ol>',
  );
  assert.deepEqual(
    parts.map((part) => part.html),
    [
      '<ol data-list-part start="3"><li value="3" id="a">A</li></ol>',
      '<ol data-list-part start="3"><li data-continued value="3"><ul><li>B</li></ul></li></ol>',
      '<ol data-list-part start="3"><li data-continued value="3">tail</li></ol>',
      '<ol data-list-part start="3"><li value="4"><p>C</p></li></ol>',
    ],
  );
});

test("pairs quotes paragraph by paragraph", () => {
  const rows = pair(
    [`<blockquote>\n${en(60)}\n${en(1)}\n${en(90)}\n</blockquote>`],
    [`<blockquote>\n${zh(110)}\n${zh(2)}\n${zh(170)}\n</blockquote>`],
  );
  assert.deepEqual(rows.map((row) => row.continues), [true, true, undefined]);
  assert.equal(
    rows[1].translation,
    `<blockquote data-quote-part="paragraph">${zh(2)}</blockquote>`,
  );
});

test("quote parts say what follows them", () => {
  const parts = splitQuote(
    "<blockquote><p>A</p><ul><li>B</li><li>C</li></ul><p>D</p></blockquote>",
  );
  assert.deepEqual(
    parts.map((part) => part.html.match(/data-quote-part="(\w+)"/)?.[1]),
    ["paragraph", "item", "paragraph", "end"],
  );
});

test("a quote with loose text stays whole", () => {
  const quote = "<blockquote>Loose<p>A</p></blockquote>";
  assert.deepEqual(splitQuote(quote).map((part) => part.html), [quote]);
});

test("splits footnotes into notes, with the heading on the first", () => {
  const parts = splitFootnotes(
    '<section data-footnotes="" class="footnotes"><h2 id="footnote-label">Footnotes</h2>\n<ol>\n<li id="fn-1">\n<p>A</p>\n</li>\n<li id="fn-2">\n<p>B</p>\n</li>\n</ol>\n</section>',
  );
  assert.deepEqual(
    parts.map((part) => part.html),
    [
      '<section data-footnotes="" class="footnotes"><h2 id="footnote-label">Footnotes</h2><ol data-list-part><li value="1" id="fn-1"><p>A</p></li></ol></section>',
      '<section data-notes-continued data-footnotes="" class="footnotes"><ol data-list-part><li value="2" id="fn-2"><p>B</p></li></ol></section>',
    ],
  );
});

test("pairs footnotes note by note", () => {
  const notes = (items: string[]) =>
    `<section data-footnotes="" class="footnotes"><h2>Notes</h2><ol>${items.map((item) => `<li>${item}</li>`).join("")}</ol></section>`;
  const rows = pair(
    [notes([en(40), en(5), en(80)])],
    [notes([zh(75), zh(9), zh(150)])],
  );
  assert.deepEqual(rows.map((row) => row.continues), [true, true, undefined]);
  assert.ok(rows[2].original.includes('value="3"'));
  assert.ok(rows[2].translation.includes('value="3"'));
});

test("pairs footnotes by label, whatever their length", () => {
  const notes = (side: string, items: Record<string, string>) =>
    `<section data-footnotes="" class="footnotes"><h2>Notes</h2><ol>${Object.entries(
      items,
    )
      .map(([label, text]) => `<li id="${side}-user-content-fn-${label}">${text}</li>`)
      .join("")}</ol></section>`;
  const rows = pair(
    [notes("en", { a: en(20), b: en(200), d: en(20) })],
    [notes("zh", { a: zh(300), b: zh(4), c: zh(40), d: zh(40) })],
  );
  const labels = (html: string) =>
    [...html.matchAll(/user-content-fn-(\w+)/g)].map((match) => match[1]).join();
  assert.deepEqual(
    rows.map((row) => [labels(row.original), labels(row.translation)]),
    [["a", "a"], ["b", "b"], ["", "c"], ["d", "d"]],
  );
});

test("a demo gets a row of its own and keeps the text around it in step", () => {
  const demo = (name: string) =>
    `<div data-demo="${name}"><div data-id="${name}"></div></div>`;
  // The translation merges the first two paragraphs.
  const original = [en(30), en(30), demo("gears"), en(60), demo("spring")];
  const translation = [zh(115), demo("gears"), zh(115), demo("spring")];
  const rows = pair(original, translation);
  assert.deepEqual(
    rows.filter((row) => row.demo),
    ["gears", "spring"].map((name) => ({
      original: demo(name),
      translation: demo(name),
      demo: true,
    })),
  );
  assert.deepEqual(rows[2], { original: en(60), translation: zh(115) });
});
