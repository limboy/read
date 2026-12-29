import { useState, useEffect, type ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MarkdownContent } from "./MarkdownContent";
import { BilingualMarkdownContent } from "./BilingualMarkdownContent";
import type { FileContent } from "@/lib/content";
import { cn } from "@/lib/utils";

interface FileTabsProps {
  files: FileContent[];
  className?: string;
  centered?: boolean;
  sidebarToggle?: ReactNode;
  headerRight?: ReactNode;
  activeFile?: string;
  onFileChange?: (filename: string) => void;
  preferredLang?: "en" | "zh";
  link?: string;
  author?: string;
}

export function FileTabs({
  files,
  className,
  centered,
  sidebarToggle,
  headerRight,
  activeFile,
  onFileChange,
  preferredLang = "en",
  link,
  author,
}: FileTabsProps) {
  const [internalActive, setInternalActive] = useState(
    files[0]?.filename ?? "",
  );
  const [parallel, setParallel] = useState(true);

  const hasEn = files.some((f) => f.filename.toLowerCase() === "en.md");
  const hasZh = files.some((f) => f.filename.toLowerCase() === "zh.md");
  const isBilingual = hasEn && hasZh;

  const otherFiles = files.filter((f) => {
    const n = f.filename.toLowerCase();
    return n !== "en.md" && n !== "zh.md";
  });

  const isBilingualOnly = isBilingual && otherFiles.length === 0;

  const displayFiles = isBilingualOnly
    ? files // Show en.md and zh.md as tabs
    : isBilingual
      ? otherFiles
      : files;

  useEffect(() => {
    if (activeFile === undefined) {
      setInternalActive(files[0]?.filename ?? "");
    }
  }, [files, activeFile]);

  const active =
    activeFile !== undefined && activeFile !== "" ? activeFile : internalActive;

  const handleValueChange = (v: string) => {
    if (onFileChange) {
      onFileChange(v);
    } else {
      setInternalActive(v);
    }
  };

  if (files.length === 0) return null;

  const originalFile = files.find(
    (file) => file.filename.toLowerCase() === "en.md",
  );
  const translationFile = files.find(
    (file) => file.filename.toLowerCase() === "zh.md",
  );

  if (isBilingualOnly && originalFile && translationFile) {
    return (
      <div className={className}>
        {(sidebarToggle || headerRight) && (
          <div className="lg:hidden sticky top-0 z-10 flex items-center justify-between px-4 h-11 border-b border-border bg-background">
            <div className="flex items-center gap-2">{sidebarToggle}</div>
            {headerRight && <div className="flex items-center gap-2">{headerRight}</div>}
          </div>
        )}
        <div className={centered ? "" : "p-8"}>
          <div className={centered ? "" : "max-w-6xl mx-auto"}>
            <BilingualMarkdownContent
              original={originalFile}
              translation={translationFile}
              language={active === translationFile.filename ? "zh" : "en"}
              parallel={parallel}
              onViewChange={(view) => {
                setParallel(view === "parallel");
                if (view === "en") handleValueChange(originalFile.filename);
                if (view === "zh") handleValueChange(translationFile.filename);
              }}
              link={link}
              author={author}
            />
          </div>
        </div>
      </div>
    );
  }

  const hasTabs = displayFiles.length > 0;
  const showBarOnDesktop = hasTabs || !!headerRight;

  const ListContainer = hasTabs ? TabsList : "div";

  return (
    <Tabs
      value={active}
      onValueChange={handleValueChange}
      className={className}
    >
      {(
        /* @ts-ignore */
        <ListContainer
          {...(hasTabs ? { variant: "line" } : {})}
          className={cn(
            "w-full flex justify-start items-center gap-0 rounded-none z-10 h-11 bg-background sticky top-0 border-b border-border",
            !hasTabs && "mb-2",
            centered ? "px-0 mb-4" : "pl-4 pr-0",
            !showBarOnDesktop && "md:hidden",
          )}
        >
          {sidebarToggle && (
            <div className="flex items-center mr-1">{sidebarToggle}</div>
          )}
          {hasTabs &&
            displayFiles.map((file) => (
              <TabsTrigger
                key={file.filename}
                value={file.filename}
                className="rounded-none px-3 py-3 text-sm text-muted-foreground data-active:text-foreground"
              >
                {isBilingualOnly
                  ? file.filename.toLowerCase() === "en.md"
                    ? "English"
                    : "中文"
                  : preferredLang === "zh" && file.title_zh
                    ? file.title_zh
                    : file.title}
              </TabsTrigger>
            ))}
          {headerRight && (
            <div className="ml-auto flex items-center pr-4">{headerRight}</div>
          )}
        </ListContainer>
      )}
      {files.map((file) => {
        return (
          <TabsContent
            key={file.filename}
            value={file.filename}
            className={centered ? "pt-0" : "p-8"}
          >
            <div className={centered ? "" : "max-w-3xl"}>
              <MarkdownContent
                html={file.html}
                audioSrc={file.audioSrc}
                artworks={file.artworks}
                link={link}
                author={author}
                filename={file.filename}
              />
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
