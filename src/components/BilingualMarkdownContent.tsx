import type { FileContent } from "@/lib/content";
import { MarkdownContent, prepareMarkdownHtml } from "./MarkdownContent";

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

type BlockKind =
  | "heading"
  | "paragraph"
  | "quote"
  | "list"
  | "code"
  | "rule"
  | "section"
  | "table"
  | string;

interface HtmlBlock {
  html: string;
  kind: BlockKind;
}

interface BilingualRow {
  original: HtmlBlock | null;
  translation: HtmlBlock | null;
}

function splitHtmlBlocks(html: string): HtmlBlock[] {
  const tokenRe = /<!--[\s\S]*?-->|<![^>]*>|<\/?[A-Za-z][^>]*>|[^<]+/g;
  const blocks: HtmlBlock[] = [];
  let depth = 0;
  let start = -1;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(html))) {
    const token = match[0];

    if (token.startsWith("<!--") || token.startsWith("<!")) continue;

    if (token.startsWith("</")) {
      depth -= 1;
      if (depth === 0 && start >= 0) {
        const blockHtml = html.slice(start, tokenRe.lastIndex);
        blocks.push({ html: blockHtml, kind: getBlockKind(blockHtml) });
        start = -1;
      }
      continue;
    }

    if (!token.startsWith("<")) continue;

    const tagName = token.match(/^<([A-Za-z0-9-]+)/)?.[1]?.toLowerCase();
    if (!tagName) continue;

    if (depth === 0) start = match.index;

    if (VOID_TAGS.has(tagName) || token.endsWith("/>") ) {
      if (depth === 0 && start >= 0) {
        const blockHtml = html.slice(start, tokenRe.lastIndex);
        blocks.push({ html: blockHtml, kind: getBlockKind(blockHtml) });
        start = -1;
      }
    } else {
      depth += 1;
    }
  }

  if (start >= 0) {
    const blockHtml = html.slice(start);
    blocks.push({ html: blockHtml, kind: getBlockKind(blockHtml) });
  }

  return blocks;
}

function getBlockKind(html: string): BlockKind {
  const tagName = html.match(/^<([A-Za-z0-9-]+)/)?.[1]?.toLowerCase();
  if (!tagName) return "text";
  if (/^h[1-6]$/.test(tagName)) return "heading";
  if (tagName === "p") return "paragraph";
  if (tagName === "blockquote") return "quote";
  if (tagName === "ul" || tagName === "ol" || tagName === "dl") return "list";
  if (tagName === "pre") return "code";
  if (tagName === "hr") return "rule";
  if (tagName === "section") return "section";
  if (tagName === "table") return "table";
  return tagName;
}

function findNextKind(
  blocks: HtmlBlock[],
  start: number,
  kind: BlockKind,
): number | undefined {
  for (let index = start; index < blocks.length; index += 1) {
    if (blocks[index].kind === kind) return index;
  }
  return undefined;
}

function pairBlocks(
  originalBlocks: HtmlBlock[],
  translationBlocks: HtmlBlock[],
): BilingualRow[] {
  const rows: BilingualRow[] = [];
  let originalIndex = 0;
  let translationIndex = 0;

  while (
    originalIndex < originalBlocks.length ||
    translationIndex < translationBlocks.length
  ) {
    const original = originalBlocks[originalIndex];
    const translation = translationBlocks[translationIndex];

    if (!original) {
      rows.push({ original: null, translation });
      translationIndex += 1;
      continue;
    }

    if (!translation) {
      rows.push({ original, translation: null });
      originalIndex += 1;
      continue;
    }

    if (
      original.kind === translation.kind ||
      (original.kind === "heading" && translation.kind === "heading")
    ) {
      rows.push({ original, translation });
      originalIndex += 1;
      translationIndex += 1;
      continue;
    }

    // Keep headings, quotes, code, and other structural blocks aligned when
    // one translation has an extra paragraph or note around the same anchor.
    const translationAnchorInOriginal = findNextKind(
      originalBlocks,
      originalIndex + 1,
      translation.kind,
    );
    const originalAnchorInTranslation = findNextKind(
      translationBlocks,
      translationIndex + 1,
      original.kind,
    );

    if (
      original.kind === "paragraph" &&
      translation.kind !== "paragraph" &&
      translationAnchorInOriginal !== undefined
    ) {
      rows.push({ original, translation: null });
      originalIndex += 1;
      continue;
    }

    if (
      translation.kind === "paragraph" &&
      original.kind !== "paragraph" &&
      originalAnchorInTranslation !== undefined
    ) {
      rows.push({ original: null, translation });
      translationIndex += 1;
      continue;
    }

    if (
      originalAnchorInTranslation !== undefined &&
      translationAnchorInOriginal === undefined
    ) {
      rows.push({ original: null, translation });
      translationIndex += 1;
      continue;
    }

    if (
      translationAnchorInOriginal !== undefined &&
      originalAnchorInTranslation === undefined
    ) {
      rows.push({ original, translation: null });
      originalIndex += 1;
      continue;
    }

    rows.push({ original, translation });
    originalIndex += 1;
    translationIndex += 1;
  }

  return rows;
}

function LanguageSwitch({
  label,
  title,
  onClick,
}: {
  label: string;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-background hover:bg-muted transition-colors text-xs font-medium"
      title={title}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      {label}
    </button>
  );
}

export function BilingualMarkdownContent({
  original,
  translation,
  activeFilename,
  onLanguageChange,
  link,
  author,
}: {
  original: FileContent;
  translation: FileContent;
  activeFilename?: string;
  onLanguageChange?: (filename: string) => void;
  link?: string;
  author?: string;
}) {
  const isChinese =
    activeFilename?.toLowerCase() === translation.filename.toLowerCase();
  const active = isChinese ? translation : original;
  const originalHtml = prepareMarkdownHtml(original.html, {
    link,
    author,
    filename: original.filename,
    idPrefix: "bilingual-original-",
  });
  const translationHtml = prepareMarkdownHtml(translation.html, {
    link,
    author,
    filename: translation.filename,
    idPrefix: "bilingual-translation-",
  });
  const rows = pairBlocks(
    splitHtmlBlocks(originalHtml),
    splitHtmlBlocks(translationHtml),
  );
  const artworks =
    original.artworks && original.artworks.length > 0
      ? original.artworks
      : translation.artworks;
  const audioSrc = original.audioSrc || translation.audioSrc;

  const switchLanguage = () => {
    onLanguageChange?.(isChinese ? original.filename : translation.filename);
  };
  // Small screens toggle between Chinese and English; large screens toggle
  // between Chinese and the side-by-side bilingual view (the English route).
  const switchButton = onLanguageChange ? (
    <div className="pb-4">
      {isChinese ? (
        <>
          <span className="lg:hidden">
            <LanguageSwitch
              label="EN"
              title="Switch to English"
              onClick={switchLanguage}
            />
          </span>
          <span className="hidden lg:inline">
            <LanguageSwitch
              label="双语"
              title="中英对照"
              onClick={switchLanguage}
            />
          </span>
        </>
      ) : (
        <LanguageSwitch label="中" title="切换到中文" onClick={switchLanguage} />
      )}
    </div>
  ) : undefined;

  if (isChinese) {
    return (
      <div className="max-w-[45rem] mx-auto">
        <MarkdownContent
          html={active.html}
          audioSrc={active.audioSrc}
          artworks={active.artworks}
          link={link}
          author={author}
          filename={active.filename}
          titleExtra={switchButton}
        />
      </div>
    );
  }

  return (
    <div className="bilingual-layout">
      <div className="bilingual-mobile lg:hidden">
        <MarkdownContent
          html={active.html}
          audioSrc={active.audioSrc}
          artworks={active.artworks}
          link={link}
          author={author}
          filename={active.filename}
          titleExtra={switchButton}
        />
      </div>

      <div className="bilingual-desktop hidden lg:block">
        <MarkdownContent
          html=""
          audioSrc={audioSrc}
          artworks={artworks}
          hideContent
        />
        {switchButton}
        <div className="bilingual-rows">
          {rows.map((row, index) => (
            <div className="bilingual-row" key={index}>
              <div
                className="prose bilingual-cell"
                lang="en"
                dangerouslySetInnerHTML={{ __html: row.original?.html ?? "" }}
              />
              <div
                className="prose bilingual-cell"
                lang="zh-Hans"
                dangerouslySetInnerHTML={{
                  __html: row.translation?.html ?? "",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
