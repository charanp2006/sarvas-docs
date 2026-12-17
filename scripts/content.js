import MarkdownIt from 'markdown-it';
import { readFileSync, readdirSync } from 'node:fs';
import { icon } from './icons.js';

const md = new MarkdownIt({ html: false });
export const esc = md.utils.escapeHtml;
export const screenshots = {
  'rules.png': [976, 512],
  'answer.png': [910, 210],
  'plan.png': [976, 280],
  'diff.png': [976, 503],
};
const groups = ['Getting started', 'Using SARVAS', 'AI & billing', 'Developers', 'Resources'];
const order =
  'intro quickstart connect-github repository-rules ask build approvals readme tasks permissions models billing api self-hosting self-hosting/docker security troubleshooting faq'.split(
    ' ',
  );
const diagram = readFileSync('templates/diagram.svg', 'utf8');
const features = [
  [
    'ask',
    'Ask about your code',
    'Get answers with citations to the exact files and lines in your repository.',
  ],
  ['build', 'Request a change', 'Describe what you need, review the plan and inspect the diff.'],
  ['readme', 'Manage your README', 'Draft or remove a README with a preview before opening a pull request.'],
];

function readArticle(file) {
  const raw = readFileSync('content/' + file, 'utf8').replaceAll('\r\n', '\n');
  const parts = raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/);
  if (!parts) throw Error('Missing frontmatter in ' + file);
  const article = {};
  for (const line of parts[1].split('\n')) {
    const [key, ...value] = line.split(': ');
    if (!/^[a-z]+$/.test(key) || key in article) throw Error('Invalid metadata in ' + file);
    article[key] = value.join(': ').trim();
  }
  if (article.status === 'draft') return null;
  const { slug, group, status, updated } = article;
  if (
    status !== 'published' ||
    !article.title ||
    !article.summary ||
    !article.aliases ||
    !order.includes(slug) ||
    !groups.includes(group) ||
    !/^[a-z]+$/.test(article.icon) ||
    !/^\d{4}-\d\d-\d\d$/.test(updated) ||
    !Number.isFinite(Date.parse(updated)) ||
    new Date(updated).toISOString().slice(0, 10) !== updated
  )
    throw Error('Invalid article metadata in ' + file);
  icon(article.icon);
  return { ...article, file, body: parts[2], path: slug === 'intro' ? '/' : '/' + slug };
}

function render(article, pages) {
  const { body, slug } = article;
  const headings = [{ id: 'overview', title: 'Overview' }];
  const tokens = md.parse(body, {});
  const text = [];
  for (const [i, t] of tokens.entries()) {
    if (t.type === 'heading_open') {
      const title = tokens[i + 1].content;
      const id = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      if (!id || t.tag !== 'h2' || headings.some((h) => h.id === id))
        throw Error('Invalid heading in ' + slug + ': ' + title);
      headings.push({ title, id });
      t.attrSet('id', id);
    }
    if (t.type === 'inline') {
      if (/<\/?[a-z!][^>]*>/i.test(t.content) || /\]\(\s*(javascript|data|vbscript):/i.test(t.content))
        throw Error('Unsafe markup in ' + slug);
      for (const c of t.children) {
        if (c.type === 'image') {
          const file = c.attrGet('src');
          if (!Object.hasOwn(screenshots, file) || !c.content.trim())
            throw Error('Unreviewed image or missing alt in ' + slug);
          const [width, height] = screenshots[file];
          c.attrSet('src', '../'.repeat(slug.split('/').length - 1) + 'assets/' + file);
          c.attrSet('width', String(width));
          c.attrSet('height', String(height));
          c.attrSet('loading', 'lazy');
          c.attrSet('class', 'screenshot');
        }
        if (c.type === 'text' || c.type === 'code_inline') text.push(c.content);
        if (c.type === 'link_open') {
          const href = c.attrGet('href');
          if (!/^(https:\/\/|http:\/\/localhost:8765\/|\/(?!\/)|#)/.test(href) || href.includes('\\'))
            throw Error('Invalid URL: ' + href);
        }
      }
    }
  }
  if (headings.length < 2) throw Error('Missing sections in ' + slug);
  let html = md.renderer.render(tokens, md.options, {});
  html = html.replace(/<h2 id="([\w-]+)">(.*?)<\/h2>/g, '<h2 id="$1"><a href="#$1">$2</a></h2>');
  if (slug === 'intro') {
    const rows = features.map(([id, title, desc]) => {
      const page = pages.find((p) => p.slug === id);
      return (
        '<a class="feature" href="' +
        page.path +
        '"><span class="tile">' +
        icon(page.icon) +
        '</span><span><strong>' +
        title +
        '</strong><small>' +
        desc +
        '</small></span>' +
        icon('next') +
        '</a>'
      );
    });
    html = diagram + html.replace('<p>@features</p>', rows.join('\n'));
  }
  return { ...article, headings, html, text: text.join(' ').replace('@features', '') };
}

export function loadArticles() {
  const pages = readdirSync('content', { recursive: true })
    .filter((f) => f.endsWith('.md'))
    .map(readArticle)
    .filter(Boolean)
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  if (pages.length !== order.length || pages.some((p, i) => p.slug !== order[i]))
    throw Error('Published slugs must be unique and match the navigation order.');
  return pages.map((article) => render(article, pages));
}
