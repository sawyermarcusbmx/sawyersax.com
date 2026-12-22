// Lists every "[placeholder]" still in src/data. Exits 1 if any remain.
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../src/data/', import.meta.url);
let count = 0;

function walk(value, path) {
  if (typeof value === 'string') {
    if (/^\s*\[.*\]\s*$/s.test(value)) {
      console.log(`${path}: ${value}`);
      count++;
    }
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walk(child, `${path} > ${key}`);
  }
}

for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  walk(JSON.parse(readFileSync(new URL(file, dir), 'utf8')), file);
}
console.log(count ? `\n${count} placeholder(s) left to replace.` : 'No placeholders left.');
process.exit(count ? 1 : 0);
