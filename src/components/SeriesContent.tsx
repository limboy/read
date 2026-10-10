import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { MarkdownContent } from "./MarkdownContent";
import { BilingualMarkdownContent } from "./BilingualMarkdownContent";
import { FileTabs } from "./FileTabs";
import {
  SubdirSidebar,
  SubdirDrawer,
  SidebarToggleIcon,
} from "./SubdirSidebar";
import type { Series, FileContent, SubdirContent } from "@/lib/content";
import { cn } from "@/lib/utils";

interface SeriesContentProps {
  series: Series;
  initialPath?: string;
}

const SIDEBAR_MIN_WIDTH = 200;
const SIDEBAR_MAX_WIDTH = 400;
const SIDEBAR_DEFAULT_WIDTH = 256;
const SIDEBAR_WIDTH_KEY = "read-sidebar-width";

function clampSidebarWidth(width: number): number {
  return Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, width));
}

export function SeriesContent({ series, initialPath }: SeriesContentProps) {
  if (series.type === "single") {
    if (!series.content)
      return (
        <div className="p-8 text-center text-muted-foreground">
          No content found.
        </div>
      );

    return (
      <div className="pt-4">
        <MarkdownContent
          html={series.content.html}
          audioSrc={series.content.audioSrc}
          artworks={series.content.artworks}
          link={series.link}
          author={series.author}
          filename={series.content.filename}
          showToc
        />
      </div>
    );
  }

  if (series.type === "multi") {
    return <MultiLayout series={series} initialPath={initialPath} />;
  }

  return <SubdirsLayout series={series} initialPath={initialPath} />;
}

function ExternalLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
      title="Original Article"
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
      >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    </a>
  );
}

function LanguageSwitcher({
  preferredLang,
  onLangChange,
}: {
  preferredLang: "en" | "zh";
  onLangChange: (lang: "en" | "zh") => void;
}) {
  return (
    <div
      className="flex items-center p-0.5 rounded-lg bg-muted/50 border border-border/40"
      style={{ height: "28px" }}
    >
      <button
        onClick={() => onLangChange("en")}
        style={{ fontSize: "10px", height: "22px", lineHeight: "22px" }}
        className={cn(
          "px-2 rounded-md",
          preferredLang === "en"
            ? "bg-background text-foreground shadow-sm font-medium"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        EN
      </button>
      <button
        onClick={() => onLangChange("zh")}
        style={{ fontSize: "10px", height: "22px", lineHeight: "22px" }}
        className={cn(
          "px-2 rounded-md",
          preferredLang === "zh"
            ? "bg-background text-foreground shadow-sm font-medium"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        中
      </button>
    </div>
  );
}

function MultiLayout({
  series,
  initialPath,
}: {
  series: Extract<Series, { type: "multi" }>;
  initialPath?: string;
}) {
  const isBilingual = series.isBilingual;

  let defaultFile = series.files[0]?.filename;
  if (initialPath) {
    const found = series.files.find(
      (f) => f.filename.replace(/\.md$/, "") === initialPath,
    );
    if (found) defaultFile = found.filename;
  }

  const [activeFile, setActiveFile] = useState(defaultFile);
  const [preferredLang, setPreferredLang] = useState<"en" | "zh">(() => {
    if (activeFile === "zh.md") return "zh";
    return "en";
  });
  const scrollPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    const displayTitle =
      preferredLang === "zh" && series.title_zh
        ? series.title_zh
        : series.title;
    if (displayTitle) {
      document.title = displayTitle;
      document.documentElement.lang = preferredLang;
    }
  }, [preferredLang, series.title, series.title_zh]);

  const handleTabChange = (filename: string, shouldScroll = true) => {
    if (filename === activeFile) return;

    // Save current scroll position for the current tab
    if (activeFile) {
      scrollPositions.current[activeFile] = window.scrollY;
    }
    setActiveFile(filename);
    if (filename === "en.md") setPreferredLang("en");
    else if (filename === "zh.md") setPreferredLang("zh");

    const newPath = `/${series.slug}/${filename.replace(/\.md$/, "")}`;
    window.history.pushState({ file: filename }, "", newPath);

    if (shouldScroll) {
      const saved = scrollPositions.current[filename];
      requestAnimationFrame(() => window.scrollTo(0, saved ?? 0));
    }
  };

  const handleLangChange = (lang: "en" | "zh") => {
    setPreferredLang(lang);
    const target = series.files.find((f) => f.filename === `${lang}.md`);
    if (target) handleTabChange(target.filename);
  };

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      if (e.state?.file) {
        // Save current scroll before switching
        if (activeFile) {
          scrollPositions.current[activeFile] = window.scrollY;
        }
        setActiveFile(e.state.file);
        if (e.state.file === "en.md") setPreferredLang("en");
        else if (e.state.file === "zh.md") setPreferredLang("zh");
        const saved = scrollPositions.current[e.state.file];
        requestAnimationFrame(() => window.scrollTo(0, saved ?? 0));
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [activeFile]);

  const otherFilesCount = series.files.filter((f) => {
    const n = f.filename.toLowerCase();
    return n !== "en.md" && n !== "zh.md";
  }).length;
  const isBilingualOnly = isBilingual && otherFilesCount === 0;
  const isLanguageOnlyRoute = ["en", "zh"].includes(
    initialPath?.toLowerCase() ?? "",
  );

  useEffect(() => {
    if (!isBilingualOnly || isLanguageOnlyRoute) return;

    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const redirectIfSmall = () => {
      const currentPath = window.location.pathname.replace(/\/+$/, "");
      const rootPath = `/${series.slug}`;
      if (mediaQuery.matches && currentPath === rootPath) {
        window.location.replace(`${rootPath}/zh`);
      }
    };

    redirectIfSmall();
    mediaQuery.addEventListener("change", redirectIfSmall);
    return () => mediaQuery.removeEventListener("change", redirectIfSmall);
  }, [isBilingualOnly, isLanguageOnlyRoute, series.slug]);

  const activeFileContent = series.files.find((f) => f.filename === activeFile);
  const originalFile = series.files.find(
    (f) => f.filename.toLowerCase() === "en.md",
  );
  const translationFile = series.files.find(
    (f) => f.filename.toLowerCase() === "zh.md",
  );

  if (
    isBilingualOnly &&
    activeFileContent &&
    originalFile &&
    translationFile
  ) {
    if (isLanguageOnlyRoute) {
      return (
        <div className="pt-5">
          <MarkdownContent
            html={activeFileContent.html}
            audioSrc={activeFileContent.audioSrc}
            artworks={activeFileContent.artworks}
            link={series.link}
            author={series.author}
            filename={activeFileContent.filename}
          />
        </div>
      );
    }

    return (
      <div className="pt-5">
        <BilingualMarkdownContent
          original={originalFile}
          translation={translationFile}
          activeFilename={activeFileContent.filename}
          onLanguageChange={(filename) => handleTabChange(filename, false)}
          link={series.link}
          author={series.author}
        />
      </div>
    );
  }
  return (
    <FileTabs
      files={series.files}
      centered
      activeFile={activeFile}
      onFileChange={handleTabChange}
      link={series.link}
      author={series.author}
      headerRight={
        !isBilingualOnly ? (
          <div className="flex items-center gap-2">
            {series.link && <ExternalLink href={series.link} />}
            {isBilingual && (
              <LanguageSwitcher
                preferredLang={preferredLang}
                onLangChange={handleLangChange}
              />
            )}
          </div>
        ) : null
      }
      preferredLang={preferredLang}
    />
  );
}

function SubdirsLayout({
  series,
  initialPath,
}: {
  series: Extract<Series, { type: "subdirs" }>;
  initialPath?: string;
}) {
  let defaultSubdir =
    series.subdirs.find((s) => s.files.length > 0)?.name ??
    series.subdirs[0]?.name ??
    "";
  let defaultFile: string | undefined = undefined;

  if (initialPath) {
    const matchedSubdir = [...series.subdirs]
      .sort((a, b) => b.name.length - a.name.length)
      .find(
        (s) => initialPath === s.name || initialPath.startsWith(`${s.name}/`),
      );

    if (matchedSubdir) {
      defaultSubdir = matchedSubdir.name;
      const remainingPath = initialPath
        .slice(matchedSubdir.name.length)
        .replace(/^\/+/, "");
      if (remainingPath) {
        const candidate = `${remainingPath}.md`;
        if (matchedSubdir.files.some((f) => f.filename === candidate)) {
          defaultFile = candidate;
        }
      }
    }
  }

  const [activeSubdir, setActiveSubdir] = useState(defaultSubdir);
  const [activeFile, setActiveFile] = useState<string | undefined>(defaultFile);
  const [preferredLang, setPreferredLang] = useState<"en" | "zh">(() => {
    if (defaultFile === "zh.md" || initialPath === "zh" || initialPath?.endsWith("/zh")) return "zh";
    return "en";
  });

  const [loadedSubdirs, setLoadedSubdirs] = useState<
    Record<string, SubdirContent>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const scrollPositions = useRef<Record<string, number>>({});
  const [sidebarWidth, setSidebarWidth] = useState(SIDEBAR_DEFAULT_WIDTH);

  useEffect(() => {
    const displayTitle =
      preferredLang === "zh" && series.title_zh
        ? series.title_zh
        : series.title;
    if (displayTitle) {
      document.title = displayTitle;
      document.documentElement.lang = preferredLang;
    }
  }, [preferredLang, series.title, series.title_zh]);

  useEffect(() => {
    const saved = localStorage.getItem(SIDEBAR_WIDTH_KEY);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed)) {
        const width = clampSidebarWidth(parsed);
        setSidebarWidth(width);
        document.documentElement.style.setProperty(
          "--sidebar-width",
          width + "px",
        );
      }
    }
  }, []);

  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const resizeState = useRef<{ startX: number; startWidth: number } | null>(
    null,
  );

  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentSubdir = useMemo(() => {
    if (loadedSubdirs[activeSubdir]) return loadedSubdirs[activeSubdir];
    return series.subdirs.find((s) => s.name === activeSubdir);
  }, [activeSubdir, loadedSubdirs, series.subdirs]);

  const subdirItems = series.subdirs.map((s) => ({
    name: s.name,
    title: s.title,
    title_zh: s.title_zh,
  }));
  const isIndexOnlyView =
    currentSubdir?.files.length === 1 &&
    currentSubdir.files[0].filename === "index.md";

  const getScrollKey = (subdir: string, file?: string) =>
    file ? `${subdir}/${file}` : subdir;

  const navigateTo = useCallback(
    (newSubdir: string, newFile: string | undefined, url: string) => {
      // Save current scroll position
      const currentKey = getScrollKey(activeSubdir, activeFile);
      scrollPositions.current[currentKey] = window.scrollY;

      setActiveSubdir(newSubdir);
      setActiveFile(newFile);

      if (newFile === "en.md") setPreferredLang("en");
      else if (newFile === "zh.md") setPreferredLang("zh");

      window.history.pushState({ subdir: newSubdir, file: newFile }, "", url);

      // Restore saved position or scroll to top
      const newKey = getScrollKey(newSubdir, newFile);
      const saved = scrollPositions.current[newKey];
      requestAnimationFrame(() => window.scrollTo(0, saved ?? 0));
    },
    [activeSubdir, activeFile],
  );

  const handleSubdirChange = async (name: string) => {
    let targetSubdir =
      loadedSubdirs[name] || series.subdirs.find((s) => s.name === name);
    const isMissingContent =
      targetSubdir &&
      targetSubdir.files.length > 0 &&
      targetSubdir.files.every((f: FileContent) => !f.html);
    if (!targetSubdir || targetSubdir.files.length === 0 || isMissingContent) {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/${series.slug}/${name}.json`);
        if (!response.ok) throw new Error("Failed to fetch subdir data");
        const data = await response.json();
        setLoadedSubdirs((prev) => ({ ...prev, [name]: data }));
        targetSubdir = data;
      } catch (error) {
        console.error(error);
        window.location.href = `/${series.slug}/${name}`;
        return;
      } finally {
        setIsLoading(false);
      }
    }

    const files = targetSubdir?.files || [];
    let nextFile = files[0]?.filename;

    const hasEn = files.some(
      (f: FileContent) => f.filename.toLowerCase() === "en.md",
    );
    const hasZh = files.some(
      (f: FileContent) => f.filename.toLowerCase() === "zh.md",
    );
    const isBilingualSub = hasEn && hasZh;

    if (isBilingualSub) {
      const langFile = files.find(
        (f: FileContent) => f.filename.toLowerCase() === `${preferredLang}.md`,
      );
      if (langFile) nextFile = langFile.filename;
    }

    if (files.length === 1 && nextFile === "index.md") {
      navigateTo(name, nextFile, `/${series.slug}/${name}`);
    } else if (nextFile) {
      navigateTo(
        name,
        nextFile,
        `/${series.slug}/${name}/${nextFile.replace(/\.md$/, "")}`,
      );
    } else {
      navigateTo(name, nextFile, `/${series.slug}/${name}`);
    }
  };

  const handleFileChange = (filename: string) => {
    navigateTo(
      activeSubdir,
      filename,
      `/${series.slug}/${activeSubdir}/${filename.replace(/\.md$/, "")}`,
    );
  };

  const handleLangChange = (lang: "en" | "zh") => {
    setPreferredLang(lang);
    const files = currentSubdir?.files || [];
    const targetFile = files.find(
      (f: FileContent) => f.filename === `${lang}.md`,
    );
    if (targetFile) {
      handleFileChange(targetFile.filename);
    }
  };

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      // Save current scroll before switching
      const currentKey = getScrollKey(activeSubdir, activeFile);
      scrollPositions.current[currentKey] = window.scrollY;

      if (e.state?.subdir) {
        setActiveSubdir(e.state.subdir);
      }
      if (e.state?.file !== undefined) {
        setActiveFile(e.state.file);
        if (e.state.file === "en.md") setPreferredLang("en");
        else if (e.state.file === "zh.md") setPreferredLang("zh");
      }
      const newKey = getScrollKey(
        e.state?.subdir ?? activeSubdir,
        e.state?.file ?? activeFile,
      );
      const saved = scrollPositions.current[newKey];
      requestAnimationFrame(() => window.scrollTo(0, saved ?? 0));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [activeSubdir, activeFile]);

  useEffect(() => {
    if (
      !activeFile &&
      currentSubdir &&
      currentSubdir.files.length > 0 &&
      !isLoading
    ) {
      const files = currentSubdir.files;
      let nextFile = files[0].filename;

      const hasEn = files.some(
        (f: FileContent) => f.filename.toLowerCase() === "en.md",
      );
      const hasZh = files.some(
        (f: FileContent) => f.filename.toLowerCase() === "zh.md",
      );
      const isBilingualSub = hasEn && hasZh;

      if (isBilingualSub) {
        const langFile = files.find(
          (f: FileContent) =>
            f.filename.toLowerCase() === `${preferredLang}.md`,
        );
        if (langFile) nextFile = langFile.filename;
      }

      const url =
        files.length === 1 && nextFile === "index.md"
          ? `/${series.slug}/${activeSubdir}`
          : `/${series.slug}/${activeSubdir}/${nextFile.replace(/\.md$/, "")}`;

      setActiveFile(nextFile);
      window.history.replaceState(
        { subdir: activeSubdir, file: nextFile },
        "",
        url,
      );
    }
  }, [
    activeSubdir,
    activeFile,
    currentSubdir,
    isLoading,
    series.slug,
    preferredLang,
  ]);

  useEffect(() => {
    const checkAndFetch = async () => {
      const found = series.subdirs.find((s) => s.name === activeSubdir);
      const isMissingContent =
        found &&
        found.files.length > 0 &&
        found.files.every((f: FileContent) => !f.html);
      if (
        found &&
        (found.files.length === 0 || isMissingContent) &&
        !loadedSubdirs[activeSubdir]
      ) {
        setIsLoading(true);
        try {
          const response = await fetch(
            `/api/${series.slug}/${activeSubdir}.json`,
          );
          if (response.ok) {
            const data = await response.json();
            setLoadedSubdirs((prev) => ({ ...prev, [activeSubdir]: data }));
          }
        } catch (e) {
          console.error(e);
        } finally {
          setIsLoading(false);
        }
      }
    };
    checkAndFetch();
  }, [activeSubdir, series.slug, series.subdirs, loadedSubdirs]);

  useEffect(() => {
    if (!isResizingSidebar) return;

    const handleMouseMove = (event: MouseEvent) => {
      if (!resizeState.current) return;
      const deltaX = event.clientX - resizeState.current.startX;
      const nextWidth = clampSidebarWidth(
        resizeState.current.startWidth + deltaX,
      );
      setSidebarWidth(nextWidth);
      localStorage.setItem(SIDEBAR_WIDTH_KEY, nextWidth.toString());
      document.documentElement.style.setProperty(
        "--sidebar-width",
        nextWidth + "px",
      );
    };

    const handleMouseUp = () => {
      setIsResizingSidebar(false);
      resizeState.current = null;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizingSidebar]);

  const startSidebarResize = (event: ReactMouseEvent<HTMLDivElement>) => {
    resizeState.current = { startX: event.clientX, startWidth: sidebarWidth };
    setIsResizingSidebar(true);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";
  };

  const drawerToggle = (
    <div className="md:hidden">
      <button
        onClick={() => setDrawerOpen(true)}
        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        aria-label="Open menu"
      >
        <SidebarToggleIcon className="size-4" />
      </button>
    </div>
  );

  const otherFilesCount =
    currentSubdir?.files.filter((f: FileContent) => {
      const n = f.filename.toLowerCase();
      return n !== "en.md" && n !== "zh.md";
    }).length ?? 0;
  const hasCurrentEnglish = currentSubdir?.files.some(
    (f: FileContent) => f.filename.toLowerCase() === "en.md",
  );
  const hasCurrentChinese = currentSubdir?.files.some(
    (f: FileContent) => f.filename.toLowerCase() === "zh.md",
  );
  const isCurrentBilingual = hasCurrentEnglish && hasCurrentChinese;
  const isBilingualOnly = isCurrentBilingual && otherFilesCount === 0;

  const langSwitcher = isCurrentBilingual ? (
    <LanguageSwitcher
      preferredLang={preferredLang}
      onLangChange={handleLangChange}
    />
  ) : null;
  const externalLink = currentSubdir?.link ? (
    <ExternalLink href={currentSubdir.link} />
  ) : null;
  const headerRight =
    langSwitcher || externalLink ? (
      <div className="flex items-center gap-2">
        {externalLink}
        {langSwitcher}
      </div>
    ) : null;
  const sidebarHeaderExtra = isBilingualOnly ? externalLink : headerRight;

  return (
    <div className="flex min-h-screen">
      <SubdirSidebar
        title={series.title}
        title_zh={series.title_zh}
        subdirs={subdirItems}
        active={activeSubdir}
        onSelect={handleSubdirChange}
        width={sidebarWidth}
        headerExtra={sidebarHeaderExtra}
        preferredLang={preferredLang}
      />
      <div
        className="hidden md:flex md:flex-col md:sticky md:top-0 md:h-screen w-1 shrink-0 cursor-col-resize hover:bg-border/80 transition-colors"
        role="separator"
        aria-label="Resize sidebar"
        aria-orientation="vertical"
        aria-valuemin={SIDEBAR_MIN_WIDTH}
        aria-valuemax={SIDEBAR_MAX_WIDTH}
        aria-valuenow={sidebarWidth}
        onMouseDown={startSidebarResize}
      >
        <div className="h-11 border-b border-border" />
        <div className="flex-1" />
      </div>
      <SubdirDrawer
        title={series.title}
        title_zh={series.title_zh}
        subdirs={subdirItems}
        active={activeSubdir}
        onSelect={handleSubdirChange}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        headerExtra={langSwitcher}
        preferredLang={preferredLang}
      />
      <div className="min-w-0 flex-1">
        {isLoading && (!currentSubdir || currentSubdir.files.length === 0) ? (
          <div className="flex items-center justify-center h-screen">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : isIndexOnlyView ? (
          <>
            <div className="md:hidden sticky top-0 z-10 flex items-center justify-between px-4 h-11 border-b border-border bg-background">
              <div className="flex items-center gap-2">
                {drawerToggle}
                <span className="text-sm text-muted-foreground">Menu</span>
              </div>
              {headerRight}
            </div>
            <div className="py-8 px-8 max-w-2xl">
              <MarkdownContent
                html={currentSubdir.files[0].html}
                audioSrc={currentSubdir.files[0].audioSrc}
                artworks={currentSubdir.files[0].artworks}
              />
            </div>
          </>
        ) : currentSubdir ? (
          <FileTabs
            files={currentSubdir.files}
            sidebarToggle={drawerToggle}
            activeFile={activeFile}
            onFileChange={handleFileChange}
            preferredLang={preferredLang}
            headerRight={!isBilingualOnly ? headerRight : null}
            link={isBilingualOnly ? currentSubdir.link : undefined}
          />
        ) : null}
      </div>
    </div>
  );
}
