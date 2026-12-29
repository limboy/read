import assert from "node:assert/strict";
import { test } from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { rehypeHeadingBreaks, splitPhrases } from "./rehype-heading-breaks.ts";

test("breaks between words, not inside them", () => {
  const phrases = splitPhrases("AI 如何制造一种新型的创造力贫困");
  assert.equal(phrases.join(""), "AI 如何制造一种新型的创造力贫困");
  assert.ok(phrases.length > 2);
  assert.ok(phrases.some((phrase) => phrase.includes("创造力")));
  assert.ok(phrases.some((phrase) => phrase.endsWith("贫困")));
});

test("never starts a line with punctuation", () => {
  for (const phrase of splitPhrases("爱，就是投入于他人的持续成长（上）")) {
    assert.doesNotMatch(phrase, /^\p{P}/u);
  }
});

test("only touches Chinese headings, and leaves their ids alone", async () => {
  const markdown = "# 作为常规技术\n\n作为常规技术\n\n## Plain English title";
  const plain = await createMarkdownProcessor({});
  const marked = await createMarkdownProcessor({
    rehypePlugins: [rehypeHeadingBreaks],
  });
  const before = (await plain.render(markdown)).code;
  const after = (await marked.render(markdown)).code;
  assert.match(after, /<h1[^>]*>作为<wbr>/);
  assert.equal(after.replaceAll("<wbr>", ""), before);
  assert.doesNotMatch(after, /<p>[^<]*<wbr>/);
});
