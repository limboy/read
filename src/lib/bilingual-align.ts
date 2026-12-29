export interface HtmlBlock {
  html: string;
  kind: string;
  /** Size of the visible text, comparable between the two languages. */
  length: number;
}

/** One line of the side-by-side view. Either side may hold several blocks, or none. */
export interface BilingualRow {
  original: string;
  translation: string;
}

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

/** English characters it takes, on average, to say what one Chinese character does. */
const CJK_WEIGHT = 2.7;

// Quoted attribute values may contain ">", as in title="<em>Venice</em>".
const TAG = /<\/?[A-Za-z](?:"[^"]*"|'[^']*'|[^'">])*>/;
const TOKEN = new RegExp(`<!--[\\s\\S]*?-->|<![^>]*>|${TAG.source}|[^<]+`, "g");
const TAGS = new RegExp(TAG.source, "g");

/** Splits rendered Markdown into its top-level elements. */
export function splitHtmlBlocks(html: string): HtmlBlock[] {
  const tokenRe = new RegExp(TOKEN);
  const blocks: HtmlBlock[] = [];
  let depth = 0;
  let start = -1;
  let match: RegExpExecArray | null;

  const push = (end?: number) => {
    blocks.push(createBlock(html.slice(start, end)));
    start = -1;
  };

  while ((match = tokenRe.exec(html))) {
    const token = match[0];

    if (token.startsWith("</")) {
      depth -= 1;
      if (depth === 0 && start >= 0) push(tokenRe.lastIndex);
      continue;
    }

    const tagName = token.match(/^<([A-Za-z0-9-]+)/)?.[1]?.toLowerCase();
    if (!tagName) continue;

    if (depth === 0) start = match.index;

    if (VOID_TAGS.has(tagName) || token.endsWith("/>")) {
      if (depth === 0) push(tokenRe.lastIndex);
    } else {
      depth += 1;
    }
  }

  if (start >= 0) push();

  return blocks;
}

function createBlock(html: string): HtmlBlock {
  const text = html
    .replace(TAGS, "")
    .replace(/&[^;\s]+;/g, " ")
    .replace(/\u00ad/g, "")
    .replace(/\s+/g, " ")
    .trim();
  // Weighed per character: parts of a translation, such as references, are
  // often left in English.
  const cjk = text.match(/[\u3000-\u9fff\uff00-\uffef]/g)?.length ?? 0;
  const length = text.length + cjk * (CJK_WEIGHT - 1);
  return { html, kind: getBlockKind(html), length };
}

function getBlockKind(html: string): string {
  const tagName = html.match(/^<([A-Za-z0-9-]+)/)?.[1]?.toLowerCase() ?? "";
  if (/^h[1-6]$/.test(tagName)) return "heading";
  if (tagName === "ul" || tagName === "ol" || tagName === "dl") return "list";
  if (tagName === "p" && /<img\b/.test(html)) return "image";
  return tagName;
}

/** Blocks on one side that a single block on the other side may stand for. */
const MAX_MERGE = 6;
const SKIP_COST = 1.6;
const MERGE_COST = 0.5;

/** Translators do turn these into one another; anything else is a mismatch. */
const TEXT_KINDS = new Set([
  "p",
  "image",
  "blockquote",
  "list",
  "heading",
  "pre",
]);

function kindCost(a: string, b: string): number {
  if (a === b) return 0;
  if (!TEXT_KINDS.has(a) || !TEXT_KINDS.has(b)) return 4;
  return a === "heading" || b === "heading" ? 1.5 : 0.6;
}

/** How unlikely two texts of these lengths are to say the same thing. */
function lengthCost(original: number, translation: number, ratio: number) {
  // The constant keeps short texts, whose lengths vary wildly, from mattering.
  return 1.5 * Math.abs(Math.log((original + 20) / (translation * ratio + 20)));
}

/**
 * Pairs up the blocks of an article and its translation.
 *
 * Translations add, drop, split and merge paragraphs, so walking both sides in
 * step drifts apart. This finds the cheapest alignment of the whole article,
 * judging pairs by block kind and by how long the texts are.
 */
export function pairBlocks(
  original: HtmlBlock[],
  translation: HtmlBlock[],
): BilingualRow[] {
  const n = original.length;
  const m = translation.length;
  const originalLengths = prefixSums(original);
  const translationLengths = prefixSums(translation);
  const ratio = (originalLengths[n] || 1) / (translationLengths[m] || 1);

  const width = m + 1;
  const costs = new Float64Array((n + 1) * width).fill(Infinity);
  const takenOriginal = new Uint8Array(costs.length);
  const takenTranslation = new Uint8Array(costs.length);
  costs[0] = 0;

  for (let i = 0; i <= n; i += 1) {
    for (let j = 0; j <= m; j += 1) {
      const from = costs[i * width + j];

      const step = (a: number, b: number, cost: number) => {
        const to = (i + a) * width + j + b;
        if (from + cost < costs[to]) {
          costs[to] = from + cost;
          takenOriginal[to] = a;
          takenTranslation[to] = b;
        }
      };

      if (i < n) step(1, 0, SKIP_COST);
      if (j < m) step(0, 1, SKIP_COST);
      if (i === n || j === m) continue;

      let kinds = 0;
      for (let a = 1; a <= MAX_MERGE && i + a <= n; a += 1) {
        kinds += kindCost(original[i + a - 1].kind, translation[j].kind);
        const length = lengthCost(
          originalLengths[i + a] - originalLengths[i],
          translation[j].length,
          ratio,
        );
        step(a, 1, kinds + length + (a - 1) * MERGE_COST);
      }

      kinds = kindCost(original[i].kind, translation[j].kind);
      for (let b = 2; b <= MAX_MERGE && j + b <= m; b += 1) {
        kinds += kindCost(original[i].kind, translation[j + b - 1].kind);
        const length = lengthCost(
          original[i].length,
          translationLengths[j + b] - translationLengths[j],
          ratio,
        );
        step(1, b, kinds + length + (b - 1) * MERGE_COST);
      }
    }
  }

  const rows: BilingualRow[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const at = i * width + j;
    const a = takenOriginal[at];
    const b = takenTranslation[at];
    rows.push({
      original: joinHtml(original, i - a, i),
      translation: joinHtml(translation, j - b, j),
    });
    i -= a;
    j -= b;
  }
  return rows.reverse();
}

function prefixSums(blocks: HtmlBlock[]): number[] {
  const sums = [0];
  for (const block of blocks) sums.push(sums[sums.length - 1] + block.length);
  return sums;
}

function joinHtml(blocks: HtmlBlock[], start: number, end: number): string {
  return blocks
    .slice(start, end)
    .map((block) => block.html)
    .join("");
}
