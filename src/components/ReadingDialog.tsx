import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { dateLabel, textParagraphs, videoUrl, type ReadingItem } from '../lib/editions';
import { DirectImage } from '../lib/images';
import { useLanguage } from '../lib/language';
import { buttonClass } from './ui';

export const OpenItemContext = createContext<(item: ReadingItem) => void>(() => {});
export const useOpenItem = () => useContext(OpenItemContext);

/** Shows a book, award or event without leaving the page. */
export function ReadingDialog({ item, close }: { item: ReadingItem; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { isArabic, language, t } = useLanguage();
  const gallery = item.images?.length ? item.images : item.image ? [item.image] : [];
  const [activeImage, setActiveImage] = useState(gallery[0]);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => element?.close();
  }, []);

  const showArabic = isArabic && Boolean(item.descriptionAr?.trim());
  const paragraphs = textParagraphs(showArabic ? item.descriptionAr! : item.description);
  const title = isArabic && item.titleAr ? item.titleAr : item.title;
  const video = videoUrl(item.video);
  const isBook = item.kind === 'Book';

  return (
    <dialog
      ref={dialog}
      className="reader-dialog"
      aria-labelledby="reader-title"
      onClose={close}
      // The dialog has no padding, so a click on the element itself is a click on the backdrop.
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
    >
      <div className="max-h-[90dvh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex justify-end bg-white p-3">
          <button
            type="button"
            autoFocus
            aria-label={t('Close', 'إغلاق')}
            onClick={() => dialog.current?.close()}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-mist hover:bg-ink hover:text-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-8 px-6 pb-10 sm:px-10 md:grid-cols-[1fr_280px]">
          <article lang={showArabic ? 'ar' : 'en'} dir={showArabic ? 'rtl' : 'ltr'}>
            <h2 id="reader-title" className="title-md">
              {title}
            </h2>
            {item.date && (
              <p className="mt-3 text-ink-soft">
                {isBook ? new Date(item.date).getUTCFullYear() : dateLabel(item.date, language)}
              </p>
            )}
            <div className="mt-6 space-y-4 leading-[1.9]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
          {gallery.length > 0 && (
            <div className="order-first md:order-none">
              <DirectImage
                src={activeImage}
                alt={isBook ? t(`Cover of ${item.title}`, `غلاف ${title}`) : ''}
                className={`w-full rounded-xl bg-mist ${isBook ? 'mx-auto max-w-[220px] object-contain md:max-w-none' : 'object-cover'}`}
              />
              {gallery.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {gallery.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      aria-label={t(`Show photo ${index + 1}`, `عرض الصورة ${index + 1}`)}
                      aria-pressed={src === activeImage}
                      onClick={() => setActiveImage(src)}
                      className={`h-16 w-16 overflow-hidden rounded-lg border-2 ${src === activeImage ? 'border-gold' : 'border-transparent'}`}
                    >
                      <DirectImage src={src} alt="" driveSize={200} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-5 grid gap-3">
                {item.listen && (
                  <a href={item.listen} target="_blank" rel="noreferrer" className={buttonClass()}>
                    {t('Listen to the episode', 'استمع إلى الحلقة')}
                  </a>
                )}
                {isBook && (
                  <a
                    href={`mailto:info@influencersplanet.com?subject=${encodeURIComponent('Book request: ' + item.title)}`}
                    className={buttonClass()}
                  >
                    {t('Request a copy', 'اطلب نسخة')}
                  </a>
                )}
                {video && !isBook && (
                  <a href={video} target="_blank" rel="noreferrer" className={buttonClass('secondary')}>
                    {t('Watch the video', 'شاهد الفيديو')}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
