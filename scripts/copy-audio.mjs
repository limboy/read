import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const PUBLIC_AUDIO_DIR = path.resolve(process.cwd(), "public/audio");
const AUDIO_EXTENSIONS = [".mp3", ".m4a", ".wav", ".ogg"];

function copyAudioFiles(dir, seriesSlug, subdir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isFile() && AUDIO_EXTENSIONS.some((ext) => entry.name.endsWith(ext))) {
      const destDir = subdir
        ? path.join(PUBLIC_AUDIO_DIR, seriesSlug, subdir)
        : path.join(PUBLIC_AUDIO_DIR, seriesSlug);
      fs.mkdirSync(destDir, { recursive: true });
      const destFile = path.join(destDir, entry.name);
      fs.copyFileSync(path.join(dir, entry.name), destFile);
    }
  }
}

function walkSeries(seriesDir, seriesSlug) {
  const entries = fs.readdirSync(seriesDir, { withFileTypes: true });
  copyAudioFiles(seriesDir, seriesSlug);
  for (const entry of entries) {
    if (entry.isDirectory()) {
      copyAudioFiles(path.join(seriesDir, entry.name), seriesSlug, entry.name);
    }
  }
}

if (fs.existsSync(CONTENT_DIR)) {
  const series = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory());
  for (const s of series) {
    walkSeries(path.join(CONTENT_DIR, s.name), s.name);
  }
  console.log("Audio files copied to public/audio/");
}
