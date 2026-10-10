import fs from "node:fs";
import path from "node:path";

const SOURCE_ROOT = process.env.DAILYSTOIC_DIR || "/Users/limboy/Projects/dailystoic";
const SOURCE_EN = path.join(SOURCE_ROOT, "src/data/stoics.json");
const SOURCE_ZH = path.join(SOURCE_ROOT, "src/data/stoics-zh.json");
const TARGET_ROOT = path.resolve(process.cwd(), "content/dailystoic");

const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

const MONTH_INDEX = Object.fromEntries(MONTHS.map((month, index) => [month, index + 1]));

const ZH_MONTH_MAP = {
  JANUARY: "一月",
  FEBRUARY: "二月",
  MARCH: "三月",
  APRIL: "四月",
  MAY: "五月",
  JUNE: "六月",
  JULY: "七月",
  AUGUST: "八月",
  SEPTEMBER: "九月",
  OCTOBER: "十月",
  NOVEMBER: "十一月",
  DECEMBER: "十二月",
};

const ZH_THEME_MAP = {
  CLARITY: "清晰",
  PASSIONS_AND_EMOTIONS: "激情与情绪",
  AWARENESS: "觉察",
  UNBIASED_THOUGHT: "公正思考",
  RIGHT_ACTION: "正确行动",
  PROBLEM_SOLVING: "解决问题",
  DUTY: "责任",
  PRAGMATISM: "务实",
  FORTITUDE_AND_RESILIENCE: "坚毅与韧性",
  VIRTUE_AND_KINDNESS: "美德与善意",
  ACCEPTANCE_AMOR_FATI: "接纳与热爱命运",
  MEDITATION_ON_MORTALITY: "死亡沉思",
};

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function normalizeThemeKey(theme) {
  return String(theme).replace(/\s*\/\s*/g, "_").replace(/\s+/g, "_");
}

function formatQuoteBlock(quote) {
  return String(quote)
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
}

function yamlEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function getMonthAndDay(entry) {
  const month = MONTH_INDEX[entry.month] || 1;
  const numbers = String(entry.date).match(/\d+/g);
  const day = numbers ? Number(numbers[numbers.length - 1]) : 1;
  return { month, day };
}

function sanitizeEnglishFirstParagraph(paragraph) {
  return paragraph.replace(/^([A-Z])\s+([a-z]\w*)/, (match, first, rest) => {
    if (first === "A" || first === "I") {
      return rest.length === 1 ? `${first}${rest}` : match;
    }
    return `${first}${rest}`;
  });
}

function normalizeEnglishSource(source) {
  return String(source)
    .replace(/([A-Z])\s+([A-Z]\w*)/g, "$1$2")
    .replace(/\s+([,;.?!])/g, "$1");
}

function renderEntryMarkdownWithFrontmatter(entry, language) {
  const month = language === "zh" ? (ZH_MONTH_MAP[entry.month] || entry.month) : entry.month;
  const theme =
    language === "zh"
      ? (ZH_THEME_MAP[normalizeThemeKey(entry.monthTheme)] || entry.monthTheme)
      : entry.monthTheme;

  const paragraphs = entry.paragraphs.map((p, i) => {
    if (language === "en" && i === 0) {
      return sanitizeEnglishFirstParagraph(p);
    }
    return p;
  });

  const source = language === "en" ? normalizeEnglishSource(entry.source) : entry.source;
  const frontmatter = `---\ntitle: "${yamlEscape(entry.title)}"\ndate: "${yamlEscape(entry.date)}"\nmonth: "${yamlEscape(month)}"\nmonth_theme: "${yamlEscape(theme)}"\nlanguage: "${language}"\nid: ${entry.id}\n---\n`;

  if (language === "zh") {
    return `${frontmatter}\n## 引文\n\n${formatQuoteBlock(entry.quote)}\n\n— ${source}\n\n## 解读\n\n${paragraphs.join("\n\n")}\n`;
  }

  return `${frontmatter}\n## Quote\n\n${formatQuoteBlock(entry.quote)}\n\n— ${source}\n\n## Reflection\n\n${paragraphs.join("\n\n")}\n`;
}

function extractTitleFromFrontmatter(markdown) {
  const frontmatterMatch = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (!frontmatterMatch) return undefined;
  const titleLine = frontmatterMatch[1].match(/^\s*title\s*:\s*(.+)\s*$/m);
  if (!titleLine) return undefined;

  let title = titleLine[1].trim();
  if (
    (title.startsWith('"') && title.endsWith('"')) ||
    (title.startsWith("'") && title.endsWith("'"))
  ) {
    title = title.slice(1, -1);
  }

  return title.replace(/\\"/g, '"').trim() || undefined;
}

function stripFrontmatter(markdown) {
  return markdown.replace(/^---\s*\n[\s\S]*?\n---\s*(?:\n|$)/, "");
}

function toTitleCaseIfAllCaps(input) {
  const value = (input || "").trim();
  if (!value) return value;
  if (/[a-z]/.test(value)) return value;
  if (!/[A-Z]/.test(value)) return value;

  return value
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

function withTitleHeading(markdown, title) {
  const body = stripFrontmatter(markdown).trimStart();
  const safeTitle = (title || "").trim();
  if (!safeTitle) return body;
  return `# ${safeTitle}\n\n${body}`;
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf-8");
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function importDailyStoic() {
  if (!fs.existsSync(SOURCE_EN) || !fs.existsSync(SOURCE_ZH)) {
    throw new Error(`DailyStoic source data not found. Checked:\n- ${SOURCE_EN}\n- ${SOURCE_ZH}`);
  }

  const enData = readJson(SOURCE_EN);
  const zhData = readJson(SOURCE_ZH);

  const enEntries = Array.isArray(enData.entries) ? enData.entries : [];
  const zhEntries = Array.isArray(zhData.entries) ? zhData.entries : [];

  const zhById = new Map(zhEntries.map((entry) => [entry.id, entry]));

  fs.rmSync(TARGET_ROOT, { recursive: true, force: true });
  ensureDir(TARGET_ROOT);

  writeJson(path.join(TARGET_ROOT, "content.json"), {
    title: "Daily Stoic",
    date: "2026-04-22",
  });

  let count = 0;

  for (const monthName of MONTHS) {
    const monthEntries = enEntries
      .filter((entry) => entry.month === monthName)
      .sort((a, b) => {
        const dayA = getMonthAndDay(a).day;
        const dayB = getMonthAndDay(b).day;
        return dayA - dayB;
      });

    if (monthEntries.length === 0) continue;

    const monthNumber = String(MONTH_INDEX[monthName]).padStart(2, "0");
    const monthDirName = `${monthNumber}-${monthName.toLowerCase()}`;

    for (const enEntry of monthEntries) {
      const zhEntry = zhById.get(enEntry.id) || enEntry;
      const day = String(getMonthAndDay(enEntry).day).padStart(2, "0");
      const dayDir = path.join(TARGET_ROOT, monthDirName, day);
      const enMarkdownSource = renderEntryMarkdownWithFrontmatter(enEntry, "en");
      const zhMarkdownSource = renderEntryMarkdownWithFrontmatter(zhEntry, "zh");
      const extractedTitleRaw = extractTitleFromFrontmatter(enMarkdownSource) || enEntry.title;
      const extractedTitle = toTitleCaseIfAllCaps(extractedTitleRaw);
      const extractedZhTitle = extractTitleFromFrontmatter(zhMarkdownSource) || zhEntry.title || extractedTitle;

      ensureDir(dayDir);

      fs.writeFileSync(path.join(dayDir, "en.md"), withTitleHeading(enMarkdownSource, extractedTitle), "utf-8");
      fs.writeFileSync(path.join(dayDir, "zh.md"), withTitleHeading(zhMarkdownSource, extractedZhTitle), "utf-8");

      writeJson(path.join(dayDir, "content.json"), {
        title: `${day}-${extractedTitle}`,
        en: "English",
        zh: "中文",
        order: enEntry.id,
        month: monthName,
        day: Number(day),
      });

      count += 1;
    }
  }

  console.log(`Imported ${count} Daily Stoic entries into ${TARGET_ROOT}`);
}

importDailyStoic();
