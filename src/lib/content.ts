import fs from "node:fs";
import path from "node:path";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkCjkFriendly from "remark-cjk-friendly";
import { rehypeHeadingBreaks } from "./rehype-heading-breaks";
import { remarkGithubAlerts } from "./remark-github-alerts";
import { remarkTweetCards } from "./remark-tweet-cards";
import { remarkYouTube } from "./remark-youtube";
import { visit } from "unist-util-visit";
import { getDomain } from "./domain";

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const PUBLIC_AUDIO_DIR = path.resolve(process.cwd(), "public/audio");
const PUBLIC_VINCENT_ILLUSTRATIONS_DIR = path.resolve(
  process.cwd(),
  "public/vg/illustrations"
);
const AUDIO_EXTENSIONS = [".mp3", ".m4a", ".wav", ".ogg"];
const ARTWORK_ID_REGEX = /(?:Ill\.?|图(?:Ill\.)?|插图)\s*\.?\s*(\d{1,4})\b/gi;


export type SeriesType = "single" | "multi" | "subdirs";

export interface FileContent {
  filename: string;
  title: string;
  title_zh?: string;
  html: string;
  audioSrc?: string;
  artworks?: ArtworkImage[];
}

export interface ArtworkImage {
  id: string;
  thumbnailSrc: string;
  fullSrc: string;
}

export interface SubdirContent {
  name: string;
  title: string;
  title_zh?: string;
  files: FileContent[];
  order?: number;
  link?: string;
}

export interface SingleSeries {
  type: "single";
  slug: string;
  title: string;
  title_zh?: string;
  summary?: string;
  summary_zh?: string;
  content: FileContent;
  isBilingual?: boolean;
  link?: string;
  author?: string;
}

export interface MultiSeries {
  type: "multi";
  slug: string;
  title: string;
  title_zh?: string;
  summary?: string;
  summary_zh?: string;
  files: FileContent[];
  isBilingual?: boolean;
  link?: string;
  author?: string;
  /** Public folder with the scripts of the article's interactive demos. */
  demos?: string;
  /** Set for articles whose colors only work on a black page. */
  theme?: "dark";
}

export interface SubdirsSeries {
  type: "subdirs";
  slug: string;
  title: string;
  title_zh?: string;
  summary?: string;
  summary_zh?: string;
  subdirs: SubdirContent[];
  isBilingual?: boolean;
  link?: string;
  author?: string;
}

export type Series = SingleSeries | MultiSeries | SubdirsSeries;
const _seriesCache = new Map<string, Promise<Series | undefined>>();

function getSeriesSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter(
      (d: any) =>
        d.isDirectory() && fs.existsSync(path.join(CONTENT_DIR, d.name, "content.json"))
    )
    .map((d: any) => d.name)
    .sort();
}

function readContentJson(dir: string): Record<string, any> {
  const jsonPath = path.join(dir, "content.json");
  if (fs.existsSync(jsonPath)) {
    try {
      const content = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
      return content;
    } catch (e) {
      console.error(`Error reading ${jsonPath}:`, e);
      return {};
    }
  }
  return {};
}

function categorize(seriesDir: string): SeriesType {
  if (!fs.existsSync(seriesDir)) return "single";
  const entries = fs.readdirSync(seriesDir, { withFileTypes: true });
  const hasSubdirs = entries.some(
    (e: any) =>
      e.isDirectory() && fs.existsSync(path.join(seriesDir, e.name, "content.json"))
  );
  if (hasSubdirs) return "subdirs";
  const mdFiles = entries.filter(
    (e: any) => e.isFile() && e.name.endsWith(".md")
  );
  return mdFiles.length <= 1 ? "single" : "multi";
}

let _processor: any = null;
let _illustrationFilenames: Set<string> | null = null;

function rehypeLazyLoadImages() {
  return (tree: any) => {
    visit(tree, "element", (node: any) => {
      if (node.tagName === "img") {
        node.properties = node.properties || {};
        node.properties.loading = "lazy";
      }
    });
  };
}

async function getMarkdownProcessor() {
  if (!_processor) {
    _processor = await createMarkdownProcessor({
      shikiConfig: {
        theme: "github-light",
      },
      remarkPlugins: [[remarkMath, { singleDollarTextMath: false }], remarkCjkFriendly, remarkGithubAlerts, remarkTweetCards, remarkYouTube],
      rehypePlugins: [rehypeKatex, rehypeLazyLoadImages, rehypeHeadingBreaks],
    });
  }
  return _processor;
}

function getIllustrationFilenames(): Set<string> {
  if (_illustrationFilenames) return _illustrationFilenames;

  if (!fs.existsSync(PUBLIC_VINCENT_ILLUSTRATIONS_DIR)) {
    _illustrationFilenames = new Set();
    return _illustrationFilenames;
  }

  _illustrationFilenames = new Set(
    fs
      .readdirSync(PUBLIC_VINCENT_ILLUSTRATIONS_DIR, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
  );

  return _illustrationFilenames;
}

function extractArtworkImages(rawMarkdown: string): ArtworkImage[] {
  const imageIds: string[] = [];
  const seenIds = new Set<string>();
  let match: RegExpExecArray | null;

  while ((match = ARTWORK_ID_REGEX.exec(rawMarkdown)) !== null) {
    const id = match[1];
    if (!seenIds.has(id)) {
      seenIds.add(id);
      imageIds.push(id);
    }
  }

  if (imageIds.length === 0) return [];

  const availableFiles = getIllustrationFilenames();
  const artworks: ArtworkImage[] = [];

  for (const id of imageIds) {
    const thumb = `${id}t.jpg`;
    const full = `${id}.jpg`;

    if (!availableFiles.has(thumb) && !availableFiles.has(full)) continue;

    artworks.push({
      id,
      thumbnailSrc: availableFiles.has(thumb)
        ? `/vg/illustrations/${thumb}`
        : `/vg/illustrations/${full}`,
      fullSrc: availableFiles.has(full)
        ? `/vg/illustrations/${full}`
        : `/vg/illustrations/${thumb}`,
    });
  }

  return artworks;
}

function findAndCopyAudio(dir: string, mdBasename: string, seriesSlug: string, subdir?: string): string | undefined {
  for (const ext of AUDIO_EXTENSIONS) {
    const audioFile = path.join(dir, mdBasename + ext);
    if (fs.existsSync(audioFile)) {
      const isDev = process.env.NODE_ENV === "development";
      if (isDev) {
        const destDir = subdir
          ? path.join(PUBLIC_AUDIO_DIR, seriesSlug, subdir)
          : path.join(PUBLIC_AUDIO_DIR, seriesSlug);
        fs.mkdirSync(destDir, { recursive: true });
        const destFile = path.join(destDir, mdBasename + ext);
        fs.copyFileSync(audioFile, destFile);
      }
      return subdir
        ? `/audio/${seriesSlug}/${subdir}/${mdBasename}${ext}`
        : `/audio/${seriesSlug}/${mdBasename}${ext}`;
    }
  }
  return undefined;
}

async function readFiles(dir: string, seriesSlug: string, subdir?: string, renderHtml = true): Promise<FileContent[]> {
  const meta = readContentJson(dir);
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e: any) => e.isFile() && e.name.endsWith(".md"))
    .sort((a: any, b: any) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  const files: FileContent[] = [];
  for (const entry of entries) {
    const mdPath = path.join(dir, entry.name);
    const raw = fs.readFileSync(mdPath, "utf-8");

    const basename = entry.name.replace(/\.md$/, "");
    let html = "";
    let artworks: ArtworkImage[] = [];
    let audioSrc: string | undefined = undefined;

    if (renderHtml) {
      const processor = await getMarkdownProcessor();
      const rendered = await processor.render(raw);
      let renderedHtml = rendered.code;

      // Rewrite relative URLs to absolute ones
      const prefix = subdir ? `/${seriesSlug}/${subdir}/` : `/${seriesSlug}/`;
      renderedHtml = renderedHtml.replace(
        /(<(?:img|a)\s+[^>]*(?:src|href)=")([^"]*)/g,
        (match, p1, p2) => {
          if (
            p2.startsWith("/") ||
            p2.includes("://") ||
            p2.startsWith("#") ||
            p2.startsWith("data:") ||
            p2.startsWith("mailto:") ||
            p2.startsWith("tel:")
          ) {
            return match;
          }
          const relPath = p2.startsWith("./") ? p2.slice(2) : p2;
          return p1 + prefix + relPath;
        }
      );

      html = renderedHtml;
      if (seriesSlug === "vincent-letters") {
        artworks = extractArtworkImages(raw);
      }
      audioSrc = findAndCopyAudio(dir, basename, seriesSlug, subdir);
    }

    let title = meta.i18n?.en?.title || meta[entry.name] || meta[basename] || meta.title;
    let title_zh = meta.i18n?.zh?.title || meta[`${entry.name}_zh`] || meta[`${basename}_zh`] || meta.title_zh;

    if (!title) title = entry.name === "en.md" ? "English" : entry.name === "zh.md" ? "中文" : entry.name;
    if (!title_zh) title_zh = entry.name === "en.md" ? "英文" : entry.name === "zh.md" ? "中文" : undefined;

    files.push({ filename: entry.name, title, title_zh, html, audioSrc, artworks });
  }

  // Sync titles for bilingual pairs (en.md and zh.md)
  const enFile = files.find(f => f.filename.toLowerCase() === "en.md");
  const zhFile = files.find(f => f.filename.toLowerCase() === "zh.md");
  if (enFile && zhFile) {
    if (zhFile.title_zh && zhFile.title_zh !== "中文") {
      enFile.title_zh = zhFile.title_zh;
    }
    if (enFile.title && enFile.title !== "English") {
      zhFile.title = enFile.title;
    }
  }

  return files;
}

export async function loadSeries(slug: string, activePath?: string): Promise<Series | undefined> {
  const seriesDir = path.join(CONTENT_DIR, slug);
  if (!fs.existsSync(seriesDir) || !fs.statSync(seriesDir).isDirectory()) {
    return undefined;
  }

  const isDev = process.env.NODE_ENV === "development";
  const cacheKey = activePath ? `${slug}:${activePath}` : slug;
  const cached = isDev ? null : _seriesCache.get(cacheKey);
  if (cached) return cached;

  if (activePath) {
    const activePromise = (async (): Promise<Series | undefined> => {
      const baseSeries = await loadSeries(slug);
      if (!baseSeries) return undefined;
      if (baseSeries.type !== "subdirs") return baseSeries;

      const matchedSubdir = [...baseSeries.subdirs]
        .sort((a, b) => b.name.length - a.name.length)
        .find((s) => activePath === s.name || activePath.startsWith(`${s.name}/`));

      if (!matchedSubdir) return baseSeries;

      const activeContent = await loadSubdir(slug, matchedSubdir.name);
      if (!activeContent) return baseSeries;

      return {
        ...baseSeries,
        subdirs: baseSeries.subdirs.map((s) =>
          s.name === matchedSubdir.name ? activeContent : s
        ),
      };
    })();

    if (!isDev) {
      _seriesCache.set(cacheKey, activePromise);
    }
    return activePromise;
  }

  console.log(`Loading series: ${slug} (activePath: ${activePath}, isDev: ${isDev})`);
  const seriesPromise = (async (): Promise<Series | undefined> => {
    const type = categorize(seriesDir);
    const seriesMeta = readContentJson(seriesDir);
    let seriesTitle = seriesMeta.i18n?.en?.title || seriesMeta.title || slug;
    let seriesTitleZh = seriesMeta.i18n?.zh?.title || seriesMeta.title_zh;
    const seriesSummary = seriesMeta.i18n?.en?.summary;
    const seriesSummaryZh = seriesMeta.i18n?.zh?.summary;
    const seriesLink = seriesMeta.link || seriesMeta.i18n?.link;

    if (type === "single") {
      const files = await readFiles(seriesDir, slug);
      const isBilingual = files.some(f => f.filename.toLowerCase() === "en.md") && files.some(f => f.filename.toLowerCase() === "zh.md");
      if (isBilingual) {
        seriesTitleZh = seriesTitleZh || files.find(f => f.filename.toLowerCase() === "zh.md")?.title_zh;
      }
      return {
        type: "single",
        slug,
        title: seriesTitle,
        title_zh: seriesTitleZh,
        summary: seriesSummary,
        summary_zh: seriesSummaryZh,
        content: files[0],
        isBilingual,
        link: seriesLink,
        author: seriesMeta.author,
      };
    }

    if (type === "multi") {
      const files = await readFiles(seriesDir, slug);
      const isBilingual = files.some(f => f.filename.toLowerCase() === "en.md") && files.some(f => f.filename.toLowerCase() === "zh.md");
      const otherFilesCount = files.filter(f => {
        const n = f.filename.toLowerCase();
        return n !== "en.md" && n !== "zh.md";
      }).length;
      const isBilingualOnly = isBilingual && otherFilesCount === 0;

      if (isBilingual) {
        const zhFile = files.find(f => f.filename.toLowerCase() === "zh.md");
        if (zhFile && zhFile.title_zh && zhFile.title_zh !== "中文") {
          seriesTitleZh = seriesTitleZh || zhFile.title_zh;
        }
      }
      return {
        type: "multi",
        slug,
        title: seriesTitle,
        title_zh: seriesTitleZh,
        summary: seriesSummary,
        summary_zh: seriesSummaryZh,
        files,
        isBilingual,
        link: seriesLink,
        author: isBilingualOnly ? seriesMeta.author : undefined,
        demos: isBilingualOnly ? seriesMeta.demos : undefined,
        theme: seriesMeta.theme,
      };
    }

    // subdirs (recursive)
    const subdirs: SubdirContent[] = [];

    const walkSubdirs = async (dir: string, relPath = ""): Promise<void> => {
      const entries = fs
        .readdirSync(dir, { withFileTypes: true })
        .filter(
          (e: any) =>
            e.isDirectory() &&
            fs.existsSync(path.join(dir, e.name, "content.json"))
        )
        .sort((a: any, b: any) =>
          a.name.localeCompare(b.name, undefined, { numeric: true })
        );

      for (const entry of entries) {
        const subdirPath = path.join(dir, entry.name);
        const subdirRelPath = relPath ? `${relPath}/${entry.name}` : entry.name;
        const subdirMeta = readContentJson(subdirPath);
        let title = subdirMeta.i18n?.en?.title || subdirMeta.title || subdirMeta[entry.name] || entry.name;
        let title_zh = subdirMeta.i18n?.zh?.title || subdirMeta.title_zh || subdirMeta[`${entry.name}_zh`];
        const subdirLink = subdirMeta.link || subdirMeta.i18n?.link;

        const shouldRender = activePath ? activePath === subdirRelPath : false;
        const files = await readFiles(subdirPath, slug, subdirRelPath, shouldRender);

        if (!title_zh || title_zh === "中文") {
          const zhFile = files.find(f => f.filename.toLowerCase() === "zh.md");
          if (zhFile && zhFile.title_zh && zhFile.title_zh !== "中文") {
            title_zh = zhFile.title_zh;
          }
        }

        const order = typeof subdirMeta.order === "number" ? subdirMeta.order : undefined;

        if (files.length > 0 || title || title_zh) {
          subdirs.push({ name: subdirRelPath, title, title_zh, files, order, link: subdirLink });
        }

        await walkSubdirs(subdirPath, subdirRelPath);
      }
    };

    await walkSubdirs(seriesDir);

    subdirs.sort((a, b) => {
      const orderA = a.order ?? 9999;
      const orderB = b.order ?? 9999;
      if (orderA !== orderB) return orderA - orderB;
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });

    const isBilingual = subdirs.some(s =>
      s.files.some(f => f.filename.toLowerCase() === "en.md") &&
      s.files.some(f => f.filename.toLowerCase() === "zh.md")
    );

    return {
      type: "subdirs",
      slug,
      title: seriesTitle,
      title_zh: seriesTitleZh,
      summary: seriesSummary,
      summary_zh: seriesSummaryZh,
      subdirs,
      isBilingual,
      link: seriesLink
    };
  })();

  _seriesCache.set(cacheKey, seriesPromise);
  return seriesPromise;
}

export async function loadSubdir(seriesSlug: string, subdirRelPath: string): Promise<SubdirContent | undefined> {
  const seriesDir = path.join(CONTENT_DIR, seriesSlug);
  const subdirPath = path.join(seriesDir, subdirRelPath);
  
  if (!fs.existsSync(subdirPath) || !fs.existsSync(path.join(subdirPath, "content.json"))) return undefined;

  const files = await readFiles(subdirPath, seriesSlug, subdirRelPath, true);
  const subdirMeta = readContentJson(subdirPath);
  
  let title = subdirMeta.i18n?.en?.title || subdirMeta.title || subdirMeta[path.basename(subdirPath)] || path.basename(subdirPath);
  let title_zh = subdirMeta.i18n?.zh?.title || subdirMeta.title_zh || subdirMeta[`${path.basename(subdirPath)}_zh`];

  if (!title_zh || title_zh === "中文") {
    const zhFile = files.find(f => f.filename.toLowerCase() === "zh.md");
    if (zhFile && zhFile.title_zh && zhFile.title_zh !== "中文") {
      title_zh = zhFile.title_zh;
    }
  }

  return {
    name: subdirRelPath,
    title,
    title_zh,
    files,
    order: subdirMeta.order,
    link: subdirMeta.link
  };
}

export function compactSeriesForPath(series: Series, initialPath?: string): Series {
  if (series.type !== "subdirs") return series;

  let activeSubdirName = series.subdirs.find(s => s.files.length > 0)?.name ?? series.subdirs[0]?.name ?? "";

  if (initialPath) {
    const matchedSubdir = [...series.subdirs]
      .sort((a, b) => b.name.length - a.name.length)
      .find((s) => initialPath === s.name || initialPath.startsWith(`${s.name}/`));

    if (matchedSubdir) {
      activeSubdirName = matchedSubdir.name;
    }
  }

  return {
    ...series,
    subdirs: series.subdirs.map((subdir) =>
      subdir.name === activeSubdirName ? subdir : { ...subdir, files: [] }
    ),
  };
}

export async function loadAllSeries(): Promise<Series[]> {
  const slugs = getSeriesSlugs();
  const series: Series[] = [];
  for (const slug of slugs) {
    const s = await loadSeries(slug);
    if (s) series.push(s);
  }
  return series;
}

export interface SeriesMeta {
  slug: string;
  title: string;
  title_zh?: string;
  summary?: string;
  summary_zh?: string;
  /** When the article was published, e.g. "2023-07-04", or "2023-07" when the day is unknown. */
  date?: string;
  /** When the article joined this list: a day, or a full UTC time. */
  added?: string;
  author?: string;
  domain?: string;
  /** Root URL of the source site; unlike `domain`, it keeps any `www.`. */
  origin?: string;
}

export function getAllSeriesMeta(): SeriesMeta[] {
  const slugs = getSeriesSlugs();
  const metas = slugs.map(slug => {
    const seriesDir = path.join(CONTENT_DIR, slug);
    const meta = readContentJson(seriesDir);
    const stat = fs.statSync(seriesDir);
    const date = meta.date || stat.birthtime.toISOString().split("T")[0];
    const createdAt = new Date(date).getTime();

    let title = meta.i18n?.en?.title || meta.title || slug;
    let title_zh = meta.i18n?.zh?.title || meta.title_zh;
    const link = meta.link || meta.i18n?.link;
    const domain = getDomain(link);
    const origin = domain ? new URL(link).origin : undefined;

    const type = categorize(seriesDir);
    let isSingleArticle = false;
    if (type === "single") {
      isSingleArticle = true;
    } else if (type === "multi") {
      const entries = fs.readdirSync(seriesDir, { withFileTypes: true });
      const mdFiles = entries.filter(
        (e: any) => e.isFile() && e.name.endsWith(".md")
      );
      const isBilingual = mdFiles.some(f => f.name.toLowerCase() === "en.md") && mdFiles.some(f => f.name.toLowerCase() === "zh.md");
      const otherFilesCount = mdFiles.filter(f => {
        const n = f.name.toLowerCase();
        return n !== "en.md" && n !== "zh.md";
      }).length;
      if (isBilingual && otherFilesCount === 0) {
        isSingleArticle = true;
      }
    }

    const author = isSingleArticle ? meta.author : undefined;

    return {
      slug,
      title,
      title_zh,
      summary: meta.i18n?.en?.summary,
      summary_zh: meta.i18n?.zh?.summary,
      date,
      added: meta.added,
      createdAt,
      author,
      domain,
      origin,
    };
  });

  return metas
    .sort((a, b) => b.createdAt - a.createdAt)
    .map(({ createdAt, ...meta }) => meta);
}

export function getAllSeriesSlugs(): string[] {
  return getSeriesSlugs();
}

export function loadRawMarkdown(seriesSlug: string, relPath: string): string | undefined {
  const seriesDir = path.join(CONTENT_DIR, seriesSlug);
  const fullPath = path.join(seriesDir, relPath);

  if (fs.existsSync(fullPath)) {
    if (fs.statSync(fullPath).isFile()) {
      return fs.readFileSync(fullPath, "utf-8");
    } else if (fs.statSync(fullPath).isDirectory()) {
      for (const file of ["en.md", "zh.md", "index.md"]) {
        const p = path.join(fullPath, file);
        if (fs.existsSync(p)) return fs.readFileSync(p, "utf-8");
      }
    }
  }

  // If relPath ends with .md, try without it as a directory
  if (relPath.endsWith(".md")) {
    const withoutMd = relPath.slice(0, -3);
    const dirPath = path.join(seriesDir, withoutMd);
    if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
      for (const file of ["en.md", "zh.md", "index.md"]) {
        const p = path.join(dirPath, file);
        if (fs.existsSync(p)) return fs.readFileSync(p, "utf-8");
      }
    }
  }

  return undefined;
}

export function loadAsset(seriesSlug: string, relPath: string): { data: Buffer; contentType: string } | undefined {
  const seriesDir = path.join(CONTENT_DIR, seriesSlug);
  const fullPath = path.join(seriesDir, relPath);

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    const ext = path.extname(fullPath).toLowerCase();
    const contentTypeMap: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".gif": "image/gif",
      ".webp": "image/webp",
      ".svg": "image/svg+xml",
    };
    const contentType = contentTypeMap[ext] || "application/octet-stream";
    return {
      data: fs.readFileSync(fullPath),
      contentType,
    };
  }
  return undefined;
}
