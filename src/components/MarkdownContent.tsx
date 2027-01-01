import { useEffect, useRef, useState } from "react";
import type { Mounted } from "pele";
import type { ArtworkImage } from "@/lib/content";
import { getDomain } from "@/lib/domain";
import { contentLang, langTag } from "@/lib/lang";
import { TableOfContents, type Heading } from "./TableOfContents";

export function MarkdownContent({
  html,
  audioSrc,
  artworks,
  link,
  showToc = false,
  author,
  filename,
  hideContent = false,
}: {
  html: string;
  audioSrc?: string;
  artworks?: ArtworkImage[];
  link?: string;
  showToc?: boolean;
  author?: string;
  filename?: string;
  hideContent?: boolean;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const artworksRef = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<Heading[]>([]);

  useEffect(() => {
    if (!showToc || !contentRef.current) return;
    const els = contentRef.current.querySelectorAll<HTMLElement>(
      "h2[id], h3[id]",
    );
    setHeadings(
      Array.from(els).map((el) => ({
        level: el.tagName === "H2" ? 2 : 3,
        text: el.textContent?.trim() ?? "",
        id: el.id,
      })),
    );
  }, [html, showToc]);

  useEffect(() => {
    if (!html.includes('data-language="mermaid"')) return;

    let cancelled = false;
    const diagrams: Mounted[] = [];

    const renderDiagrams = async () => {
      const { detectType, load, mount } = await import("pele/lazy");

      const blocks =
        contentRef.current?.querySelectorAll<HTMLElement>(
          'pre[data-language="mermaid"]',
        ) ?? [];

      for (const block of blocks) {
        const source = block.textContent ?? "";
        if (!source.trim()) continue;

        try {
          await load(detectType(source));
        } catch (err) {
          console.error("Could not load the diagram renderer", err);
          continue;
        }
        if (cancelled) return;

        // Mounting measures the container, so it has to be in the page first.
        const container = document.createElement("div");
        container.className = "diagram";
        block.before(container);
        const diagram = mount(container, source);

        // Leave the source readable when it can't be drawn.
        if (diagram.error) {
          console.error("Could not draw the diagram", diagram.error);
          diagram.destroy();
          container.remove();
          continue;
        }
        block.remove();
        diagrams.push(diagram);
      }
    };

    renderDiagrams().catch((err) =>
      console.error("Could not load the diagram renderer", err),
    );

    return () => {
      cancelled = true;
      diagrams.forEach((diagram) => diagram.destroy());
    };
  }, [html]);

  // Only now, as the element changes the markup that React expects to find.
  useEffect(() => {
    if (!html.includes("<lite-youtube")) return;
    import("@justinribeiro/lite-youtube").catch((err) =>
      console.error("Could not load the video player", err),
    );
  }, [html]);

  useEffect(() => {
    if (!artworksRef.current || !artworks || artworks.length === 0) return;

    let lightbox: { init: () => void; destroy: () => void } | null = null;
    let cancelled = false;

    const initLightbox = async () => {
      const { default: PhotoSwipeLightbox } = await import("photoswipe/lightbox");
      if (cancelled || !artworksRef.current) return;

      const dimensionPromises = artworks.map(async (artwork, index) => {
        const image = new window.Image();
        image.src = artwork.fullSrc;

        return new Promise<void>((resolve) => {
          image.onload = () => {
            const anchor = artworksRef.current?.querySelector(
              `a[data-index="${index}"]`
            ) as HTMLAnchorElement | null;
            if (anchor) {
              anchor.dataset.pswpWidth = image.width.toString();
              anchor.dataset.pswpHeight = image.height.toString();
            }
            resolve();
          };
          image.onerror = () => resolve();
        });
      });

      await Promise.all(dimensionPromises);
      if (cancelled || !artworksRef.current) return;

      lightbox = new PhotoSwipeLightbox({
        gallery: artworksRef.current,
        children: "a",
        showHideAnimationType: "zoom",
        showAnimationDuration: 200,
        pswpModule: () => import("photoswipe"),
      });
      lightbox.init();
    };

    void initLightbox();

    return () => {
      cancelled = true;
      if (lightbox) {
        lightbox.destroy();
      }
    };
  }, [artworks]);

  const processedHtml = prepareMarkdownHtml(html, {
    link,
    author,
    filename,
  });

  return (
    <div className="">
      {showToc && <TableOfContents headings={headings} />}
      {audioSrc && (
        <audio
          controls
          src={audioSrc}
          className="w-full h-12 mb-4"
          preload="metadata"
        />
      )}
      {artworks && artworks.length > 0 && (
        <section className="mb-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            Artworks ({artworks.length})
          </h3>
          <div
            ref={artworksRef}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
          >
            {artworks.map((artwork, index) => (
              <a
                key={artwork.id}
                data-index={index}
                data-cropped="true"
                href={artwork.fullSrc}
                className="group block rounded-md border border-border overflow-hidden bg-muted/20"
                title={`Illustration ${artwork.id}`}
              >
                <img
                  src={artwork.thumbnailSrc}
                  alt={`Illustration ${artwork.id}`}
                  loading="lazy"
                  className="w-full aspect-4/3 object-cover transition-transform duration-150 group-hover:scale-[1.02]"
                />
                <div className="px-2 py-1 text-xs text-muted-foreground">
                  Ill. {artwork.id}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
      {!hideContent && (
        <div
          ref={contentRef}
          className="prose"
          lang={langTag(contentLang(filename, html))}
          dangerouslySetInnerHTML={{ __html: processedHtml }}
        />
      )}
    </div>
  );
}

export function prepareMarkdownHtml(
  html: string,
  {
    link,
    author,
    filename,
    idPrefix,
  }: {
    link?: string;
    author?: string;
    filename?: string;
    idPrefix?: string;
  } = {},
) {
  const isZh = contentLang(filename, html) === "zh";
  let processedHtml = html;

  if (isZh) {
    processedHtml = processedHtml.replace(
      /(<h2[^>]*id="footnote-label"[^>]*>)Footnotes(<\/h2>)/,
      "$1注释$2",
    );
  }

  // Keep the return arrow on the same line as the end of its note.
  processedHtml = processedHtml.replace(
    / (<a [^>]*data-footnote-backref)/g,
    "&nbsp;$1",
  );

  const byline: string[] = [];
  if (author) {
    byline.push(`<span>${isZh ? "作者：" : "By "}${escapeHtml(author)}</span>`);
  }
  const domain = getDomain(link);
  if (link && domain) {
    const source = `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(domain)}</a>`;
    byline.push(`<span>${isZh ? "原文：" : "Originally on "}${source}</span>`);
  }
  if (byline.length > 0) {
    const bylineHtml = `<div class="byline">${byline.join("")}</div>`;
    processedHtml = processedHtml.includes("</h1>")
      ? processedHtml.replace("</h1>", () => `</h1>${bylineHtml}`)
      : bylineHtml + processedHtml;
  }

  if (idPrefix) {
    processedHtml = processedHtml
      .replace(/\sid="([^"]+)"/g, ` id="${idPrefix}$1"`)
      .replace(/href="#([^"]+)"/g, `href="#${idPrefix}$1"`);
  }

  return processedHtml;
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
