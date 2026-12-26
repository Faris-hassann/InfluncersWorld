import { ArrowRight } from 'lucide-react';
import { career, columns, founder, founderFaqs, founderStory, initiatives, memberships, publications, qualifications, STUDY_NEWS_ID, timeline, writingTopics, type Publication } from '../content/founder';
import { detailPath } from '../lib/content';
import type { Editions } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { FaqList, type Navigate } from './PageParts';
import { ShareLinks } from './Shared';

const h2 = 'font-display text-2xl font-semibold text-charcoal sm:text-3xl';

/** Profile, qualifications, career, memberships and timeline. */
export function FounderBiography({ editions, onNavigate }: { editions: Editions; onNavigate: Navigate }) {
  const { t, lh } = useLanguage();
  const study = editions.news.find((item) => item.id === STUDY_NEWS_ID);
  const bookPage = '/#books';
  const linkFor = (item: Publication) =>
    item.type === 'study' ? (study ? detailPath('news', STUDY_NEWS_ID, study.title) : '/research/') : bookPage;
  const list = (items: typeof qualifications) => (
    <ul className="mt-5 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
      {items.map((item) => (
        <li key={item.en + item.placeEn} className="py-4">
          <p className="font-semibold text-charcoal">{t(item.en, item.ar)}</p>
          <p className="mt-0.5 text-sm text-neutral-600">{t(item.placeEn, item.placeAr)}</p>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-14 sm:px-6">
      <section id="founder-bio" aria-labelledby="profile-heading" className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12">
        <img
          src="/assets/founder/germien-amer-leaders-award.webp"
          alt={t('Dr. Germien Amer receiving an award at the Leaders Platform ceremony', 'د. چرمين عامر تتسلم جائزة في احتفالية منصة القادة')}
          width="1280"
          height="700"
          loading="lazy"
          className="w-full rounded-3xl shadow-bento lg:col-span-5"
        />
        <div className="lg:col-span-7">
          <h2 id="profile-heading" className={h2}>{t('Professional profile', 'نبذة مهنية')}</h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-700">{t(founderStory.belief.en, founderStory.belief.ar)}</p>
          <p className="mt-3 text-base leading-relaxed text-neutral-700">{t(founderStory.motto.en, founderStory.motto.ar)}</p>
          <p className="mt-3 text-base leading-relaxed text-neutral-700">{t(founderStory.family.en, founderStory.family.ar)}</p>
        </div>
        <figure className="rounded-3xl bg-charcoal p-7 text-white sm:p-10 lg:col-span-12">
          <blockquote className="font-display text-xl font-semibold leading-relaxed sm:text-2xl">
            {t(`“${founderStory.quote.en}”`, `«${founderStory.quote.ar}»`)}
          </blockquote>
          <figcaption className="mt-3 text-sm font-semibold text-gold-light">{t(founder.name.en, founder.name.ar)}</figcaption>
        </figure>
      </section>

      <div className="grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="academic-heading">
          <h2 id="academic-heading" className={h2}>{t('Academic qualifications', 'المؤهلات الأكاديمية')}</h2>
          {list(qualifications)}
        </section>
        <section aria-labelledby="career-heading">
          <h2 id="career-heading" className={h2}>{t('Career', 'المسيرة المهنية')}</h2>
          {list(career)}
        </section>
      </div>

      <section aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className={h2}>{t('Professional timeline', 'الخط الزمني المهني')}</h2>
        <ol className="mt-8 border-s-2 border-gold/50 ps-6 sm:ps-8">
          {timeline.map((entry) => (
            <li key={entry.year} className="relative pb-8 last:pb-0 sm:grid sm:grid-cols-[130px_1fr] sm:gap-6">
              <span aria-hidden="true" className="absolute -start-[33px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-gold-dark sm:-start-[41px]" />
              <p dir="ltr" className="font-display text-lg font-semibold text-gold-ink rtl:text-right">{entry.year}</p>
              <ul className="mt-1 space-y-1.5 text-sm leading-relaxed text-neutral-700 sm:mt-0 sm:text-base">
                {entry.items.map((item) => <li key={item.en}>{t(item.en, item.ar)}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="publications" aria-labelledby="publications-heading" className="scroll-mt-28">
        <h2 id="publications-heading" className={h2}>{t('Research and publications', 'الأبحاث والإصدارات')}</h2>
        <ul className="mt-6 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
          {publications.map((item) => (
            <li key={item.en} className="grid gap-2 py-5 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:gap-6">
              <p className="font-display text-lg font-semibold text-gold-ink">{item.year}</p>
              <div>
                <a href={lh(linkFor(item))} onClick={(e) => onNavigate(linkFor(item), e)} className="group inline-flex items-center gap-1.5 font-semibold text-charcoal hover:text-gold-ink">
                  <span>{t(item.en, item.ar)}</span>
                  <ArrowRight size={14} className="shrink-0 rtl:rotate-180" />
                </a>
                <p className="mt-1 text-sm text-neutral-600">
                  {[item.type === 'study' ? t('Study', 'دراسة') : t('Book', 'كتاب'), t(item.languageEn, item.languageAr), item.venueEn && t(item.venueEn, item.venueAr ?? item.venueEn)].filter(Boolean).join(' · ')}
                </p>
              </div>
              <span className={`justify-self-start rounded-full px-3 py-1 text-xs font-bold ${item.status === 'published' ? 'bg-[#f3eddd] text-charcoal' : 'bg-gold-metallic text-charcoal'}`}>
                {item.status === 'published' ? t('Published', 'منشور') : t('Forthcoming', 'قيد الإصدار')}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="writing-heading">
          <h2 id="writing-heading" className={h2}>{t('Writing and thought leadership', 'الكتابة والريادة الفكرية')}</h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-700">
            {t(
              `Known for an engaging analytical style, she writes the columns ${columns.slice(0, -1).map((item) => item.en).join(', ')} and ${columns[columns.length - 1].en}. Her writing focuses on:`,
              `تتميز بأسلوب تحليلي جذاب، ومن أبرز أعمدتها وسلاسلها الفكرية: ${columns.map((item) => `«${item.ar}»`).join(' و')}. وتتناول كتاباتها:`
            )}
          </p>
          <ul className="mt-4 list-disc space-y-1.5 ps-5 text-base leading-relaxed text-neutral-700">
            {writingTopics.map((item) => <li key={item.en}>{t(item.en, item.ar)}</li>)}
          </ul>
          <a href={lh('/articles/')} onClick={(e) => onNavigate('/articles/', e)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold-ink hover:text-charcoal">
            {t('Read her articles', 'اقرأ مقالاتها')} <ArrowRight size={14} className="rtl:rotate-180" />
          </a>
        </section>
        <section aria-labelledby="initiatives-heading">
          <h2 id="initiatives-heading" className={h2}>{t('Podcast and initiatives', 'البودكاست والمبادرات')}</h2>
          <ul className="mt-5 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
            {initiatives.map((item) => <li key={item.en} className="py-4 text-base leading-relaxed text-neutral-700">{t(item.en, item.ar)}</li>)}
          </ul>
        </section>
      </div>

      <section aria-labelledby="memberships-heading">
        <h2 id="memberships-heading" className={h2}>{t('Professional memberships', 'العضويات المهنية')}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {memberships.map((item) => (
            <li key={item.en} className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5 font-semibold text-charcoal">{t(item.en, item.ar)}</li>
          ))}
        </ul>
      </section>

      <section id="founder-faq" aria-labelledby="founder-faq-heading" className="grid gap-8 lg:grid-cols-12">
        <h2 id="founder-faq-heading" className={`${h2} lg:col-span-4`}>{t('About Germien Amer', 'عن جرمين عامر')}</h2>
        <div className="lg:col-span-8"><FaqList items={founderFaqs} /></div>
      </section>

      <ShareLinks path="/founder/" title={t(founder.name.en, founder.name.ar)} />
    </div>
  );
}
