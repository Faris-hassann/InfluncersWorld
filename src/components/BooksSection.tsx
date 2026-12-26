import { ArrowUpRight, BookOpen } from 'lucide-react';
import { staticBookItems, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { PillLink, type Navigate } from './PageParts';

// books.json is sorted newest first.
const latestBooks = staticBookItems.slice(0, 4);

export function BooksSection({ onRead, onNavigate }: { onRead: (item: ReadingItem) => void; onNavigate: Navigate }) {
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
              'Showcased at the Cairo International Book Fair in Arabic, English, and Braille. Here are the four latest titles; click a cover to read its full overview.',
              'عُرضت في معرض القاهرة الدولي للكتاب بالعربية والإنجليزية وبطريقة برايل. إليك أحدث أربعة إصدارات، انقر على أي غلاف لقراءة الملخص الكامل.'
            )}
          </p>
        </div>

        {/* Latest four books; the Knowledge Hub archive lists all of them */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {latestBooks.map((book, idx) => {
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
        <div className="mt-10">
          <PillLink href="/knowledge-hub/#archive" onNavigate={onNavigate}>{t('Find All Eight Books', 'اعثر على الكتب الثمانية كلها')}</PillLink>
        </div>
      </div>
    </section>
  );
}
