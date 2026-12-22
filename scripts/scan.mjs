// Fails when a committed text file looks like it holds a secret or real personal data.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RULES = {
  email: /[\w.+-]+@(?!digitalprojects\.dev|example\.)[\w-]+\.[a-z]{2,}/i,
  phone: /(?<!\d)(?!5511999999999)55\d{2}9\d{8}(?!\d)/,
  cpf: /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/,
  cnpj: /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/,
  secret: /(ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|AIza[0-9A-Za-z_-]{30,})/,
  placeId: /ChIJ[\w-]{20,}/,
};

export function scan(root) {
  const hits = [];
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    const path = join(entry.parentPath, entry.name);
    if (!entry.isFile() || /[\\/](\.git|node_modules)[\\/]/.test(path) || /\.(pdf|png|zip)$/i.test(path) || /scan\.mjs$|\.test\.js$/.test(path)) continue;
    const content = readFileSync(path, 'utf8');
    for (const [name, rule] of Object.entries(RULES)) if (rule.test(content)) hits.push(`${name}: ${path}`);
  }
  return hits;
}

if (process.argv[1]?.endsWith('scan.mjs')) {
  const hits = scan(fileURLToPath(new URL('..', import.meta.url)));
  console.log(hits.join('\n') || 'scan: clean');
  process.exitCode = hits.length ? 1 : 0;
}
