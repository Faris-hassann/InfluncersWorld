import { createContext, useContext, useEffect, useState } from 'react';
import {
  api,
  htmlToPlainText,
  type Article,
  type ArticleCategory,
  type Award,
  type News,
  type Podcast,
} from './api';
import { documents } from '../content/documents';
import { detailPath, readEditionsSnapshot } from './content';
import { resolveArticleTopic, type ArticleTopicId } from './topics';
import staticBooks from '../content/books.json';

export type ReadingItem = {
  id?: number;
  title: string;
  titleAr?: string | null;
  description: string;
  descriptionAr?: string | null;
  image?: string;
  images?: string[];
  date?: string;
  video?: string | null;
  /** Podcast episodes: the page where the episode can be played. */
  listen?: string;
  category?: string | null;
  categoryAr?: string | null;
  topicId?: ArticleTopicId;
  topicEn?: string;
  topicAr?: string;
  authorEn?: string;
  authorAr?: string;
  kind: string;
  /** Set for articles and news: their own page (opens instead of the reading dialog). */
  href?: string;
};

export const staticBookItems: ReadingItem[] = staticBooks.map((book) => ({
  id: book.id,
  title: book.title,
  titleAr: book.titleAr,
  description: book.description,
  descriptionAr: book.descriptionAr,
  image: book.imageUrl,
  date: book.publishedOn,
  video: book.youtubeUrl,
  kind: 'Book',
}));

export const fallbackNewsAnnouncement: ReadingItem = {
  title: 'Dr. Germien Amer signs publishing agreement for her eighth book',
  titleAr: documents.newsAr[0],
  description: documents.newsEn.slice(6).join('\n\n'),
  descriptionAr: documents.newsAr.slice(6).join('\n\n'),
  image: '/assets/germien-amer-book-signing.webp',
  date: '2026-10-06',
  kind: 'News',
};

export const fallbackEvents: ReadingItem[] = [
  {
    title: 'Influencer Planet at the Cairo International Book Fair',
    titleAr: 'كوكب المؤثرين في معرض القاهرة الدولي للكتاب',
    image: '/assets/germien-amer-book-signing.webp',
    date: '2026-01-25',
    description:
      'Dr. Germien Amer’s books on influence, responsibility and digital culture have been showcased across four consecutive editions of the Cairo International Book Fair in Arabic and English, including book signings and reader dialogues.',
    descriptionAr:
      'تُعرض إصدارات د. جرمين عامر في معرض القاهرة الدولي للكتاب باللغتين العربية والإنجليزية عبر أربع دورات متتالية، مع حفلات توقيع ولقاءات مفتوحة مع القراء.',
    kind: 'Event',
  },
  {
    title: 'Leaders Platform Awards & Media Ethics Panels',
    titleAr: 'منصة القادة وندوات أخلاقيات الإعلام الرقمي',
    image: '/assets/germien-amer-leaders-award.webp',
    date: '2025-02-11',
    description:
      'Keynote appearances and panels addressing corporate communication transformation, green media, AI literacy, and Egypt’s first age-segmented code of conduct for influencers.',
    descriptionAr:
      'مشاركات رئيسية وندوات حول التحول في الاتصال المؤسسي والإعلام الأخضر والذكاء الاصطناعي وأول ميثاق مهني وأخلاقي للمؤثرين.',
    kind: 'Event',
  },
];

export const fallbackRecognition: ReadingItem = {
  title: 'Dr. Germien Amer receives the Inspirers of Change award',
  titleAr: 'د. جرمين عامر تحصد جائزة ملهمي التغيير',
  description:
    'The Leaders Platform recognized Dr. Germien Amer for her pioneering contributions to media, corporate communication, and digital influence research.',
  descriptionAr:
    'كرّمت منصة القادة د. جرمين عامر تقديراً لإسهاماتها الرائدة في الإعلام والاتصال المؤسسي وأبحاث صناعة التأثير.',
  image: '/assets/germien-amer-leaders-award.webp',
  date: '2025-02-11',
  kind: 'Recognition',
};

const formatDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const ARABIC_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

export const arabicDigits = (value: number | string) => String(value).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

/** Arabic dates are built by hand so the server and every browser render the same text. */
export function dateLabel(date: string | undefined, language: 'en' | 'ar'): string {
  if (!date) return '';
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return '';
  if (language === 'en') return formatDate.format(value);
  return `${arabicDigits(value.getUTCDate())} ${ARABIC_MONTHS[value.getUTCMonth()]} ${arabicDigits(value.getUTCFullYear())}`;
}

export function textParagraphs(description: string): string[] {
  return description
    .split(/<\/(?:p|div|li|h[1-6]|blockquote|pre)>|<br\s*\/?>|\n\s*\n/i)
    .map(htmlToPlainText)
    .filter(Boolean);
}

export function videoUrl(value?: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function toItem(record: News | Podcast, kind: string, listen?: string): ReadingItem {
  const { id, title, titleAr, description, descriptionAr, imageUrl, publishedOn, youtubeUrl } = record;
  return {
    id,
    title,
    titleAr,
    description,
    descriptionAr,
    image: imageUrl,
    date: publishedOn,
    video: youtubeUrl,
    listen,
    kind,
    href: kind === 'News' || kind === 'Event' ? detailPath('news', id, title) : undefined,
  };
}

/**
 * The dashboard only takes YouTube links in the video field, so an episode's player link
 * is a paragraph of its description. Here it becomes the "Listen" button instead.
 */
const LISTEN_PARAGRAPH = /<p[^>]*><a[^>]*href="(https:\/\/pod\.co\/[^"]+)"[^>]*>[^<]*<\/a><\/p>/;

function toEpisode(record: Podcast): ReadingItem {
  return toItem(
    {
      ...record,
      description: record.description.replace(LISTEN_PARAGRAPH, ''),
      descriptionAr: record.descriptionAr?.replace(LISTEN_PARAGRAPH, ''),
    },
    'Podcast',
    record.description.match(LISTEN_PARAGRAPH)?.[1]
  );
}

function toArticle(record: Article): ReadingItem {
  const topic = resolveArticleTopic({
    category: record.articleCategory?.nameEn,
    categoryAr: record.articleCategory?.nameAr,
    title: record.titleEn,
    titleAr: record.titleAr,
    description: record.descriptionEn,
  });
  return {
    id: record.id,
    title: record.titleEn,
    titleAr: record.titleAr,
    description: record.descriptionEn,
    descriptionAr: record.descriptionAr,
    image: record.imageUrls?.[0] || record.articleCategory?.imageUrl,
    images: record.imageUrls,
    date: record.publishedOn,
    category: record.articleCategory?.nameEn ?? topic.nameEn,
    categoryAr: record.articleCategory?.nameAr ?? topic.nameAr,
    topicId: topic.id,
    topicEn: topic.nameEn,
    topicAr: topic.nameAr,
    authorEn: 'Dr. Germien Amer',
    authorAr: 'د. جرمين عامر',
    kind: 'Article',
    href: detailPath('articles', record.id, record.titleEn),
  };
}

function toAward(record: Award): ReadingItem {
  return {
    id: record.id,
    title: record.titleEn,
    titleAr: record.titleAr,
    description: record.descriptionEn,
    descriptionAr: record.descriptionAr,
    image: record.imageUrls?.[0],
    images: record.imageUrls,
    date: record.publishedOn,
    kind: 'Recognition',
  };
}

export function useEditions() {
  // Prerendered pages embed a snapshot of the article/news lists so they are
  // part of the static HTML; the effect below then refreshes everything.
  const [state, setState] = useState(() => {
    const snapshot = readEditionsSnapshot();
    return {
      news: snapshot?.news ?? ([] as News[]),
      articles: snapshot?.articles ?? ([] as Article[]),
      categories: snapshot?.categories ?? ([] as ArticleCategory[]),
      podcasts: [] as Podcast[],
      awards: [] as Award[],
      loading: !snapshot,
      podcastsLoading: true,
    };
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [news, articles, categories, podcasts, awards] = await Promise.all([
        api.getNews(),
        api.getArticles(),
        api.getCategories(),
        api.getPodcasts(),
        api.getAwards(),
      ]);
      if (active) {
        // Keep the prerendered snapshot if the live request fails (fetchCollection returns []).
        setState((prev) => ({
          news: news.length ? news : prev.news,
          articles: articles.length ? articles : prev.articles,
          categories: categories.length ? categories : prev.categories,
          podcasts,
          awards,
          loading: false,
          podcastsLoading: false,
        }));
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const newsItems = state.news.length
    ? state.news.map((record) => toItem(record, 'News'))
    : [fallbackNewsAnnouncement];

  const eventCoverageFromNews = state.news
    .filter((record) =>
      /\b(?:conference|forum|book fair|world humanitarian day|workshop|summit|seminar|roundtable|radio show|hosts|interview)\b/i.test(
        record.title
      )
    )
    .map((record) => toItem(record, 'Event'));

  return {
    loading: state.loading,
    podcastsLoading: state.podcastsLoading,
    books: staticBookItems,
    news: newsItems,
    articles: state.articles.map(toArticle),
    podcast: state.podcasts
      .map(toEpisode)
      // Two episodes share a day, so the later record comes first.
      .sort((a, b) => b.date!.slice(0, 10).localeCompare(a.date!.slice(0, 10)) || b.id! - a.id!),
    awards: state.awards.length
      ? state.awards.map(toAward)
      : [fallbackRecognition],
    events: [...fallbackEvents, ...eventCoverageFromNews].sort((a, b) => Date.parse(b.date!) - Date.parse(a.date!)),
  };
}

export type Editions = ReturnType<typeof useEditions>;

/** Loaded once in App and shared with every page. */
export const EditionsContext = createContext<Editions | null>(null);

export function useLibrary(): Editions {
  const editions = useContext(EditionsContext);
  if (!editions) throw new Error('useLibrary must be used inside EditionsContext');
  return editions;
}
