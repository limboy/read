import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { findArticleDate } from './article-date.mjs';
import { importCiechanowski, isCiechanowskiUrl } from './ciechanowski.mjs';
import { TASKS_DIR, printTasks, readOutput, resetDir, writeTask } from './ai-tasks.mjs';

// .env is optional: it only holds the key for the Firecrawl fetch fallback.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

const execFileAsync = promisify(execFile);
const DEFUDDLE_BIN = fileURLToPath(new URL('../node_modules/.bin/defuddle', import.meta.url));

const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY;
const TRANSLATION_CHUNK_SIZE = readIntegerSetting('TRANSLATION_CHUNK_SIZE', 15_000, 1);

function readIntegerSetting(name, fallback, minimum) {
  const rawValue = process.env[name];
  if (rawValue === undefined || rawValue === '') return fallback;

  const value = Number(rawValue);
  if (!Number.isInteger(value) || value < minimum) {
    throw new Error(`${name} must be an integer greater than or equal to ${minimum}.`);
  }
  return value;
}

const CONTENT_DIR = path.resolve(process.cwd(), 'content');
const IMPORT_TASKS_DIR = path.join(TASKS_DIR, 'import');

// Helper to normalize and slugify a string for directories
function slugify(text) {
  return text
    .toString()
    .normalize('NFD') // Split accented characters into base + diacritics
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars except hyphens
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start
    .replace(/-+$/, ''); // Trim - from end
}

// Parses frontmatter and body from markdown
function parseFrontmatter(markdown) {
  // Check standard frontmatter first
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (match) {
    const frontmatterBlock = match[1];
    const body = markdown.slice(match[0].length);
    const metadata = {};

    const lines = frontmatterBlock.split('\n');
    for (const line of lines) {
      const colonIndex = line.indexOf(':');
      if (colonIndex === -1) continue;
      const key = line.slice(0, colonIndex).trim();
      let val = line.slice(colonIndex + 1).trim();
      // remove surrounding quotes if any
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      metadata[key] = val;
    }
    return { metadata, body };
  }

  // Check reader style headers
  if (markdown.startsWith('Title:')) {
    const lines = markdown.split('\n');
    const metadata = {};
    let bodyIndex = -1;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('Title:')) {
        metadata.title = line.slice(6).trim();
      } else if (line.startsWith('URL Source:')) {
        metadata.source = line.slice(11).trim();
      } else if (line.startsWith('Published Time:')) {
        metadata.published = line.slice(15).trim();
      } else if (line.startsWith('Markdown Content:')) {
        bodyIndex = i + 1;
        break;
      }
    }
    
    if (bodyIndex !== -1) {
      const body = lines.slice(bodyIndex).join('\n');
      return { metadata, body };
    }
  }

  return { metadata: {}, body: markdown };
}

// Extract first heading title from markdown (stripping any H1-H6 hash prefixes)
function extractTitleFromMarkdown(markdown) {
  const match = markdown.match(/^#{1,6}\s+(.+)$/m);
  return match ? match[1].trim() : '';
}

// Convert non-standard footnotes (like [1](#f1n) and [1] text at bottom) to standard markdown [^1] and [^1]: definitions
function convertFootnotes(markdown) {
  // 1. Convert footnote links in the body (e.g. [[1](#f1n)] or [1](https://domain#footnote-1))
  let processed = markdown.replace(/(?:\\?\[){1,2}(\d+)(?:\\?\])\((?:https?:\/\/[^)]*)?#(?:f\d+n?|footnote-\d+|footnote-anchor-\d+)\)(?:\\?\])?/g, (match, num) => {
    return `[^${num}]`;
  });

  // 2. Convert footnote definitions at the bottom (e.g. `[1] `, `\[1\] `, `[^1] `, `[^1]: `, `[1](url) ` at start of lines)
  processed = processed.replace(/^\\?\[\^?(\d+)\\?\](?:\([^)]*\))?:?\s*/gm, (match, num) => {
    return `[^${num}]: `;
  });

  return processed;
}

// Strip a ```markdown fence wrapped around the whole output
function cleanMarkdownOutput(markdown) {
  const match = markdown.trim().match(/^```(?:markdown|md)\s*\n([\s\S]*)\n```$/i);
  return (match ? match[1] : markdown).trim();
}

// Split a large markdown document into sections at paragraph boundaries, keeping each under maxChunkSize
function splitMarkdownIntoChunks(markdown, maxChunkSize) {
  const lines = markdown.split('\n');
  const chunks = [];
  let currentChunk = [];
  let currentLength = 0;
  let inCodeFence = false;

  for (const line of lines) {
    if (/^\s*(?:```|~~~)/.test(line)) inCodeFence = !inCodeFence;
    if (!inCodeFence && currentLength + line.length > maxChunkSize && (line.trim() === '' || line.startsWith('#')) && currentChunk.length > 0) {
      chunks.push(currentChunk.join('\n'));
      currentChunk = [];
      currentLength = 0;
    }
    currentChunk.push(line);
    currentLength += line.length + 1; // +1 for the newline
  }

  if (currentChunk.length > 0) {
    chunks.push(currentChunk.join('\n'));
  }

  return chunks;
}

const TRANSLATION_INSTRUCTIONS = `You are a professional translator. Translate the Markdown article snippet in the source file from English to Chinese (Simplified).
Please follow these guidelines:
1. Maintain all Markdown syntax, including headers, list items, bold/italic text, code blocks, blockquotes, and links.
2. Keep the translation natural, fluent, and idiomatic in Chinese.
3. Do not translate code blocks, formulas, inline code, or link URLs unless they contain translatable text in labels.
4. Translate everything. Do not summarize, shorten, or skip any part.
5. Copy HTML tags and their attributes exactly as they are, and translate only the text between them. Keep every line that starts with \`<div\` or \`<table\` in its place and on a single line.
6. Write ONLY the translated Markdown. Do not include any preamble, comments, or extra formatting (do not wrap in triple backticks unless the translated snippet itself requires it).`;

const SUMMARY_INSTRUCTIONS = `Based on the article in the source file, generate:
1. A concise and engaging English summary (about 100-150 characters), suitable for an Open Graph description.
2. A concise and engaging Chinese (Simplified) summary (about 100-150 characters), suitable for an Open Graph description.

Write the result as valid JSON, and nothing else:
{
  "en_summary": "...",
  "zh_summary": "..."
}`;

// Safely extract and parse JSON from LLM response text
function extractJson(text) {
  const match = text.match(/```json\s*([\s\S]*?)\s*```/i);
  const jsonStr = match ? match[1] : text;
  
  try {
    return JSON.parse(jsonStr.trim());
  } catch (e) {
    const start = jsonStr.indexOf('{');
    const end = jsonStr.lastIndexOf('}');
    if (start !== -1 && end !== -1) {
      try {
        return JSON.parse(jsonStr.slice(start, end + 1).trim());
      } catch (innerError) {
        throw new Error(`Failed to parse extracted JSON block: ${innerError.message}`);
      }
    }
    throw e;
  }
}

function prepareImport(markdownResponse, { fallbackTitle, originalSource, sourceDescription, details }) {
  // Parse frontmatter
  const { metadata, body } = parseFrontmatter(markdownResponse);
  const englishTitle = metadata.title || extractTitleFromMarkdown(body) || fallbackTitle || 'Untitled';
  const sourceLink = metadata.source || metadata.url || metadata.link || originalSource;

  const date = findArticleDate({ published: metadata.published || metadata.date, url: sourceLink, body });

  console.log(`-> Extracted English Title: "${englishTitle}" (${sourceDescription})`);
  console.log(`-> Article date: ${date || 'not found, the import date will be used'}`);
  
  const slug = slugify(englishTitle);
  if (!slug) {
    console.error('Error: Could not generate a valid slug from the title.');
    process.exit(1);
  }
  console.log(`-> Target directory: content/${slug}`);

  // Create clean english markdown starting with `# Title` (ensuring it uses H1)
  let cleanEnglishMd = body.trim();
  const lines = cleanEnglishMd.split('\n');
  const firstLine = lines[0] ? lines[0].trim() : '';
  const firstLineMatch = firstLine.match(/^(#{1,6})\s+(.+)$/);
  if (firstLineMatch) {
    const headingText = firstLineMatch[2];
    lines[0] = `# ${headingText}`;
    cleanEnglishMd = lines.join('\n');
  } else {
    cleanEnglishMd = `# ${englishTitle}\n\n${cleanEnglishMd}`;
  }

  const jobDir = path.join(IMPORT_TASKS_DIR, slug);
  resetDir(jobDir);

  const chunks = splitMarkdownIntoChunks(cleanEnglishMd, TRANSLATION_CHUNK_SIZE);
  console.log(`[2/3] Writing ${chunks.length} translation task(s) and 1 summary task...`);

  const taskPaths = [];
  const translations = chunks.map((chunk, i) => {
    const name = `translate-${String(i + 1).padStart(2, '0')}`;
    const outputPath = path.join(jobDir, `${name}.output.md`);
    taskPaths.push(writeTask(jobDir, name, { instructions: TRANSLATION_INSTRUCTIONS, source: chunk, outputPath }));
    return { source: `${name}.source.md`, output: `${name}.output.md` };
  });
  taskPaths.push(writeTask(jobDir, 'summary', {
    instructions: SUMMARY_INSTRUCTIONS,
    source: cleanEnglishMd.slice(0, 8000),
    outputPath: path.join(jobDir, 'summary.output.json')
  }));

  fs.writeFileSync(path.join(jobDir, 'en.md'), cleanEnglishMd, 'utf-8');
  fs.writeFileSync(
    path.join(jobDir, 'job.json'),
    JSON.stringify({ title: englishTitle, link: sourceLink, date, details, translations }, null, 2) + '\n',
    'utf-8'
  );

  printTasks(taskPaths, `npm run import:finish -- ${slug}`);
}

function countMatches(text, pattern) {
  return (text.match(pattern) || []).length;
}

// Demos, tables and equations without the words in them, which are all that translation may change.
function blockMarkup(text) {
  return (text.match(/^<(?:div|table)\b.*$/gm) || [])
    .map((line) => (line.startsWith('<table')
      ? line.replace(/>[^<]+/g, '>')
      : line.replace(/(<(div|td)\b[^>]* data-caption="[^"]*">).*?(<\/\2>)/g, '$1$3')))
    .join('\n');
}

// Describes what looks wrong with a translated chunk, or returns '' when it looks complete.
function checkTranslation(source, translated) {
  if (!translated) return 'output is missing or empty';
  if (/[a-z]{3}/i.test(source) && !/\p{Script=Han}/u.test(translated)) return 'output contains no Chinese';

  for (const [label, pattern] of [
    ['headings', /^#{1,6}\s/gm],
    ['links/images', /\]\(/g],
    ['code fences', /^\s*(?:```|~~~)/gm],
    ['colored names', /<b\b/g],
    ['<span> tags', /<span\b/g],
    ['demo buttons', /<button [^>]*data-demo-action=/g]
  ]) {
    const expected = countMatches(source, pattern);
    const actual = countMatches(translated, pattern);
    if (expected !== actual) return `source has ${expected} ${label}, output has ${actual}`;
  }
  if (blockMarkup(source) !== blockMarkup(translated)) return 'a line with a demo, table or equation was changed, moved or dropped';
  return '';
}

function finishImport(slug, { force } = {}) {
  const jobDir = path.join(IMPORT_TASKS_DIR, slug);
  const jobPath = path.join(jobDir, 'job.json');
  if (slug !== slugify(slug) || !fs.existsSync(jobPath)) {
    throw new Error(`No prepared import named "${slug}". Run the import command first.`);
  }
  const { title: englishTitle, link: sourceLink, date, details, translations } = JSON.parse(fs.readFileSync(jobPath, 'utf-8'));
  const cleanEnglishMd = fs.readFileSync(path.join(jobDir, 'en.md'), 'utf-8');

  console.log(`[3/3] Assembling content/${slug}...`);
  const problems = [];
  const translatedChunks = translations.map(({ source, output }) => {
    const translated = cleanMarkdownOutput(readOutput(path.join(jobDir, output)));
    const problem = checkTranslation(fs.readFileSync(path.join(jobDir, source), 'utf-8'), translated);
    if (problem && translated && force) console.warn(`Warning: ${output}: ${problem}`);
    else if (problem) problems.push(`${output}: ${problem}`);
    return translated;
  });

  let summaries = {};
  try {
    summaries = extractJson(readOutput(path.join(jobDir, 'summary.output.json')));
    if (!summaries.en_summary || !summaries.zh_summary) problems.push('summary.output.json: a summary is missing');
  } catch (error) {
    problems.push(`summary.output.json: ${error.message}`);
  }

  if (problems.length > 0) {
    throw new Error(`Nothing was written. Redo these tasks, then finish again:\n- ${problems.join('\n- ')}\n`
      + 'If a count mismatch is harmless, pass --force to accept it.');
  }

  const cleanedChinese = parseFrontmatter(translatedChunks.join('\n\n')).body.trim();
  const chineseTitle = extractTitleFromMarkdown(cleanedChinese) || englishTitle;

  const targetDir = path.join(CONTENT_DIR, slug);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'en.md'), convertFootnotes(cleanEnglishMd) + '\n', 'utf-8');
  fs.writeFileSync(path.join(targetDir, 'zh.md'), convertFootnotes(cleanedChinese) + '\n', 'utf-8');

  // Format content.json metadata
  const contentPath = path.join(targetDir, 'content.json');
  const previous = fs.existsSync(contentPath) ? JSON.parse(fs.readFileSync(contentPath, 'utf-8')) : {};
  const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const contentJson = {
    // The article's own date (YYYY-MM when the day is unknown), or the import date.
    date: date || now.split('T')[0],
    // When the article joined the list. Importing it again does not change that.
    added: previous.added || now,
    i18n: {
      en: { title: englishTitle, summary: summaries.en_summary },
      zh: { title: chineseTitle, summary: summaries.zh_summary }
    },
    ...details
  };
  if (sourceLink) {
    contentJson.link = sourceLink;
  }
  fs.writeFileSync(contentPath, JSON.stringify(contentJson, null, 2) + '\n', 'utf-8');

  fs.rmSync(jobDir, { recursive: true, force: true });
  console.log(`Success! Article written to:
- content/${slug}/en.md
- content/${slug}/zh.md
- content/${slug}/content.json
`);
}

// Fetch markdown via the Firecrawl scrape API (last resort: it costs credits and keeps more page clutter).
async function fetchViaFirecrawl(fetchUrl) {
  if (!FIRECRAWL_API_KEY) {
    throw new Error('FIRECRAWL_API_KEY is not set.');
  }

  const res = await fetch('https://api.firecrawl.dev/v2/scrape', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${FIRECRAWL_API_KEY}`
    },
    body: JSON.stringify({ url: fetchUrl, formats: ['markdown'] })
  });

  if (!res.ok) {
    const responseText = await res.text().catch(() => '');
    throw new Error(`Status ${res.status}${responseText ? ` ${responseText.slice(0, 500)}` : ''}`);
  }

  const data = await res.json();
  const markdown = data?.data?.markdown;
  if (!markdown || !markdown.trim()) {
    throw new Error('Firecrawl response did not include markdown content.');
  }

  // v2 metadata fields can be a string or an array of strings.
  const title = [data?.data?.metadata?.title].flat()[0] || '';
  const sourceUrl = data?.data?.metadata?.sourceURL || fetchUrl;
  const published = [data?.data?.metadata?.publishedTime ?? data?.data?.metadata?.['article:published_time']].flat()[0] || '';

  // Normalize into the same reader-style header format defuddle.md returns,
  // so it flows through the shared parseFrontmatter() logic downstream.
  return `Title: ${title}\nURL Source: ${sourceUrl}\nPublished Time: ${published}\nMarkdown Content:\n${markdown}`;
}

// Fetch the page from this machine and extract it with the defuddle package.
async function fetchViaLocalDefuddle(fetchUrl) {
  try {
    const { stdout } = await execFileAsync(
      DEFUDDLE_BIN,
      ['parse', fetchUrl, '--markdown', '--frontmatter'],
      { timeout: 60_000, maxBuffer: 50 * 1024 * 1024 }
    );
    return stdout;
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error('defuddle is not installed. Run npm install.');
    if (error.killed) throw new Error('Timed out.');
    throw new Error(error.stderr?.trim().replace(/^Error:\s*/, '') || error.message);
  }
}

// Fetch markdown via the hosted defuddle.md service, which is rate limited.
async function fetchViaDefuddleMd(fetchUrl) {
  const defuddleUrl = `https://defuddle.md/${fetchUrl}`;
  const res = await fetch(defuddleUrl);
  if (!res.ok) {
    throw new Error(`Status ${res.status}`);
  }
  return res.text();
}

// In the order they are tried.
const MARKDOWN_SERVICES = {
  'defuddle': { label: 'local defuddle', fetchMarkdown: fetchViaLocalDefuddle },
  'defuddle.md': { label: 'defuddle.md', fetchMarkdown: fetchViaDefuddleMd },
  'firecrawl': { label: 'Firecrawl', fetchMarkdown: fetchViaFirecrawl }
};
const SERVICE_NAMES = Object.keys(MARKDOWN_SERVICES);

async function importUrl(targetUrl, { service } = {}) {
  if (service && !SERVICE_NAMES.includes(service)) {
    throw new Error(`Unknown markdown service "${service}". Valid options: ${SERVICE_NAMES.join(', ')}.`);
  }

  // Normalize URL
  let fetchUrl = targetUrl;
  if (!fetchUrl.startsWith('http://') && !fetchUrl.startsWith('https://')) {
    fetchUrl = 'https://' + fetchUrl;
  }

  console.log(`\n[1/3] Fetching content for: ${fetchUrl}...`);

  if (!service && isCiechanowskiUrl(fetchUrl)) {
    const { markdown, details } = await importCiechanowski(fetchUrl);
    prepareImport(markdown, { originalSource: fetchUrl, sourceDescription: 'with its demos', details });
    return;
  }

  let markdownResponse;
  let sourceDescription;
  const failures = [];

  for (const name of service ? [service] : SERVICE_NAMES) {
    const { label, fetchMarkdown } = MARKDOWN_SERVICES[name];
    console.log(`Trying ${label}...`);
    try {
      markdownResponse = await fetchMarkdown(fetchUrl);
      sourceDescription = `via ${label}`;
      break;
    } catch (error) {
      console.warn(`${label} failed: ${error.message}`);
      failures.push(`${label}: ${error.message}`);
    }
  }

  if (!sourceDescription) {
    throw new Error(`Could not fetch the page. ${failures.join('; ')}`);
  }

  prepareImport(markdownResponse, {
    originalSource: fetchUrl,
    sourceDescription
  });
}

async function importMarkdownFile(filePath) {
  const resolvedPath = path.resolve(process.cwd(), filePath);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Markdown file not found: ${resolvedPath}`);
  }
  if (!fs.statSync(resolvedPath).isFile()) {
    throw new Error(`Markdown path is not a file: ${resolvedPath}`);
  }
  if (!/\.(?:md|markdown)$/i.test(resolvedPath)) {
    throw new Error(`Local input must be a .md or .markdown file: ${resolvedPath}`);
  }

  console.log(`\n[1/3] Reading local Markdown file: ${resolvedPath}...`);
  const markdown = fs.readFileSync(resolvedPath, 'utf-8');
  if (!markdown.trim()) {
    throw new Error(`Markdown file is empty: ${resolvedPath}`);
  }

  prepareImport(markdown, {
    fallbackTitle: path.basename(resolvedPath, path.extname(resolvedPath)),
    sourceDescription: `from ${resolvedPath}`
  });
}

function isLocalMarkdownInput(input) {
  if (/^https?:\/\//i.test(input)) return false;
  return fs.existsSync(path.resolve(process.cwd(), input)) || /\.(?:md|markdown)$/i.test(input);
}

function printUsage() {
  console.error('Usage: node scripts/cli.mjs <command>');
  console.error('Available commands:');
  console.error('  import <url>            - Fetch an article and write its AI task files');
  console.error('  import <file.md>        - Same, from a local Markdown file');
  console.error('  finish <slug> [--force] - Assemble the subagent outputs into content/<slug>');
  console.error('');
  console.error('Options:');
  console.error(`  --service=<name>        - Markdown service to use for URL imports (${SERVICE_NAMES.join(', ')}).`);
  console.error('                            Defaults to trying them in that order.');
}

// Splits CLI args into positional args and `--flag`/`--flag=value` options.
function parseArgs(args) {
  const positional = [];
  const options = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const eqIndex = arg.indexOf('=');
      if (eqIndex !== -1) {
        options[arg.slice(2, eqIndex)] = arg.slice(eqIndex + 1);
      } else {
        const name = arg.slice(2);
        const next = args[i + 1];
        if (next !== undefined && !next.startsWith('--')) {
          options[name] = next;
          i++;
        } else {
          options[name] = true;
        }
      }
    } else {
      positional.push(arg);
    }
  }

  return { positional, options };
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const command = rawArgs[0];

  if (!command || command === '--help' || command === '-h') {
    printUsage();
    process.exitCode = command ? 0 : 1;
    return;
  }

  if (command === 'import') {
    const { positional, options } = parseArgs(rawArgs.slice(1));
    const input = positional[0];
    const service = options.service;
    if (!input) {
      console.error('Error: Please provide a URL or local Markdown file.');
      printUsage();
      process.exitCode = 1;
      return;
    }
    try {
      if (isLocalMarkdownInput(input)) {
        await importMarkdownFile(input);
      } else {
        await importUrl(input, { service });
      }
    } catch (e) {
      console.error('An unexpected error occurred during execution:', e.message || e);
      process.exitCode = 1;
    }
  } else if (command === 'finish') {
    const slug = rawArgs.slice(1).find((arg) => !arg.startsWith('--'));
    if (!slug) {
      console.error('Error: Please provide the slug printed by the import command.');
      printUsage();
      process.exitCode = 1;
      return;
    }
    try {
      finishImport(slug, { force: rawArgs.includes('--force') });
    } catch (e) {
      console.error(e.message || e);
      process.exitCode = 1;
    }
  } else {
    console.error(`Unknown command: ${command}`);
    printUsage();
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
