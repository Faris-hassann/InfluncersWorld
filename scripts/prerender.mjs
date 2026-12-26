// Prerenders every route — including one page per article and news item — in
// English and Arabic to static HTML with route-specific <head> tags, then writes
// 404.html, sitemap.xml and robots.txt.
// All SEO data comes from src/lib/seo.ts (exposed through the SSR bundle).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const outputDirectory = resolve('dist');
const templatePath = resolve(outputDirectory, 'index.html');
const serverDirectory = resolve(outputDirectory, 'server');
const template = await readFile(templatePath, 'utf8');
const ssr = await import(pathToFileURL(resolve(serverDirectory, 'entry-server.js')).href);
const {
  LANGS,
  SITE_URL,
  PAGE_DATA_ELEMENT_ID,
  api,
  articleToDetail,
  buildHead,
  buildRobots,
  buildSitemap,
  editionsScript,
  headToHtml,
  indexablePaths,
  jsonScript,
  localizeHref,
  newsToDetail,
  render,
  routeSeoMap,
  setEditionsSnapshot,
  trimSnapshot,
} = ssr;

// ---------------------------------------------------------------------------
// Content from the API (articles, news, categories)
// ---------------------------------------------------------------------------
const [articles, news, categories, awards, podcasts] = await Promise.all([
  api.getArticles(),
  api.getNews(),
  api.getCategories(),
  api.getAwards(),
  api.getPodcasts(),
]);
if (!articles.length && !news.length) {
  console.warn('[prerender] The API returned no articles or news — article pages and list snapshots are skipped.');
}
const snapshot = trimSnapshot({ articles, news, categories, awards, podcasts });
setEditionsSnapshot(snapshot);
const snapshotTag = editionsScript(snapshot);
const details = [...articles.map(articleToDetail), ...news.map(newsToDetail)];

// Drop verification tags whose env variable was not provided.
const baseTemplate = template.replace(/\s*<meta name="[^"]+" content="(%VITE_[A-Z0-9_]+%)?" \/>/g, '');

const NOSCRIPT_AR =
  '<noscript>كوكب المؤثرين منصة معرفية وإعلامية ثنائية اللغة متخصصة في إعلام المؤثرين، أسستها د. جرمين عامر، الكاتبة والإعلامية وخبيرة الاتصالات المؤسسية. فعّل JavaScript لتصفح الكتب والبودكاست والمقالات وبيانات التواصل.</noscript>';

function page(pathname, normalizedPath, lang, detail = null) {
  const head = headToHtml(buildHead(normalizedPath, lang, detail));
  const data = snapshotTag + (detail ? jsonScript(PAGE_DATA_ELEMENT_ID, detail) : '');
  return baseTemplate
    .replace(/<html lang="en" dir="ltr">/, lang === 'ar' ? '<html lang="ar" dir="rtl">' : '<html lang="en" dir="ltr">')
    .replace(/<noscript>Influencer Planet[^<]*<\/noscript>/, (text) => (lang === 'ar' ? NOSCRIPT_AR : text))
    .replace(/<!--seo-head-->[\s\S]*?<!--\/seo-head-->/, () => head)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root" data-path="${pathname}">${render(pathname, detail)}</div>\n    ${data}`,
    );
}

async function write(relativePath, contents) {
  const target = resolve(outputDirectory, relativePath);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents, 'utf8');
}

let count = 0;
for (const normalizedPath of indexablePaths) {
  for (const lang of LANGS) {
    const pathname = localizeHref(routeSeoMap[normalizedPath].path, lang); // e.g. /ar/about/
    await write(pathname.slice(1) + 'index.html', page(pathname, normalizedPath, lang));
    count += 1;
  }
}

for (const detail of details) {
  for (const lang of LANGS) {
    const pathname = localizeHref(detail.path, lang); // e.g. /ar/articles/digital-twin-5/
    await write(pathname.slice(1) + 'index.html', page(pathname, detail.path.replace(/\/$/, ''), lang, detail));
    count += 1;
  }
}

// Served by the host with a real 404 status for unknown URLs (noindex).
await write('404.html', page('/404/', '/404', 'en'));

await write('sitemap.xml', buildSitemap(details));
await write('robots.txt', buildRobots());

// The SSR bundle is only needed at build time; never deploy it.
await rm(serverDirectory, { recursive: true, force: true });

console.log(
  `Prerendered ${count} pages (${articles.length} articles, ${news.length} news, both languages) + 404 for ${SITE_URL}; wrote sitemap.xml and robots.txt`,
);
