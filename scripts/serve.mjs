// Local preview on 127.0.0.1; serves only files that exist inside public/.
import { readFileSync, readdirSync } from 'node:fs';
import http from 'node:http';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webmanifest: 'application/manifest+json' };
const files = new Map(readdirSync(root, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name !== '_headers')
  .map((e) => join(e.parentPath, e.name)).map((f) => [`/${relative(root, f).split(sep).join('/')}`, f]));

export const server = () => http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  const file = files.get(path === '/' ? '/index.html' : path);
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': `${TYPES[file.split('.').pop()]}; charset=utf-8`, 'x-content-type-options': 'nosniff' }).end(readFileSync(file));
});

if (process.argv[1]?.endsWith('serve.mjs')) server().listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080'));
