import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogoBadge } from './BrandMark';
import { useLanguage } from '../lib/language';

const primaryLinks = [
  { en: 'Home', ar: 'الرئيسية', href: '/' },
  { en: 'About Us', ar: 'من نحن', href: '/about/' },
  { en: 'Influencers', ar: 'المؤثرون', href: '/influencers/' },
  { en: 'For Brands', ar: 'للعلامات التجارية', href: '/for-brands/' },
];
const knowledgeLinks = [
  { en: 'Knowledge Hub (Articles)', ar: 'مركز المعرفة (المقالات)', href: '/articles/' },
  { en: 'Research & Reports', ar: 'الأبحاث والتقارير', href: '/research/' },
  { en: 'Books & Publications', ar: 'الكتب والإصدارات', href: '/#books' },
  { en: 'Podcast', ar: 'البودكاست', href: '/podcasts/' },
  { en: 'Events', ar: 'الفعاليات', href: '/events/' },
  { en: 'News', ar: 'الأخبار', href: '/news/' },
  { en: 'Meet the Founder', ar: 'عن المؤسسة', href: '/founder/' },
  { en: 'Code of Conduct', ar: 'ميثاق الشرف', href: '/code-of-conduct/' },
];
const contactLink = { en: 'Contact Us', ar: 'تواصل معنا', href: '/#contact' };
const joinHref = '/join/';
const mobileLinks = [
  { en: 'Home', ar: 'الرئيسية', href: '/' },
  { en: 'About Us', ar: 'من نحن', href: '/about/' },
  { en: 'Influencers', ar: 'المؤثرون', href: '/influencers/' },
  { en: 'For Brands', ar: 'للعلامات التجارية', href: '/for-brands/' },
  { en: 'Knowledge Hub', ar: 'مركز المعرفة', href: '/articles/' },
  { en: 'Research & Reports', ar: 'الأبحاث والتقارير', href: '/research/' },
  { en: 'Books & Publications', ar: 'الكتب والإصدارات', href: '/#books' },
  { en: 'Podcast & Events', ar: 'البودكاست والفعاليات', href: '/podcasts/' },
  { en: 'Events', ar: 'الفعاليات', href: '/events/' },
  { en: 'Founder', ar: 'المؤسسة', href: '/founder/' },
  { en: 'Join the Planet', ar: 'انضم إلى الكوكب', href: '/join/' },
  contactLink,
];

export function Navbar({
  pathname,
  hash,
  onNavigate,
}: {
  pathname: string;
  hash: string;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [openMenu, setOpenMenu] = useState<'explore' | 'mobile' | null>(null);
  const [isLightHeader, setIsLightHeader] = useState(false);
  const header = useRef<HTMLElement>(null);
  const exploreToggle = useRef<HTMLButtonElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const { language, setLanguage, t, lh } = useLanguage();

  useEffect(() => {
    const onScroll = () => setIsLightHeader(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpenMenu(null), [pathname, hash]);

  useEffect(() => {
    if (!openMenu) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [openMenu]);

  const handleClick = (href: string, event: MouseEvent<HTMLAnchorElement>) => {
    setOpenMenu(null);
    onNavigate(href, event);
  };

  const currentFor = (href: string) => {
    const [path, fragment] = href.split('#');
    if ((path.replace(/\/$/, '') || '/') !== pathname) return undefined;
    if (fragment) return hash === `#${fragment}` ? 'location' : undefined;
    return pathname === '/' && hash ? undefined : 'page';
  };

  const desktopLinkClass = (active: boolean) => {
    if (active) return isLightHeader ? 'bg-charcoal font-semibold text-white' : 'bg-white/15 font-semibold text-gold-light';
    return isLightHeader
      ? 'text-neutral-700 hover:bg-neutral-100 hover:text-charcoal'
      : 'text-neutral-200 hover:bg-white/10 hover:text-white';
  };

  const renderLink = (link: (typeof primaryLinks)[number], inPanel = false) => {
    const current = currentFor(link.href);
    const className = inPanel
      ? `block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
          current ? 'bg-charcoal text-white' : 'text-charcoal hover:bg-[#faf6eb] hover:text-gold-dark'
        }`
      : `whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium ${desktopLinkClass(!!current)}`;

    return (
      <a
        key={link.href}
        href={lh(link.href)}
        onClick={(event) => handleClick(link.href, event)}
        aria-current={current}
        className={`${className} transition-colors duration-300`}
      >
        {t(link.en, link.ar)}
      </a>
    );
  };

  const exploreOpen = openMenu === 'explore';
  const mobileOpen = openMenu === 'mobile';

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 px-3 pt-3 sm:px-6 pointer-events-none"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !openMenu) return;
        event.preventDefault();
        setOpenMenu(null);
        (exploreOpen ? exploreToggle : mobileToggle).current?.focus();
      }}
    >
      <div
        className={`pointer-events-auto mx-auto flex max-w-[1260px] items-center justify-between gap-3 rounded-full border px-3 py-1.5 transition-all duration-300 ${
          isLightHeader
            ? 'border-[#e5decb] bg-white/90 shadow-[0_12px_36px_rgba(26,26,26,0.08)] backdrop-blur-xl'
            : 'border-white/15 bg-charcoal/80 text-white shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-xl'
        }`}
      >
        <a
          href={lh('/')}
          aria-label={t('Influencer Planet home', 'الصفحة الرئيسية لكوكب المؤثرين')}
          onClick={(e) => handleClick('/', e)}
          className="shrink-0 focus-visible:rounded-full transition-transform duration-300 hover:scale-105"
        >
          <BrandLogoBadge logoOnly />
        </a>

        <nav
          className="hidden xl:flex items-center gap-0.5"
          aria-label={t('Main navigation', 'التنقل الرئيسي')}
        >
          {primaryLinks.map((link) => renderLink(link))}
          <div
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
            }}
          >
            <button
              ref={exploreToggle}
              type="button"
              aria-expanded={exploreOpen}
              aria-controls="explore-nav"
              onClick={() => setOpenMenu(exploreOpen ? null : 'explore')}
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 ${
                desktopLinkClass(knowledgeLinks.some((link) => !!currentFor(link.href)))
              }`}
            >
              {t('Knowledge Hub', 'مركز المعرفة')}
              <ChevronDown size={14} aria-hidden="true" className={exploreOpen ? 'rotate-180' : ''} />
            </button>
            <div
              id="explore-nav"
              hidden={!exploreOpen}
              className="absolute start-0 top-full mt-2 min-w-52 rounded-2xl border border-[#e5decb] bg-white p-1.5 shadow-xl"
            >
              {knowledgeLinks.map((link) => renderLink(link, true))}
            </div>
          </div>
          {renderLink(contactLink)}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Global English / Arabic Toggle beside Join our Planet */}
          <div
            role="group"
            aria-label={t('Website language', 'لغة الموقع')}
            className={`inline-flex items-center rounded-full border p-0.5 transition-colors duration-300 ${
              isLightHeader
                ? 'border-[#e5decb] bg-[#faf8f3]'
                : 'border-white/20 bg-white/10'
            }`}
          >
            {(['en', 'ar'] as const).map((code) => {
              const active = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={active}
                  onClick={() => setLanguage(code)}
                  className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold leading-none transition-all duration-300 ${
                    active
                      ? code === 'ar'
                        ? 'bg-gold-metallic text-charcoal shadow-sm'
                        : isLightHeader
                          ? 'bg-charcoal text-white shadow-sm'
                          : 'bg-white text-charcoal shadow-sm'
                      : isLightHeader
                        ? 'text-neutral-600 hover:text-charcoal'
                        : 'text-neutral-200 hover:text-white'
                  }`}
                >
                  {code === 'en' ? 'EN' : 'العربية'}
                </button>
              );
            })}
          </div>

          <a
            href={lh(joinHref)}
            onClick={(e) => handleClick(joinHref, e)}
            aria-current={currentFor(joinHref)}
            className="btn-hover hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-4 py-2.5 text-[13px] font-bold text-charcoal shadow-gold-glow whitespace-nowrap"
          >
            {t('Join as an Influencer', 'انضم كمؤثر')}
            <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </a>

          <button
            ref={mobileToggle}
            type="button"
            aria-label={mobileOpen ? t('Close menu', 'إغلاق القائمة') : t('Open menu', 'فتح القائمة')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setOpenMenu(mobileOpen ? null : 'mobile')}
            className={`xl:hidden grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 ${
              isLightHeader
                ? 'border-neutral-200 bg-white text-charcoal hover:bg-neutral-100'
                : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        hidden={!mobileOpen}
        aria-label={t('Mobile navigation', 'قائمة الجوال')}
        className="pointer-events-auto absolute inset-x-3 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-[#e5decb] bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-6 xl:hidden"
      >
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {mobileLinks.map((link) => renderLink(link, true))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:hidden">
          <a
            href={lh(joinHref)}
            onClick={(e) => handleClick(joinHref, e)}
            aria-current={currentFor(joinHref)}
            className="btn-hover flex w-full items-center justify-center gap-2 rounded-full bg-gold-metallic px-5 py-3 text-sm font-bold text-charcoal shadow-gold-glow"
          >
            {t('Join as an Influencer', 'انضم كمؤثر')}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            href={lh('/for-brands/')}
            onClick={(e) => handleClick('/for-brands/', e)}
            className="btn-hover flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white"
          >
            {t('For Brands', 'للعلامات التجارية')}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
