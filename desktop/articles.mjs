// Writes resources/articles.json, the list in the app's sidebar, from content/.
// Runs as part of `npm run build:mac`.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..', 'content');

const articles = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((dir) => dir.isDirectory() && fs.existsSync(path.join(root, dir.name, 'content.json')))
  .map(({ name: slug }) => {
    const dir = path.join(root, slug);
    const meta = JSON.parse(fs.readFileSync(path.join(dir, 'content.json'), 'utf8'));
    const { en = {}, zh = {} } = meta.i18n ?? {};
    const link = meta.link ?? '';
    return {
      slug,
      title: zh.title || meta.title_zh || en.title || meta.title || slug,
      titleEn: en.title || meta.title || '',
      summary: [zh.summary, en.summary].filter(Boolean).join(' '),
      author: meta.author ?? '',
      link,
      source: URL.canParse(link) ? new URL(link).hostname.replace(/^www\./, '') : '',
      published: meta.date ?? '',
      added: meta.added ?? '',
      bilingual: ['en.md', 'zh.md'].every((file) => fs.existsSync(path.join(dir, file))),
    };
  });

fs.writeFileSync(path.join(import.meta.dirname, 'resources', 'articles.json'), JSON.stringify(articles));
console.log(`Listed ${articles.length} articles for the app.`);
