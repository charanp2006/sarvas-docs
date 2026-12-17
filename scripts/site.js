const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const { root, page } = document.body.dataset;
const local = location.protocol === 'file:';
const url = (path) => (local ? root + (path === '/' ? 'index' : path.slice(1)) + '.html' : path);
if (local) {
  for (const link of $$('a[href^="/"]')) {
    const [path, hash] = link.getAttribute('href').split('#');
    link.href = url(path) + (hash ? '#' + hash : '');
  }
}
if (page === '/') {
  const legacy = {
    intro: '/',
    quickstart: '/quickstart',
    github: '/connect-github',
    rules: '/repository-rules',
    ask: '/ask',
    build: '/build',
    readme: '/readme',
    tasks: '/tasks',
    models: '/models',
    billing: '/billing',
    api: '/api',
    hosting: '/self-hosting',
    help: '/troubleshooting',
  };
  const [slug, heading] = location.hash.slice(1).split('/');
  if (Object.hasOwn(legacy, slug)) {
    const anchors = {
      steps: 'steps',
      details: 'details',
      example: 'example',
      workflow: 'how-it-works',
      features: 'what-can-you-do',
      start: 'get-started',
    };
    location.replace(url(legacy[slug]) + (Object.hasOwn(anchors, heading) ? '#' + anchors[heading] : ''));
  }
}
const theme = $('#theme');
function updateTheme() {
  const dark = document.documentElement.classList.contains('dark');
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Use light theme' : 'Use dark theme';
}
theme.onclick = () => {
  document.documentElement.classList.toggle('dark');
  updateTheme();
  try {
    localStorage.setItem(
      'sarvasPreviewTheme',
      theme.getAttribute('aria-pressed') === 'true' ? 'dark' : 'light',
    );
  } catch {}
};
updateTheme();

const sidebar = $('#side'),
  menu = $('#menu');
const compact = matchMedia('(max-width:850px)');
function drawer(open) {
  document.body.classList.toggle('open', open);
  $('#shade').hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
  $('header').inert = $('main').inert = $('footer').inert = open;
  if (open) {
    sidebar.setAttribute('role', 'dialog');
    sidebar.setAttribute('aria-modal', 'true');
    $('.dismiss').focus();
    $('.navlink.active')?.scrollIntoView({ block: 'nearest' });
  } else {
    sidebar.removeAttribute('role');
    sidebar.removeAttribute('aria-modal');
    if (compact.matches) menu.focus();
  }
}
menu.onclick = () => drawer(true);
$('#shade').onclick = $('.dismiss').onclick = () => drawer(false);
compact.onchange = () => drawer(false);
sidebar.onkeydown = (e) => {
  if (e.key !== 'Tab' || !compact.matches) return;
  const first = $('.dismiss'),
    last = $$('.navlink').at(-1);
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  }
  if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
};
if (!compact.matches) {
  const active = $('.navlink.active');
  if (active) sidebar.scrollTop = Math.max(0, active.offsetTop - sidebar.clientHeight * 0.65);
}

const heads = $$('article h1, article h2');
const outline = $$('.outline a');
function highlight() {
  let heading = heads.filter((h) => h.getBoundingClientRect().top < 125).pop() || heads[0];
  if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
    heading = heads.at(-1);
  for (const a of outline) {
    const current = a.hash === '#' + heading.id;
    a.classList.toggle('current', current);
    if (current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
for (const a of outline)
  a.onclick = () => {
    $('#mobile').open = false;
  };
addEventListener('scroll', highlight, { passive: true });
highlight();
const oldHeading = { details: 1, steps: 2, example: 3 }[location.hash.slice(1)];
if (typeof oldHeading === 'number') {
  const h = heads[oldHeading] || heads.at(-1);
  location.replace('#' + h.id);
}

for (const pre of $$('pre')) {
  const button = document.createElement('button');
  button.className = 'copy';
  button.textContent = 'Copy';
  button.setAttribute('aria-live', 'polite');
  button.onclick = async () => {
    const code = pre.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent.trimEnd());
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      button.textContent = 'Selected';
    }
    setTimeout(() => (button.textContent = 'Copy'), 2000);
  };
  pre.append(button);
}

// The local index is fetched once, only when the reader opens search.
const dialog = $('dialog'),
  input = $('input'),
  results = $('#results'),
  count = $('#count');
let loading;
function search() {
  if (!window.sarvasGuides) return;
  const words = input.value.toLowerCase().match(/[a-z0-9]+/g) || [];
  const ranked = [];
  for (const guide of window.sarvasGuides) {
    const fields = [guide.title, guide.aliases, guide.sections, guide.summary, guide.text].map((x) =>
      x.toLowerCase(),
    );
    const scores = words.map((word) => fields.findIndex((f) => f.includes(word)));
    if (scores.includes(-1)) continue;
    const phrase = words.join(' ');
    const bonus = !phrase ? 0 : fields[0] === phrase ? 40 : fields[1].includes(phrase) ? 18 : 0;
    ranked.push({ guide, score: scores.reduce((n, i) => n + [12, 8, 5, 3, 1][i], bonus) });
  }
  results.replaceChildren();
  count.textContent = ranked.length
    ? ranked.length + ' guide' + (ranked.length === 1 ? '' : 's')
    : 'No matches. Try “GitHub” or “billing”.';
  for (const { guide } of ranked.sort((a, b) => b.score - a.score)) {
    const link = document.createElement('a'),
      summary = document.createElement('small');
    link.href = url(guide.path);
    link.className = 'result';
    link.textContent = guide.title;
    summary.textContent = guide.group + ' · ' + guide.summary;
    link.append(summary);
    results.append(link);
  }
  results.scrollTop = 0;
}
function openSearch() {
  if (document.body.classList.contains('open')) drawer(false);
  dialog.showModal();
  input.value = '';
  input.focus();
  if (window.sarvasGuides) return search();
  count.textContent = 'Loading guides…';
  if (loading) return;
  loading = document.createElement('script');
  loading.src = root + 'assets/search.js';
  loading.onload = search;
  loading.onerror = () => {
    count.textContent = 'Search is unavailable. Browse the guides from the menu or reopen search to retry.';
    loading.remove();
    loading = null;
  };
  document.head.append(loading);
}
$('.search').onclick = openSearch;
if (/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd').textContent = '⌘ K';
input.oninput = search;
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest('a,button')) dialog.close();
};
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (dialog.open) dialog.close();
    else openSearch();
  }
  if (e.key === 'Escape' && document.body.classList.contains('open')) drawer(false);
  if (!dialog.open) return;
  const links = $$('.result'),
    i = links.indexOf(document.activeElement);
  if (e.key === 'Enter' && e.target === input) links[0]?.click();
  if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    (links[i + (e.key === 'ArrowDown' ? 1 : -1)] || input).focus();
  }
});
if (location.hash === '#search') openSearch();
