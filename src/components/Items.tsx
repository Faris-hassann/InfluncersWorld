import type { ReactNode } from 'react';
import { dateLabel, type ReadingItem } from '../lib/editions';
import { DirectImage } from '../lib/images';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';
import { useOpenItem } from './ReadingDialog';

export function useItemText() {
  const { isArabic } = useLanguage();
  return {
    title: (item: ReadingItem) => (isArabic && item.titleAr ? item.titleAr : item.title),
    topic: (item: ReadingItem) => (isArabic ? item.topicAr : item.topicEn),
  };
}

/** Articles and news link to their own page; everything else opens the reading dialog. */
export function ItemLink({ item, className, children }: { item: ReadingItem; className?: string; children: ReactNode }) {
  const open = useOpenItem();
  if (item.href) {
    return (
      <Link href={item.href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => open(item)} className={`text-start ${className ?? ''}`}>
      {children}
    </button>
  );
}

export function ItemCard({ item, level = 3 }: { item: ReadingItem; level?: 2 | 3 }) {
  const { language } = useLanguage();
  const text = useItemText();
  const Heading = level === 2 ? 'h2' : 'h3';
  const topic = text.topic(item);
  return (
    <ItemLink item={item} className="card card-link group flex h-full w-full flex-col overflow-hidden">
      <DirectImage
        src={item.image}
        alt=""
        driveSize={800}
        className="aspect-[16/10] w-full bg-gold-pale object-cover"
      />
      <div className="flex flex-1 flex-col p-6">
      <Heading className="text-lg leading-snug transition-colors duration-300 group-hover:text-gold-ink">
        {text.title(item)}
      </Heading>
      <p className="mt-auto pt-4 text-sm text-ink-soft">
        {topic && <span className="mb-1 block font-semibold text-gold-ink">{topic}</span>}
        {dateLabel(item.date, language)}
      </p>
      </div>
    </ItemLink>
  );
}

export function ItemGrid({ items, level }: { items: ReadingItem[]; level?: 2 | 3 }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <li key={`${item.kind}-${item.id ?? 'x' + index}`}>
          <ItemCard item={item} level={level} />
        </li>
      ))}
    </ul>
  );
}

/** Compact text list, used for news and awards. */
export function ItemRows({ items }: { items: ReadingItem[] }) {
  const { language } = useLanguage();
  const text = useItemText();
  return (
    <ul className="card divide-y divide-line overflow-hidden">
      {items.map((item, index) => (
        <li key={`${item.kind}-${item.id ?? 'x' + index}`}>
          <ItemLink item={item} className="group block w-full px-6 py-5 transition-colors duration-300 hover:bg-gold-pale">
            <span className="block font-semibold leading-snug group-hover:text-gold-ink">
              {text.title(item)}
            </span>
            <span className="mt-1.5 block text-sm text-ink-soft">{dateLabel(item.date, language)}</span>
          </ItemLink>
        </li>
      ))}
    </ul>
  );
}
