import assert from 'node:assert/strict';
import test from 'node:test';
import { findArticleDate, parseDate } from './article-date.mjs';

test('parses the date formats that sources use', () => {
  assert.equal(parseDate('2023-11-14T17:56:12+00:00, 2023-11-14T17:56:12Z'), '2023-11-14');
  assert.equal(parseDate('July 2023'), '2023-07');
  assert.equal(parseDate('Sept. 4, 2023'), '2023-09-04');
  assert.equal(parseDate('13 May 2017'), '2017-05-13');
  assert.equal(parseDate('2023-02-31'), '');
  assert.equal(parseDate('Marching on'), '');
});

test('prefers the published date, then the URL, then the body', () => {
  const url = 'https://example.com/2020/03/30/slug/';
  assert.equal(findArticleDate({ published: '2019-01-02', url }), '2019-01-02');
  assert.equal(findArticleDate({ url, body: 'July 2023' }), '2020-03-30');
  assert.equal(findArticleDate({ url: 'https://example.com/a', body: '# Title\n\nJuly 2023  \n\nText' }), '2023-07');
  assert.equal(findArticleDate({ body: 'It happened in July 2023' }), '');
});

test('uses the URL day when the published time is a UTC day off', () => {
  assert.equal(findArticleDate({ published: '2014-12-18T03:36:51+00:00', url: 'https://example.com/2014/12/17/slug/' }), '2014-12-17');
});

test('completes a year and month from the URL with an Idle Words day line', () => {
  const url = 'https://idlewords.com/2003/12/slug.htm';
  assert.equal(findArticleDate({ url, body: '[logo](/)\n\n**12.17.**\n\nText' }), '2003-12-17');
  assert.equal(findArticleDate({ url, body: 'Text' }), '2003-12');
});
