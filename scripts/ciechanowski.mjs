// Imports articles from ciechanow.ski, whose demos defuddle drops. The article becomes
// Markdown with one `<div data-demo>` line per demo, and the scripts, styles and models
// the demos need are saved under public/demos/<slug>/. src/lib/demos.ts runs them.
import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://ciechanow.ski';
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: '\u00a0', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', times: '×' };
const VOID_TAGS = new Set(['img', 'br', 'hr']);

export function isCiechanowskiUrl(url) {
  return /^https?:\/\/(?:www\.)?ciechanow\.ski\/[^/?#]+/i.test(url);
}

function decodeEntities(text) {
  return text.replace(/&(#x?[\da-f]+|\w+);/gi, (entity, name) => {
    if (name[0] === '#') return String.fromCodePoint(/^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
    if (!(name in ENTITIES)) throw new Error(`Unknown HTML entity ${entity}.`);
    return ENTITIES[name];
  });
}

// The pages are generated from Markdown, so a strict little parser is enough. Anything it
// does not expect is an error, because the alternative is losing part of an article.
function parseHtml(html) {
  const root = { tag: 'root', attributes: {}, children: [] };
  const open = [root];
  for (const [token, closing, tag, attributes] of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-z][a-z0-9]*)((?:"[^"]*"|[^">])*)>|[^<]+/gi)) {
    const parent = open.at(-1);
    if (token.startsWith('<!--')) continue;
    if (!tag) parent.children.push(decodeEntities(token));
    else if (closing) {
      if (parent.tag !== tag) throw new Error(`Found </${tag}> inside <${parent.tag}>.`);
      open.pop();
    } else {
      const node = { tag, attributes: {}, children: [] };
      for (const [, name, value] of attributes.matchAll(/([\w-]+)="([^"]*)"/g)) node.attributes[name] = decodeEntities(value);
      parent.children.push(node);
      if (!VOID_TAGS.has(tag)) open.push(node);
    }
  }
  return root;
}

const hasClass = (node, name) => (node.attributes?.class ?? '').split(/\s+/).includes(name);

function inlineMarkdown(nodes) {
  return nodes.map((node) => {
    if (typeof node === 'string') return node.replace(/\s+/g, ' ').replace(/[\\`*_[\]<>]/g, '\\$&');

    const { tag, attributes, children } = node;
    const content = () => inlineMarkdown(children);
    if (tag === 'em') return `*${content()}*`;
    if (tag === 'strong') return `**${content()}**`;
    if (tag === 'span') {
      const color = (attributes.class ?? '').match(/^color_\w+$/)?.[0];
      if (color) {
        // Always wrapped in <strong>, which <b> stands for here.
        const inner = children.length === 1 && children[0].tag === 'strong' ? children[0].children : children;
        return `<b class="${color}">${inlineMarkdown(inner)}</b>`;
      }
      // One name has style="#111", which browsers ignore.
      if (!attributes.class && !attributes.id) return content();
      if (attributes.id === 'global_animate_on') return `<span data-demo-when="playing">${content()}</span>`;
      if (attributes.id === 'global_animate_off') return `<span data-demo-when="paused">${content()}</span>`;
    }
    if (tag === 'a') {
      if (hasClass(node, 'hanchor')) return '';
      if (attributes.onclick) {
        const call = attributes.onclick.match(/^(\w+)\((true|false)?\);\s*return false;$/);
        if (!call) throw new Error(`Unexpected link action: ${attributes.onclick}`);
        return `<button type="button" data-demo-action="${call[1]}${call[2] ? `:${call[2]}` : ''}">${content()}</button>`;
      }
      return `[${content()}](${new URL(attributes.href, ORIGIN)})`;
    }
    throw new Error(`Unsupported inline element <${tag} ${JSON.stringify(attributes)}>.`);
  }).join('');
}

function blocksMarkdown(nodes) {
  const blocks = [];
  let demo = null;

  for (const node of nodes) {
    if (typeof node === 'string') {
      if (node.trim()) throw new Error(`Text outside any paragraph: ${node.trim().slice(0, 80)}`);
      continue;
    }
    const { tag, attributes, children } = node;
    const id = attributes.id ?? '';

    if (tag === 'div' && hasClass(node, 'drawer_container')) {
      demo = { id, parts: [`<div class="${attributes.class}" data-id="${id}"></div>`] };
      blocks.push(demo);
    } else if (tag === 'div' && demo && /^_(?:sl|seg)\d+$/.test(id.replace(demo.id, ''))) {
      demo.parts.push(`<div${attributes.class ? ` class="${attributes.class}"` : ''} data-id="${id}"></div>`);
    } else if (tag === 'p' && children.some((child) => /_explainer$/.test(child.attributes?.class ?? ''))) {
      // Captions that the demo above shows one at a time.
      for (const caption of children.filter((child) => typeof child !== 'string')) {
        demo.parts.push(`<div data-caption="${caption.attributes.class}">${inlineMarkdown(caption.children)}</div>`);
      }
    } else if (tag === 'p') {
      blocks.push(inlineMarkdown(children).trim());
    } else if (/^h[1-5]$/.test(tag)) {
      // The article title is the only level 1 heading here.
      blocks.push(`${'#'.repeat(Number(tag[1]) + 1)} ${inlineMarkdown(children).trim()}`);
    } else {
      throw new Error(`Unsupported element <${tag} ${JSON.stringify(attributes)}>.`);
    }
  }

  // One line per demo, so that a blank line never ends the HTML block early.
  return blocks
    .map((block) => (typeof block === 'string' ? block : `<div data-demo="${block.id}">${block.parts.join('')}</div>`))
    .join('\n\n');
}

export function convertPage(html) {
  const start = html.indexOf('<div class="article">');
  const end = html.indexOf('<div id="footer">');
  if (start === -1 || end === -1) throw new Error('This page does not look like a ciechanow.ski article.');

  // Cut at the article's own closing tag, which is followed by those of the page around it.
  let depth = 0;
  let length = 0;
  for (const match of html.slice(start, end).matchAll(/<(\/?)div\b[^>]*>/g)) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) {
      length = match.index + match[0].length;
      break;
    }
  }
  const article = parseHtml(html.slice(start, start + length)).children[0];
  const child = (name) => article.children.find((node) => hasClass(node, name));

  return {
    title: inlineMarkdown(child('post_title').children[0].children).trim(),
    published: child('post_date').children.join('').trim(),
    body: blocksMarkdown(child('padding_wrapper').children)
  };
}

// The scripts expect to own the page. This makes them wait until the demos are in place,
// and load their models from our copy. Returns the paths of those models.
export function adaptScript(script, publicPath) {
  const models = [];
  const adapted = script
    .replaceAll('"DOMContentLoaded"', '"demos:start"')
    .replace(/"(\/(?:models|images)\/[^"]+)"/g, (_, file) => {
      models.push(file);
      return `"${publicPath}/${path.posix.basename(file)}"`;
    });
  return { script: adapted, models };
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: status ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

export async function importCiechanowski(url) {
  const html = (await download(url)).toString('utf-8');
  const { title, published, body } = convertPage(html);

  const slug = new URL(url).pathname.split('/')[1];
  if (!/^[\w-]+$/.test(slug)) throw new Error(`Unexpected article address: ${url}`);
  const publicPath = `/demos/${slug}`;
  const demosDir = path.resolve(process.cwd(), 'public/demos');
  const articleDir = path.join(demosDir, slug);

  const scriptUrl = html.match(/<script defer src="(\/js\/(?!base\.js)[\w-]+\.js)"/)?.[1];
  const styleUrl = html.match(/<link href="(\/css\/(?!base\.css)[\w-]+\.css)"/)?.[1];
  if (!scriptUrl || !styleUrl) throw new Error('Could not find the script and styles of the demos.');

  const files = new Map();
  for (const [name, source] of [['base.js', '/js/base.js'], ['article.js', scriptUrl]]) {
    const { script, models } = adaptScript((await download(ORIGIN + source)).toString('utf-8'), publicPath);
    files.set(path.join(articleDir, name), script);
    for (const model of models) files.set(path.join(articleDir, path.posix.basename(model)), await download(ORIGIN + model));
  }
  files.set(path.join(articleDir, 'article.css'), await download(ORIGIN + styleUrl));
  files.set(path.join(demosDir, 'play_pause.png'), await download(`${ORIGIN}/images/play_pause.png`));

  // Written last, so a failed download leaves nothing behind.
  fs.mkdirSync(articleDir, { recursive: true });
  for (const [file, content] of files) fs.writeFileSync(file, content);
  console.log(`-> Demo files: public${publicPath}`);

  return {
    markdown: `---\ntitle: ${title}\nsource: ${url}\npublished: ${published}\n---\n\n# ${title}\n\n${body}\n`,
    details: { author: 'Bartosz Ciechanowski', demos: publicPath }
  };
}
