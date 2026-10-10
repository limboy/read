import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const VERCEL_API_KEY = process.env.VERCEL_API_KEY;
const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY;
const MODEL = process.env.MODEL;
const TRANSLATION_CHUNK_SIZE = readIntegerSetting('TRANSLATION_CHUNK_SIZE', 30_000, 1);
const LLM_MAX_OUTPUT_TOKENS = readIntegerSetting('LLM_MAX_OUTPUT_TOKENS', 30_000, 1);
const LLM_REQUEST_TIMEOUT_MS = readIntegerSetting('LLM_REQUEST_TIMEOUT_MS', 60_000, 1);
const LLM_MAX_RETRIES = readIntegerSetting('LLM_MAX_RETRIES', 2, 0);
const LLM_RETRY_BASE_DELAY_MS = readIntegerSetting('LLM_RETRY_BASE_DELAY_MS', 1_000, 0);
const LLM_MAX_RETRY_DELAY_MS = 30_000;

function readIntegerSetting(name, fallback, minimum) {
  const rawValue = process.env[name];
  if (rawValue === undefined || rawValue === '') return fallback;

  const value = Number(rawValue);
  if (!Number.isInteger(value) || value < minimum) {
    throw new Error(`${name} must be an integer greater than or equal to ${minimum}.`);
  }
  return value;
}

function validateConfig() {
  if (!VERCEL_API_KEY || !MODEL) {
    throw new Error('VERCEL_API_KEY and MODEL must be set in your .env file.');
  }
}

const CONTENT_DIR = path.resolve(process.cwd(), 'content');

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

class LlmRequestError extends Error {
  constructor(message, { cause, retryable = false, splittable = false, splitReason, retryAfterMs } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = 'LlmRequestError';
    this.retryable = retryable;
    this.splittable = splittable;
    this.splitReason = splitReason;
    this.retryAfterMs = retryAfterMs;
  }
}

function describeError(error) {
  const parts = [];
  let current = error;

  for (let depth = 0; current && depth < 4; depth++) {
    const message = current.message || String(current);
    const code = current.code && !message.includes(current.code) ? ` [${current.code}]` : '';
    const detail = `${message}${code}`;
    if (!parts.includes(detail)) parts.push(detail);
    current = current.cause;
  }

  return parts.join(' <- ');
}

function isRetryableStatus(status) {
  return status === 408 || status === 409 || status === 425 || status === 429 || status >= 500;
}

function isContextLimitError(status, responseText) {
  if (status === 413) return true;
  if (status !== 400) return false;
  return /(context(?:_| )length|context window|too many tokens|token limit|maximum context|max(?:imum)? input)/i.test(responseText);
}

function getRetryAfterMs(response) {
  const value = response.headers?.get?.('retry-after');
  if (!value) return undefined;

  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1_000);

  const date = Date.parse(value);
  return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function readStreamingCompletion(response, onActivity) {
  if (!response.body) {
    throw new LlmRequestError('Vercel AI API returned an empty streaming response.', { retryable: true });
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let content = '';
  let finishReason;
  let sawDoneEvent = false;

  const processLine = (line) => {
    const trimmedLine = line.trim();
    if (!trimmedLine.startsWith('data:')) return;

    const payload = trimmedLine.slice(5).trim();
    if (!payload) return;
    if (payload === '[DONE]') {
      sawDoneEvent = true;
      return;
    }

    let event;
    try {
      event = JSON.parse(payload);
    } catch (error) {
      throw new LlmRequestError(
        `Vercel AI API returned an invalid streaming event: ${describeError(error)}`,
        { cause: error, retryable: true }
      );
    }

    if (event?.error) {
      const message = event.error.message || JSON.stringify(event.error);
      throw new LlmRequestError(`Vercel AI streaming error: ${message}`);
    }

    const choice = event?.choices?.[0];
    const delta = choice?.delta?.content;
    if (typeof delta === 'string') content += delta;
    if (choice?.finish_reason) finishReason = choice.finish_reason;
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    onActivity();
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || '';
    for (const line of lines) processLine(line);
  }

  buffer += decoder.decode();
  if (buffer.trim()) processLine(buffer);

  if (!sawDoneEvent && !finishReason) {
    throw new LlmRequestError(
      'Vercel AI streaming response ended before a completion event was received.',
      { retryable: true }
    );
  }

  return { content, finishReason };
}

// Calls the OpenAI-compatible Vercel AI Gateway endpoint with bounded retries.
async function callLlm(prompt) {
  const bodyData = {
    model: MODEL,
    messages: [
      { role: 'user', content: prompt }
    ],
    max_tokens: LLM_MAX_OUTPUT_TOKENS,
    temperature: 0.3,
    stream: true
  };

  for (let attempt = 0; attempt <= LLM_MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    let timedOut = false;
    let timeoutId;
    const resetInactivityTimeout = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, LLM_REQUEST_TIMEOUT_MS);
    };
    resetInactivityTimeout();

    let requestError;
    try {
      const response = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${VERCEL_API_KEY}`
        },
        body: JSON.stringify(bodyData),
        signal: controller.signal
      });
      resetInactivityTimeout();

      if (!response.ok) {
        const responseText = await response.text();
        const abbreviatedText = responseText.trim().slice(0, 1_000);
        const contextLimitExceeded = isContextLimitError(response.status, responseText);
        requestError = new LlmRequestError(
          `Vercel AI API error: ${response.status}${abbreviatedText ? ` ${abbreviatedText}` : ''}`,
          {
            retryable: isRetryableStatus(response.status),
            splittable: contextLimitExceeded,
            splitReason: contextLimitExceeded
              ? 'the API reported that the input exceeds the model context window'
              : undefined,
            retryAfterMs: getRetryAfterMs(response)
          }
        );
      } else {
        const contentType = response.headers?.get?.('content-type') || '';
        let content;
        let finishReason;

        if (contentType.includes('text/event-stream')) {
          ({ content, finishReason } = await readStreamingCompletion(response, resetInactivityTimeout));
        } else {
          let data;
          try {
            data = await response.json();
          } catch (error) {
            throw new LlmRequestError(
              `Vercel AI API returned invalid JSON: ${describeError(error)}`,
              { cause: error, retryable: true }
            );
          }
          const choice = data?.choices?.[0];
          content = choice?.message?.content;
          finishReason = choice?.finish_reason;
        }

        if (finishReason === 'length') {
          throw new LlmRequestError(
            `Vercel AI API stopped because the configured ${LLM_MAX_OUTPUT_TOKENS}-token output limit was reached.`,
            {
              splittable: true,
              splitReason: `the translation reached the configured ${LLM_MAX_OUTPUT_TOKENS}-token output limit`
            }
          );
        }
        if (typeof content !== 'string') {
          throw new LlmRequestError('Vercel AI API returned a response without message content.');
        }
        return content.trim();
      }
    } catch (error) {
      requestError = error instanceof LlmRequestError
        ? error
        : new LlmRequestError(
          timedOut
            ? `Vercel AI request received no data for ${LLM_REQUEST_TIMEOUT_MS}ms: ${describeError(error)}`
            : `Vercel AI network request failed: ${describeError(error)}`,
          { cause: error, retryable: true }
        );
    } finally {
      clearTimeout(timeoutId);
    }

    if (!requestError.retryable || attempt === LLM_MAX_RETRIES) {
      throw requestError;
    }

    const retryNumber = attempt + 1;
    const retryDelay = Math.min(
      requestError.retryAfterMs ?? LLM_RETRY_BASE_DELAY_MS * (2 ** attempt),
      LLM_MAX_RETRY_DELAY_MS
    );
    console.warn(
      `[Retry ${retryNumber}/${LLM_MAX_RETRIES}] ${requestError.message} Retrying in ${retryDelay}ms...`
    );
    await wait(retryDelay);
  }

  throw new LlmRequestError('Vercel AI request failed unexpectedly.');
}

// Clean up markdown output by stripping potential triple backticks wrap
function cleanMarkdownOutput(markdown) {
  let cleaned = markdown.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```[a-zA-Z]*\n/, '').replace(/```$/, '').trim();
  }
  return cleaned;
}

// Split a large markdown document into sections at paragraph boundaries, keeping each under maxChunkSize
function splitMarkdownIntoChunks(markdown, maxChunkSize = 4000) {
  const lines = markdown.split('\n');
  const chunks = [];
  let currentChunk = [];
  let currentLength = 0;

  for (const line of lines) {
    if (currentLength + line.length > maxChunkSize && (line.trim() === '' || line.startsWith('#')) && currentChunk.length > 0) {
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

function splitSnippetInHalf(snippet) {
  const lines = snippet.split('\n');
  if (lines.length > 1) {
    const halfIndex = Math.ceil(lines.length / 2);
    return [
      lines.slice(0, halfIndex).join('\n'),
      lines.slice(halfIndex).join('\n')
    ];
  }

  const halfIndex = Math.ceil(snippet.length / 2);
  return [snippet.slice(0, halfIndex), snippet.slice(halfIndex)];
}

// Recursively split only when the model rejects the context size or returns empty output.
async function translateSnippet(snippet, depth = 0) {
  if (!snippet.trim()) return '';

  const translationPrompt = `You are a professional translator. Translate the following Markdown article snippet from English to Chinese (Simplified).
Please follow these guidelines:
1. Maintain all Markdown syntax, including headers, list items, bold/italic text, code blocks, blockquotes, and links.
2. Keep the translation natural, fluent, and idiomatic in Chinese.
3. Do not translate code blocks, formulas, inline code, or link URLs unless they contain translatable text in labels.
4. Output ONLY the translated Markdown. Do not include any preamble, comments, or extra formatting (do not wrap in triple backticks unless the translated snippet itself requires it).

Snippet to translate:
${snippet}`;

  let splitReason = 'the model returned empty or unusually short output';
  try {
    const translated = await callLlm(translationPrompt);
    const cleaned = cleanMarkdownOutput(translated);
    
    if (cleaned && cleaned.length > 10) {
      return cleaned;
    }
  } catch (error) {
    console.warn(`Translation attempt failed at depth ${depth}:`, error.message);
    if (!error.splittable) {
      throw error;
    }
    splitReason = error.splitReason || 'the API requested a smaller snippet';
  }

  if (depth >= 4) {
    throw new Error('Recursive translation failed: Snippet cannot be translated even after multiple splits.');
  }

  console.log(`[Warning] Splitting in half because ${splitReason} (depth ${depth + 1})...`);

  const [firstHalf, secondHalf] = splitSnippetInHalf(snippet);
  if (!firstHalf.trim() || !secondHalf.trim()) {
    throw new Error('Recursive translation failed: Snippet cannot be split into two non-empty parts.');
  }

  const firstTranslated = await translateSnippet(firstHalf, depth + 1);
  const secondTranslated = await translateSnippet(secondHalf, depth + 1);

  return firstTranslated + '\n\n' + secondTranslated;
}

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

async function importMarkdown(markdownResponse, { fallbackTitle, originalSource, sourceDescription }) {
  // Parse frontmatter
  const { metadata, body } = parseFrontmatter(markdownResponse);
  const englishTitle = metadata.title || extractTitleFromMarkdown(body) || fallbackTitle || 'Untitled';
  const sourceLink = metadata.source || metadata.url || metadata.link || originalSource;

  console.log(`-> Extracted English Title: "${englishTitle}" (${sourceDescription})`);
  
  const slug = slugify(englishTitle);
  if (!slug) {
    console.error('Error: Could not generate a valid slug from the title.');
    process.exit(1);
  }
  const targetDir = path.join(CONTENT_DIR, slug);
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

  // Call LLM to get translation chunk-by-chunk with recursive fallback
  console.log(`[2/5] Translating content to Chinese (Simplified) chunk-by-chunk...`);
  const chunks = splitMarkdownIntoChunks(cleanEnglishMd, TRANSLATION_CHUNK_SIZE);
  console.log(
    `-> Split article into ${chunks.length} chunks (up to ${TRANSLATION_CHUNK_SIZE} characters each; `
    + `up to ${LLM_MAX_OUTPUT_TOKENS} output tokens per request).`
  );

  const translatedChunks = [];
  try {
    for (let i = 0; i < chunks.length; i++) {
      console.log(`-> Translating chunk ${i + 1}/${chunks.length} (length: ${chunks[i].length})...`);
      const translated = await translateSnippet(chunks[i]);
      translatedChunks.push(translated);
    }
  } catch (error) {
    console.error('Error translating content:', error.message);
    process.exit(1);
  }
  const chineseMarkdown = translatedChunks.join('\n\n');

  const cleanedChinese = cleanMarkdownOutput(parseFrontmatter(chineseMarkdown).body);
  if (!cleanedChinese || cleanedChinese.length < 50) {
    console.error('Error: Translated Chinese content is empty or too short.');
    process.exit(1);
  }
  const chineseTitle = extractTitleFromMarkdown(cleanedChinese) || englishTitle;

  // Call LLM to generate summaries and get Chinese title confirmation
  console.log(`[3/5] Generating English and Chinese summaries...`);
  const summaryPrompt = `Based on the following article content, generate:
1. A concise and engaging English summary (about 100-150 characters), suitable for an Open Graph description.
2. A concise and engaging Chinese (Simplified) summary (about 100-150 characters), suitable for an Open Graph description.

Return the result in JSON format:
{
  "en_summary": "...",
  "zh_summary": "..."
}

Do not include any other text, markdown wrapper, or formatting besides the JSON.

Article content:
${cleanEnglishMd.slice(0, 8000)}`;

  let summariesJson;
  try {
    const rawSummaries = await callLlm(summaryPrompt);
    summariesJson = extractJson(rawSummaries);
  } catch (error) {
    console.warn('Error generating summaries, using empty values:', error.message);
    summariesJson = { en_summary: '', zh_summary: '' };
  }

  // Write files
  console.log(`[4/5] Saving files to content/${slug}...`);
  fs.mkdirSync(targetDir, { recursive: true });

  const enMdPath = path.join(targetDir, 'en.md');
  const zhMdPath = path.join(targetDir, 'zh.md');
  const contentJsonPath = path.join(targetDir, 'content.json');

  const finalEnglish = convertFootnotes(cleanEnglishMd);
  const finalChinese = convertFootnotes(cleanedChinese);

  fs.writeFileSync(enMdPath, finalEnglish + '\n', 'utf-8');
  fs.writeFileSync(zhMdPath, finalChinese + '\n', 'utf-8');

  // Format content.json metadata
  const contentJson = {
    date: new Date().toISOString().split('T')[0],
    i18n: {
      en: {
        title: englishTitle,
        summary: summariesJson.en_summary || ''
      },
      zh: {
        title: chineseTitle,
        summary: summariesJson.zh_summary || ''
      }
    }
  };
  if (sourceLink) {
    contentJson.link = sourceLink;
  }

  fs.writeFileSync(contentJsonPath, JSON.stringify(contentJson, null, 2) + '\n', 'utf-8');

  console.log(`[5/5] Success! Article imported and translated successfully into:
- content/${slug}/en.md
- content/${slug}/zh.md
- content/${slug}/content.json
`);
}

// Fetch markdown via the Firecrawl scrape API (fallback markdown service).
async function fetchViaFirecrawl(fetchUrl) {
  if (!FIRECRAWL_API_KEY) {
    throw new Error('FIRECRAWL_API_KEY is not set.');
  }

  const res = await fetch('https://api.firecrawl.dev/v1/scrape', {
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

  const title = data?.data?.metadata?.title || '';
  const sourceUrl = data?.data?.metadata?.sourceURL || fetchUrl;

  // Normalize into the same reader-style header format defuddle.md returns,
  // so it flows through the shared parseFrontmatter() logic downstream.
  return `Title: ${title}\nURL Source: ${sourceUrl}\nMarkdown Content:\n${markdown}`;
}

// Fetch markdown via defuddle.md (default markdown service).
async function fetchViaDefuddle(fetchUrl) {
  const defuddleUrl = `https://defuddle.md/${fetchUrl}`;
  const res = await fetch(defuddleUrl);
  if (!res.ok) {
    throw new Error(`Status ${res.status}`);
  }
  return res.text();
}

const MARKDOWN_SERVICES = ['defuddle', 'firecrawl'];

async function importUrl(targetUrl, { service } = {}) {
  if (service && !MARKDOWN_SERVICES.includes(service)) {
    throw new Error(`Unknown markdown service "${service}". Valid options: ${MARKDOWN_SERVICES.join(', ')}.`);
  }

  // Normalize URL
  let fetchUrl = targetUrl;
  if (!fetchUrl.startsWith('http://') && !fetchUrl.startsWith('https://')) {
    fetchUrl = 'https://' + fetchUrl;
  }

  console.log(`\n[1/5] Fetching content for: ${fetchUrl}...`);

  let markdownResponse;
  let sourceDescription;

  if (service === 'defuddle') {
    console.log(`Using defuddle.md (explicitly selected)...`);
    markdownResponse = await fetchViaDefuddle(fetchUrl);
    sourceDescription = 'via defuddle.md';
  } else if (service === 'firecrawl') {
    console.log(`Using Firecrawl (explicitly selected)...`);
    markdownResponse = await fetchViaFirecrawl(fetchUrl);
    sourceDescription = 'via Firecrawl';
  } else {
    // Default: defuddle.md first, falling back to Firecrawl.
    try {
      console.log(`Trying defuddle.md...`);
      markdownResponse = await fetchViaDefuddle(fetchUrl);
      sourceDescription = 'via defuddle.md';
    } catch (defuddleError) {
      console.warn(`defuddle.md fetch failed: ${defuddleError.message}`);
      console.log(`Falling back to Firecrawl...`);
      try {
        markdownResponse = await fetchViaFirecrawl(fetchUrl);
        sourceDescription = 'via Firecrawl';
      } catch (firecrawlError) {
        throw new Error(
          `Both markdown services failed. defuddle.md: ${defuddleError.message}; Firecrawl: ${firecrawlError.message}`
        );
      }
    }
  }

  await importMarkdown(markdownResponse, {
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

  console.log(`\n[1/5] Reading local Markdown file: ${resolvedPath}...`);
  const markdown = fs.readFileSync(resolvedPath, 'utf-8');
  if (!markdown.trim()) {
    throw new Error(`Markdown file is empty: ${resolvedPath}`);
  }

  await importMarkdown(markdown, {
    fallbackTitle: path.basename(resolvedPath, path.extname(resolvedPath)),
    sourceDescription: `from ${resolvedPath}`
  });
}

function isLocalMarkdownInput(input) {
  if (/^https?:\/\//i.test(input)) return false;
  return fs.existsSync(path.resolve(process.cwd(), input)) || /\.(?:md|markdown)$/i.test(input);
}

function printUsage() {
  console.error('Usage: node scripts/cli.mjs import <url-or-markdown-file> [--service=<defuddle|firecrawl>]');
  console.error('Available commands:');
  console.error('  import <url>            - Import and translate an article from a URL');
  console.error('  import <file.md>        - Import and translate a local Markdown file');
  console.error('');
  console.error('Options:');
  console.error(`  --service=<name>        - Markdown service to use for URL imports (${MARKDOWN_SERVICES.join(', ')}).`);
  console.error('                            Defaults to trying defuddle first, falling back to firecrawl.');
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
      validateConfig();
      if (isLocalMarkdownInput(input)) {
        await importMarkdownFile(input);
      } else {
        await importUrl(input, { service });
      }
    } catch (e) {
      console.error('An unexpected error occurred during execution:', e.message || e);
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
