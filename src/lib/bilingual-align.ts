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
  /** The next row carries on the same list, quote or footnotes. */
  continues?: true;
  /** Both sides are the same interactive demo, which is shown once. */
  demo?: true;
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

interface OpenList {
  tag: string;
  nextValue: number;
}

interface OpenItem {
  tag: string;
  /** Its bullet or number is already on an earlier part. */
  started: boolean;
}

/**
 * Splits a list into its items, nested ones included. Every part is wrapped in
 * the lists and items it came from, so it keeps its indent and its number.
 */
export function splitListItems(html: string): HtmlBlock[] {
  const tokenRe = new RegExp(TOKEN);
  const parts: HtmlBlock[] = [];
  const lists: OpenList[] = [];
  const items: OpenItem[] = [];
  /** Depth inside an item's own content, which stays in one piece. */
  let depth = 0;
  let start = 0;
  let match: RegExpExecArray | null;

  const flush = (end: number) => {
    const content = html.slice(start, end).trim();
    if (!content || items.length === 0) return;

    let opening = "";
    let closing = "";
    items.forEach((item, i) => {
      const list = i === 0 ? markTag(lists[i].tag, "data-list-part") : lists[i].tag;
      const tag = item.started
        ? markTag(item.tag.replace(/\sid="[^"]*"/, ""), "data-continued")
        : item.tag;
      opening += list + tag;
      closing = `</li></${tagNameOf(list)}>${closing}`;
      item.started = true;
    });
    parts.push(
      createBlock(opening + content + closing, `item-${items.length}`),
    );
  };

  while ((match = tokenRe.exec(html))) {
    const token = match[0];
    const tagName = tagNameOf(token);
    if (!tagName) continue;

    const isClosing = token.startsWith("</");
    const isListTag = tagName === "ul" || tagName === "ol";

    if (depth > 0 || !(isListTag || tagName === "li")) {
      if (isClosing) depth -= 1;
      else if (!VOID_TAGS.has(tagName) && !token.endsWith("/>")) depth += 1;
      continue;
    }

    flush(match.index);
    start = tokenRe.lastIndex;

    if (isListTag) {
      if (isClosing) lists.pop();
      else lists.push({ tag: token, nextValue: numberAttribute(token, "start") ?? 1 });
    } else if (isClosing) {
      items.pop();
    } else {
      const list = lists[lists.length - 1];
      const value = numberAttribute(token, "value") ?? list.nextValue;
      list.nextValue = value + 1;
      const isNumbered = tagNameOf(list.tag) === "ol";
      items.push({
        tag:
          isNumbered && !/\svalue=/.test(token)
            ? markTag(token, `value="${value}"`)
            : token,
        started: false,
      });
    }
  }

  return parts;
}

function tagNameOf(token: string): string | undefined {
  return token.match(/^<\/?([A-Za-z][A-Za-z0-9-]*)/)?.[1].toLowerCase();
}

function markTag(tag: string, attribute: string): string {
  return tag.replace(/^<[A-Za-z0-9-]+/, (name) => `${name} ${attribute}`);
}

function numberAttribute(tag: string, name: string): number | undefined {
  const value = tag.match(new RegExp(`\\s${name}="(-?\\d+)"`))?.[1];
  return value === undefined ? undefined : Number(value);
}

/**
 * Splits a quote into its paragraphs, and any list in it into its items. Every
 * part is a quote of its own, marked with what comes after it: more of the same
 * list ("item"), another paragraph ("paragraph") or nothing ("end").
 */
export function splitQuote(html: string): HtmlBlock[] {
  const opening = html.match(new RegExp(`^${TAG.source}`))?.[0] ?? "";
  const inner = html.slice(opening.length).replace(/<\/blockquote>\s*$/i, "");
  const blocks = splitHtmlBlocks(inner);

  // Text outside any paragraph would get lost.
  const textOf = (part: string) => visibleText(part).replace(/\s/g, "");
  if (!blocks.length || textOf(joinHtml(blocks)) !== textOf(inner)) {
    return [createBlock(html)];
  }

  return blocks.flatMap((block, i) => {
    const parts = isList(block) ? splitListItems(block.html) : [block];
    return parts.map((part, j) => {
      const next =
        j < parts.length - 1
          ? "item"
          : i < blocks.length - 1
            ? "paragraph"
            : "end";
      const tag = markTag(opening, `data-quote-part="${next}"`);
      return { ...part, html: `${tag}${part.html}</blockquote>` };
    });
  });
}

/**
 * Splits the footnotes into single notes. The heading stays with the first.
 *
 * A note has the same label in both languages, so that alone decides which ones
 * belong together. Leaving out the lengths keeps them from having a say.
 */
export function splitFootnotes(html: string): HtmlBlock[] {
  const opening = html.match(new RegExp(`^${TAG.source}`))?.[0] ?? "";
  const inner = html.slice(opening.length).replace(/<\/section>\s*$/i, "");
  const blocks = splitHtmlBlocks(inner);
  const list = blocks.pop();
  if (!list || !isList(list)) return [createBlock(html)];

  return splitListItems(list.html).map((note, i) => {
    const start =
      i === 0
        ? opening + joinHtml(blocks)
        : markTag(opening, "data-notes-continued");
    const label = note.html.match(/\sid="[^"]*user-content-fn-([^"]+)"/)?.[1];
    return {
      html: `${start}${note.html}</section>`,
      kind: label ? `note-${label}` : note.kind,
      length: label ? 0 : note.length,
    };
  });
}

function visibleText(html: string): string {
  return html
    .replace(TAGS, "")
    .replace(/&[^;\s]+;/g, " ")
    .replace(/\u00ad/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function createBlock(html: string, kind = getBlockKind(html)): HtmlBlock {
  // The captions inside a demo are not running text.
  const text = kind.startsWith("demo-") ? "" : visibleText(html);
  // Weighed per character: parts of a translation, such as references, are
  // often left in English.
  const cjk = text.match(/[\u3000-\u9fff\uff00-\uffef]/g)?.length ?? 0;
  const length = text.length + cjk * (CJK_WEIGHT - 1);
  return { html, kind, length };
}

function getBlockKind(html: string): string {
  const tagName = html.match(/^<([A-Za-z0-9-]+)/)?.[1]?.toLowerCase() ?? "";
  if (/^h[1-6]$/.test(tagName)) return "heading";
  if (tagName === "ul" || tagName === "ol" || tagName === "dl") return "list";
  if (tagName === "p" && /<img\b/.test(html)) return "image";
  const demo = html.match(/^<div data-demo="([^"]+)"/)?.[1];
  if (demo) return `demo-${demo}`;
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
  if (a.startsWith("note-") && b.startsWith("note-")) return Infinity;
  // A demo only ever belongs with itself.
  if (a.startsWith("demo-") || b.startsWith("demo-")) return Infinity;
  const isItemA = a.startsWith("item-");
  const isItemB = b.startsWith("item-");
  // List items at different levels.
  if (isItemA && isItemB) return 1.5;
  if (isItemA) return kindCost("list", b);
  if (isItemB) return kindCost(a, "list");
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
 *
 * Lists, quotes and footnotes that end up side by side are then paired part by
 * part, or the shorter language would run ahead all through.
 */
export function pairBlocks(
  original: HtmlBlock[],
  translation: HtmlBlock[],
): BilingualRow[] {
  return alignBlocks(original, translation).flatMap((pair) => {
    const split = getSplitter(pair);
    if (!split) return [toRow(pair)];
    const rows = alignBlocks(
      pair.original.flatMap((block) => split(block.html)),
      pair.translation.flatMap((block) => split(block.html)),
    ).map(toRow);
    return rows.map((row, i) =>
      i < rows.length - 1 ? { ...row, continues: true as const } : row,
    );
  });
}

interface BlockPair {
  original: HtmlBlock[];
  translation: HtmlBlock[];
}

/** How to cut up blocks that are the same kind of container on both sides. */
function getSplitter({ original, translation }: BlockPair) {
  if (!original.length || !translation.length) return undefined;
  const blocks = [...original, ...translation];
  if (blocks.every(isList)) return splitListItems;
  if (blocks.every((block) => block.kind === "blockquote")) return splitQuote;
  if (blocks.every(isFootnotes)) return splitFootnotes;
  return undefined;
}

function isFootnotes(block: HtmlBlock): boolean {
  return /^<section\b[^>]*\sdata-footnotes\b/i.test(block.html);
}

function isList(block: HtmlBlock): boolean {
  return /^<[uo]l\b/i.test(block.html);
}

function toRow({ original, translation }: BlockPair): BilingualRow {
  const row = {
    original: joinHtml(original),
    translation: joinHtml(translation),
  };
  const isDemo = [original, translation].every(
    (blocks) => blocks.length === 1 && blocks[0].kind.startsWith("demo-"),
  );
  return isDemo ? { ...row, demo: true } : row;
}

function alignBlocks(
  original: HtmlBlock[],
  translation: HtmlBlock[],
): BlockPair[] {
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

  const pairs: BlockPair[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const at = i * width + j;
    const a = takenOriginal[at];
    const b = takenTranslation[at];
    pairs.push({
      original: original.slice(i - a, i),
      translation: translation.slice(j - b, j),
    });
    i -= a;
    j -= b;
  }
  return pairs.reverse();
}

function prefixSums(blocks: HtmlBlock[]): number[] {
  const sums = [0];
  for (const block of blocks) sums.push(sums[sums.length - 1] + block.length);
  return sums;
}

function joinHtml(blocks: HtmlBlock[]): string {
  return blocks.map((block) => block.html).join("");
}
