// Generates compressed, resized WebP copies of every JPG/JPEG/PNG photo in public/assets.
// Originals are kept (they are still used for Open Graph / social previews, which
// some platforms do not render as WebP). Run with: npm run images
import { readdir, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import sharp from 'sharp';

const root = resolve('public/assets');
const MAX_WIDTH = 1400;
const MIN_BYTES = 20 * 1024; // skip tiny icons/logos

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let saved = 0;
for await (const file of walk(root)) {
  const ext = extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  const { size } = await stat(file);
  if (size < MIN_BYTES) continue;

  const out = file.slice(0, -ext.length) + '.webp';
  const image = sharp(file);
  const { width = MAX_WIDTH } = await image.metadata();
  const info = await image
    .resize({ width: Math.min(width, MAX_WIDTH), withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(out);
  saved += size - info.size;
  console.log(`${file.replace(root, 'assets')} ${Math.round(size / 1024)}KB -> ${Math.round(info.size / 1024)}KB (${info.width}x${info.height})`);
}
console.log(`Total saved: ${Math.round(saved / 1024)}KB`);
