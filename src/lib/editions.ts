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
  kind: string;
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
  image: '/assets/germien-amer-book-signing.jpg',
  date: '2026-10-06',
  kind: 'News',
};

export const fallbackPodcasts: ReadingItem[] = [
  {
    title: 'The #Influencers_Planet Podcast — Seasons 1 & 2',
    titleAr: 'بودكاست كوكب المؤثرين — الموسمان الأول والثاني',
    description:
      'Hosted by Dr. Germien Amer across two seasons on Cairo Business Radio (CBR), examining how influence is built and monetised, digital credibility, creator ethics, and the future of the creator economy.',
    descriptionAr:
      'قدمت د. جرمين عامر موسمين متتاليين على راديو بيزنس القاهرة (CBR)، تناول فيهما صناعة التأثير واقتصاد صناع المحتوى والمصداقية الرقمية وأخلاقيات المؤثرين.',
    image: '/assets/germien-amer-book-signing.jpg',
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
    image: '/assets/germien-amer-portrait.jpg',
    date: '2025-09-15',
    kind: 'Podcast',
    video: 'https://www.cairobusinessradio.com/',
  },
];

export const fallbackEvents: ReadingItem[] = [
  {
    title: 'Influencers Planet at the Cairo International Book Fair',
    titleAr: 'كوكب المؤثرين في معرض القاهرة الدولي للكتاب',
    image: '/assets/germien-amer-book-signing.jpg',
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
    image: '/assets/germien-amer-leaders-award.jpg',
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
  image: '/assets/germien-amer-leaders-award.jpg',
  date: '2025-02-11',
  kind: 'Recognition',
};

const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

export function dateLabel(date?: string): string {
  if (!date) return '';
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? '' : formatDate.format(value);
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

function toItem(record: News | Podcast | Book, kind: string): ReadingItem {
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
    kind,
  };
}

function toArticle(record: Article): ReadingItem {
  return {
    id: record.id,
    title: record.titleEn,
    titleAr: record.titleAr,
    description: record.descriptionEn,
    descriptionAr: record.descriptionAr,
    image: record.imageUrls?.[0] || record.articleCategory?.imageUrl,
    images: record.imageUrls,
    date: record.publishedOn,
    category: record.articleCategory?.nameEn ?? null,
    kind: 'Article',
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
  const [state, setState] = useState({
    news: [] as News[],
    articles: [] as Article[],
    categories: [] as ArticleCategory[],
    podcasts: [] as Podcast[],
    awards: [] as Award[],
    books: [] as Book[],
    loading: true,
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
        setState({ news, articles, categories, podcasts, awards, books, loading: false });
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
