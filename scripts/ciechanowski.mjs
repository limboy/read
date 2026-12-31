// Imports articles from ciechanow.ski, whose demos defuddle drops. The article becomes
// Markdown with one `<div data-demo>` line per demo, and the scripts, styles and models
// the demos need are saved under public/demos/<slug>/. src/lib/demos.ts runs them.
import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://ciechanow.ski';
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: '\u00a0', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', times: '×', middot: '·', mu: 'μ', rho: 'ρ' };
const VOID_TAGS = new Set(['img', 'br', 'hr']);
// Text that a script would color letter by letter, once, in the text shown at that moment.
const GRADIENT_WORDS = /\b(?:speed_gradient|elevation_gradient|gradient_word)\b/;
const WRAPPERS = ['dark_light_bg', 'bg_content', 'dark_light_bg_grad_top', 'dark_light_bg_grad_bottom'];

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
    if (token.startsWith('<!--')) continue;
    // Browsers read </br> as <br>, and end a table cell where the next one starts.
    const isBreak = closing && tag === 'br';
    if (open.at(-1).tag === 'td' && ((tag === 'td' && !closing) || (tag === 'tr' && closing))) open.pop();
    const parent = open.at(-1);
    if (closing && tag === 'td' && parent.tag === 'tr') continue;
    if (!tag) parent.children.push(decodeEntities(token));
    else if (closing && !isBreak) {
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

const isElement = (node) => typeof node !== 'string';
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function htmlAttributes({ class: className, style, colspan }) {
  // One name has style="#111", which browsers ignore.
  const kept = { class: className, style: style?.includes(':') ? style : undefined, colspan };
  return Object.entries(kept).map(([name, value]) => (value ? ` ${name}="${escapeHtml(value)}"` : '')).join('');
}

function findAll(node, test) {
  return node.children.filter(isElement).flatMap((child) => [...(test(child) ? [child] : []), ...findAll(child, test)]);
}

const hasClass = (node, name) => (node.attributes?.class ?? '').split(/\s+/).includes(name);

// Demos, tables and equations stay HTML, on one line so that a blank one never ends them early.
// Ids move to data-id, since the page shows the same demo in several places.
function blockHtml(node, inDemo = true) {
  if (!isElement(node)) return escapeHtml(node.replace(/\s+/g, ' '));
  const { tag, attributes, children } = node;
  if (VOID_TAGS.has(tag)) return `<${tag}>`;
  // A demo is shown once for both languages, so its words are marked to hold both.
  const isLabel = inDemo && tag === 'td' && children.length > 0 && !children.some(isElement) && /[a-z]/i.test(children.join(''));
  const id = inDemo && attributes.id ? ` data-id="${attributes.id}"` : '';
  // Spaces only matter between words, not between the boxes around them.
  const isLayout = /^(?:table|tr)$/.test(tag) || (tag === 'div' && inDemo);
  const content = children.filter((child) => !isLayout || isElement(child) || child.trim()).map((child) => blockHtml(child, inDemo)).join('');
  return `<${tag}${htmlAttributes(attributes)}${id}${isLabel ? ' data-caption=""' : ''}>${tag === 'td' ? content.trim() : content}</${tag}>`;
}

const button = (action, content, className) =>
  `<button type="button"${className ? ` class="${className}"` : ''} data-demo-action="${action}">${content}</button>`;

function inlineSpan({ attributes, children }) {
  const className = attributes.class ?? '';
  const onlyChild = children.length === 1 && isElement(children[0]) ? children[0] : undefined;
  if (attributes.id === 'global_animate_on') return `<span data-demo-when="playing">${inlineMarkdown(children)}</span>`;
  if (attributes.id === 'global_animate_off') return `<span data-demo-when="paused">${inlineMarkdown(children)}</span>`;
  if (/\bunit_switch\b/.test(className)) {
    return button(/\b(?:short|long)_time\b/.test(className) ? 'switch_time_units' : 'switch_units', inlineMarkdown(children), className);
  }
  if (GRADIENT_WORDS.test(className)) {
    const colors = [0, 1, 2].map((i) => attributes[`data-color${i}`]).filter(Boolean).map((color) => `#${color}`);
    const style = colors.length > 0 ? ` style="--colors:${colors.join(',')}"` : '';
    return `<span class="${className}"${style}>${inlineMarkdown(children).trim()}</span>`;
  }
  const markup = htmlAttributes(attributes);
  if (!markup) return inlineMarkdown(children);
  // Colored names are always bold.
  return onlyChild?.tag === 'strong'
    ? `<b${markup}>${inlineMarkdown(onlyChild.children)}</b>`
    : `<span${markup}>${inlineMarkdown(children)}</span>`;
}

function inlineMarkdown(nodes) {
  return nodes.map((node) => {
    if (!isElement(node)) return node.replace(/\s+/g, ' ').replace(/[\\`*_[\]<>]/g, '\\$&');

    const { tag, attributes, children } = node;
    const content = () => inlineMarkdown(children);
    if (tag === 'em') return `*${content()}*`;
    if (tag === 'strong') return children.every(isElement) ? `<b>${content()}</b>` : `**${content()}**`;
    if (tag === 'sub' || tag === 'sup') return `<${tag}>${content()}</${tag}>`;
    if (tag === 'span') return inlineSpan(node);
    if (tag === 'a') {
      if (hasClass(node, 'hanchor')) return '';
      if (attributes.onclick) {
        const call = attributes.onclick.match(/^(\w+)\((?:(true|false)?\);\s*return false;|event\))$/);
        if (!call) throw new Error(`Unexpected link action: ${attributes.onclick}`);
        return button(call[1] + (call[2] ? `:${call[2]}` : ''), content());
      }
      return `[${content()}](${new URL(attributes.href, ORIGIN)})`;
    }
    throw new Error(`Unsupported inline element <${tag} ${JSON.stringify(attributes)}>.`);
  }).join('');
}

const isDrawer = (node) => hasClass(node, 'drawer_container');

function blocksMarkdown(nodes, publicPath) {
  const blocks = [];
  const images = [];

  for (const node of nodes) {
    if (!isElement(node)) {
      if (node.trim()) throw new Error(`Text outside any paragraph: ${node.trim().slice(0, 80)}`);
      continue;
    }
    const { tag, attributes, children } = node;
    const drawers = isDrawer(node) ? [node] : tag === 'p' ? [] : findAll(node, isDrawer);
    const pictures = tag === 'div' ? findAll(node, (child) => child.tag === 'img') : [];
    const control = tag === 'div' && attributes.id?.match(/^(.+)_(?:sl|seg)\d+$/)?.[1];
    // Controls and captions follow the demo they belong to.
    const demo = isElement(blocks.at(-1) ?? '') ? blocks.at(-1) : undefined;

    if (WRAPPERS.some((name) => hasClass(node, name))) {
      const inner = blocksMarkdown(children, publicPath);
      blocks.push(...inner.blocks);
      images.push(...inner.images);
    } else if (drawers.length > 0) {
      blocks.push({ names: drawers.map((drawer) => drawer.attributes.id), parts: [blockHtml(node)] });
    } else if (control && demo?.names.includes(control)) {
      demo.parts.push(blockHtml(node));
    } else if (tag === 'p' && demo && children.some((child) => /_explainer$/.test(child.attributes?.class ?? ''))) {
      // Captions that the demo above shows one at a time.
      for (const caption of children.filter(isElement)) {
        demo.parts.push(`<div data-caption="${caption.attributes.class}">${inlineMarkdown(caption.children)}</div>`);
      }
    } else if (tag === 'table' || hasClass(node, 'equation')) {
      blocks.push(blockHtml(node, false));
    } else if (pictures.length > 0 && !findAll(node, () => true).some((child) => child.children.some((text) => !isElement(text) && text.trim()))) {
      for (const { attributes: { src, alt } } of pictures) {
        images.push(src);
        blocks.push(`![${alt}](${publicPath}/${path.posix.basename(src)})`);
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
  return { blocks, images };
}

export function convertPage(html, publicPath) {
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
  const date = child('post_date');
  const heading = child('post_title');
  const content = child('padding_wrapper')?.children ?? article.children.filter((node) => node !== date && node !== heading);
  const { blocks, images } = blocksMarkdown(content, publicPath);

  return {
    title: inlineMarkdown(heading.children[0].children).trim(),
    published: date.children.join('').trim(),
    // Its colors only work on black.
    theme: findAll(article, (node) => hasClass(node, 'dark_light_bg')).length > 0 ? 'dark' : undefined,
    images,
    body: blocks
      .map((block) => (isElement(block) ? `<div data-demo="${block.names[0]}">${block.parts.join('')}</div>` : block))
      .join('\n\n')
  };
}

// The scripts expect to own the page. This makes them wait until the demos are in place,
// load their files from our copy, and leave the text alone, which demos.ts and demos.css
// take care of in every language. Returns the paths of those files.
export function adaptScript(script, publicPath) {
  const files = [];
  const ours = (file) => {
    files.push(file);
    return `${publicPath}/${path.posix.basename(file)}`;
  };
  const adapted = script
    .replaceAll('"DOMContentLoaded"', '"demos:start"')
    .replace(/document\.getElementsByClassName\("(?:unit_switch|speed_gradient|elevation_gradient|gradient_word)"\)/g, '[]')
    // Without this, readers outside the US get imperial units too.
    .replace(/^let metric;$/m, 'let metric = true;')
    // We do not load this font, and the default one has serifs.
    .replace(/px IBM Plex Sans"/g, 'px IBM Plex Sans, sans-serif"')
    .replace(/"(\/images\/[^"]*\/)" \+ asset\.name \+ "(\.\w+)"/g, (_, folder, extension) => {
      for (const [, name] of script.matchAll(/\{ name: "(\w+)"/g)) ours(folder + name + extension);
      return `"${publicPath}/" + asset.name + "${extension}"`;
    })
    .replace(/"(\/(?:models|images)\/[^"]+\.\w+)"/g, (_, file) => `"${ours(file)}"`);
  if (/["'`]\/(?:models|images)\//.test(adapted)) throw new Error('The script loads files in a way the importer does not know.');
  return { script: adapted, files: [...new Set(files)] };
}

export function adaptStyles(styles, script, publicPath) {
  const files = [];
  let adapted = styles.replace(/url\((['"]?)(\/images\/[^'")]+)\1\)/g, (_, quote, file) => {
    files.push(file);
    return `url("${publicPath}/${path.posix.basename(file)}")`;
  });
  // The color scales that the scripts use for gradient words, with the same touch of gray.
  for (const [, name, table] of script.matchAll(/^\s*const (velocity|elevation)_lut = (\[[\s\S]*?\n\s*\]);/gm)) {
    const rows = [...table.matchAll(/\[(\d+), (\d+), (\d+), \d+\]/g)].map((row) => row.slice(1, 4).map(Number));
    const colors = (name === 'elevation' ? rows.slice(1, -1) : rows)
      .map((row) => `rgb(${row.map((value) => Math.round(value * 0.9 + 12.75)).join(' ')})`);
    adapted += `\n\n.${name === 'elevation' ? name : 'speed'}_gradient {\n    --colors: ${colors.join(', ')};\n}\n`;
  }
  return { styles: adapted, files: [...new Set(files)] };
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: status ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

export async function importCiechanowski(url) {
  const slug = new URL(url).pathname.split('/')[1];
  if (!/^[\w-]+$/.test(slug)) throw new Error(`Unexpected article address: ${url}`);
  const publicPath = `/demos/${slug}`;
  const demosDir = path.resolve(process.cwd(), 'public/demos');
  const articleDir = path.join(demosDir, slug);

  const html = (await download(url)).toString('utf-8');
  const { title, published, theme, images, body } = convertPage(html, publicPath);

  const scriptUrl = html.match(/<script defer src="(\/js\/(?!base\.js)[\w-]+\.js)"/)?.[1];
  const styleUrl = html.match(/<link href="(\/css\/(?!base\.css)[\w-]+\.css)"/)?.[1];
  if (!scriptUrl || !styleUrl) throw new Error('Could not find the script and styles of the demos.');

  const text = async (file) => (await download(ORIGIN + file)).toString('utf-8');
  const base = adaptScript(await text('/js/base.js'), publicPath);
  const originalScript = await text(scriptUrl);
  const article = adaptScript(originalScript, publicPath);
  const styles = adaptStyles(await text(styleUrl), originalScript, publicPath);

  const files = new Map([
    [path.join(articleDir, 'base.js'), base.script],
    [path.join(articleDir, 'article.js'), article.script],
    [path.join(articleDir, 'article.css'), styles.styles]
  ]);
  for (const file of new Set([...base.files, ...article.files, ...styles.files, ...images])) {
    files.set(path.join(articleDir, path.posix.basename(file)), await download(ORIGIN + file));
  }
  for (const name of ['play_pause.png', 'play_pause_white.png']) {
    files.set(path.join(demosDir, name), await download(`${ORIGIN}/images/${name}`));
  }

  // Written last, so a failed download leaves nothing behind.
  fs.mkdirSync(articleDir, { recursive: true });
  for (const [file, content] of files) fs.writeFileSync(file, content);
  console.log(`-> Demo files: public${publicPath}`);

  return {
    markdown: `---\ntitle: ${title}\nsource: ${url}\npublished: ${published}\n---\n\n# ${title}\n\n${body}\n`,
    details: { author: 'Bartosz Ciechanowski', demos: publicPath, theme }
  };
}
