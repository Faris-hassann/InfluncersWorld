import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { htmlToPlainText } from '../lib/api';
import { dateLabel, homeOrder, type ReadingItem } from '../lib/editions';
import { FitImage } from '../lib/images';
import { useLanguage } from '../lib/language';
import { ReadCard } from './ReadCard';
import { Pagination } from './Shared';

const pageSize = 9;

export type ArchiveEntry = { item: ReadingItem; type: string };
export type ArchiveType = { id: string; en: string; ar: string };

const year = (item: ReadingItem) => (item.date ? String(new Date(item.date).getUTCFullYear()) : '');
export const isUpcoming = (item: ReadingItem) => Boolean(item.date && new Date(item.date).getTime() > Date.now());

export function ItemCard({ item, label, onRead, author }: { item: ReadingItem; label: string; onRead: (item: ReadingItem) => void; author?: string }) {
  const { isArabic } = useLanguage();
  const heading = isArabic && item.titleAr ? item.titleAr : item.title;
  return (
    <ReadCard
      item={item}
      onRead={onRead}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-charcoal">
        <FitImage src={item.image} alt="" fallbackSrc="/assets/founder/germien-amer-book-signing.webp" />
      </div>
      <div className="flex-1 p-5">
        <p className="flex flex-wrap gap-x-2 text-xs font-semibold text-neutral-600">
          <span className="font-bold text-gold-ink">{label}</span>
          <time dateTime={item.date?.slice(0, 10)}>{dateLabel(item.date, isArabic)}</time>
          {author && <span>{author}</span>}
        </p>
        <h3 className="mt-1.5 line-clamp-3 font-display text-base font-semibold leading-snug text-charcoal group-hover:text-gold-dark">{heading}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
          {htmlToPlainText(isArabic && item.descriptionAr ? item.descriptionAr : item.description)}
        </p>
      </div>
    </ReadCard>
  );
}

/** Searchable list with type, topic and year filters, and page numbers. */
export function Archive({
  entries,
  types,
  type,
  onType,
  topics,
  topic = 'all',
  onTopic,
  splitEvents = false,
  author,
  loading,
  onRead,
}: {
  entries: readonly ArchiveEntry[];
  types: readonly ArchiveType[];
  type: string;
  onType: (id: string) => void;
  topics?: readonly ArchiveType[];
  topic?: string;
  onTopic?: (id: string) => void;
  splitEvents?: boolean;
  author?: string;
  loading: boolean;
  onRead: (item: ReadingItem) => void;
}) {
  const { isArabic, t } = useLanguage();
  const number = (value: number) => (isArabic ? value.toLocaleString('ar-EG') : String(value));
  const countOf = (id: string) => (id === 'all' ? entries.length : entries.filter((entry) => entry.type === id).length);
  const [query, setQuery] = useState('');
  const [selectedYear, setYear] = useState('all');
  const [page, setPage] = useState(1);
  const typeName = (id: string) => {
    const found = types.find((entry) => entry.id === id);
    return found ? t(found.en, found.ar) : '';
  };

  const sorted = useMemo(() => [...entries].sort((a, b) => (b.item.date ?? '').localeCompare(a.item.date ?? '')), [entries]);
  const years = useMemo(() => [...new Set(sorted.map(({ item }) => year(item)).filter(Boolean))], [sorted]);
  const q = query.trim().toLowerCase();
  const matches = sorted.filter(
    ({ item, type: itemType }) =>
      (type === 'all' || itemType === type) &&
      (topic === 'all' || item.topicId === topic) &&
      (selectedYear === 'all' || year(item) === selectedYear) &&
      (!q || [item.title, item.titleAr, htmlToPlainText(item.description), htmlToPlainText(item.descriptionAr)].some((text) => text?.toLowerCase().includes(q)))
  );
  const events = splitEvents && type === 'events';
  const upcoming = events ? matches.filter(({ item }) => isUpcoming(item)).reverse() : [];
  // The full article list follows the home page; every other view stays newest first.
  const allArticles = type === 'articles' && topic === 'all' && selectedYear === 'all' && !q;
  const list = events
    ? matches.filter(({ item }) => !isUpcoming(item))
    : allArticles
      ? homeOrder(matches.map(({ item }) => item)).map((item) => ({ item, type }))
      : matches;
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  const current = Math.min(page, pages);
  const reset = (action: () => void) => {
    action();
    setPage(1);
  };
  const select = 'w-full rounded-full border border-[#dfd7c5] bg-white px-4 py-2.5 text-sm text-charcoal outline-none focus:border-gold sm:w-auto sm:max-w-[260px]';
  const grid = (items: typeof list) => (
    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map(({ item, type: itemType }, index) => (
        <ItemCard key={`${itemType}-${item.id ?? 'x'}-${index}`} item={item} label={typeName(itemType)} author={author} onRead={onRead} />
      ))}
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by type', 'تصفية حسب النوع')}>
        {[{ id: 'all', en: 'All', ar: 'الكل' }, ...types].map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={type === entry.id}
            onClick={() => reset(() => onType(entry.id))}
            className={`rounded-full border px-4 py-2 text-sm font-bold ${type === entry.id ? 'border-charcoal bg-charcoal text-white' : 'border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'}`}
          >
            {t(entry.en, entry.ar)} ({number(countOf(entry.id))})
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => reset(() => setQuery(e.target.value))}
            placeholder={t('Search…', 'ابحث…')}
            aria-label={t('Search', 'بحث')}
            className="w-full rounded-full border border-[#dfd7c5] bg-white py-2.5 pe-4 ps-11 text-sm text-charcoal outline-none placeholder:text-neutral-500 focus:border-gold"
          />
        </div>
        {topics && onTopic && (
          <select value={topic} onChange={(e) => reset(() => onTopic(e.target.value))} aria-label={t('Topic', 'الموضوع')} className={select}>
            <option value="all">{t('All topics', 'كل الموضوعات')}</option>
            {topics.map((entry) => <option key={entry.id} value={entry.id}>{t(entry.en, entry.ar)}</option>)}
          </select>
        )}
        <select value={selectedYear} onChange={(e) => reset(() => setYear(e.target.value))} aria-label={t('Year', 'السنة')} className={select}>
          <option value="all">{t('All years', 'كل السنوات')}</option>
          {years.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
        </select>
      </div>

      {matches.length > 0 && (
        <p role="status" className="mt-5 text-sm font-semibold text-neutral-600">
          {events || pages === 1
            ? t(matches.length === 1 ? '1 item' : `${matches.length} items`, `المواد: ${number(matches.length)}`)
            : t(
                `Showing ${(current - 1) * pageSize + 1}–${Math.min(current * pageSize, list.length)} of ${list.length} items`,
                `عرض ${number((current - 1) * pageSize + 1)}–${number(Math.min(current * pageSize, list.length))} من إجمالي ${number(list.length)}`
              )}
        </p>
      )}

      {events && (
        <>
          <h3 className="mt-10 font-display text-xl font-semibold text-charcoal">{t('Upcoming events', 'الفعاليات القادمة')}</h3>
          {upcoming.length ? grid(upcoming) : <p className="mt-3 text-sm text-neutral-600">{t('No upcoming events are announced right now.', 'لا توجد فعاليات قادمة معلنة حالياً.')}</p>}
          <h3 className="mt-10 font-display text-xl font-semibold text-charcoal">{t('Past events', 'الفعاليات السابقة')}</h3>
        </>
      )}
      {list.length ? (
        grid(list.slice((current - 1) * pageSize, current * pageSize))
      ) : (
        <p role="status" className="mt-8 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-10 text-center text-sm text-neutral-600">
          {loading ? t('Loading…', 'جارٍ التحميل…') : t('Nothing matches your search. Try another word or filter.', 'لا توجد نتائج مطابقة. جرّب كلمة أو تصفية أخرى.')}
        </p>
      )}
      <Pagination page={current} pages={pages} onChange={setPage} />
    </div>
  );
}
