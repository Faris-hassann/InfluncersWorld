import type { MouseEvent } from 'react';
import { Mail } from 'lucide-react';
import { BrandLogoBadge } from './BrandMark';
import { founderSocials, platformSocials } from './SocialIcons';
import { useLanguage } from '../lib/language';

const colExplore = [
  { en: 'Home', ar: 'الرئيسية', href: '/' },
  { en: 'About Us', ar: 'من نحن', href: '/about/' },
  { en: 'Why Influencer Planet', ar: 'لماذا كوكب المؤثرين', href: '/why-influencer-planet/' },
  { en: 'Influencers', ar: 'المؤثرون', href: '/influencers/' },
  { en: 'How to Become an Influencer', ar: 'كيف تصبح مؤثرًا', href: '/how-to-become-an-influencer/' },
  { en: 'For Brands', ar: 'للعلامات التجارية', href: '/for-brands/' },
  { en: 'Join Influencer Planet', ar: 'انضم إلى كوكب المؤثرين', href: '/join/' },
  { en: 'Founder', ar: 'المؤسسة', href: '/founder/' },
  { en: 'Contact Us', ar: 'تواصل معنا', href: '/#contact' },
  { en: 'Privacy Policy', ar: 'سياسة الخصوصية', href: '/privacy-policy/' },
];

const colContent = [
  { en: 'Media Center', ar: 'المركز الإعلامي', href: '/media-center/' },
  { en: 'Knowledge Hub', ar: 'مركز المعرفة', href: '/knowledge-hub/' },
  { en: 'Educational Hub', ar: 'المركز التعليمي', href: '/educational-hub/' },
  { en: 'Consultation Hub', ar: 'مركز الاستشارات', href: '/consultation-hub/' },
  { en: 'Stardom Hub', ar: 'مركز النجومية', href: '/stardom-hub/' },
  { en: 'Community Hub', ar: 'مركز المجتمع', href: '/community-hub/' },
  { en: 'Articles', ar: 'المقالات', href: '/articles/' },
  { en: 'Research & Reports', ar: 'الأبحاث والتقارير', href: '/research/' },
  { en: 'Glossary', ar: 'قاموس المصطلحات', href: '/glossary/' },
  { en: 'Books & Publications', ar: 'الكتب والإصدارات', href: '/#books' },
  { en: 'Podcast', ar: 'البودكاست', href: '/podcasts/' },
  { en: 'Events', ar: 'الفعاليات', href: '/events/' },
  { en: 'News', ar: 'الأخبار', href: '/news/' },
  { en: 'Code of Conduct', ar: 'ميثاق الشرف', href: '/code-of-conduct/' },
  { en: 'Terms & Conditions', ar: 'الشروط والأحكام', href: '/terms/' },
];

export function Footer({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, lh } = useLanguage();

  return (
    <footer className="border-t border-[#eae4d7] bg-[#faf9f6] pt-16 pb-8 text-charcoal">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <a href={lh('/')} onClick={(e) => onNavigate('/', e)} className="inline-block">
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
                    href={lh(item.href)}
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
                    href={lh(item.href)}
                    onClick={(e) => onNavigate(item.href, e)}
                    className="hover:text-gold-dark transition-colors duration-300"
                  >
                    {t(item.en, item.ar)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
                {t('Connect', 'تواصل')}
              </p>
              <div className="mt-3 space-y-1.5 text-sm font-medium text-neutral-700">
                <p className="text-neutral-600">{t('Email for all inquiries:', 'البريد الإلكتروني لجميع الاستفسارات:')}</p>
                <a
                  href="mailto:info@influencer-planet.com"
                  className="flex items-center gap-2 hover:text-gold-dark transition-colors"
                >
                  <Mail size={14} className="shrink-0 text-gold-dark" />
                  <span dir="ltr">info@influencer-planet.com</span>
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
                {t('Influencer Planet', 'كوكب المؤثرين')}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {platformSocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={`platform-${social.name}`}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t(`Influencer Planet on ${social.name}`, `كوكب المؤثرين على ${social.nameAr}`)}
                      title={t(`Influencer Planet on ${social.name}`, `كوكب المؤثرين على ${social.nameAr}`)}
                      className="grid h-10 w-10 place-items-center rounded-full border border-[#e5decb] bg-white text-charcoal transition-all duration-300 hover:border-gold hover:bg-charcoal hover:text-gold-light"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
                {t('Dr. Germien Amer', 'د. جرمين عامر')}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {founderSocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={`founder-${social.name}`}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t(`Dr. Germien Amer on ${social.name}`, `د. جرمين عامر على ${social.nameAr}`)}
                      title={t(`Dr. Germien Amer on ${social.name}`, `د. جرمين عامر على ${social.nameAr}`)}
                      className="grid h-10 w-10 place-items-center rounded-full border border-[#e5decb] bg-white text-charcoal transition-all duration-300 hover:border-gold hover:bg-charcoal hover:text-gold-light"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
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
          <span>
            {t('Credit:', 'شكر وتقدير:')}{' '}
            <a
              href="https://elbashayer.com/"
              target="_blank"
              rel="noopener"
              dir="ltr"
              className="font-semibold text-gold-ink underline underline-offset-2 transition-colors duration-300 hover:text-charcoal"
            >
              elbashayer.com
            </a>
          </span>
          <span lang={t('ar', 'en')} className="font-semibold text-gold-ink">
            {t('كوكب المؤثرين', 'Influencer Planet')}
          </span>
        </div>
      </div>
    </footer>
  );
}
