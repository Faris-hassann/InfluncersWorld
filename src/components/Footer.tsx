import type { MouseEvent } from 'react';
import { Mail, Radio } from 'lucide-react';
import { BrandLogoBadge } from './BrandMark';
import { useLanguage } from '../lib/language';

const colExplore = [
  { en: 'Home', ar: 'الرئيسية', href: '/' },
  { en: 'About us', ar: 'من نحن', href: '/#about' },
  { en: 'Founder', ar: 'المؤسسة', href: '/founder/' },
  { en: 'Join Influencer Hub', ar: 'انضم إلى Influencer Hub', href: '/#join' },
  { en: 'Contact us', ar: 'تواصل معنا', href: '/#contact' },
];

const colContent = [
  { en: 'Books', ar: 'الكتب', href: '/#books' },
  { en: 'Articles', ar: 'المقالات', href: '/#articles' },
  { en: 'News', ar: 'الأخبار', href: '/#news' },
  { en: 'Podcast', ar: 'البودكاست', href: '/#podcast' },
  { en: 'Events', ar: 'الفعاليات', href: '/#events' },
];

export function Footer({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#eae4d7] bg-[#faf9f6] pt-16 pb-8 text-charcoal">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <a href="/" onClick={(e) => onNavigate('/', e)} className="inline-block">
              <BrandLogoBadge size="lg" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-600">
              {t(
                'An independent bilingual platform founded by Dr. Germien Amer exploring digital influence, responsible communication, AI literacy, and the creator economy.',
                'منصة معرفية مستقلة ثنائية اللغة أسستها د. جرمين عامر لاستكشاف التأثير الرقمي والاتصال المسؤول ومحو أمية الذكاء الاصطناعي واقتصاد صناع المحتوى.'
              )}
            </p>
          </div>

          <nav aria-label={t('Explore', 'استكشف')} className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('Explore', 'استكشف')}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-700">
              {colExplore.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => onNavigate(item.href, e)}
                    className="hover:text-gold-dark transition-colors duration-300"
                  >
                    {t(item.en, item.ar)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('Publications & Media', 'الإصدارات والإعلام')} className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('Publishing', 'الإصدارات')}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-700">
              {colContent.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => onNavigate(item.href, e)}
                    className="hover:text-gold-dark transition-colors duration-300"
                  >
                    {t(item.en, item.ar)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('Connect', 'تواصل')}
            </p>
            <div className="mt-4 space-y-3 text-sm font-medium text-neutral-700">
              <a
                href="mailto:info@influencersplanet.com"
                className="flex items-center gap-2 hover:text-gold-dark transition-colors duration-300"
              >
                <Mail size={15} className="text-gold-dark" />
                info@influencersplanet.com
              </a>
              <a
                href="mailto:contact@influencersplanet.com"
                className="flex items-center gap-2 hover:text-gold-dark transition-colors duration-300"
              >
                <Mail size={15} className="text-gold-dark" />
                contact@influencersplanet.com
              </a>
              <a
                href="https://www.youtube.com/@GermienAmer"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-gold-dark transition-colors duration-300"
              >
                <Radio size={15} className="text-gold-dark" />
                {t('YouTube · @GermienAmer', 'يوتيوب · @GermienAmer')}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#e5decb] pt-6 text-xs text-neutral-500 sm:flex-row">
          <span>
            {t(
              '© 2026 Influencer Planet · Dr. Germien Amer. All rights reserved.',
              '© ٢٠٢٦ كوكب المؤثرين · د. جرمين عامر. جميع الحقوق محفوظة.'
            )}
          </span>
          <span className="font-semibold text-gold-ink">
            {t('كوكب المؤثرين', 'Influencer Planet')}
          </span>
        </div>
      </div>
    </footer>
  );
}
