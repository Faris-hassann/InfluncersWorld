// Generates compressed, resized WebP copies of every JPG/JPEG/PNG photo in public/assets.
// Originals are kept (they are still used for Open Graph / social previews, which
// some platforms do not render as WebP). Photos that already have a WebP copy are
// skipped; delete the copy to make it again. Run with: npm run images
import { readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import sharp from 'sharp';

const root = resolve('public/assets');
const MAX_WIDTH = 1400;
const MIN_BYTES = 20 * 1024; // skip tiny icons
const SKIP_FOLDER = /[\\/]brand[\\/]/; // logo files are made by hand
const GALLERY = /[\\/]educational-hub[\\/]/; // these also get a small copy for photo grids
const GALLERY_WIDTH = 640;
const PARALLEL = 4;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

async function convert(file, suffix, maxWidth) {
  const out = file.slice(0, -extname(file).length) + suffix;
  if (existsSync(out)) return;
  const { size } = await stat(file);
  const info = await sharp(file).resize({ width: maxWidth, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(out);
  console.log(`${out.replace(root, 'assets')} ${Math.round(size / 1024)}KB -> ${Math.round(info.size / 1024)}KB (${info.width}x${info.height})`);
}

const jobs = [];
for await (const file of walk(root)) {
  if (!['.jpg', '.jpeg', '.png'].includes(extname(file).toLowerCase()) || SKIP_FOLDER.test(file)) continue;
  if ((await stat(file)).size < MIN_BYTES) continue;
  jobs.push([file, '.webp', MAX_WIDTH]);
  if (GALLERY.test(file)) jobs.push([file, '-640.webp', GALLERY_WIDTH]);
}
const queue = jobs.values();
await Promise.all(Array.from({ length: PARALLEL }, async () => { for (const job of queue) await convert(...job); }));
