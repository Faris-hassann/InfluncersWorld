import { useMemo, useState } from 'react';
import { Award, BookOpen, FileText, FolderOpen, Newspaper, Search, type LucideIcon } from 'lucide-react';
import { dateLabel, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import type { ArchiveEntry, ArchiveType } from './Archive';

const apps: Record<string, { icon: LucideIcon; color: string; textColor: string }> = {
  all: { icon: FolderOpen, color: '#E8B948', textColor: '#1A1A1A' },
  articles: { icon: FileText, color: '#1A1A1A', textColor: '#E8B948' },
  news: { icon: Newspaper, color: '#D49A2A', textColor: '#1A1A1A' },
  books: { icon: BookOpen, color: '#7A4F0E', textColor: '#FFFFFF' },
  awards: { icon: Award, color: '#27241E', textColor: '#E8B948' },
};

/** Desktop-style window over the same records as the grid. Lists every match, so counts always agree. */
export function DesktopArchive({
  entries,
  types,
  type,
  onType,
  onRead,
}: {
  entries: readonly ArchiveEntry[];
  types: readonly ArchiveType[];
  type: string;
  onType: (id: string) => void;
  onRead: (item: ReadingItem) => void;
}) {
  const { isArabic, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const tabs = [{ id: 'all', en: 'All', ar: 'الكل' }, ...types];
  const number = (value: number) => (isArabic ? value.toLocaleString('ar-EG') : String(value));
  const label = (id: string) => {
    const tab = tabs.find((entry) => entry.id === id);
    return tab ? t(tab.en, tab.ar) : '';
  };

  const sorted = useMemo(() => [...entries].sort((a, b) => (b.item.date ?? '').localeCompare(a.item.date ?? '')), [entries]);
  const categories = useMemo(() => {
    const found = new Map<string, { ar: string; count: number }>();
    for (const { item, type: itemType } of entries) {
      if (itemType !== 'articles' || !item.category) continue;
      const current = found.get(item.category);
      found.set(item.category, { ar: item.categoryAr || item.category, count: (current?.count ?? 0) + 1 });
    }
    return [...found];
  }, [entries]);

  const q = query.trim().toLowerCase();
  const rows = sorted.filter(
    ({ item, type: itemType }) =>
      (type === 'all' || itemType === type) &&
      (!category || (itemType === 'articles' && item.category === category)) &&
      (!q || [item.title, item.titleAr].some((text) => text?.toLowerCase().includes(q)))
  );
  const open = (id: string, nextCategory = '') => {
    onType(id);
    setCategory(nextCategory);
  };
  const side = (active: boolean) =>
    `flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-start text-sm font-semibold ${active ? 'bg-charcoal text-white' : 'text-neutral-700 hover:bg-black/5'}`;

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#e3dac7] bg-[#f4f1ea] p-3 shadow-os-window sm:p-7">
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece6d9] bg-[#faf8f4] px-4 py-3">
          <p className="font-display text-sm font-bold text-charcoal">
            {category ? t(category, categories.find(([name]) => name === category)?.[1].ar ?? category) : label(type)}
            <span role="status" className="ms-2 font-sans text-xs font-medium text-neutral-600">
              {t(rows.length === 1 ? '1 item' : `${rows.length} items`, `المواد: ${number(rows.length)}`)}
            </span>
          </p>
          <div className="relative w-full sm:w-64">
            <Search size={15} aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Search titles…', 'ابحث في العناوين…')}
              aria-label={t('Search titles', 'البحث في العناوين')}
              className="w-full rounded-full border border-[#dfd7c5] bg-white py-2 pe-4 ps-9 text-sm text-charcoal placeholder:text-neutral-500"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-12">
          <div className="border-b border-[#ece6d9] bg-[#f8f6f0] p-3.5 sm:col-span-4 sm:border-b-0 sm:border-e lg:col-span-3">
            <p className="px-2 text-xs font-bold text-neutral-600">{t('Type', 'النوع')}</p>
            <ul className="mt-1.5 space-y-0.5">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button type="button" aria-pressed={type === tab.id && !category} onClick={() => open(tab.id)} className={side(type === tab.id && !category)}>
                    <span>{t(tab.en, tab.ar)}</span>
                    <span className="text-xs">{number(tab.id === 'all' ? entries.length : entries.filter((entry) => entry.type === tab.id).length)}</span>
                  </button>
                </li>
              ))}
            </ul>
            {categories.length > 0 && (
              <>
                <p className="mt-4 px-2 text-xs font-bold text-neutral-600">{t('Article columns', 'أعمدة المقالات')}</p>
                <ul className="mt-1.5 space-y-0.5">
                  {categories.map(([name, { ar, count }]) => (
                    <li key={name}>
                      <button type="button" aria-pressed={category === name} onClick={() => open('articles', name)} className={side(category === name)}>
                        <span>{t(name, ar)}</span>
                        <span className="text-xs">{number(count)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* tabIndex lets keyboard users scroll the list. */}
          <div tabIndex={0} role="region" aria-label={t('Archive items', 'مواد الأرشيف')} className="max-h-[460px] overflow-y-auto sm:col-span-8 lg:col-span-9">
            {rows.length ? (
              <ul className="divide-y divide-[#f1ece0]">
                {rows.map(({ item, type: itemType }, idx) => (
                  <li key={`${itemType}-${item.id ?? idx}`}>
                    <button type="button" onClick={() => onRead(item)} className="flex w-full flex-col gap-1 px-4 py-3 text-start hover:bg-[#faf5e8]">
                      <span className="text-sm font-semibold leading-snug text-charcoal">{isArabic && item.titleAr ? item.titleAr : item.title}</span>
                      <span className="flex flex-wrap gap-x-2 text-xs text-neutral-600">
                        <span className="font-bold text-gold-ink">{label(itemType)}</span>
                        <span>{dateLabel(item.date)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="p-10 text-center text-sm text-neutral-600">{t('Nothing matches your search.', 'لا توجد نتائج مطابقة لبحثك.')}</p>
            )}
          </div>
        </div>
      </div>

      <div role="group" aria-label={t('Open a folder', 'افتح مجلداً')} className="mt-5 flex justify-center">
        <div className="dock-glass flex max-w-full items-start gap-1 overflow-x-auto rounded-[22px] px-3 py-2.5 sm:gap-3">
          {tabs.map((tab) => {
            const { icon: Icon, color, textColor } = apps[tab.id];
            return (
              <button key={tab.id} type="button" aria-pressed={type === tab.id && !category} onClick={() => open(tab.id)} className="dock-app-btn flex w-14 flex-col items-center gap-1 text-xs font-semibold text-charcoal aria-pressed:underline aria-pressed:underline-offset-4">
                <span className="grid h-11 w-11 place-items-center rounded-[14px] shadow-md" style={{ backgroundColor: color, color: textColor }}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                {t(tab.en, tab.ar)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
