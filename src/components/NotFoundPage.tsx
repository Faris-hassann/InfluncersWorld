import type { MouseEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../lib/language';

const suggestions = [
  { en: 'About Influencer Planet', ar: 'من نحن', href: '/about/' },
  { en: 'Dr. Germien Amer', ar: 'د. جرمين عامر', href: '/founder/' },
  { en: 'Articles', ar: 'المقالات', href: '/articles/' },
  { en: 'News', ar: 'الأخبار', href: '/news/' },
  { en: 'Podcast', ar: 'البودكاست', href: '/podcasts/' },
  { en: 'Events', ar: 'الفعاليات', href: '/events/' },
  { en: 'Code of Conduct', ar: 'ميثاق الشرف', href: '/code-of-conduct/' },
  { en: 'Contact us', ar: 'تواصل معنا', href: '/#contact' },
];

export function NotFoundPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, lh } = useLanguage();

  return (
    <section className="relative -mt-20 overflow-hidden bg-white">
      <div className="marqo-hero-surface relative pt-28 sm:pt-36 xl:pt-40 pb-20 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[820px] px-4 sm:px-6 text-center">
          <p className="inline-flex items-center rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
            404
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            {t('This page could not be found', 'لم يتم العثور على هذه الصفحة')}
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
            {t(
              'The link may be broken or the page may have moved. Try one of these instead:',
              'ربما يكون الرابط غير صحيح أو تم نقل الصفحة. جرّب إحدى الصفحات التالية:'
            )}
          </p>

          <nav aria-label={t('Suggested pages', 'صفحات مقترحة')} className="mt-8">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {suggestions.map((item) => (
                <li key={item.href}>
                  <a
                    href={lh(item.href)}
                    onClick={(e) => onNavigate(item.href, e)}
                    className="btn-hover inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md hover:bg-white hover:text-charcoal"
                  >
                    {t(item.en, item.ar)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={lh('/')}
            onClick={(e) => onNavigate('/', e)}
            className="btn-hover mt-10 inline-flex items-center gap-2 rounded-full bg-gold-metallic px-6 py-3 text-sm font-bold text-charcoal shadow-gold-glow"
          >
            <ArrowLeft size={15} className="rtl:rotate-180" />
            {t('Back to Home', 'العودة للرئيسية')}
          </a>
        </div>
      </div>
    </section>
  );
}
