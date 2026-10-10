import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const VERCEL_API_KEY = process.env.VERCEL_API_KEY;
const MODEL = process.env.MODEL;

if (!VERCEL_API_KEY || !MODEL) {
  console.error('VERCEL_API_KEY and MODEL must be set in .env');
  process.exit(1);
}

const CONTENT_DIR = path.resolve(process.cwd(), 'content');

async function generateSummary(text, lang) {
  const prompt = lang === 'zh' 
    ? `请为以下文章写一个大约 100-150 字的摘要。摘要应简洁且引人入胜，适合作为 Open Graph 描述。使用中文。请直接输出摘要内容，不要包含任何前言或推导过程。\n\n文章内容：\n${text.slice(0, 5000)}`
    : `Summarize the following article in about 150 characters. The summary should be concise and engaging, suitable for an Open Graph description. Use English. Output the summary directly, no preamble or reasoning.\n\nArticle content:\n${text.slice(0, 5000)}`;

  try {
    const response = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${VERCEL_API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'user', content: prompt }
        ],
        max_tokens: 3000,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Vercel AI API error: ${response.status} ${error}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim().replace(/^"|"$/g, '');
  } catch (error) {
    console.error(`Error generating summary for [${lang}]:`, error);
    return null;
  }
}

async function processArticles() {
  const dirs = fs.readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const dir of dirs) {
    const dirPath = path.join(CONTENT_DIR, dir);
    const contentJsonPath = path.join(dirPath, 'content.json');

    if (!fs.existsSync(contentJsonPath)) continue;

    // Skip books (directories with chapter-like subdirs)
    const subdirs = fs.readdirSync(dirPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory() && !['imgs', 'assets'].includes(dirent.name))
      .filter(dirent => fs.existsSync(path.join(dirPath, dirent.name, 'content.json')));
    
    if (subdirs.length > 0) {
      console.log(`Skipping ${dir} (detected as a book)`);
      continue;
    }

    let content;
    try {
        content = JSON.parse(fs.readFileSync(contentJsonPath, 'utf-8'));
    } catch (e) {
        console.error(`Error parsing ${contentJsonPath}:`, e);
        continue;
    }

    let updated = false;

    if (!content.i18n) {
        console.log(`Skipping ${dir} (no i18n field)`);
        continue;
    }

    for (const lang of Object.keys(content.i18n)) {
      if (typeof content.i18n[lang] !== 'object' || Array.isArray(content.i18n[lang])) continue;
      
      if (content.i18n[lang].summary) {
        continue;
      }

      // Try to find the markdown file
      let mdFile = `${lang}.md`;
      let mdPath = path.join(dirPath, mdFile);
      
      if (!fs.existsSync(mdPath)) {
          // Try index.md
          mdPath = path.join(dirPath, 'index.md');
      }

      if (fs.existsSync(mdPath)) {
        console.log(`Generating summary for ${dir} [${lang}]...`);
        const mdContent = fs.readFileSync(mdPath, 'utf-8');
        const summary = await generateSummary(mdContent, lang);
        
        if (summary) {
          content.i18n[lang].summary = summary;
          updated = true;
        }
      } else {
          console.warn(`Markdown file not found for ${dir} [${lang}]`);
      }
    }

    if (updated) {
      fs.writeFileSync(contentJsonPath, JSON.stringify(content, null, 2) + '\n');
      console.log(`Updated content.json for ${dir}`);
    }
  }
}

processArticles().catch(console.error);
