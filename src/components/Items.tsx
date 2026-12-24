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
    <ItemLink item={item} className="group block w-full">
      <DirectImage
        src={item.image}
        alt=""
        driveSize={800}
        className="aspect-[16/10] w-full rounded-xl bg-mist object-cover"
      />
      <Heading className="mt-4 text-lg leading-snug decoration-brand decoration-2 underline-offset-4 group-hover:underline">
        {text.title(item)}
      </Heading>
      <p className="mt-2 text-sm text-ink-soft">
        {topic && <span className="block">{topic}</span>}
        {dateLabel(item.date, language)}
      </p>
    </ItemLink>
  );
}

export function ItemGrid({ items, level }: { items: ReadingItem[]; level?: 2 | 3 }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, index) => (
        <li key={`${item.kind}-${item.id ?? 'x' + index}`}>
          <ItemLink item={item} className="group block w-full py-5">
            <span className="block font-medium leading-snug decoration-brand decoration-2 underline-offset-4 group-hover:underline">
              {text.title(item)}
            </span>
            <span className="mt-1.5 block text-sm text-ink-soft">{dateLabel(item.date, language)}</span>
          </ItemLink>
        </li>
      ))}
    </ul>
  );
}
