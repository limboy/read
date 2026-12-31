import { useLayoutEffect, useMemo, useRef } from "react";
import { pairBlocks, splitHtmlBlocks } from "@/lib/bilingual-align";
import type { FileContent } from "@/lib/content";
import { showDemos } from "@/lib/demos";
import type { Lang } from "@/lib/lang";
import { cn } from "@/lib/utils";
import { MarkdownContent, prepareMarkdownHtml } from "./MarkdownContent";

export type BilingualView = Lang | "parallel";

const VIEW_LABELS: Record<BilingualView, string> = {
  parallel: "双语",
  en: "English",
  zh: "中文",
};

function ViewSwitch({
  views,
  active,
  onChange,
  className,
}: {
  views: BilingualView[];
  active: BilingualView;
  onChange: (view: BilingualView) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "w-fit items-center gap-0.5 rounded-full border border-border p-0.5",
        className,
      )}
    >
      {views.map((view) => (
        <button
          key={view}
          type="button"
          lang={view === "en" ? "en" : "zh-Hans"}
          aria-pressed={view === active}
          onClick={() => view !== active && onChange(view)}
          className={cn(
            "relative h-7 rounded-full px-3.5 text-xs transition-colors after:absolute after:-inset-y-2 after:inset-x-0",
            view === active
              ? "bg-foreground font-medium text-background"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {VIEW_LABELS[view]}
        </button>
      ))}
    </div>
  );
}

/**
 * An article with its translation. Two columns need a large screen, so in the
 * parallel view smaller ones show `language` alone.
 */
export function BilingualMarkdownContent({
  original,
  translation,
  language,
  parallel,
  onViewChange,
  link,
  author,
  demos,
}: {
  original: FileContent;
  translation: FileContent;
  language: Lang;
  parallel: boolean;
  onViewChange: (view: BilingualView) => void;
  link?: string;
  author?: string;
  demos?: string;
}) {
  const active = language === "zh" ? translation : original;
  const rootRef = useRef<HTMLDivElement>(null);

  // Before painting, so that the demos never show up empty.
  useLayoutEffect(() => {
    if (!demos || !rootRef.current) return;
    return showDemos(rootRef.current, demos);
  }, [demos, active, parallel]);

  return (
    <div ref={rootRef}>
      <ViewSwitch
        views={["en", "zh"]}
        active={language}
        onChange={onViewChange}
        className="mb-6 flex lg:hidden"
      />
      <ViewSwitch
        views={["parallel", "en", "zh"]}
        active={parallel ? "parallel" : language}
        onChange={onViewChange}
        className="mx-auto mb-8 hidden lg:flex"
      />

      <div className={cn("mx-auto max-w-[45rem]", parallel && "lg:hidden")}>
        <MarkdownContent
          html={active.html}
          audioSrc={active.audioSrc}
          artworks={active.artworks}
          link={link}
          author={author}
          filename={active.filename}
        />
      </div>

      {parallel && (
        <div className="hidden lg:block">
          <ParallelContent
            original={original}
            translation={translation}
            link={link}
            author={author}
          />
        </div>
      )}
    </div>
  );
}

function ParallelContent({
  original,
  translation,
  link,
  author,
}: {
  original: FileContent;
  translation: FileContent;
  link?: string;
  author?: string;
}) {
  const rows = useMemo(() => {
    const blocksOf = (file: FileContent, idPrefix: string) =>
      splitHtmlBlocks(
        prepareMarkdownHtml(file.html, {
          link,
          author,
          filename: file.filename,
          idPrefix,
        }),
      );
    return pairBlocks(
      blocksOf(original, "bilingual-original-"),
      blocksOf(translation, "bilingual-translation-"),
    );
  }, [original, translation, link, author]);

  return (
    <>
      <MarkdownContent
        html=""
        audioSrc={original.audioSrc || translation.audioSrc}
        artworks={
          original.artworks?.length ? original.artworks : translation.artworks
        }
        hideContent
      />
      <div>
        {rows.map((row, index) =>
          row.demo ? (
            <div
              className="bilingual-row"
              data-demo-row
              key={index}
              dangerouslySetInnerHTML={{
                __html: row.original + row.translation,
              }}
            />
          ) : (
            <div
              className="bilingual-row"
              data-continues={row.continues}
              key={index}
            >
              <div
                className="prose bilingual-cell"
                lang="en"
                dangerouslySetInnerHTML={{ __html: row.original }}
              />
              <div
                className="prose bilingual-cell"
                lang="zh-Hans"
                dangerouslySetInnerHTML={{ __html: row.translation }}
              />
            </div>
          ),
        )}
      </div>
    </>
  );
}
