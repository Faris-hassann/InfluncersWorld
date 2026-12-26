import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, Play, Tag } from 'lucide-react';
import type { ContentDetail } from '../lib/content';
import { dateLabel, textParagraphs, videoUrl, type Editions, type ReadingItem } from '../lib/editions';
import { htmlToPlainText } from '../lib/api';
import { useLanguage } from '../lib/language';
import { resolveArticleTopic } from '../lib/topics';
import { ArticleTerms } from './GlossaryPages';
import { DirectImage, FitImage } from './lib_proxy';
import { ReadCard } from './ReadCard';
import { FounderNote, ShareLinks } from './Shared';

const kindLabels = {
  articles: { en: 'Articles', ar: 'المقالات', moreEn: 'More articles', moreAr: 'مقالات أخرى', allEn: 'All articles', allAr: 'كل المقالات' },
  news: { en: 'News', ar: 'الأخبار', moreEn: 'More news', moreAr: 'أخبار أخرى', allEn: 'All news', allAr: 'كل الأخبار' },
} as const;

export function ContentDetailPage({
  detail,
  editions,
  onRead,
  onNavigate,
}: {
  detail: ContentDetail | undefined;
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();

  if (!detail) {
    return (
      <section className="relative -mt-20 bg-white">
        <div className="marqo-hero-surface pt-36 pb-24">
          <p role="status" className="text-center text-sm font-semibold text-neutral-200">
            {t('Loading…', 'جارٍ التحميل…')}
          </p>
        </div>
      </section>
    );
  }

  const labels = kindLabels[detail.kind];
  const collectionHref = `/${detail.kind}/`;
  const showArabic = isArabic && Boolean(detail.descriptionAr?.trim());
  const title = isArabic && detail.titleAr ? detail.titleAr : detail.title;
  const currentTopic =
    detail.kind === 'articles'
      ? resolveArticleTopic({
          category: detail.category,
          categoryAr: detail.categoryAr,
          title: detail.title,
          titleAr: detail.titleAr,
          description: detail.description,
        })
      : null;
  const category = currentTopic
    ? isArabic
      ? currentTopic.nameAr
      : currentTopic.nameEn
    : isArabic
      ? detail.categoryAr || detail.category
      : detail.category;
  const paragraphs = textParagraphs(showArabic ? detail.descriptionAr! : detail.description);
  const video = videoUrl(detail.video);
  const gallery = detail.images?.length ? detail.images : detail.image ? [detail.image] : [];
  const pool = (detail.kind === 'articles' ? editions.articles : editions.news).filter(
    (item) => item.id !== detail.id && item.href
  );
  const sameTopic = currentTopic ? pool.filter((item) => item.topicId === currentTopic.id) : [];
  const related = [...sameTopic, ...pool.filter((item) => !sameTopic.includes(item))].slice(0, 3);

  return (
    <article className="bg-white" lang={showArabic ? 'ar' : 'en'}>
      <header className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-16 sm:pb-20">
          <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6">
            <nav aria-label={t('Breadcrumb', 'مسار التنقل')}>
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-neutral-300">
                <li>
                  <a href={lh('/')} onClick={(e) => onNavigate('/', e)} className="hover:text-white">
                    {t('Home', 'الرئيسية')}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href={lh(collectionHref)} onClick={(e) => onNavigate(collectionHref, e)} className="hover:text-white">
                    {t(labels.en, labels.ar)}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="line-clamp-1 max-w-[40ch] text-gold-light">
                  {title}
                </li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold text-neutral-200">
              {category && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/30 bg-charcoal/75 px-3 py-1 uppercase tracking-widest text-gold-light">
                  <Tag size={12} />
                  {category}
                </span>
              )}
              {detail.date && (
                <time dateTime={detail.date.slice(0, 10)} className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  {dateLabel(detail.date, isArabic)}
                </time>
              )}
              <span>{t('By Dr. Germien Amer', 'بقلم د. جرمين عامر')}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">
              {title}
            </h1>
            {!isArabic && detail.titleAr && (
              <p lang="ar" dir="rtl" className="mt-3 text-lg font-semibold text-gold-light">
                {detail.titleAr}
              </p>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-6 sm:py-16">
        {gallery[0] && (
          <figure className="overflow-hidden rounded-3xl border border-[#eae4d7] bg-charcoal shadow-bento">
            <DirectImage
              src={gallery[0]}
              alt={title}
              loading="eager"
              fallbackSrc="/assets/founder/germien-amer-book-signing.webp"
              className="max-h-[640px] w-full object-contain"
            />
          </figure>
        )}

        <div
          dir={showArabic ? 'rtl' : 'ltr'}
          className="mx-auto mt-10 max-w-[68ch] space-y-5 text-[17px] leading-[1.85] text-neutral-800"
        >
          {paragraphs.length > 0 ? paragraphs.map((p, i) => <p key={i}>{p}</p>) : <p>{htmlToPlainText(detail.description)}</p>}
        </div>

        {gallery.length > 1 && (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {gallery.slice(1).map((src, i) => (
              <DirectImage
                key={src}
                src={src}
                alt={`${title} — ${t('image', 'صورة')} ${i + 2}`}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        )}

        <div className="mx-auto mt-10 flex max-w-[68ch] flex-wrap gap-3 border-t border-[#ece5d7] pt-6">
          {video && (
            <a
              href={video}
              target="_blank"
              rel="noreferrer"
              className="btn-hover inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
            >
              <Play size={14} />
              {t('Watch related video', 'شاهد الفيديو')}
              <ExternalLink size={12} />
            </a>
          )}
          <a
            href={lh(collectionHref)}
            onClick={(e) => onNavigate(collectionHref, e)}
            className="btn-hover inline-flex items-center gap-2 rounded-full border border-[#dfd7c5] px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-[#faf8f3]"
          >
            <ArrowLeft size={14} className="rtl:rotate-180" />
            {t(labels.allEn, labels.allAr)}
          </a>
        </div>
        <div className="mx-auto mt-6 max-w-[68ch] space-y-8">
          {detail.kind === 'articles' && <ArticleTerms articleId={detail.id} onNavigate={onNavigate} />}
          <ShareLinks path={detail.path} title={title} />
          <FounderNote heading={detail.kind === 'news' ? t('About the founder', 'عن المؤسسة') : t('About the author', 'عن الكاتبة')} onNavigate={onNavigate} />
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-[#eae4d7] bg-[#faf9f6] py-14">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <h2 id="related-heading" className="font-display text-2xl font-semibold text-charcoal">
              {t(labels.moreEn, labels.moreAr)}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ReadCard
                  key={item.id}
                  item={item}
                  onRead={onRead}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-charcoal">
                    <FitImage
                      src={item.image}
                      alt={isArabic && item.titleAr ? item.titleAr : item.title}
                      fallbackSrc="/assets/founder/germien-amer-book-signing.webp"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-500">{dateLabel(item.date, isArabic)}</p>
                      <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-charcoal line-clamp-2 group-hover:text-gold-dark">
                        {isArabic && item.titleAr ? item.titleAr : item.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink">
                      {t('Read', 'اقرأ')}
                      <ArrowRight size={13} className="rtl:rotate-180" />
                    </span>
                  </div>
                </ReadCard>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
