import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { staticBookItems, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';

const spinePalettes = [
  { bg: '#B83B1D', text: '#FFFFFF', accent: '#F5D68A', issue: 'Ed. 08', freq: '2027' },
  { bg: '#161616', text: '#E8B948', accent: '#FFFFFF', issue: 'Vol. 07', freq: '2026' },
  { bg: '#D49A2A', text: '#1A1A1A', accent: '#1A1A1A', issue: 'Vol. 06', freq: '2026' },
  { bg: '#D8D1C5', text: '#1A1A1A', accent: '#8A5C12', issue: 'Ed. 05', freq: 'English' },
  { bg: '#2C2D2F', text: '#FFFFFF', accent: '#E8B948', issue: 'Ed. 04', freq: 'Arabic' },
  { bg: '#224436', text: '#E9E2D2', accent: '#E8B948', issue: 'Vol. 03', freq: 'Braille' },
  { bg: '#EFEBE1', text: '#1A1A1A', accent: '#8A5C12', issue: 'Study 02', freq: 'Gen-Z' },
  { bg: '#1E3554', text: '#F2EDE3', accent: '#E8B948', issue: 'Vol. 01', freq: '2023' },
];

function SpineShelf({ onSelect }: { onSelect: (item: ReadingItem) => void }) {
  const { isArabic, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const pointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const movedDistanceRef = useRef(0);
  const [dragging, setDragging] = useState(false);

  const duplicatedBooks = [...staticBookItems, ...staticBookItems, ...staticBookItems];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el && !isDraggingRef.current) {
        const singleSetWidth = el.scrollWidth / 3;
        const speed = isHoveredRef.current ? 0.16 : 0.62;
        offsetRef.current += speed;
        if (singleSetWidth > 0 && offsetRef.current >= singleSetWidth) {
          offsetRef.current -= singleSetWidth;
        }
        el.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownRef.current = true;
    isDraggingRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    movedDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current || !trackRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    movedDistanceRef.current = Math.max(movedDistanceRef.current, Math.abs(dx));
    if (!isDraggingRef.current && movedDistanceRef.current > 6) {
      isDraggingRef.current = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
    if (!isDraggingRef.current) return;
    const singleSetWidth = trackRef.current.scrollWidth / 3;
    let next = dragStartOffsetRef.current - dx;
    if (singleSetWidth > 0) {
      while (next < 0) next += singleSetWidth;
      while (next >= singleSetWidth) next -= singleSetWidth;
    }
    offsetRef.current = next;
    trackRef.current.style.transform = `translate3d(-${next}px, 0, 0)`;
  };

  const handlePointerUp = () => {
    pointerDownRef.current = false;
    isDraggingRef.current = false;
    setDragging(false);
  };

  return (
    <div className="spine-shelf-cabinet mt-16 overflow-hidden rounded-[28px] border border-gold/25 py-8 shadow-2xl">
      {/* Top serif italic prompts matching the user's attached reference */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 pb-6 text-xs sm:text-sm font-serif italic text-neutral-300">
        <span>{t('Pull a book from the shelf', 'اسحب كتاباً من الرف')}</span>
        <span>{t('Hover to slow it down, drag to browse', 'مرر المؤشر للإبطاء، اسحب للتصفح')}</span>
      </div>

      <div
        className={`spine-track-wrap touch-pan-y select-none overflow-hidden py-3 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          isDraggingRef.current = false;
          setDragging(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-4 px-4 will-change-transform"
        >
          {duplicatedBooks.map((book, idx) => {
            const palette = spinePalettes[idx % spinePalettes.length];
            const displayTitle = isArabic && book.titleAr ? book.titleAr : book.title;
            const shortTitle =
              displayTitle.length > 32 ? displayTitle.slice(0, 30) + '…' : displayTitle;
            return (
              <button
                key={`${book.id ?? idx}-${idx}`}
                type="button"
                onClick={() => {
                  if (movedDistanceRef.current < 8) onSelect(book);
                }}
                aria-label={t(`Open ${book.title}`, `فتح ${book.titleAr || book.title}`)}
                className="book-spine-item flex h-[340px] sm:h-[380px] w-[72px] sm:w-[82px] shrink-0 flex-col items-center justify-between px-2 py-5 text-center focus-visible:outline-gold-light"
                style={{
                  backgroundColor: palette.bg,
                  color: palette.text,
                }}
              >
                <span
                  className="writing-vertical text-[10px] font-semibold tracking-wider uppercase opacity-80"
                  style={{ color: palette.accent }}
                >
                  {palette.issue}
                </span>

                <span className="writing-vertical font-display text-base sm:text-lg font-bold tracking-tight leading-none">
                  {shortTitle}
                </span>

                <span
                  className="writing-vertical text-[10px] font-medium tracking-wider opacity-75"
                  style={{ color: palette.accent }}
                >
                  {palette.freq}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-3 h-2.5 max-w-[96%] rounded-b-xl bg-gradient-to-b from-[#3b2c17] to-[#17120c] opacity-90" />
    </div>
  );
}

export function BooksSection({ onRead }: { onRead: (item: ReadingItem) => void }) {
  const { isArabic, t } = useLanguage();

  return (
    <section id="books" className="bg-[#141311] py-20 sm:py-28 text-white">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-light">
              <BookOpen size={13} />
              {t('Books by Dr. Germien Amer', 'مؤلفات د. جرمين عامر')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              {isArabic ? (
                <>
                  ثمانية كتب ترسم ملامح{' '}
                  <span className="text-gold-metallic">عصر التأثير.</span>
                </>
              ) : (
                <>
                  Eight Books Defining the{' '}
                  <span className="text-gold-metallic">Influence Era.</span>
                </>
              )}
            </h2>
          </div>
          <p className="max-w-[420px] text-sm leading-relaxed text-neutral-300 sm:text-base">
            {t(
              'Showcased at the Cairo International Book Fair in Arabic, English, and Braille. Click any book cover or pull a spine from the shelf to read its full overview.',
              'عُرضت في معرض القاهرة الدولي للكتاب بالعربية والإنجليزية وبطريقة برايل. انقر على أي غلاف أو اسحب كتاباً من الرف لقراءة الملخص الكامل.'
            )}
          </p>
        </div>

        {/* Static Book Images Grid (Requirement: static images containing the books, click opens modal with specific book content) */}
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {staticBookItems.map((book, idx) => {
            const year = book.date ? new Date(book.date).getUTCFullYear() : 2026;
            const editionTag =
              book.id === 7
                ? t('English Edition', 'الطبعة الإنجليزية')
                : book.id === 6
                  ? t('Arabic Edition', 'الطبعة العربية')
                  : t(`Edition · ${year}`, `إصدار · ${year}`);
            return (
              <button
                key={book.id ?? idx}
                type="button"
                onClick={() => onRead(book)}
                className="group flex flex-col text-start rounded-3xl border border-white/10 bg-[#1e1c18] p-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_20px_45px_rgba(212,154,42,0.16)]"
              >
                <div className="relative w-full overflow-hidden rounded-2xl bg-[#12110f] aspect-[5/7]">
                  <img
                    src={book.image}
                    alt={isArabic && book.titleAr ? book.titleAr : book.title}
                    loading="lazy"
                    width="450"
                    height="630"
                    className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-charcoal/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light border border-gold/30 backdrop-blur-sm">
                    {editionTag}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-semibold leading-snug text-white group-hover:text-gold-light transition-colors line-clamp-2">
                      {isArabic && book.titleAr ? book.titleAr : book.title}
                    </h3>
                    {!isArabic && book.titleAr && (
                      <p
                        lang="ar"
                        dir="rtl"
                        className="mt-1 text-xs text-neutral-400 line-clamp-1"
                      >
                        {book.titleAr}
                      </p>
                    )}
                    {isArabic && (
                      <p
                        lang="en"
                        dir="ltr"
                        className="mt-1 text-xs text-neutral-400 line-clamp-1"
                      >
                        {book.title}
                      </p>
                    )}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-light">
                    {t('Open book content', 'اقرأ محتوى الكتاب')}
                    <ArrowUpRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Spine Shelf (Attached reference screenshot / Lume Stitches style) */}
        <SpineShelf onSelect={onRead} />
      </div>
    </section>
  );
}
