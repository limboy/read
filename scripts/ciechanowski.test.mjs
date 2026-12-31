import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adaptScript, convertPage } from './ciechanowski.mjs';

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
  assert.throws(() => convertPage(page('<table><tr><td>1</td></tr></table>')), /Unsupported element <table/);
});

test('points a script at our copy of its models', () => {
  assert.deepEqual(adaptScript('on("DOMContentLoaded"); get("/models/a.dat")', '/demos/watch'), {
    script: 'on("demos:start"); get("/demos/watch/a.dat")',
    models: ['/models/a.dat']
  });
});
