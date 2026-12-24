import type { MouseEvent, ReactNode } from 'react';
import { ArrowLeft, ArrowRight, type LucideIcon } from 'lucide-react';
import { htmlToPlainText } from '../lib/api';
import { dateLabel, type ReadingItem } from '../lib/editions';
import { DirectImage } from '../lib/images';
import { useLanguage } from '../lib/language';
import { ReadCard } from './ReadCard';

export type Navigate = (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;

/** Dark page header shared by the hub, "Why", media center and membership pages. */
export function PageHero({
  icon: Icon,
  badge,
  title,
  intro,
  onNavigate,
  children,
}: {
  icon: LucideIcon;
  badge: string;
  title: string;
  intro: string;
  onNavigate: Navigate;
  children?: ReactNode;
}) {
  const { t, lh } = useLanguage();
  return (
    <section className="relative -mt-20 overflow-hidden bg-white">
      <div className="marqo-hero-surface relative pt-28 sm:pt-36 xl:pt-40 pb-20 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 text-center">
          <div className="flex justify-center">
            <a
              href={lh('/')}
              onClick={(e) => onNavigate('/', e)}
              className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-white hover:text-charcoal"
            >
              <ArrowLeft size={13} className="rtl:rotate-180" />
              {t('Back to Home', 'العودة للرئيسية')}
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
            <Icon size={13} />
            {badge}
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[96px]"
          style={{ backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)' }}
        />
      </div>
    </section>
  );
}

export function PillLink({
  href,
  onNavigate,
  variant = 'gold',
  children,
}: {
  href: string;
  onNavigate: Navigate;
  variant?: 'gold' | 'glass' | 'dark';
  children: ReactNode;
}) {
  const { lh } = useLanguage();
  const style = {
    gold: 'bg-gold-metallic text-charcoal shadow-gold-glow',
    glass: 'border border-white/50 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-charcoal',
    dark: 'bg-charcoal text-white hover:bg-neutral-800',
  }[variant];
  return (
    <a
      href={lh(href)}
      onClick={(e) => onNavigate(href, e)}
      className={`btn-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold ${style}`}
    >
      {children}
      <ArrowRight size={15} className="rtl:rotate-180" />
    </a>
  );
}

/** A titled row of articles, news, podcasts or events with a "view all" link. */
export function EditionStrip({
  title,
  items,
  allHref,
  onRead,
  onNavigate,
}: {
  title: string;
  items: ReadingItem[];
  allHref: string;
  onRead: (item: ReadingItem) => void;
  onNavigate: Navigate;
}) {
  const { isArabic, t, lh } = useLanguage();
  if (!items.length) return null;
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">{title}</h2>
        <a
          href={lh(allHref)}
          onClick={(e) => onNavigate(allHref, e)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink hover:text-charcoal"
        >
          {t('View all', 'عرض الكل')}
          <ArrowRight size={13} className="rtl:rotate-180" />
        </a>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, 3).map((item, idx) => {
          const heading = isArabic && item.titleAr ? item.titleAr : item.title;
          return (
            <ReadCard
              key={`${item.kind}-${item.id ?? idx}`}
              item={item}
              onRead={onRead}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
            >
              <div className="h-44 w-full overflow-hidden bg-charcoal">
                <DirectImage
                  src={item.image}
                  alt={heading}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold text-neutral-500">{dateLabel(item.date)}</p>
                <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-charcoal line-clamp-2 group-hover:text-gold-dark">
                  {heading}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600 line-clamp-2">
                  {htmlToPlainText(isArabic && item.descriptionAr ? item.descriptionAr : item.description)}
                </p>
              </div>
            </ReadCard>
          );
        })}
      </div>
    </section>
  );
}

export type LinkCard = {
  href: string;
  icon: LucideIcon;
  titleEn: string;
  titleAr: string;
  textEn: string;
  textAr: string;
};

export function LinkCards({ cards, onNavigate }: { cards: readonly LinkCard[]; onNavigate: Navigate }) {
  const { t, lh } = useLanguage();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ href, icon: Icon, titleEn, titleAr, textEn, textAr }) => (
        <a
          key={titleEn}
          href={lh(href)}
          onClick={(e) => onNavigate(href, e)}
          className="group flex flex-col rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
            <Icon size={18} />
          </span>
          <h3 className="mt-4 font-display text-base font-semibold text-charcoal group-hover:text-gold-dark">
            {t(titleEn, titleAr)}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(textEn, textAr)}</p>
        </a>
      ))}
    </div>
  );
}
