import { useEffect, useState } from 'react';
import {
  api,
  htmlToPlainText,
  type Article,
  type ArticleCategory,
  type Award,
  type Book,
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
  image: '/assets/founder/germien-amer-book-signing.webp',
  date: '2026-10-06',
  kind: 'News',
};

export const fallbackPodcasts: ReadingItem[] = [
  {
    title: 'The #Influencer_Planet Podcast — Seasons 1 & 2',
    titleAr: 'بودكاست كوكب المؤثرين — الموسمان الأول والثاني',
    description:
      'Hosted by Dr. Germien Amer across two seasons on Cairo Business Radio (CBR), examining how influence is built and monetised, digital credibility, creator ethics, and the future of the creator economy.',
    descriptionAr:
      'قدمت د. جرمين عامر موسمين متتاليين على راديو بيزنس القاهرة (CBR)، تناول فيهما صناعة التأثير واقتصاد صناع المحتوى والمصداقية الرقمية وأخلاقيات المؤثرين.',
    image: '/assets/founder/germien-amer-book-signing.webp',
    date: '2025-11-01',
    kind: 'Podcast',
    video: 'https://www.youtube.com/@GermienAmer',
  },
  {
    title: 'Who Protects the Child Influencer?',
    titleAr: 'من يحمي الطفل المؤثر؟',
    description:
      'A signature conversation exploring privacy, informed consent, financial rights, and digital working conditions for children whose lives become public content.',
    descriptionAr:
      'حلقة خاصة تتناول الخصوصية والموافقة المستنيرة والحقوق المالية وحماية الأطفال المؤثرين في الفضاء الرقمي.',
    image: '/assets/founder/germien-amer-portrait.webp',
    date: '2025-09-15',
    kind: 'Podcast',
    video: 'https://www.cairobusinessradio.com/',
  },
];

export const fallbackEvents: ReadingItem[] = [
  {
    title: 'Influencer Planet at the Cairo International Book Fair',
    titleAr: 'كوكب المؤثرين في معرض القاهرة الدولي للكتاب',
    image: '/assets/founder/germien-amer-book-signing.webp',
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
    image: '/assets/founder/germien-amer-leaders-award.webp',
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
  image: '/assets/founder/germien-amer-leaders-award.webp',
  date: '2025-02-11',
  kind: 'Recognition',
};

const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const formatDateAr = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** A date with only a year ('2018') is shown as a year. */
export function dateLabel(date: string | undefined, isArabic: boolean): string {
  if (!date) return '';
  if (/^\d{4}$/.test(date)) return isArabic ? Number(date).toLocaleString('ar-EG', { useGrouping: false }) : date;
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? '' : (isArabic ? formatDateAr : formatDate).format(value);
}

const kindNamesAr: Record<string, string> = {
  Article: 'مقال',
  News: 'خبر',
  Book: 'كتاب',
  Podcast: 'بودكاست',
  Event: 'فعالية',
  Report: 'تقرير',
  Recognition: 'جائزة',
};

/** The latest article of each CMS category, in the order the home page shows them. */
export const latestPerCategory = (articles: readonly ReadingItem[]) =>
  articles.filter((article, index) => articles.findIndex((other) => other.category === article.category) === index);

/** Home page order for full lists: the latest of each category first, then the rest. Expects newest first. */
export function homeOrder(articles: readonly ReadingItem[]): ReadingItem[] {
  const lead = latestPerCategory(articles);
  return [...lead, ...articles.filter((article) => !lead.includes(article))];
}

export const kindLabel = (kind: string, isArabic: boolean) => (isArabic ? kindNamesAr[kind] ?? kind : kind);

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

function toItem(source: News | Podcast | Book, kind: string): ReadingItem {
  const { id, title, titleAr, description, descriptionAr, imageUrl, publishedOn, youtubeUrl } = source;
  return {
    id,
    title,
    titleAr,
    description,
    descriptionAr,
    image: imageUrl,
    date: publishedOn,
    video: youtubeUrl,
    kind,
    href: kind === 'News' || kind === 'Event' ? detailPath('news', id, title) : undefined,
  };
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
      podcasts: snapshot?.podcasts ?? ([] as Podcast[]),
      awards: snapshot?.awards ?? ([] as Award[]),
      books: [] as Book[],
      loading: !snapshot,
    };
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [news, articles, categories, podcasts, awards, books] = await Promise.all([
        api.getNews(),
        api.getArticles(),
        api.getCategories(),
        api.getPodcasts(),
        api.getAwards(),
        api.getBooks(),
      ]);
      if (active) {
        // Keep the prerendered snapshot if the live request fails (fetchCollection returns []).
        setState((prev) => ({
          news: news.length ? news : prev.news,
          articles: articles.length ? articles : prev.articles,
          categories: categories.length ? categories : prev.categories,
          podcasts: podcasts.length ? podcasts : prev.podcasts,
          awards: awards.length ? awards : prev.awards,
          books,
          loading: false,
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
    rawArticles: state.articles,
    categories: state.categories,
    books: staticBookItems,
    dbBooks: state.books.length ? state.books.map((b) => toItem(b, 'Book')) : staticBookItems,
    news: newsItems,
    articles: state.articles.map(toArticle),
    podcast: state.podcasts.length
      ? state.podcasts.map((record) => toItem(record, 'Podcast'))
      : fallbackPodcasts,
    awards: state.awards.length
      ? state.awards.map(toAward)
      : [fallbackRecognition],
    events: [...fallbackEvents, ...eventCoverageFromNews],
  };
}

export type Editions = ReturnType<typeof useEditions>;
