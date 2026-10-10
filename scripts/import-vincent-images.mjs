import fs from "node:fs";
import path from "node:path";

const SOURCE_DIR = "/Users/limboy/Projects/vincent/public/vg/illustrations";
const TARGET_DIR = path.resolve("public/vg/illustrations");

function isImageFile(name) {
  return /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(name);
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function syncVincentImages() {
  if (!fs.existsSync(SOURCE_DIR)) {
    throw new Error(`Source directory does not exist: ${SOURCE_DIR}`);
  }

  ensureDir(TARGET_DIR);

  const entries = fs.readdirSync(SOURCE_DIR, { withFileTypes: true });

  let copied = 0;
  let skipped = 0;
  let ignored = 0;

  for (const entry of entries) {
    if (!entry.isFile()) {
      ignored++;
      continue;
    }

    if (!isImageFile(entry.name)) {
      ignored++;
      continue;
    }

    const sourceFile = path.join(SOURCE_DIR, entry.name);
    const targetFile = path.join(TARGET_DIR, entry.name);

    const sourceStat = fs.statSync(sourceFile);

    if (fs.existsSync(targetFile)) {
      const targetStat = fs.statSync(targetFile);
      if (sourceStat.size === targetStat.size) {
        skipped++;
        continue;
      }
    }

    fs.copyFileSync(sourceFile, targetFile);
    copied++;
  }

  console.log("Vincent image sync complete");
  console.log(`Source: ${SOURCE_DIR}`);
  console.log(`Target: ${TARGET_DIR}`);
  console.log(`Copied: ${copied}`);
  console.log(`Skipped (same size): ${skipped}`);
  console.log(`Ignored: ${ignored}`);
}

syncVincentImages();
