import { useEffect, useRef, useState } from 'react';
import { BookOpen, Calendar, ExternalLink, Mail, Play, X } from 'lucide-react';
import { DirectImage } from './lib_proxy';
import { dateLabel, kindLabel, textParagraphs, videoUrl, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';

export function ReadingDialog({ item, close }: { item: ReadingItem; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const { isArabic, t } = useLanguage();
  const [activeImage, setActiveImage] = useState<string | undefined>(item.image);

  useEffect(() => {
    setActiveImage(item.image || item.images?.[0]);
  }, [item]);

  useEffect(() => {
    const element = dialog.current;
    if (!trigger.current && document.activeElement instanceof HTMLElement) {
      trigger.current = document.activeElement;
    }
    if (element && !element.open) {
      element.showModal();
    }
    return () => {
      if (element?.open) element.close();
    };
  }, []);

  const dismiss = () => {
    dialog.current?.close();
    trigger.current?.focus({ preventScroll: true });
    close();
  };

  const hasArabic = Boolean(item.descriptionAr && item.descriptionAr.trim().length > 0);
  const showArabic = isArabic && hasArabic;
  const paragraphs = textParagraphs(
    showArabic ? item.descriptionAr! : item.description
  );
  const video = videoUrl(item.video);
  const gallery = item.images?.length ? item.images : item.image ? [item.image] : [];

  return (
    <dialog
      ref={dialog}
      className="reader-dialog"
      aria-labelledby="reader-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        ) {
          dismiss();
        }
      }}
    >
      <div className="shrink-0 z-20 flex items-center justify-between border-b border-[#ece5d7] bg-white/95 px-5 py-3.5 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-ink">
          <BookOpen size={14} />
          <span>{(isArabic && item.categoryAr) || item.category || kindLabel(item.kind, isArabic)}</span>
          {item.date && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-neutral-500">
                <Calendar size={12} />
                {dateLabel(item.date, isArabic)}
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          aria-label={t('Close details', 'إغلاق التفاصيل')}
          onClick={dismiss}
          autoFocus
          className="grid h-9 w-9 place-items-center rounded-full border border-[#e5decb] bg-[#faf8f3] text-charcoal transition-all duration-300 hover:bg-charcoal hover:text-white"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto modal-scroll overscroll-contain grid md:grid-cols-12 md:overflow-hidden">
        {/* Content Column */}
        <article className="md:col-span-7 md:h-full md:overflow-y-auto modal-scroll p-6 sm:p-8 lg:p-10">
          <div lang={showArabic ? 'ar' : 'en'} dir={showArabic ? 'rtl' : 'ltr'}>
            <h2
              id="reader-title"
              className="font-display text-2xl font-bold leading-tight tracking-tight text-charcoal sm:text-3xl"
            >
              {isArabic ? item.titleAr || item.title : item.title}
            </h2>
            {!isArabic && item.titleAr && (
              <p lang="ar" dir="rtl" className="mt-2 text-base font-semibold text-gold-ink">
                {item.titleAr}
              </p>
            )}

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-neutral-700">
              {paragraphs.length > 0 ? (
                paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
              ) : (
                <p>{item.description}</p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#ece5d7] pt-6">
            {item.kind === 'Book' && (
              <a
                href={
                  'mailto:info@influencer-planet.com?subject=' +
                  encodeURIComponent(t('Book inquiry: ' + item.title, 'استفسار عن كتاب: ' + (item.titleAr || item.title)))
                }
                className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-5 py-2.5 text-xs font-bold text-charcoal shadow-sm"
              >
                <Mail size={14} />
                {t('Request a copy', 'اطلب نسخة')}
              </a>
            )}
            {video && (
              <a
                href={video}
                target="_blank"
                rel="noreferrer"
                className="btn-hover inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
              >
                <Play size={14} />
                {item.kind === 'Podcast'
                  ? t('Watch on YouTube', 'شاهد على يوتيوب')
                  : t('Watch related video', 'شاهد الفيديو')}
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </article>

        {/* Image / Cover Column */}
        {gallery.length > 0 && (
          <div className="md:col-span-5 md:h-full md:overflow-y-auto modal-scroll border-t md:border-t-0 md:border-l border-[#ece5d7] bg-[#faf8f3] p-6 sm:p-8 flex flex-col items-center justify-start gap-4">
            <div className="w-full overflow-hidden rounded-2xl border border-[#e5decb] bg-white p-2 shadow-md">
              <DirectImage
                src={activeImage || gallery[0]}
                alt={item.kind === 'Book' ? t(`Cover of ${item.title}`, `غلاف كتاب ${item.titleAr || item.title}`) : t(item.title, item.titleAr || item.title)}
                fallbackSrc="/assets/founder/germien-amer-book-signing.webp"
                className={`w-full rounded-xl ${
                  item.kind === 'Book' ? 'aspect-[5/7] object-contain bg-[#1a1a1a]' : 'max-h-[380px] object-cover'
                }`}
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex w-full gap-2 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      activeImage === imgUrl ? 'border-gold scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <DirectImage src={imgUrl} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
