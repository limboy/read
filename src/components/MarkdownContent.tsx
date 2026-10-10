import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ArtworkImage } from "@/lib/content";
import { TableOfContents, type Heading } from "./TableOfContents";

export function MarkdownContent({
  html,
  audioSrc,
  artworks,
  link,
  titleExtra,
  showToc = false,
  author,
  filename,
  hideContent = false,
}: {
  html: string;
  audioSrc?: string;
  artworks?: ArtworkImage[];
  link?: string;
  titleExtra?: ReactNode;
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

    let isMounted = true;

    const renderMermaidBlocks = async () => {
      const mermaid = (window as any).mermaid;
      if (!mermaid || !isMounted) return;

      mermaid.initialize({ startOnLoad: false, theme: "default" });

      if (!contentRef.current) return;

      const elements = contentRef.current.querySelectorAll('pre[data-language="mermaid"]');

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i] as HTMLElement;

        // If already processed, skip
        if (el.dataset.mermaidProcessed) continue;
        el.dataset.mermaidProcessed = 'true';

        const id = `mermaid-${Date.now()}-${i}`;

        let graphDefinition = '';
        const lineElements = el.querySelectorAll('.line');
        if (lineElements.length > 0) {
          graphDefinition = Array.from(lineElements).map(l => l.textContent).join('\n');
        } else {
          graphDefinition = el.textContent || '';
        }

        if (!graphDefinition.trim()) continue;

        try {
          const { svg } = await mermaid.render(id, graphDefinition);

          if (!isMounted) return;

          const container = document.createElement('div');
          container.className = 'mermaid-rendered overflow-x-auto w-full my-6 flex justify-center';
          container.innerHTML = svg;
          if (el.parentNode) {
            el.parentNode.replaceChild(container, el);
          }
        } catch (err) {
          console.error('Mermaid rendering failed for block', err);
        }
      }
    };

    const initMermaid = () => {
      if ((window as any).mermaid) {
        renderMermaidBlocks();
        return;
      }

      const scriptId = 'mermaid-script';
      let script = document.getElementById(scriptId) as HTMLScriptElement;

      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js';
        document.head.appendChild(script);
      }

      script.addEventListener('load', renderMermaidBlocks);
    };

    const timerId = setTimeout(initMermaid, 100);

    return () => {
      isMounted = false;
      clearTimeout(timerId);
      const script = document.getElementById('mermaid-script');
      if (script) {
        script.removeEventListener('load', renderMermaidBlocks);
      }
    };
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
      {titleExtra && (
        <div className="not-prose">
          {titleExtra}
        </div>
      )}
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
        <div ref={contentRef} className="prose" dangerouslySetInnerHTML={{ __html: processedHtml }} />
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
  let processedHtml = link
    ? html.replace(
        /(<h1[^>]*>)([\s\S]*?)(<\/h1>)/,
        `$1<a href="${link}" target="_blank" rel="noopener noreferrer" class="no-underline hover:underline">$2</a>$3`,
      )
    : html;

  if (author) {
    const isZh = filename ? filename.toLowerCase() === "zh.md" : false;
    const authorLabel = isZh ? `作者：${author}` : `By ${author}`;
    const authorHtml = `<div class="text-sm text-muted-foreground mt-2 mb-6 font-normal">${authorLabel}</div>`;
    if (processedHtml.includes("</h1>")) {
      processedHtml = processedHtml.replace(/(<\/h1>)/, `$1${authorHtml}`);
    } else {
      processedHtml = authorHtml + processedHtml;
    }
  }

  if (idPrefix) {
    processedHtml = processedHtml
      .replace(/\sid="([^"]+)"/g, ` id="${idPrefix}$1"`)
      .replace(/href="#([^"]+)"/g, `href="#${idPrefix}$1"`);
  }

  return processedHtml;
}
