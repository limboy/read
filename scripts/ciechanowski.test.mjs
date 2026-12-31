import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adaptScript, adaptStyles, convertPage } from './ciechanowski.mjs';

const page = (body) => `<body><div id="content"><div class="article">
<div class="post_date">May 4, 2022</div>
<h1 class="post_title"><a href="/watch/">A Watch</a></h1>
<div class="padding_wrapper">${body}</div>
</div></div><div id="footer"></div></body>`;

test('reads the title and date', () => {
  const { title, published } = convertPage(page('<p>Hi</p>'));
  assert.deepEqual({ title, published }, { title: 'A Watch', published: 'May 4, 2022' });
});

test('keeps colored names, links and headings', () => {
  const { body } = convertPage(page(
    '<h1 id="power">Power<a href="#power" class="hanchor"><img src="/a.png"/></a> </h1>\n'
    + '<p>It&rsquo;s the <span class="color_red"><strong>barrel</strong></span>, <em>not</em> a <a href="/gears/">gear</a>.</p>'
  ));
  assert.equal(body, '## Power\n\nIt’s the <b class="color_red">barrel</b>, *not* a [gear](https://ciechanow.ski/gears/).');
});

test('puts a demo, its controls and its captions on one line', () => {
  const { body } = convertPage(page(
    '<div class="drawer_container ratio_50" id="train"></div>\n<div id="train_sl0" class="slider_red"></div>\n'
    + '<p><span class="train_explainer" id="x1">It swings</span>\n<span class="train_explainer" id="x2">It locks</span></p>'
  ));
  assert.equal(body, '<div data-demo="train"><div class="drawer_container ratio_50" data-id="train"></div>'
    + '<div class="slider_red" data-id="train_sl0"></div>'
    + '<div data-caption="train_explainer">It swings</div><div data-caption="train_explainer">It locks</div></div>');
});

test('turns script links into buttons', () => {
  const { body } = convertPage(page('<p><a href="#" class="link_button" onclick="global_animate(false);return false;">pause</a></p>'));
  assert.equal(body, '<button type="button" data-demo-action="global_animate:false">pause</button>');
});

test('refuses markup it would otherwise lose', () => {
  assert.throws(() => convertPage(page('<ul><li>1</li></ul>')), /Unsupported element <ul/);
});

test('points a script at our copy of its models', () => {
  assert.deepEqual(adaptScript('on("DOMContentLoaded"); get("/models/a.dat")', '/demos/watch'), {
    script: 'on("demos:start"); get("/demos/watch/a.dat")',
    files: ['/models/a.dat']
  });
});

test('keeps two demos that share a frame, and their controls, together', () => {
  const { body } = convertPage(page(
    '<div class="split_container">\n<div class="drawer_container" id="sky"></div>\n<div class="drawer_container" id="globe"></div>\n</div>\n'
    + '<div class="slider_date" id="sky_sl0"></div>'
  ));
  assert.equal(body, '<div data-demo="sky"><div class="split_container"><div class="drawer_container" data-id="sky"></div>'
    + '<div class="drawer_container" data-id="globe"></div></div><div class="slider_date" data-id="sky_sl0"></div></div>');
});

test('marks the words of a table that holds a demo', () => {
  const { body } = convertPage(page(
    '<table id="t"><tr><td></td><td><div class="drawer_container" id="d"></div></td></td></tr>'
    + '<tr><td class="row_title">mass</td><td>7.3<td>5.9</td></tr></table>'
  ));
  assert.equal(body, '<div data-demo="d"><table data-id="t"><tr><td></td><td><div class="drawer_container" data-id="d"></div></td></tr>'
    + '<tr><td class="row_title" data-caption="">mass</td><td>7.3</td><td>5.9</td></tr></table></div>');
});

test('keeps equations on one line', () => {
  const { body } = convertPage(page('<div class="equation">\nF = m<sub>1</sub></br>\n<span class="c0">a &times; b</span>\n</div>'));
  assert.equal(body, '<div class="equation"> F = m<sub>1</sub><br> <span class="c0">a × b</span> </div>');
});

test('finds the article inside a dark section', () => {
  const { body, theme, images } = convertPage(page(
    '<p>Hi</p><div class="dark_light_bg"><div class="bg_content"><p>Dark</p><div class="img_container"><img src="/images/moon/a.jpg" alt="A"/></div></div></div>'
  ), '/demos/moon');
  assert.deepEqual({ body, theme, images }, { body: 'Hi\n\nDark\n\n![A](/demos/moon/a.jpg)', theme: 'dark', images: ['/images/moon/a.jpg'] });
});

test('turns unit switches and gradient words into markup that needs no script', () => {
  const { body } = convertPage(page(
    '<p><span class="metric_word unit_switch">1 cm</span> <strong><span class="gradient_word" data-color0="3F90CD" data-color1="dddddd"> red</span></strong></p>'
  ));
  assert.equal(body, '<button type="button" class="metric_word unit_switch" data-demo-action="switch_units">1 cm</button> '
    + '<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd">red</span></b>');
});

test('finds images that a script or stylesheet puts together', () => {
  const script = 'let a = [{ name: "sea" }, { name: "sky", big: 1 }]; i.src = "/images/moon/" + asset.name + ".png";';
  assert.deepEqual(adaptScript(script, '/demos/moon'), {
    script: 'let a = [{ name: "sea" }, { name: "sky", big: 1 }]; i.src = "/demos/moon/" + asset.name + ".png";',
    files: ['/images/moon/sea.png', '/images/moon/sky.png']
  });
  assert.deepEqual(adaptStyles(".a { background: url('/images/moon/icons.png') }", '', '/demos/moon'), {
    styles: '.a { background: url("/demos/moon/icons.png") }',
    files: ['/images/moon/icons.png']
  });
});
