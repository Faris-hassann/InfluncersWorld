import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, FileText, GraduationCap, Mic2, ScrollText, type LucideIcon } from 'lucide-react';
import { glossary, glossaryPath } from '../content/glossary';
import { publications, STUDY_NEWS_ID } from '../content/founder';
import type { Editions, ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { ARTICLE_TOPICS, resolveArticleTopic } from '../lib/topics';
import { Archive, type ArchiveEntry, type ArchiveType } from './Archive';
import { BriefingPreview } from './Briefing';
import { PillLink, type Navigate } from './PageParts';
import { FounderNote, NewsletterForm } from './Shared';

type Format = ArchiveType & { icon: LucideIcon; textEn: string; textAr: string };

const formats: readonly Format[] = [
  { id: 'articles', icon: FileText, en: 'Knowledge articles', ar: 'المقالات المعرفية', textEn: 'Short reads that explain one idea or give an opinion. Best for a quick introduction.', textAr: 'قراءات قصيرة تشرح فكرة أو تعرض رأياً، وهي الأنسب للتعرف السريع على الموضوع.' },
  { id: 'research', icon: GraduationCap, en: 'Academic research', ar: 'الأبحاث الأكاديمية', textEn: 'Studies with a stated method and references, published in a journal or by a university.', textAr: 'دراسات ذات منهجية ومراجع محددة، منشورة في مجلة علمية أو عن جامعة.' },
  { id: 'reports', icon: ScrollText, en: 'Reports', ar: 'التقارير', textEn: 'Practical documents that collect news, trends or standards to help you decide.', textAr: 'وثائق عملية تجمع الأخبار أو الاتجاهات أو المعايير لمساعدتك على اتخاذ القرار.' },
  { id: 'books', icon: BookOpen, en: 'Books', ar: 'الكتب', textEn: 'A full treatment of one subject, for readers who want depth.', textAr: 'تناول متكامل لموضوع واحد لمن يبحث عن التعمق.' },
  { id: 'podcasts', icon: Mic2, en: 'Podcasts', ar: 'البودكاست', textEn: 'Conversations you can listen to, with experience and points of view.', textAr: 'حوارات مسموعة تنقل الخبرات ووجهات النظر.' },
];

const reports: ReadingItem[] = [
  {
    title: 'Influencer Industry News, Trends & Events',
    titleAr: 'أخبار صناعة التأثير واتجاهاتها وفعالياتها',
    description: 'Seven industry stories, seven trends for 2027 and upcoming conferences, each with its original source.',
    descriptionAr: 'سبعة أخبار من الصناعة وسبعة اتجاهات لعام ٢٠٢٧ والمؤتمرات القادمة، مع المصدر الأصلي لكل منها.',
    image: '/assets/services/1.webp',
    date: '2026-12-25',
    kind: 'Report',
    topicId: 'influencer-industry',
    href: '/knowledge-hub/industry-briefing/',
  },
  {
    title: 'Professional and Ethical Code of Conduct for Influencers',
    titleAr: 'ميثاق الشرف المهني والأخلاقي للمؤثرين',
    description: 'Proposed standards for transparency, paid-content disclosure, privacy and the protection of child influencers.',
    descriptionAr: 'معايير مقترحة للشفافية والإفصاح عن المحتوى المدفوع والخصوصية وحماية الأطفال المؤثرين.',
    image: '/assets/services/3.webp',
    kind: 'Report',
    topicId: 'ethics-regulations',
    href: '/code-of-conduct/',
  },
  {
    title: 'Influencer–Agency Collaboration Agreement',
    titleAr: 'مقترح عقد التعاون بين الإنفلونسر والوكالة الإعلانية',
    description: 'A proposed contract covering scope of work, compensation, intellectual property, confidentiality and disclosure.',
    descriptionAr: 'مقترح عقد يشمل نطاق العمل والمقابل المالي والملكية الفكرية والسرية والإفصاح.',
    image: '/assets/services/4.webp',
    kind: 'Report',
    topicId: 'ethics-regulations',
    href: '/collaboration-agreement/',
  },
];

export function KnowledgeSections({ editions, onRead, onNavigate }: { editions: Editions; onRead: (item: ReadingItem) => void; onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const [type, setType] = useState('all');
  const [topic, setTopic] = useState('all');

  const entries = useMemo<ArchiveEntry[]>(() => {
    const study = editions.news.find((item) => item.id === STUDY_NEWS_ID);
    return [
      ...editions.articles.map((item) => ({ item, type: 'articles' })),
      ...(study ? [{ item: { ...study, topicId: 'cybersecurity' as const }, type: 'research' }] : []),
      ...reports.map((item) => ({ item, type: 'reports' })),
      ...editions.books.map((item) => ({ item: { ...item, topicId: 'research-publications' as const }, type: 'books' })),
      ...editions.podcast.map((item) => ({ item: { ...item, topicId: resolveArticleTopic({ title: item.title, titleAr: item.titleAr, description: item.description }).id }, type: 'podcasts' })),
    ];
  }, [editions]);

  const show = (nextType: string, nextTopic: string) => {
    setType(nextType);
    setTopic(nextTopic);
    document.getElementById('archive')?.scrollIntoView();
  };
  const studies = publications.filter((item) => item.type === 'study');
  const h2 = 'font-display text-2xl font-semibold text-charcoal sm:text-3xl';

  return (
    <>
      <BriefingPreview onNavigate={onNavigate} />

      <section aria-labelledby="topics-heading">
        <h2 id="topics-heading" className={h2}>{t('Browse by category', 'تصفح حسب التصنيف')}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARTICLE_TOPICS.map((entry) => {
            const count = entries.filter(({ item }) => item.topicId === entry.id).length;
            return (
              <button key={entry.id} type="button" onClick={() => show('all', entry.id)} className="group flex flex-col rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5 text-start transition-colors hover:border-gold hover:bg-white">
                <span className="font-display text-base font-semibold leading-snug text-charcoal group-hover:text-gold-dark">{t(entry.nameEn, entry.nameAr)}</span>
                <span className="mt-2 text-xs leading-relaxed text-neutral-600">{t(entry.descriptionEn, entry.descriptionAr)}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-gold-ink">
                  {t(count === 1 ? '1 item' : `${count} items`, `المواد: ${count.toLocaleString('ar-EG')}`)} <ArrowRight size={13} className="rtl:rotate-180" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="formats-heading">
        <h2 id="formats-heading" className={h2}>{t('Which format do you need?', 'أي نوع من المحتوى تحتاج؟')}</h2>
        <dl className="mt-6 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
          {formats.map(({ id, icon: Icon, en, ar, textEn, textAr }) => (
            <div key={id} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[240px_1fr_auto] sm:items-center">
              <dt className="inline-flex items-center gap-3 font-semibold text-charcoal"><Icon size={18} className="text-gold-dark" />{t(en, ar)}</dt>
              <dd className="text-sm leading-relaxed text-neutral-600">{t(textEn, textAr)}</dd>
              <dd>
                <button type="button" onClick={() => show(id, 'all')} aria-label={t(`Show ${en.toLowerCase()}`, `عرض ${ar}`)} className="text-xs font-bold text-gold-ink underline underline-offset-4">
                  {t('Show', 'عرض')}
                </button>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-28">
        <h2 id="archive-heading" className={`${h2} mb-6`}>{t('Search the archive', 'ابحث في الأرشيف')}</h2>
        <Archive
          entries={entries}
          types={formats}
          type={type}
          onType={setType}
          topics={ARTICLE_TOPICS.map((entry) => ({ id: entry.id, en: entry.nameEn, ar: entry.nameAr }))}
          topic={topic}
          onTopic={setTopic}
          author={t('Dr. Germien Amer', 'د. جرمين عامر')}
          loading={editions.loading}
          onRead={onRead}
        />
      </section>

      <section aria-labelledby="glossary-heading">
        <h2 id="glossary-heading" className={h2}>{t('Terms explained', 'مصطلحات مشروحة')}</h2>
        <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {glossary.map((term) => (
            <li key={term.slug}>
              <a href={lh(glossaryPath(term.slug))} onClick={(e) => onNavigate(glossaryPath(term.slug), e)} className="font-semibold text-charcoal underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark">
                {term.name[isArabic ? 'ar' : 'en']}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6"><PillLink href="/glossary/" onNavigate={onNavigate} variant="dark">{t('Open the glossary', 'افتح قاموس المصطلحات')}</PillLink></div>
      </section>

      <section aria-labelledby="references-heading">
        <h2 id="references-heading" className={h2}>{t('References', 'المراجع')}</h2>
        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-neutral-700">
          {studies.map((item) => (
            <li key={item.en} dir="ltr" lang="en" className="border-s-2 border-gold ps-4">
              Amer, G. ({item.year}). {item.en}. <cite>{item.venueEn}</cite>.
            </li>
          ))}
        </ul>
        <a href={lh('/founder/#publications')} onClick={(e) => onNavigate('/founder/#publications', e)} className="mt-4 inline-block text-xs font-bold text-gold-ink underline underline-offset-4">
          {t('All publications', 'جميع الإصدارات')}
        </a>
      </section>

      <FounderNote heading={t('About the author', 'عن الكاتبة')} onNavigate={onNavigate} />
      <NewsletterForm />
    </>
  );
}
