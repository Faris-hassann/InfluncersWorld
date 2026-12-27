import { useLanguage } from '../lib/language';

/** The logo artwork for each language, cropped to its edges. */
const logoMarks = {
  en: { src: '/assets/brand/logo-mark.webp', width: 320, height: 301 },
  ar: { src: '/assets/brand/logo-mark-ar.webp', width: 320, height: 280 },
} as const;

export function LogoMark({ alt = '', className }: { alt?: string; className?: string }) {
  const { isArabic } = useLanguage();
  return <img {...logoMarks[isArabic ? 'ar' : 'en']} alt={alt} className={className} />;
}

/**
 * Renders the official Influencer Planet logo on a pure-white rounded badge.
 * The badge is a rounded rectangle because a circle clips the logo's corners.
 */
export function BrandLogoBadge({
  size = 'md',
  logoOnly = false,
}: {
  size?: 'md' | 'lg';
  logoOnly?: boolean;
}) {
  const { t } = useLanguage();
  const dims = logoOnly
    ? size === 'lg'
      ? 'h-14 px-2 justify-center'
      : 'h-[52px] px-1.5 justify-center'
    : size === 'lg'
      ? 'h-14 px-3.5 py-1.5 gap-2.5'
      : 'h-12 px-2.5 py-1 gap-2.5';
  const imgDims = size === 'lg' || logoOnly ? 'h-12' : 'h-10';
  return (
    <span
      className={`inline-flex items-center rounded-2xl bg-white ${dims} shadow-sm ring-1 ring-black/5`}
    >
      <LogoMark
        alt={t('Influencer Planet', 'كوكب المؤثرين')}
        className={`${imgDims} w-auto shrink-0 object-contain`}
      />
      {!logoOnly && (
        <span className="hidden pe-1 sm:flex flex-col leading-none text-start">
          <span className="text-[13px] font-bold tracking-tight text-brand-ink font-display">
            {t('Influencer Planet', 'كوكب المؤثرين')}
          </span>
          <span className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase mt-0.5">
            #••• {t('Dr. Germien Amer', 'د. جرمين عامر')}
          </span>
        </span>
      )}
    </span>
  );
}
