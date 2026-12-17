import { pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};
const headers = {
  'Content-Security-Policy': "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'public, max-age=0, must-revalidate',
};
export const server = createServer((req, res) => {
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  const path = req.url.split('?')[0];
  if (/^\/[\w/-]+(?:\.html|\/)$/.test(path) && !path.includes('//')) {
    res.writeHead(308, { Location: path === '/index.html' ? '/' : path.replace(/\.html$|\/$/, '') || '/' });
    return res.end();
  }
  const file = 'dist' + (path === '/' ? '/index.html' : path + (extname(path) ? '' : '.html'));
  const found =
    /^\/[\w./-]*$/.test(path) &&
    !path.includes('..') &&
    types[extname(file)] &&
    existsSync(file) &&
    statSync(file).isFile();
  res.writeHead(found ? 200 : 404, { 'Content-Type': types[found ? extname(file) : '.html'] });
  res.end(readFileSync(found ? file : 'dist/404.html'));
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 4173);
  server.listen(port, '127.0.0.1', () => console.log('Preview http://127.0.0.1:' + port));
}
