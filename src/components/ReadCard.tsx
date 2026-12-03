import type { ReactNode } from 'react';
import type { ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';

/**
 * A clickable card for an edition item. Items with their own page (articles,
 * news) render as a real, crawlable link; everything else opens the reading dialog.
 */
export function ReadCard({
  item,
  onRead,
  className,
  children,
}: {
  item: ReadingItem;
  onRead: (item: ReadingItem) => void;
  className?: string;
  children: ReactNode;
}) {
  const { lh } = useLanguage();

  if (item.href) {
    return (
      <a
        href={lh(item.href)}
        className={className}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          onRead(item);
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={() => onRead(item)} className={className}>
      {children}
    </button>
  );
}
