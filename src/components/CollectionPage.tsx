import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Mic2,
  Newspaper,
  Play,
  Radio,
  Search,
} from 'lucide-react';
import { htmlToPlainText } from '../lib/api';
import { dateLabel, homeOrder, kindLabel, type Editions, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { ARTICLE_TOPICS } from '../lib/topics';
import { FitImage } from './lib_proxy';
import { ReadCard } from './ReadCard';
import { isUpcoming } from './Archive';
import type { Navigate } from './PageParts';
import { FounderNote } from './Shared';

export type CollectionKind = 'articles' | 'news' | 'podcasts' | 'events';

const collectionMeta: Record<
  CollectionKind,
  {
    badgeEn: string;
    badgeAr: string;
    titleEn: string;
    titleAr: string;
    subtitleEn: string;
    subtitleAr: string;
    icon: typeof FileText;
  }
> = {
  articles: {
    badgeEn: 'Knowledge Hub · Articles & Analysis',
    badgeAr: 'مركز المعرفة · المقالات والتحليلات',
    titleEn: 'Knowledge Hub & Articles.',
    titleAr: 'مركز المعرفة والمقالات المتخصصة.',
    subtitleEn:
      'Browse published articles organized by topic — covering the influencer industry, AI, cybersecurity, the creator economy, ethics, social impact, and research.',
    subtitleAr:
      'تصفح المقالات المنشورة مصنفة حسب الموضوع — تشمل صناعة التأثير والذكاء الاصطناعي والأمن السيبراني واقتصاد صناع المحتوى والأخلاقيات والأثر الاجتماعي والأبحاث.',
    icon: FileText,
  },
  news: {
    badgeEn: 'News & Announcements',
    badgeAr: 'الأخبار والبيانات',
    titleEn: 'All Dispatches & Press Coverage.',
    titleAr: 'جميع الأخبار والتغطيات الصحفية.',
    subtitleEn:
      'Latest book agreements, Cairo International Book Fair highlights, awards, and institutional announcements from Influencer Planet.',
    subtitleAr:
      'أحدث اتفاقيات النشر وتغطيات معرض القاهرة الدولي للكتاب والجوائز والبيانات الرسمية لمنصة كوكب المؤثرين.',
    icon: Newspaper,
  },
  podcasts: {
    badgeEn: '#Influencer_Planet Podcast · Cairo Business Radio',
    badgeAr: 'بودكاست #كوكب_المؤثرين · راديو بيزنس القاهرة',
    titleEn: 'Conversations That Decode the Power of Influence.',
    titleAr: 'حوارات تكشف أسرار صناعة التأثير',
    subtitleEn:
      'Two seasons hosted by Dr. Germien Amer on Cairo Business Radio unpacking digital credibility, creator ethics, and the creator economy.',
    subtitleAr:
      'موسمان من تقديم د. جرمين عامر على راديو بيزنس القاهرة لمناقشة المصداقية الرقمية وأخلاقيات صناع المحتوى.',
    icon: Mic2,
  },
  events: {
    badgeEn: 'Events · On the Stage',
    badgeAr: 'الفعاليات · على المنصة',
    titleEn: 'Book Fairs, Forums & Speaking.',
    titleAr: 'معارض الكتب والمنتديات والندوات.',
    subtitleEn:
      'Keynote appearances, book signings, university seminars, and international communication summits in Arabic and English.',
    subtitleAr:
      'الندوات الرئيسية وحفلات التوقيع واللقاءات الجامعية وقمم الاتصال الدولية باللغتين العربية والإنجليزية.',
    icon: CalendarDays,
  },
};

export function CollectionPage({
  kind,
  editions,
  onRead,
  onNavigate,
}: {
  kind: CollectionKind;
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: Navigate;
}) {
  const { isArabic, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const meta = collectionMeta[kind];
  const BadgeIcon = meta.icon;

  const rawItems: ReadingItem[] = useMemo(() => {
    if (kind === 'articles') return editions.articles;
    if (kind === 'news') return editions.news;
    if (kind === 'podcasts') return editions.podcast;
    return editions.events;
  }, [kind, editions]);

  const filteredItems = useMemo(() => {
    let base = rawItems;
    if (kind === 'articles' && selectedCategory !== 'all') {
      base = base.filter(
        (item) =>
          item.topicId === selectedCategory ||
          item.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      base = base.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.titleAr && item.titleAr.toLowerCase().includes(q)) ||
          htmlToPlainText(item.description).toLowerCase().includes(q)
      );
    }
    // The full article list follows the home page; filtered lists stay newest first.
    return kind === 'articles' && base === rawItems ? homeOrder(base) : base;
  }, [kind, query, rawItems, selectedCategory]);

  return (
    <div className="bg-white">
      {/* Hero section matching the main landing page */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-25 mix-blend-screen"
            style={{
              backgroundImage: "url('/assets/home/editorial-planet.webp')",
              backgroundPosition: 'center 70%',
              backgroundSize: 'cover',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
              <BadgeIcon size={13} />
              {t(meta.badgeEn, meta.badgeAr)}
            </p>

            <h1 className="mt-5 font-display text-[1.8rem] leading-tight min-[400px]:text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {t(meta.titleEn, meta.titleAr)}
            </h1>

            <p className="mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              {t(meta.subtitleEn, meta.subtitleAr)}
            </p>

            {kind === 'podcasts' && (
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.cairobusinessradio.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-6 py-3 text-xs font-bold text-charcoal shadow-gold-glow"
                >
                  <Radio size={15} />
                  {t('Cairo Business Radio', 'راديو بيزنس القاهرة')}
                </a>
                <a
                  href="https://www.youtube.com/@GermienAmer"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white hover:text-charcoal"
                >
                  <Play size={14} />
                  {t('YouTube Channel', 'قناة يوتيوب')}
                </a>
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[96px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      {/* Body section */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16">
        {/* Search & Category Filter Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-[#eae4d7] pb-6">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search titles or keywords…', 'ابحث بالعنوان أو الكلمات المفتاحية…')}
              className="w-full rounded-full border border-[#dfd7c5] bg-[#faf9f6] py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-neutral-400 outline-none focus:border-gold"
            />
          </div>

          {kind === 'articles' && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t('Filter articles by topic', 'تصفية المقالات حسب الموضوع')}
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  selectedCategory === 'all'
                    ? 'bg-charcoal text-white'
                    : 'border border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'
                }`}
              >
                {t(`All Topics (${rawItems.length})`, `كل الموضوعات (${rawItems.length})`)}
              </button>
              {ARTICLE_TOPICS.map((topic) => {
                const count = rawItems.filter((item) => item.topicId === topic.id).length;
                const active = selectedCategory === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedCategory(topic.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold ${
                      active
                        ? 'bg-gold-metallic text-charcoal'
                        : 'border border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'
                    }`}
                  >
                    {isArabic ? topic.nameAr : topic.nameEn}
                    {count > 0 ? ` (${count})` : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Grid of all items */}
        {kind === 'events' && (
          <h2 className="mt-10 font-display text-2xl font-semibold text-charcoal">
            {filteredItems.some(isUpcoming) ? t('Upcoming and past events', 'الفعاليات القادمة والسابقة') : t('Past events', 'الفعاليات السابقة')}
          </h2>
        )}
        {filteredItems.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <ReadCard
                key={item.id ?? idx}
                item={item}
                onRead={onRead}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                  <FitImage
                    src={item.image}
                    alt={isArabic && item.titleAr ? item.titleAr : item.title}
                    fallbackSrc="/assets/founder/germien-amer-book-signing.webp"
                  />
                  {kind === 'events' && isUpcoming(item) && (
                    <span className="absolute start-3 top-3 rounded-full bg-gold-metallic px-3 py-1 text-[11px] font-bold text-charcoal">{t('Upcoming', 'قادمة')}</span>
                  )}
                  {(item.topicEn || item.category) && (
                    <span className="absolute top-3 start-3 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-bold text-gold-light backdrop-blur-sm">
                      {isArabic ? item.topicAr || item.categoryAr || item.category : item.topicEn || item.category}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-neutral-500">
                      {dateLabel(item.date, isArabic) || kindLabel(item.kind, isArabic)}
                      {kind === 'articles' ? ` · ${t(item.authorEn || 'Dr. Germien Amer', item.authorAr || 'د. جرمين عامر')}` : ''}
                    </p>
                    <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-charcoal group-hover:text-gold-dark transition-colors line-clamp-2">
                      {isArabic && item.titleAr ? item.titleAr : item.title}
                    </h2>
                    {!isArabic && item.titleAr && (
                      <p lang="ar" dir="rtl" className="mt-1 text-xs font-medium text-gold-ink line-clamp-1">
                        {item.titleAr}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                      {htmlToPlainText(
                        isArabic && item.descriptionAr ? item.descriptionAr : item.description
                      )}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink">
                    {t('Read full details', 'اقرأ التفاصيل كاملة')}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </ReadCard>
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-10 text-center text-sm text-neutral-500">
            {editions.loading
              ? t('Loading from Influencer Planet…', 'جارٍ التحميل من كوكب المؤثرين…')
              : t('No matching records found.', 'لا توجد نتائج مطابقة.')}
          </p>
        )}
        {kind === 'events' && (
          <div className="mt-14"><FounderNote heading={t('Speaking profile', 'ملف المتحدثة')} onNavigate={onNavigate} invite /></div>
        )}
      </section>
    </div>
  );
}
