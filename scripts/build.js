import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc, loadArticles, screenshots } from './content.js';
import { icon } from './icons.js';

const origin = process.env.DOCS_ORIGIN || 'https://docs.sarvas.tech';
if (new URL(origin).origin !== origin || !origin.startsWith('https://'))
  throw Error('Set DOCS_ORIGIN to an HTTPS origin without a trailing slash');
const preview = process.env.VERCEL_ENV === 'preview' || process.env.DOCS_NOINDEX === '1';
const repo = 'https://github.com/hschinmayabharadwaj/Sarvas-AI';
const template = readFileSync('templates/page.html', 'utf8');
const pages = loadArticles();
const icons = Object.fromEntries(
  'menu search github close moon sun external flag right'.split(' ').map((id) => [id, icon(id)]),
);
const missing = {
  path: '/404',
  group: 'Documentation',
  title: 'Page not found',
  headings: [],
  summary: 'This guide may have moved. Try searching by topic or choose a starting point.',
  html: '<p><a href="/">Browse the guides</a> or <a href="/quickstart">start with Quickstart</a>.</p>',
};
function navigation(active) {
  const groups = Map.groupBy(pages, (p) => p.group);
  return [...groups]
    .map(
      ([group, items]) =>
        '<div class="group"><div class="label">' +
        esc(group) +
        '</div>' +
        items
          .map(
            (p) =>
              '<a class="navlink' +
              (p === active ? ' active" aria-current="page' : '') +
              '" href="' +
              p.path +
              '">' +
              icon(p.icon) +
              esc(p.title) +
              '</a>',
          )
          .join('') +
        '</div>',
    )
    .join('\n');
}
function adjacent(p, next) {
  if (!p) return '';
  const rel = next ? 'next' : 'prev';
  const title = esc(p.title);
  const label = next ? 'Next guide' : 'Previous guide';
  const content = next ? title + icons.right : icons.right + title;
  return `<a rel="${rel}" href="${p.path}" aria-label="${label}, ${title}">${content}</a>`;
}
function render(p, i) {
  const root = p === missing ? '/' : './' + '../'.repeat(p.path.split('/').length - 2);
  const vars = {
    ...icons,
    origin,
    root,
    repo,
    path: p.path,
    group: esc(p.group),
    title: esc(p.title),
    summary: esc(p.summary),
    html: p.html,
    robots: preview || p === missing ? 'noindex,follow' : 'index,follow',
    nav: navigation(p),
    canonical: origin + p.path,
    outline: p.headings.map((h) => '<a href="#' + h.id + '">' + esc(h.title) + '</a>').join(''),
    updated: p.updated
      ? '<span>Updated <time datetime="' + p.updated + '">' + p.updated + '</time></span>'
      : '',
    pager: p === missing ? '' : adjacent(pages[i - 1], false) + adjacent(pages[i + 1], true),
  };
  return template.replace(/{{(\w+)}}/g, (_, key) => {
    if (!(key in vars)) throw Error('Missing template field ' + key);
    return vars[key];
  });
}

const output = new Map([...pages, missing].map((p, i) => [p.path, render(p, i)]));
for (const [path, html] of output) {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (ids.length !== new Set(ids).size) throw Error('Duplicate id in ' + path);
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (href.startsWith('http')) continue;
    const [route, anchor] = href.split('#');
    const target = output.get(route || path);
    if (!target || (anchor && !target.includes(' id="' + anchor + '"')))
      throw Error('Broken link in ' + path + ': ' + href);
  }
}

// Only replace a known generated output directory. Never follow a dist symlink.
const dist = fileURLToPath(new URL('../dist', import.meta.url));
if (resolve('dist') !== dist) throw Error('Run the build from the docs repository');
if (existsSync(dist)) {
  if (lstatSync(dist).isSymbolicLink() || !existsSync('dist/.sarvas-build'))
    throw Error('Unexpected dist directory');
  rmSync(dist, { recursive: true });
}
function write(file, text) {
  mkdirSync(dirname('dist/' + file), { recursive: true });
  writeFileSync('dist/' + file, text);
}
write('.sarvas-build', 'SARVAS public documentation');
for (const [path, html] of output) write(path === '/' ? 'index.html' : path.slice(1) + '.html', html);
mkdirSync('dist/assets');
for (const file of [
  ...Object.keys(screenshots),
  'logo.png',
  'manrope.woff2',
  'dm-mono.woff2',
  'manrope-LICENSE.txt',
  'dm-mono-LICENSE.txt',
])
  copyFileSync('assets/' + file, 'dist/assets/' + file);
copyFileSync('styles/site.css', 'dist/assets/site.css');
for (const file of ['site.js', 'theme.js']) copyFileSync('scripts/' + file, 'dist/assets/' + file);
const index = pages.map(({ path, title, group, summary, aliases, headings, text }) => ({
  path,
  title,
  group,
  summary,
  aliases,
  sections: headings.map((h) => h.title).join(' '),
  text,
}));
write('assets/search.js', 'window.sarvasGuides=' + JSON.stringify(index) + ';');
write(
  'robots.txt',
  preview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
);
write(
  'sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map((p) => '  <url><loc>' + origin + p.path + '</loc><lastmod>' + p.updated + '</lastmod></url>')
      .join('\n') +
    '\n</urlset>\n',
);
console.log('Built ' + pages.length + ' public guides, search, sitemap and 404.');
