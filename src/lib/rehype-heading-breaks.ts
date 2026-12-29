import { visit } from "unist-util-visit";

const segmenter = new Intl.Segmenter("zh", { granularity: "word" });
const HAN = /^\p{Script=Han}+$/u;
/** Single characters that end a phrase, so a line may break after them. */
const ENDS_PHRASE = new Set("的了着过地得和与是在于");
/** Single characters that open a phrase, so a line may break before them. */
const OPENS_PHRASE = new Set("和与是在把被让对向从以为将但而就都也并或及");

/**
 * Splits Chinese text wherever a heading may wrap without cutting a word.
 *
 * The segmenter leaves some words in pieces (创造|力, 绽|放), so a lone character
 * stays with its neighbours unless it is a known function word.
 */
export function splitPhrases(text: string): string[] {
  const phrases: string[] = [];
  let previous = "";
  for (const { segment } of segmenter.segment(text)) {
    const canBreak =
      HAN.test(previous) &&
      HAN.test(segment) &&
      (previous.length > 1 || ENDS_PHRASE.has(previous)) &&
      (segment.length > 1 || OPENS_PHRASE.has(segment));
    if (canBreak || phrases.length === 0) phrases.push(segment);
    else phrases[phrases.length - 1] += segment;
    previous = segment;
  }
  return phrases;
}

/**
 * Marks those places with <wbr>. The stylesheet turns off breaking between
 * Chinese characters in headings, which leaves only these and punctuation.
 */
export function rehypeHeadingBreaks() {
  return (tree: any) => {
    visit(tree, "element", (heading: any) => {
      if (!/^h[1-6]$/.test(heading.tagName)) return;
      visit(heading, "text", (node: any, index, parent: any) => {
        const phrases = splitPhrases(node.value);
        if (index === undefined || phrases.length < 2) return;
        const nodes = phrases.flatMap((value, i) => [
          ...(i > 0
            ? [{ type: "element", tagName: "wbr", properties: {}, children: [] }]
            : []),
          { type: "text", value },
        ]);
        parent.children.splice(index, 1, ...nodes);
        return index + nodes.length;
      });
    });
  };
}
