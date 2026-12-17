import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { loadArticles } from '../scripts/content.js';

const articles = loadArticles();
const read = (f) => readFileSync('dist/' + f, 'utf8');
test('every guide has a complete, crawlable document and working outline', () => {
  const sitemap = read('sitemap.xml');
  assert.equal(articles.length, 18);
  assert.equal(sitemap.match(/<loc>/g).length, articles.length);
  for (const a of articles) {
    const html = read(a.path === '/' ? 'index.html' : a.slug + '.html');
    assert.equal(html.match(/<h1 /g).length, 1);
    assert.equal(html.match(/aria-current="page"/g).length, 1);
    assert.ok(html.includes(a.html));
    assert.ok(
      html.includes(
        '<link rel="canonical" href="' +
          (process.env.DOCS_ORIGIN || 'https://docs.sarvas.tech') +
          a.path +
          '"',
      ),
    );
    for (const h of a.headings) assert.ok(html.includes('href="#' + h.id + '"'));
    assert.ok(!html.includes('@features'));
    assert.ok(!html.includes('{{'));
  }
});
test('only published guides enter the local search index and static output', () => {
  const script = read('assets/search.js');
  assert.ok(script.startsWith('window.sarvasGuides='));
  const index = JSON.parse(script.slice('window.sarvasGuides='.length, -1));
  assert.deepEqual(
    index.map((a) => a.path),
    articles.map((a) => a.path),
  );
  assert.ok(!read('assets/search.js').includes('SARVAS-Docs-Preview'));
  for (const f of readdirSync('dist', { recursive: true }))
    assert.doesNotMatch(f, /(\.md|\.zip|\.env|\.pem|\.map|\.git)$|preview\.png|^docs[\\/]/i);
});
