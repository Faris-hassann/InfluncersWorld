import { lazy, Suspense, useMemo, useState } from 'react';
import { LayoutGrid, Monitor } from 'lucide-react';
import type { Editions, ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { Archive, type ArchiveEntry, type ArchiveType } from './Archive';

// Only loaded when a visitor opens the desktop view.
const DesktopArchive = lazy(() => import('./DesktopArchive').then((module) => ({ default: module.DesktopArchive })));

const types: readonly ArchiveType[] = [
  { id: 'articles', en: 'Articles', ar: 'المقالات' },
  { id: 'news', en: 'News', ar: 'الأخبار' },
  { id: 'books', en: 'Books', ar: 'الكتب' },
  { id: 'awards', en: 'Awards', ar: 'الجوائز' },
];

/** Home page archive: a plain card grid by default, with the desktop-style view as an option. */
export function ArchiveSection({ editions, onRead }: { editions: Editions; onRead: (item: ReadingItem) => void }) {
  const { t } = useLanguage();
  const [view, setView] = useState<'grid' | 'desktop'>('grid');
  const [type, setType] = useState('all');
  const entries = useMemo<ArchiveEntry[]>(
    () => [
      ...editions.articles.map((item) => ({ item, type: 'articles' })),
      ...editions.news.map((item) => ({ item, type: 'news' })),
      ...editions.dbBooks.map((item) => ({ item, type: 'books' })),
      ...editions.awards.map((item) => ({ item, type: 'awards' })),
    ],
    [editions]
  );

  return (
    <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-28 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <h2 id="archive-heading" className="font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl rtl:tracking-normal">
              {t('Browse the Archive', 'تصفح الأرشيف')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {t('Find any article, news story, book or award by type, year or keyword.', 'ابحث عن أي مقال أو خبر أو كتاب أو جائزة حسب النوع أو السنة أو الكلمة.')}
            </p>
          </div>
          <div role="group" aria-label={t('Archive view', 'طريقة عرض الأرشيف')} className="inline-flex self-start rounded-full border border-[#dfd7c5] bg-[#faf9f6] p-1 lg:self-auto">
            {([
              ['grid', LayoutGrid, t('Grid view', 'عرض شبكي')],
              ['desktop', Monitor, t('Desktop view', 'عرض سطح المكتب')],
            ] as const).map(([id, Icon, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${view === id ? 'bg-charcoal text-white' : 'text-neutral-700 hover:text-charcoal'}`}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {view === 'grid' ? (
          <Archive entries={entries} types={types} type={type} onType={setType} pageSize={6} loading={editions.loading} onRead={onRead} />
        ) : (
          <Suspense fallback={<p role="status" className="py-20 text-center text-sm text-neutral-600">{t('Loading…', 'جارٍ التحميل…')}</p>}>
            <DesktopArchive entries={entries} types={types} type={type} onType={setType} onRead={onRead} />
          </Suspense>
        )}
      </div>
    </section>
  );
}
