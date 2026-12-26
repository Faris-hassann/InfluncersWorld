import type { MouseEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  Eye,
  Flag,
  Globe2,
  ShieldCheck,
  Sparkles,
  Target,
  Wifi,
} from 'lucide-react';
import { about } from '../content/about';
import { useLanguage } from '../lib/language';
import { FounderNote } from './Shared';

const aboutPhones = [
  {
    href: '/#books',
    image: '/assets/about/aboutusMobile1.webp',
    altEn: 'Influencer Planet publication and research overview',
    altAr: 'كوكب المؤثرين — نظرة عامة على البحث والإصدارات',
    badgeEn: 'Publication',
    badgeAr: 'إصدار معرفي',
    titleEn: 'Influencer Planet',
    titleAr: 'كوكب المؤثرين',
    subtitleEn: 'Arabic & English · 2025',
    subtitleAr: 'بالعربية والإنجليزية · ٢٠٢٥',
    icon: BookOpen,
    center: false,
  },
  {
    href: '/why-influencer-planet/',
    image: '/assets/about/aboutusMobile2.webp',
    altEn: 'Digital creator studio and influencer media ecosystem',
    altAr: 'استوديو صناعة المحتوى وإعلام المؤثرين',
    badgeEn: 'Since Jan 2023',
    badgeAr: 'منذ يناير ٢٠٢٣',
    titleEn: 'Influencer Media Platform',
    titleAr: 'منصة إعلام المؤثرين',
    subtitleEn: 'Knowledge · Research · Ethics',
    subtitleAr: 'معرفة · بحث · أخلاقيات',
    icon: Sparkles,
    center: true,
  },
  {
    href: '/#books',
    image: '/assets/about/aboutusMobile3.webp',
    altEn: 'Digital safety and cybersecurity awareness',
    altAr: 'الوعي السيبراني والأمان الرقمي',
    badgeEn: 'Digital Safety',
    badgeAr: 'الأمن السيبراني',
    titleEn: "Cyber-crime's Theatre",
    titleAr: 'مسرح الجريمة السيبرانية',
    subtitleEn: 'AI & Cyber Literacy · 2026',
    subtitleAr: 'الذكاء الاصطناعي والأمن الرقمي · ٢٠٢٦',
    icon: ShieldCheck,
    center: false,
  },
] as const;

const aboutGallery = [
  {
    image: '/assets/about/mobile1.webp',
    labelEn: 'Global Influence',
    labelAr: 'التأثير العالمي',
    titleEn: 'Media & Mass Communication',
    titleAr: 'الإعلام والاتصال الجماهيري',
    objectPosition: 'object-center',
  },
  {
    image: '/assets/founder/germien-amer-book-signing.webp',
    labelEn: 'Research & Authorship',
    labelAr: 'البحث والتأليف',
    titleEn: '8 Specialized Books',
    titleAr: '٨ كتب متخصصة',
    objectPosition: 'object-top',
  },
  {
    image: '/assets/books/book-1.webp',
    labelEn: 'Forthcoming · 2027',
    labelAr: 'إصدار مرتقب · ٢٠٢٧',
    titleEn: 'The Architects of Media Influence on Influencer Planet',
    titleAr: 'صناع النفوذ الإعلامي على كوكب المؤثرين',
    objectPosition: 'object-center',
  },
  {
    image: '/assets/books/book-3.webp',
    labelEn: '2026 Edition',
    labelAr: 'إصدار ٢٠٢٦',
    titleEn: 'Cyber Crime Theatre',
    titleAr: 'مسرح الجريمة الإلكترونية',
    objectPosition: 'object-center',
  },
];

export function AboutPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, lh } = useLanguage();

  return (
    <div className="bg-white">
      {/* Hero-Matched Dark-to-White Atmospheric Canvas */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-0">
          {/* Subtle grid & planet horizon textures */}
          <div
            aria-hidden="true"
            className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-25 mix-blend-screen"
            style={{
              backgroundImage: "url('/assets/home/editorial-planet.webp')",
              backgroundPosition: 'center 70%',
              backgroundSize: 'cover',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
            }}
          />

          <div className="pointer-events-none mx-auto max-w-[1380px] relative px-4 sm:px-8">
            {/* Floating Tilted Glassmorphic Cards */}
            <div className="hidden lg:block absolute -left-2 top-8 -rotate-6 animate-hero-float rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Established', 'تأسست')}</span>
                <Globe2 size={14} />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t('Jan 2023', 'يناير ٢٠٢٣')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Specialized Influencer Media', 'إعلام المؤثرين المتخصص')}
              </p>
            </div>

            <div className="hidden lg:block absolute -right-2 top-10 rotate-6 animate-hero-float-delayed rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-60">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Strategic Roadmap', 'خارطة الطريق')}</span>
                <Target size={14} />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t('6 Objectives', '٦ أهداف')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Research, ethics & sustainability', 'البحث والأخلاقيات والاستدامة')}
              </p>
            </div>

            {/* Center Hero Copy */}
            <div className="pointer-events-auto relative z-10 mx-auto max-w-[820px] text-center">
              <h1 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-[66px] lg:leading-[1.06]">
                {t('About ', 'عن ')}
                <span className="font-script text-[1.18em] font-normal text-gold-metallic px-1">
                  {t('Influencer Planet', 'كوكب المؤثرين')}
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
                {t(about.introEn, about.introAr)}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={lh('/founder/')}
                  onClick={(e) => onNavigate('/founder/', e)}
                  className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-transparent bg-gradient-to-br from-[#e8b948] via-[#d49a2a] to-[#9e6b14] px-7 text-sm font-bold text-charcoal shadow-gold-glow hover:border-gold-light hover:from-[#1a1a1a] hover:via-[#1a1a1a] hover:to-[#1a1a1a] hover:text-gold-light"
                >
                  <span>{t('Meet Dr. Germien Amer', 'تعرّف على د. جرمين عامر')}</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href={lh('/#books')}
                  onClick={(e) => onNavigate('/#books', e)}
                  className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-charcoal"
                >
                  <span>{t('Browse 8 Books', 'تصفح ٨ كتب')}</span>
                  <BookOpen size={16} />
                </a>
              </div>
            </div>

            {/* 3D iPhone Mockup Stage with Different Images */}
            <div
              className="hero-phone-stage pointer-events-auto relative z-[1] mx-auto mt-14 flex h-[420px] max-w-[1200px] items-start justify-center gap-6 sm:h-[390px] sm:gap-5 md:h-[450px] md:gap-7 lg:h-[540px] lg:gap-10 overflow-hidden"
              style={{
                maskImage: 'linear-gradient(to bottom, black 38%, transparent 88%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 38%, transparent 88%)',
              }}
            >
              {aboutPhones.map((phone, idx) => {
                const Icon = phone.icon;
                const tiltClass =
                  idx === 0
                    ? 'hero-phone-left'
                    : idx === 1
                      ? 'hero-phone-center'
                      : 'hero-phone-right';
                return (
                  <a
                    key={phone.titleEn}
                    href={lh(phone.href)}
                    onClick={(e) => onNavigate(phone.href, e)}
                    className={`group relative shrink-0 ${tiltClass} ${
                      phone.center
                        ? 'w-[86vw] max-w-[320px] sm:w-[210px] md:w-[250px] lg:w-[340px] h-[540px] sm:h-[430px] md:h-[500px] lg:h-[630px]'
                        : 'hidden sm:block sm:w-[155px] md:w-[195px] lg:w-[285px] sm:h-[345px] md:h-[420px] lg:h-[540px] mt-[40px]'
                    }`}
                  >
                    <div className="h-full w-full rounded-[46px] bg-gradient-to-b from-[#2c2b29] via-[#171615] to-[#111110] p-[9px] ring-1 ring-white/20">
                      <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-charcoal">
                        <img
                          src={phone.image}
                          alt={t(phone.altEn, phone.altAr)}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-3 text-[11px] font-semibold text-white"
                        >
                          <span className="drop-shadow">9:41</span>
                          <span className="h-[22px] w-[76px] rounded-full bg-black ring-1 ring-white/10" />
                          <span className="flex items-center gap-1 drop-shadow">
                            <Wifi size={11} />
                            <span className="inline-block h-2.5 w-4 rounded-[3px] border border-white/80 p-[1px]">
                              <span className="block h-full w-3/4 rounded-[1px] bg-white" />
                            </span>
                          </span>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-black/30" />
                        <div className="absolute inset-x-0 bottom-[32%] sm:bottom-[36%] p-4 sm:p-5 text-start text-white">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              phone.center
                                ? 'bg-white text-charcoal'
                                : 'bg-gold-metallic text-charcoal'
                            }`}
                          >
                            <Icon size={10} />
                            {t(phone.badgeEn, phone.badgeAr)}
                          </span>
                          <p className="mt-2 font-display text-sm sm:text-base font-bold leading-snug">
                            {t(phone.titleEn, phone.titleAr)}
                          </p>
                          <p className="mt-0.5 text-[11px] text-neutral-200/90">
                            {t(phone.subtitleEn, phone.subtitleAr)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[236px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      {/* Visual Gallery Strip with Editorial Dot Pattern */}
      <section className="relative border-y border-[#eae4d7] bg-[#faf9f6] py-12 overflow-hidden">
        <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutGallery.map((item) => (
              <div
                key={item.titleEn}
                className="group relative overflow-hidden rounded-3xl border border-[#eae4d7] bg-charcoal shadow-bento aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={t(item.titleEn, item.titleAr)}
                  loading="lazy"
                  className={`h-full w-full object-cover ${item.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="inline-block rounded-full bg-gold-metallic px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-charcoal">
                    {t(item.labelEn, item.labelAr)}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-semibold">
                    {t(item.titleEn, item.titleAr)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mx-auto max-w-[1240px] px-4 pt-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-charcoal p-8 text-white shadow-bento sm:p-10">
            <div aria-hidden="true" className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative">
              <h2 className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-gold-light sm:text-3xl">
                <Eye size={24} />
                {t('Our Vision', 'رؤيتنا')}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-100">{t(about.visionEn, about.visionAr)}</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-white p-8 shadow-bento sm:p-10">
            <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-35" />
            <div className="relative">
              <h2 className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                <Flag size={24} className="text-gold-dark" />
                {t('Our Mission', 'رسالتنا')}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-700">{t(about.missionEn, about.missionAr)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="mx-auto max-w-[1240px] px-4 pt-6 pb-10 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-[#faf9f6] p-8 shadow-bento sm:p-12">
          <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative">
            <h2 className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              <Target size={26} className="text-gold-dark" />
              {t('Our Objectives', 'أهدافنا')}
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-2">
              {about.objectives.map((objective, idx) => (
                <li
                  key={objective.en}
                  className="flex items-center gap-4 rounded-2xl border border-[#eae4d7] bg-white p-5 shadow-sm"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-metallic font-display text-sm font-bold text-charcoal">
                    {t(String(idx + 1), (idx + 1).toLocaleString('ar-EG'))}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-charcoal">{t(objective.en, objective.ar)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 pb-20 sm:px-6">
        <FounderNote heading={t('Meet the founder', 'تعرّف على المؤسسة')} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
