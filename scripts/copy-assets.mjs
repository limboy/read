import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const DIST_DIR = path.resolve(process.cwd(), "dist");
const DIST_AUDIO_DIR = path.resolve(DIST_DIR, "audio");

const AUDIO_EXTENSIONS = new Set([".mp3", ".m4a", ".wav", ".ogg"]);
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"]);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function processSeries(seriesDir, seriesSlug) {
  function walk(currentDir, relSubdir = "") {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      const srcPath = path.join(currentDir, entry.name);
      const relPath = relSubdir ? `${relSubdir}/${entry.name}` : entry.name;

      if (entry.isDirectory()) {
        walk(srcPath, relPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();

        // 1. Audio files -> dist/audio/<series>/<relSubdir>/<file>
        if (AUDIO_EXTENSIONS.has(ext)) {
          const destAudio = relSubdir
            ? path.join(DIST_AUDIO_DIR, seriesSlug, relSubdir, entry.name)
            : path.join(DIST_AUDIO_DIR, seriesSlug, entry.name);
          copyFile(srcPath, destAudio);
        }

        // 2. Image files -> dist/<series>/<relPath>
        if (IMAGE_EXTENSIONS.has(ext)) {
          const destImage = path.join(DIST_DIR, seriesSlug, relPath);
          copyFile(srcPath, destImage);
        }

        // 3. Raw markdown files -> dist/<series>/<relPath>
        if (ext === ".md") {
          const destMd = path.join(DIST_DIR, seriesSlug, relPath);
          copyFile(srcPath, destMd);
        }
      }
    }
  }

  walk(seriesDir);

  // 4. Series-level root .md -> dist/<series>.md
  const rootCandidates = ["en.md", "zh.md", "index.md"];
  let primaryMd = null;
  for (const candidate of rootCandidates) {
    const p = path.join(seriesDir, candidate);
    if (fs.existsSync(p) && fs.statSync(p).isFile()) {
      primaryMd = p;
      break;
    }
  }

  if (!primaryMd) {
    const entries = fs.readdirSync(seriesDir, { withFileTypes: true });
    const firstMd = entries.find((e) => e.isFile() && e.name.endsWith(".md"));
    if (firstMd) {
      primaryMd = path.join(seriesDir, firstMd.name);
    }
  }

  if (primaryMd) {
    copyFile(primaryMd, path.join(DIST_DIR, `${seriesSlug}.md`));
  }
}

if (fs.existsSync(CONTENT_DIR) && fs.existsSync(DIST_DIR)) {
  const seriesEntries = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(CONTENT_DIR, d.name, "content.json")));

  for (const s of seriesEntries) {
    processSeries(path.join(CONTENT_DIR, s.name), s.name);
  }

  console.log(`Assets (audio, images, markdown) copied directly to dist/ for ${seriesEntries.length} series.`);
}
