// Makes web-sized copies of everything in content/photos, in public/photos, and copies audio/ to public/audio.
// Runs by itself before `npm run dev` and `npm run build`.
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { extname, join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const from = join(root, 'content/photos');
const to = join(root, 'public/photos');
const WIDTHS = [480, 960, 1440];

rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });

const manifest = {};
await Promise.all(readdirSync(from).filter((f) => !f.startsWith('.')).map(async (file) => {
  const ext = extname(file).toLowerCase();
  const key = file.replace(/[^\w.-]+/g, '-');
  if (ext === '.svg') {
    copyFileSync(join(from, file), join(to, key));
    manifest[file] = { src: `/photos/${key}`, sources: [], share: null };
    return;
  }
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    throw new Error(`content/photos/${file}: use a JPG, PNG, WebP or SVG file.`);
  }
  // autoOrient applies the rotation phones store separately.
  const image = sharp(join(from, file)).autoOrient();
  const { autoOrient } = await image.metadata();
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, autoOrient.width)))];
  const base = `${parse(key).name}${ext.replace('.', '-')}`;
  const sources = await Promise.all(widths.map(async (width) => {
    const name = `${base}-${width}.webp`;
    await image.clone().resize({ width }).webp({ quality: 80 }).toFile(join(to, name));
    return { src: `/photos/${name}`, width };
  }));
  const share = `${base}-share.jpg`;
  await image.clone().resize(1200, 630, { fit: 'cover', position: 'attention' })
    .flatten({ background: '#0b0b0b' }).jpeg({ quality: 82 }).toFile(join(to, share));
  manifest[file] = { src: sources.at(-1).src, sources, share: `/photos/${share}` };
}));
writeFileSync(join(to, 'manifest.json'), JSON.stringify(manifest, null, 2));

const audio = join(root, 'public/audio');
rmSync(audio, { recursive: true, force: true });
if (existsSync(join(root, 'audio'))) {
  cpSync(join(root, 'audio'), audio, { recursive: true, filter: (path) => !path.endsWith('.DS_Store') });
}
