import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { RULES, scan } from '../scripts/scan.mjs';
import { server } from '../scripts/serve.mjs';
import { TEXT, footerYear, pick, price } from '../public/i18n.js';

const read = (p) => readFileSync(new URL(`../public/${p}`, import.meta.url), 'utf8');

test('every cached and linked file is served', async () => {
  const app = server();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${app.address().port}`;
  try {
    const files = ['./', 'index.html', 'style.css', 'app.js', 'i18n.js', 'manifest.webmanifest', 'icons/icon.svg', 'assets/menu-demo.json'];
    assert.deepEqual(JSON.parse(read('sw.js').match(/const FILES = (\[.*?\]);/)[1].replaceAll("'", '"')), files, 'sw.js cache list changed');
    for (const file of files) assert.equal((await fetch(new URL(file, `${base}/`))).status, 200, file);
    for (const path of ['/_headers', '/../package.json', '/constructor']) assert.equal((await fetch(base + path)).status, 404);
  } finally {
    app.close();
  }
});

test('both fictitious venues are complete in every language', () => {
  const data = JSON.parse(read('assets/menu-demo.json'));
  assert.deepEqual(data.venues.map((v) => v.name), ['XPTO-Charm Restaurant Ltd.', 'XYZ Bistrô Ltd.']);
  for (const v of data.venues) for (const s of v.sections) {
    assert.ok(s.title.en && s.title.fr);
    for (const i of s.items) assert.ok(i.name.en && i.name.fr && i.price > 0);
  }
  assert.deepEqual(Object.keys(TEXT.fr), Object.keys(TEXT.en));
});

test('language, price and year', () => {
  assert.equal(pick(['fr-FR']), 'fr');
  assert.equal(pick(['de-DE']), 'en');
  assert.match(price(21, 'BRL', 'en'), /21\.00/);
  assert.equal(footerYear('2026', new Date(2027, 0, 1)), 2027);
});

test('the repository holds no secrets or personal data', () => {
  assert.deepEqual(scan(fileURLToPath(new URL('..', import.meta.url))), []);
  assert.ok(RULES.secret.test(`ghp_${'a'.repeat(36)}`));
});

test('the backend stub validates the demo data and both posts exist', async () => {
  const { isDemoMenuResponse } = await import('../backend-stub/contract.example.ts');
  assert.equal(isDemoMenuResponse(JSON.parse(read('assets/menu-demo.json'))), true);
  assert.equal(isDemoMenuResponse({ currency: 'BRL', venues: [{}] }), false);
  const posts = readFileSync(new URL('../docs/POSTS.md', import.meta.url), 'utf8');
  for (const id of ['#xpto-charm', '#xyz-bistro']) assert.ok(posts.includes(id));
});
