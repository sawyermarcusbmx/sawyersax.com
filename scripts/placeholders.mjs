// Lists every "[placeholder]" still in content/. Exits 1 if any remain.
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../content/', import.meta.url);
let count = 0;

function walk(value, path) {
  if (typeof value === 'string') {
    if (/^\s*\[.*\]\s*$/s.test(value)) {
      console.log(`${path}: ${value.trim()}`);
      count++;
    }
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walk(child, `${path} > ${key}`);
  }
}

for (const file of readdirSync(dir).filter((f) => /\.(json|md)$/.test(f))) {
  const raw = readFileSync(new URL(file, dir), 'utf8');
  walk(file.endsWith('.json') ? JSON.parse(raw) : raw, file);
}
console.log(count ? `\n${count} placeholder(s) left to replace.` : 'No placeholders left.');
process.exit(count ? 1 : 0);
