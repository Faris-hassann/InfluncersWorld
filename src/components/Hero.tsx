import type { MouseEvent } from 'react';
import { ArrowRight, Award, BookOpen, GraduationCap, MessagesSquare, Mic2, Sparkles, Star, TrendingUp, Users, Wifi } from 'lucide-react';
import { SpeechBubbleMark } from './BrandMark';
import { useLanguage } from '../lib/language';

const hubStrip = [
  { icon: GraduationCap, en: 'Educational Hub', ar: 'المركز التعليمي', noteEn: 'Training & talent', noteAr: 'تدريب وتنمية مواهب', href: '/educational-hub/' },
  { icon: BookOpen, en: 'Knowledge Hub', ar: 'مركز المعرفة', noteEn: 'Articles, research & books', noteAr: 'مقالات وأبحاث وكتب', href: '/knowledge-hub/' },
  { icon: MessagesSquare, en: 'Consultation Hub', ar: 'مركز الاستشارات', noteEn: 'Professional guidance', noteAr: 'إرشاد مهني متخصص', href: '/join/#consultation' },
  { icon: Star, en: 'Stardom Hub', ar: 'مركز النجومية', noteEn: 'Personal brand & visibility', noteAr: 'علامة شخصية وظهور إعلامي', href: '/stardom-hub/' },
  { icon: Users, en: 'Community Hub', ar: 'مركز المجتمع', noteEn: 'Events & networking', noteAr: 'فعاليات وتشبيك مهني', href: '/community-hub/' },
];

// One woman, one mixed group, one man. The group is in the centre because it is
// the only phone shown on small screens.
const heroPhones = [
  {
    href: '/educational-hub/',
    image: '/assets/services/2.webp',
    position: 'object-center',
    altEn: 'A female content creator recording with a ring light',
    altAr: 'صانعة محتوى تسجل أمام الكاميرا',
    badgeEn: 'Educational Hub',
    badgeAr: 'المركز التعليمي',
    titleEn: 'Learn to Influence',
    titleAr: 'التدريب وتنمية المواهب',
    subtitleEn: 'Training & Talent Discovery',
    subtitleAr: 'برامج تدريبية وتوجيه مهني',
    icon: Sparkles,
    center: false,
  },
  {
    href: '/community-hub/',
    image: '/assets/services/5.webp',
    // Wider than the screen and faded out below the panel, so the stage logo and
    // all three speakers stay visible above the caption.
    position: 'hero-phone-photo',
    altEn: 'Two women and a man speaking on an Influencers Planet panel in front of an audience',
    altAr: 'سيدتان ورجل يتحدثون في جلسة نقاشية لكوكب المؤثرين أمام الجمهور',
    badgeEn: 'Community Hub',
    badgeAr: 'مركز المجتمع',
    titleEn: 'Grow Together',
    titleAr: 'مجتمع يصنع التأثير',
    subtitleEn: 'Events, Opportunities & Networking',
    subtitleAr: 'فعاليات وفرص وتشبيك مهني',
    icon: Users,
    center: true,
  },
  {
    href: '/stardom-hub/',
    image: '/assets/mobile2.webp',
    position: 'object-center',
    altEn: 'A male content creator in his studio',
    altAr: 'صانع محتوى داخل الاستوديو',
    badgeEn: 'Stardom Hub',
    badgeAr: 'مركز النجومية',
    titleEn: 'Build Your Stardom',
    titleAr: 'بناء العلامة الشخصية',
    subtitleEn: 'Personal Branding & Visibility',
    subtitleAr: 'تعزيز الحضور الرقمي والإعلامي',
    icon: Star,
    center: false,
  },
] as const;

export function Hero({
  onNavigate,
  articleCount = 22,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
  articleCount?: number;
}) {
  const { isArabic, t, lh } = useLanguage();

  return (
    <section id="top" className="relative -mt-20 overflow-hidden bg-white">
      {/* Marqo-inspired Dark-to-White Atmospheric Canvas in Brand Charcoal & Metallic Gold */}
      <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-0">
        {/* Subtle planet horizon texture */}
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

        {/* Floating Tilted Glassmorphic Cards */}
        <div className="pointer-events-none mx-auto max-w-[1380px] relative px-4 sm:px-8">
          <div className="hidden xl:block absolute -left-2 top-6 -rotate-6 animate-hero-float rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
            <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
              <span>{t('Published Books', 'الكتب المنشورة')}</span>
              <BookOpen size={14} />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight">
              {t('8 Titles', '٨ إصدارات')}
            </p>
            <p className="mt-1 text-xs text-neutral-300">
              {t('Arabic, English & Braille editions', 'إصدارات بالعربية والإنجليزية وبرايل')}
            </p>
          </div>

          <div className="hidden xl:block absolute -right-2 top-8 rotate-6 animate-hero-float-delayed rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-60">
            <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
              <span>{t('Knowledge Hub', 'مركز المعرفة')}</span>
              <TrendingUp size={14} />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight">
              {t(`${articleCount} Articles`, `${articleCount} مقالاً`)}
            </p>
            <div className="mt-2 flex items-end gap-1.5 h-7">
              {[42, 68, 54, 86, 72, 95, 88].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-gold-dark to-gold-light"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="hidden xl:block absolute left-6 top-64 -rotate-3 animate-hero-float-delayed rounded-2xl border border-white/15 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-light">
              <Mic2 size={14} />
              <span>#Influencer_Planet</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold">
              {t('2 Seasons · Cairo Business Radio', 'موسمان · راديو بيزنس القاهرة')}
            </p>
            <p className="mt-0.5 text-xs text-neutral-400">
              {t('Digital trust & creator economy', 'الثقة الرقمية واقتصاد صناع المحتوى')}
            </p>
          </div>

          <div className="hidden xl:block absolute right-6 top-64 rotate-3 animate-hero-float rounded-2xl border border-white/15 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-light">
              <Award size={14} />
              <span>{t('Global Recognition', 'تقدير دولي')}</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold">
              {t('25+ Years in Media', '+٢٥ عاماً في الإعلام')}
            </p>
            <p className="mt-0.5 text-xs text-neutral-400">
              {t('G100 · Leaders Platform 2024', 'G100 · منصة القادة ٢٠٢٤')}
            </p>
          </div>

          {/* Center Hero Copy */}
          <div className="pointer-events-auto relative z-10 mx-auto max-w-[820px] text-center">
            <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-gold-light/30 bg-charcoal/75 px-3 py-1.5 text-xs text-neutral-200 shadow-lg backdrop-blur-md">
              <span className="hidden -space-x-2 sm:flex">
                <img
                  src="/assets/germien-amer-portrait.webp"
                  alt=""
                  width="24"
                  height="24"
                  className="h-6 w-6 rounded-full object-cover ring-2 ring-charcoal"
                />
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-metallic text-charcoal ring-2 ring-charcoal">
                  <SpeechBubbleMark className="h-3.5 w-3.5" />
                </span>
              </span>
              <span className="font-medium">
                {isArabic ? (
                  <>
                    <strong className="text-white">ندرك فلسفة التأثير</strong> .. نمكّن المؤثرين .. ونصنع المستقبل.
                  </>
                ) : (
                  <>
                    <strong className="text-white">Understanding Influence.</strong> Empowering Creators. Shaping the Future.
                  </>
                )}
              </span>
              <a
                href={lh('/influencers/')}
                onClick={(e) => onNavigate('/influencers/', e)}
                className="btn-hover inline-flex items-center gap-1 rounded-full bg-gold-metallic px-3 py-1 font-bold text-charcoal"
              >
                {t('5 Hubs', '٥ مراكز')}
                <ArrowRight size={12} className="rtl:rotate-180" />
              </a>
            </div>

            <h1 className="mt-7 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-[62px] lg:leading-[1.06]">
              {isArabic ? (
                <>
                  المنصة المعرفية والمهنية{' '}
                  <span className="text-gold-metallic px-1">لصناعة المؤثرين</span>
                </>
              ) : (
                <>
                  The Knowledge &amp; Professional Platform for the{' '}
                  <span className="font-script text-[1.18em] font-normal text-gold-metallic px-1">
                    Influencer
                  </span>{' '}
                  Industry.
                </>
              )}
            </h1>

            <p className="mx-auto mt-6 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              {t(
                'A specialized bilingual media, knowledge and professional development platform dedicated to advancing the influencer industry and the creator economy.',
                'منصة إعلامية ومعرفية ومهنية متخصصة في صناعة التأثير الرقمي واقتصاد صناع المحتوى.'
              )}
            </p>
            <p className="mx-auto mt-3 max-w-[68ch] text-sm leading-relaxed text-neutral-300 sm:text-base">
              {t(
                'Connecting influencers, brands, researchers and media professionals through knowledge, professional development, responsible communication and meaningful opportunities.',
                'نجمع المؤثرين والعلامات التجارية والباحثين والمتخصصين في الإعلام والاتصال، من خلال المعرفة والتطوير المهني والتأثير المسؤول وخلق فرص التعاون.'
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={lh('/join/')}
                onClick={(e) => onNavigate('/join/', e)}
                className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-transparent bg-gradient-to-br from-[#e8b948] via-[#d49a2a] to-[#9e6b14] px-7 text-sm font-bold text-charcoal shadow-gold-glow hover:border-gold-light hover:from-[#1a1a1a] hover:via-[#1a1a1a] hover:to-[#1a1a1a] hover:text-gold-light hover:shadow-[0_12px_32px_rgba(232,185,72,0.3)]"
              >
                <span>{t('Join as an Influencer', 'انضم كمؤثر')}</span>
                <ArrowRight size={16} className="rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href={lh('/for-brands/')}
                onClick={(e) => onNavigate('/for-brands/', e)}
                className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-charcoal"
              >
                <span>{t('For Brands', 'للعلامات التجارية')}</span>
                <ArrowRight size={16} className="rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Marqo-style 3 Wider 3D iPhone Mockups with Smooth Bottom Fade */}
          <div
            className="hero-phone-stage pointer-events-auto relative z-[1] mx-auto mt-14 flex h-[450px] max-w-[1200px] items-start justify-center gap-6 sm:h-[400px] sm:gap-5 md:h-[470px] md:gap-7 lg:h-[590px] lg:gap-10 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to bottom, black 38%, transparent 88%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 38%, transparent 88%)',
            }}
          >
            {heroPhones.map((phone, idx) => {
              const Icon = phone.icon;
              const tiltClass =
                idx === 0
                  ? 'hero-phone-left'
                  : idx === 1
                    ? 'hero-phone-center'
                    : 'hero-phone-right';
              return (
                <a
                  key={phone.href}
                  href={lh(phone.href)}
                  onClick={(e) => onNavigate(phone.href, e)}
                  className={`group relative shrink-0 ${tiltClass} ${
                    phone.center
                      ? 'w-[86vw] max-w-[320px] sm:w-[210px] md:w-[250px] lg:w-[340px] h-[560px] sm:h-[440px] md:h-[520px] lg:h-[650px]'
                      : 'hidden sm:block sm:w-[155px] md:w-[195px] lg:w-[285px] sm:h-[350px] md:h-[430px] lg:h-[555px] mt-[40px]'
                  }`}
                >
                  {/* Side Hardware Buttons */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-[98px] h-7 w-[3px] rounded-l bg-white/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-[138px] h-11 w-[3px] rounded-l bg-white/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-[190px] h-11 w-[3px] rounded-l bg-white/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-[2.5px] top-[148px] h-16 w-[3px] rounded-r bg-white/25"
                  />

                  {/* iPhone Outer Titanium Bezel */}
                  <div className="h-full w-full rounded-[46px] bg-gradient-to-b from-[#2c2b29] via-[#171615] to-[#111110] p-[9px] ring-1 ring-white/20">
                    {/* Inner Screen */}
                    <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-charcoal">
                      <img
                        src={phone.image}
                        alt={t(phone.altEn, phone.altAr)}
                        decoding="async"
                        {...{ fetchpriority: phone.center ? 'high' : 'low' }}
                        className={`${
                          phone.center ? phone.position : `h-full w-full object-cover ${phone.position}`
                        } transition-transform duration-500 group-hover:scale-105`}
                      />

                      {/* Top iOS Status Bar & Dynamic Island */}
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

                      {/* Screen Gradient & Caption */}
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

        {/* Hero-to-White Fade Overlay (Layer 2 behind masked phones) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[236px]"
          style={{
            backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
          }}
        />
      </div>

      {/* Hubs strip on pure white */}
      <nav
        aria-labelledby="hero-hubs"
        className="mx-auto max-w-[1240px] border-b border-[#eae4d7] px-4 py-10 sm:px-6"
      >
        <h2 id="hero-hubs" className="text-center font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
          {t('Our Hubs', 'مراكزنا')}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-6 lg:grid-cols-5">
          {hubStrip.map((hub, idx) => {
            const Icon = hub.icon;
            return (
              <li key={hub.href} className={`${idx < 3 ? 'sm:col-span-2' : 'sm:col-span-3'} lg:col-span-1`}>
                <a
                  href={lh(hub.href)}
                  onClick={(e) => onNavigate(hub.href, e)}
                  className="group flex h-full items-center gap-3.5 rounded-2xl border border-[#e5decb] bg-[#faf9f6] p-4 transition-colors duration-300 hover:border-gold hover:bg-white sm:flex-col sm:items-start"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-charcoal text-gold-light transition-colors duration-300 group-hover:bg-gold group-hover:text-charcoal">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-base font-semibold text-charcoal">{t(hub.en, hub.ar)}</span>
                    <span className="mt-0.5 block text-sm text-neutral-600">{t(hub.noteEn, hub.noteAr)}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
