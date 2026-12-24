import type { MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award as AwardIcon,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react';
import BilingualCopy from './BilingualCopy';
import { founderSocials } from './SocialIcons';
import { documents } from '../content/documents';
import { dateLabel, type Editions, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { DirectImage } from './lib_proxy';

const founderPhones = [
  {
    href: '/#books',
    image: '/assets/germien-amer-book-signing.webp',
    altEn: 'Dr. Germien Amer signing her eighth book agreement',
    altAr: 'د. جرمين عامر توقع عقد كتابها الثامن',
    badgeEn: 'Authorship',
    badgeAr: 'التأليف',
    titleEn: '8 Specialized Books',
    titleAr: '٨ كتب متخصصة',
    subtitleEn: 'Arabic, English & Braille',
    subtitleAr: 'بالعربية والإنجليزية وبرايل',
    icon: BookOpen,
    center: false,
    objectPosition: 'object-top',
  },
  {
    href: '#founder-bio',
    image: '/assets/germien-amer-portrait.webp',
    altEn: 'Dr. Germien Amer portrait at Cairo International Book Fair',
    altAr: 'د. جرمين عامر في معرض القاهرة الدولي للكتاب',
    badgeEn: 'Founder',
    badgeAr: 'المؤسِّسة',
    titleEn: 'Dr. Germien Amer',
    titleAr: 'د. جرمين عامر',
    subtitleEn: 'PhD Mass Communication · Writer',
    subtitleAr: 'دكتوراه في الإعلام · كاتبة وباحثة',
    icon: Sparkles,
    center: true,
    objectPosition: 'object-top',
  },
  {
    href: '#founder-awards',
    image: '/assets/germien-amer-leaders-award.webp',
    altEn: 'Dr. Germien Amer receiving Leaders Platform award',
    altAr: 'د. جرمين عامر تتسلم جائزة منصة القادة',
    badgeEn: 'Recognition',
    badgeAr: 'التكريمات',
    titleEn: 'Inspirers of Change',
    titleAr: 'ملهمو التغيير',
    subtitleEn: 'Leaders Platform · Global Honour',
    subtitleAr: 'منصة القادة · تكريم دولي',
    icon: AwardIcon,
    center: false,
    objectPosition: 'object-top',
  },
] as const;

const founderGallery = [
  {
    image: '/assets/books/book-8.webp',
    tagEn: '2024 Edition',
    tagAr: 'إصدار ٢٠٢٤',
    titleEn: '50 Metaverse Snapshots',
    titleAr: '٥٠ لقطة ميتافيرسية',
  },
  {
    image: '/assets/books/book-7.webp',
    tagEn: '2025 Edition',
    tagAr: 'إصدار ٢٠٢٥',
    titleEn: 'Influencer Planet (EN)',
    titleAr: 'كوكب المؤثرين (إنجليزي)',
  },
  {
    image: '/assets/books/book-2.webp',
    tagEn: '2026 Edition',
    tagAr: 'إصدار ٢٠٢٦',
    titleEn: 'Tales of Influencer Planet',
    titleAr: 'حكايات كوكب المؤثرين',
  },
  {
    image: '/assets/books/book-1.webp',
    tagEn: 'Forthcoming · 2027',
    tagAr: 'إصدار مرتقب · ٢٠٢٧',
    titleEn: 'The Architects of Media Influence',
    titleAr: 'صناع النفوذ الإعلامي',
  },
];

const milestones = [
  {
    icon: GraduationCap,
    label: { en: 'Academic', ar: 'الأكاديمي' },
    title: { en: 'PhD in Mass Communication', ar: 'دكتوراه في الإعلام والاتصال' },
    detail: {
      en: 'Lincoln University College, MA (Liverpool John Moores), BA (AUC)',
      ar: 'جامعة لينكولن كوليدج، ماجستير (ليفربول جون مورز)، بكالوريوس (الجامعة الأمريكية بالقاهرة)',
    },
  },
  {
    icon: ShieldCheck,
    label: { en: 'Leadership', ar: 'القيادة' },
    title: { en: 'Head of Corporate Communication', ar: 'رئيس قطاع الاتصال المؤسسي' },
    detail: {
      en: 'Leading strategic & internal communications at The United Bank since 2007',
      ar: 'قيادة الاتصال الاستراتيجي والداخلي في المصرف المتحد منذ عام ٢٠٠٧',
    },
  },
  {
    icon: BookOpen,
    label: { en: 'Authorship', ar: 'التأليف' },
    title: { en: '8 Books & Specialized Columns', ar: '٨ كتب ومقالات متخصصة' },
    detail: {
      en: 'Published across Arabic, English & Braille at Cairo International Book Fair (2023–2027)',
      ar: 'منشورة بالعربية والإنجليزية وطريقة برايل في معرض القاهرة الدولي للكتاب (٢٠٢٣–٢٠٢٧)',
    },
  },
];

export function FounderPage({
  editions,
  onRead,
  onNavigate,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();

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
              backgroundImage: "url('/assets/editorial-planet.webp')",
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
                <span>{t('Experience', 'الخبرة')}</span>
                <AwardIcon size={14} />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t('25+ Years', '+٢٥ عاماً')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Media & corporate communication', 'الإعلام والاتصالات المؤسسية')}
              </p>
            </div>

            <div className="hidden lg:block absolute -right-2 top-10 rotate-6 animate-hero-float-delayed rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-60">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Publications', 'الإصدارات')}</span>
                <BookOpen size={14} />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t('8 Books', '٨ كتب')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Arabic, English & Braille editions', 'إصدارات بالعربية والإنجليزية وبرايل')}
              </p>
            </div>

            {/* Center Hero Copy */}
            <div className="pointer-events-auto relative z-10 mx-auto max-w-[820px] text-center">
              <a
                href={lh('/')}
                onClick={(e) => onNavigate('/', e)}
                className="btn-hover inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-semibold text-neutral-200 shadow-lg backdrop-blur-md hover:border-gold-light hover:text-white"
              >
                <ArrowLeft size={13} />
                {t('Back to Home', 'العودة للرئيسية')}
              </a>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-[66px] lg:leading-[1.06]">
                {isArabic ? (
                  <>
                    <span className="text-gold-metallic px-1">د. جرمين عامر</span>
                  </>
                ) : (
                  <>
                    Dr.{' '}
                    <span className="font-script text-[1.18em] font-normal text-gold-metallic px-1">
                      Germien Amer
                    </span>
                  </>
                )}
              </h1>

              <p className="mx-auto mt-5 max-w-[56ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
                {t(
                  'Writer, corporate communication executive, media professional, and researcher pioneering the study of digital influence and creator ethics in the Arab world.',
                  'كاتبة، وخبيرة اتصال مؤسسي، وإعلامية، وباحثة رائدة في دراسة التأثير الرقمي وأخلاقيات صناع المحتوى في العالم العربي.'
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={lh('/#contact')}
                  onClick={(e) => onNavigate('/#contact', e)}
                  className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-transparent bg-gradient-to-br from-[#e8b948] via-[#d49a2a] to-[#9e6b14] px-7 text-sm font-bold text-charcoal shadow-gold-glow hover:border-gold-light hover:from-[#1a1a1a] hover:via-[#1a1a1a] hover:to-[#1a1a1a] hover:text-gold-light"
                >
                  <span>{t('Invite Dr. Amer', 'دعوة د. جرمين عامر')}</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href={lh('/#books')}
                  onClick={(e) => onNavigate('/#books', e)}
                  className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-charcoal"
                >
                  <span>{t('Explore Her 8 Books', 'استكشف كتبها الثمانية')}</span>
                  <BookOpen size={16} />
                </a>
              </div>

              {/* Founder Social Media Icon Links */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                {founderSocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Dr. Germien Amer ${social.name}`}
                      title={`Dr. Germien Amer · ${social.name}`}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:border-gold-light hover:bg-gold-metallic hover:text-charcoal"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* 3D iPhone Mockup Stage */}
            <div
              className="hero-phone-stage pointer-events-auto relative z-[1] mx-auto mt-14 flex h-[420px] max-w-[1200px] items-start justify-center gap-6 sm:h-[390px] sm:gap-5 md:h-[450px] md:gap-7 lg:h-[540px] lg:gap-10 overflow-hidden"
              style={{
                maskImage: 'linear-gradient(to bottom, black 38%, transparent 88%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 38%, transparent 88%)',
              }}
            >
              {founderPhones.map((phone, idx) => {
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
                          className={`h-full w-full object-cover ${phone.objectPosition} transition-transform duration-500 group-hover:scale-105`}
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

      {/* Credentials Strip with Editorial Dot Pattern */}
      <section className="relative border-t border-[#eae4d7] bg-[#faf9f6] py-12 overflow-hidden">
        <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {milestones.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title.en}
                  className="rounded-3xl border border-[#eae4d7] bg-white p-6 shadow-bento"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                    <Icon size={18} />
                  </span>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-gold-ink">
                    {t(item.label.en, item.label.ar)}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-charcoal">
                    {t(item.title.en, item.title.ar)}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {t(item.detail.en, item.detail.ar)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Bilingual Biography with Subtle Grid Pattern */}
      <section id="founder-bio" className="relative mx-auto max-w-[1240px] px-4 py-14 sm:px-6 grid gap-10 lg:grid-cols-12 items-start border-t border-[#eae4d7]">
        <div aria-hidden="true" className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
        <figure className="relative lg:col-span-5 lg:sticky lg:top-28 overflow-hidden rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-3 shadow-bento">
          <img
            src="/assets/germien-amer-leaders-award.webp"
            alt={t('Dr. Germien Amer accepting an award on stage', 'د. جرمين عامر تتسلم جائزة على المنصة')}
            loading="lazy"
            decoding="async"
            width="1280"
            height="700"
            className="w-full rounded-2xl object-cover"
          />
          <figcaption className="p-3 text-xs font-medium text-neutral-600">
            {t(
              'Dr. Germien Amer receiving the “Inspirers of Change” honour at the Leaders Platform awards.',
              'د. جرمين عامر تتسلم تكريم «ملهمو التغيير» في احتفالية منصة القادة.'
            )}
          </figcaption>
        </figure>

        <div className="relative lg:col-span-7">
          <BilingualCopy
            english={documents.profileEn}
            arabic={documents.profileAr}
            englishTitle="Career & Biography"
            arabicTitle="عن د. جرمين عامر"
            skipEnglish={2}
            skipArabic={1}
          />
        </div>
      </section>

      {/* Selected Publications Visual Strip */}
      <section className="relative border-t border-[#eae4d7] bg-white py-12 overflow-hidden">
        <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
                {t('Published Works', 'المؤلفات والإصدارات')}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                {t('Selected Books & Editions', 'مختارات من الكتب والإصدارات')}
              </h2>
            </div>
            <a
              href={lh('/#books')}
              onClick={(e) => onNavigate('/#books', e)}
              className="btn-hover inline-flex items-center gap-1.5 rounded-full border border-[#dfd7c5] bg-[#faf8f3] px-4 py-2 text-xs font-bold text-charcoal hover:bg-charcoal hover:text-white"
            >
              {t('View All 8 Books', 'عرض الكتب الثمانية')}
              <ArrowRight size={13} />
            </a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {founderGallery.map((book) => (
              <a
                key={book.titleEn}
                href={lh('/#books')}
                onClick={(e) => onNavigate('/#books', e)}
                className="group relative overflow-hidden rounded-3xl border border-[#eae4d7] bg-charcoal shadow-bento aspect-[4/3]"
              >
                <img
                  src={book.image}
                  alt={t(book.titleEn, book.titleAr)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="inline-block rounded-full bg-gold-metallic px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-charcoal">
                    {t(book.tagEn, book.tagAr)}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-semibold">
                    {t(book.titleEn, book.titleAr)}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Live DB Awards & Honours */}
      <section id="founder-awards" className="relative bg-[#faf9f6] py-16 sm:py-24 border-t border-[#eae4d7] overflow-hidden">
        <div aria-hidden="true" className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-[640px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              <AwardIcon size={13} />
              {t('Honours & Recognition', 'الجوائز والتكريمات')}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-charcoal sm:text-4xl">
              {t('Awards & Professional Milestones.', 'الجوائز والمحطات المهنية.')}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {editions.awards.map((award, idx) => (
              <button
                key={award.id ?? idx}
                type="button"
                onClick={() => onRead(award)}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
              >
                <div className="h-52 w-full overflow-hidden bg-charcoal">
                  <DirectImage
                    src={award.image}
                    alt={isArabic && award.titleAr ? award.titleAr : award.title}
                    fallbackSrc="/assets/germien-amer-leaders-award.webp"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-gold-ink">
                      {dateLabel(award.date) || t('Award', 'جائزة')}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-charcoal group-hover:text-gold-dark">
                      {isArabic && award.titleAr ? award.titleAr : award.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-charcoal">
                    {t('View details', 'عرض التفاصيل')} <ArrowRight size={12} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
