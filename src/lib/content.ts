/**
 * Article and news detail pages.
 *
 * URLs are /articles/<slug>-<id>/ and /news/<slug>-<id>/ (Arabic under /ar/).
 * The slug is derived from the English title; the trailing numeric id is what
 * identifies the record, so a page keeps working (and redirects to the new
 * canonical URL) if an editor later changes the title.
 */
import { API_BASE_URL, htmlToPlainText, type Article, type ArticleCategory, type Award, type News, type Podcast } from './api';
import { documents } from '../content/documents';

export type DetailKind = 'articles' | 'news';

export type ContentDetail = {
  kind: DetailKind;
  id: number;
  path: string;
  title: string;
  titleAr?: string | null;
  description: string;
  descriptionAr?: string | null;
  image?: string;
  images?: string[];
  date: string;
  category?: string | null;
  categoryAr?: string | null;
  video?: string | null;
};

const MAX_SLUG_LENGTH = 80;

export function slugify(title: string): string {
  const slug = title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip accents
    .toLowerCase()
    .replace(/[’'`"]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (slug.length <= MAX_SLUG_LENGTH) return slug;
  return slug.slice(0, MAX_SLUG_LENGTH).replace(/-[^-]*$/, '');
}

export function detailPath(kind: DetailKind, id: number, title: string): string {
  const slug = slugify(title);
  return `/${kind}/${slug ? slug + '-' : ''}${id}/`;
}

/** '/articles/some-title-16' -> { kind: 'articles', id: 16 } */
export function parseDetailPath(normalizedPath: string): { kind: DetailKind; id: number } | null {
  const match = normalizedPath.match(/^\/(articles|news)\/(?:[a-z0-9-]*-)?(\d+)$/);
  if (!match) return null;
  return { kind: match[1] as DetailKind, id: Number(match[2]) };
}

export function articleToDetail(record: Article): ContentDetail {
  return {
    kind: 'articles',
    id: record.id,
    path: detailPath('articles', record.id, record.titleEn),
    title: record.titleEn,
    titleAr: record.titleAr,
    description: record.descriptionEn,
    descriptionAr: record.descriptionAr,
    image: record.imageUrls?.[0] || record.articleCategory?.imageUrl,
    images: record.imageUrls,
    date: record.publishedOn,
    category: record.articleCategory?.nameEn ?? null,
    categoryAr: record.articleCategory?.nameAr ?? null,
  };
}

/** The CMS record of the eighth-book announcement, whose Arabic text was supplied as a document. */
const EIGHTH_BOOK_NEWS_ID = 3;

/** Adds supplied Arabic text to a news record until it is entered in the CMS. */
export function withSuppliedArabic<T extends { id: number; titleAr?: string | null; descriptionAr?: string | null }>(record: T): T {
  if (record.id !== EIGHTH_BOOK_NEWS_ID || record.descriptionAr?.trim()) return record;
  return { ...record, titleAr: record.titleAr || documents.newsAr[0], descriptionAr: documents.newsAr.slice(6).join('\n\n') };
}

/** False while an article or news item has no Arabic text, so its /ar/ page repeats the English. */
export const hasArabic = (detail: ContentDetail) => Boolean(detail.descriptionAr?.trim());

export function newsToDetail(source: News): ContentDetail {
  const record = withSuppliedArabic(source);
  return {
    kind: 'news',
    id: record.id,
    path: detailPath('news', record.id, record.title),
    title: record.title,
    titleAr: record.titleAr,
    description: record.description,
    descriptionAr: record.descriptionAr,
    image: record.imageUrl,
    images: record.imageUrl ? [record.imageUrl] : [],
    date: record.publishedOn,
    video: record.youtubeUrl,
  };
}

/** Returns the record, `null` when it does not exist, or `undefined` on a network error. */
export async function fetchDetail(kind: DetailKind, id: number): Promise<ContentDetail | null | undefined> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/${kind}/${id}`, { headers: { Accept: 'application/json' } });
    if (res.status === 404) return null;
    if (!res.ok) return undefined;
    const record = await res.json();
    return kind === 'articles' ? articleToDetail(record as Article) : newsToDetail(record as News);
  } catch {
    return undefined;
  }
}

/** Plain-text excerpt for meta descriptions and cards. */
export function excerpt(html: string | null | undefined, maxLength = 158): string {
  const text = htmlToPlainText(html);
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1).replace(/\s+\S*$/, '') + '…';
}

// ---------------------------------------------------------------------------
// Build-time snapshot of the article/news lists.
// Prerendering embeds a trimmed copy in every page so the lists (and links to
// every article) are present in the static HTML; the client hydrates from the
// same data and then refreshes from the API.
// ---------------------------------------------------------------------------

export type EditionsSnapshot = { articles: Article[]; news: News[]; categories: ArticleCategory[]; awards: Award[]; podcasts: Podcast[] };

const SNAPSHOT_ELEMENT_ID = '__EDITIONS__';
export const PAGE_DATA_ELEMENT_ID = '__PAGE_DATA__';

let serverSnapshot: EditionsSnapshot | null = null;

export function setEditionsSnapshot(snapshot: EditionsSnapshot | null) {
  serverSnapshot = snapshot;
}

export function readEditionsSnapshot(): EditionsSnapshot | null {
  if (typeof document === 'undefined') return serverSnapshot;
  return readJsonScript<EditionsSnapshot>(SNAPSHOT_ELEMENT_ID);
}

export function readJsonScript<T>(id: string): T | null {
  const element = typeof document !== 'undefined' ? document.getElementById(id) : null;
  if (!element?.textContent) return null;
  try {
    return JSON.parse(element.textContent) as T;
  } catch {
    return null;
  }
}

const trimHtml = (html: string | null | undefined, max = 420) => (html ? `<p>${excerpt(html, max)}</p>` : html ?? '');

export function trimSnapshot(snapshot: EditionsSnapshot): EditionsSnapshot {
  return {
    categories: snapshot.categories,
    articles: snapshot.articles.map((record) => ({
      ...record,
      descriptionEn: trimHtml(record.descriptionEn),
      descriptionAr: trimHtml(record.descriptionAr),
    })),
    news: snapshot.news.map((record) => ({
      ...record,
      description: trimHtml(record.description),
      descriptionAr: trimHtml(record.descriptionAr),
    })),
    awards: snapshot.awards.map((record) => ({
      ...record,
      descriptionEn: trimHtml(record.descriptionEn),
      descriptionAr: trimHtml(record.descriptionAr),
    })),
    podcasts: snapshot.podcasts.map((record) => ({
      ...record,
      description: trimHtml(record.description),
      descriptionAr: trimHtml(record.descriptionAr),
    })),
  };
}

/** Serialises data for a <script type="application/json"> tag. */
export function jsonScript(id: string, data: unknown): string {
  return `<script id="${id}" type="application/json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
export const editionsScript = (snapshot: EditionsSnapshot) => jsonScript(SNAPSHOT_ELEMENT_ID, snapshot);
