import fs from 'node:fs';
import path from 'node:path';
import { TASKS_DIR, printTasks, readOutput, resetDir, writeTask } from './ai-tasks.mjs';

// Without flags: writes one AI task per missing summary. With --apply: merges the outputs.
const APPLY = process.argv.includes('--apply');
const SUMMARY_TASKS_DIR = path.join(TASKS_DIR, 'summaries');
const CONTENT_DIR = path.resolve(process.cwd(), 'content');

const INSTRUCTIONS = {
  zh: '请为源文件中的文章写一个大约 100-150 字的摘要。摘要应简洁且引人入胜，适合作为 Open Graph 描述。使用中文。输出文件中只写摘要内容，不要包含任何前言或推导过程。',
  en: 'Summarize the article in the source file in about 150 characters. The summary should be concise and engaging, suitable for an Open Graph description. Use English. Write only the summary, no preamble or reasoning.'
};

function processArticles() {
  const taskPaths = [];
  if (!APPLY) resetDir(SUMMARY_TASKS_DIR);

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
        const name = `${dir}.${lang}`;
        const outputPath = path.join(SUMMARY_TASKS_DIR, `${name}.output.txt`);

        if (!APPLY) {
          const source = fs.readFileSync(mdPath, 'utf-8').slice(0, 5000);
          taskPaths.push(writeTask(SUMMARY_TASKS_DIR, name, {
            instructions: INSTRUCTIONS[lang] ?? INSTRUCTIONS.en,
            source,
            outputPath
          }));
          continue;
        }

        const summary = readOutput(outputPath).replace(/^"|"$/g, '');
        if (summary) {
          content.i18n[lang].summary = summary;
          updated = true;
        } else {
          console.warn(`No summary output for ${dir} [${lang}]`);
          process.exitCode = 1;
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

  if (APPLY) return;
  if (taskPaths.length === 0) console.log('No summaries are missing.');
  else printTasks(taskPaths, 'npm run generate:summaries -- --apply');
}

processArticles();
