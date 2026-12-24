import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogoBadge } from './BrandMark';
import { joinRoles } from '../content/join';
import { useLanguage } from '../lib/language';

const primaryLinks = [
  { en: 'Home', ar: 'الرئيسية', href: '/' },
  { en: 'About Us', ar: 'من نحن', href: '/about/' },
  { en: 'Why Influencer Planet', ar: 'لماذا كوكب المؤثرين', href: '/why-influencer-planet/' },
  { en: 'Influencers', ar: 'المؤثرون', href: '/influencers/' },
  { en: 'For Brands', ar: 'للعلامات التجارية', href: '/for-brands/' },
  { en: 'Media Center', ar: 'المركز الإعلامي', href: '/media-center/' },
];
const hubLinks = [
  { en: 'Knowledge Hub', ar: 'مركز المعرفة', href: '/knowledge-hub/' },
  { en: 'Educational Hub', ar: 'المركز التعليمي', href: '/educational-hub/' },
  { en: 'Stardom Hub', ar: 'مركز النجومية', href: '/stardom-hub/' },
  { en: 'Community Hub', ar: 'مركز المجتمع', href: '/community-hub/' },
];
const moreLinks = [
  { en: 'Articles', ar: 'المقالات', href: '/articles/' },
  { en: 'Research & Reports', ar: 'الأبحاث والتقارير', href: '/research/' },
  { en: 'Books & Publications', ar: 'الكتب والإصدارات', href: '/#books' },
  { en: 'Podcast', ar: 'البودكاست', href: '/podcasts/' },
  { en: 'Events', ar: 'الفعاليات', href: '/events/' },
  { en: 'News', ar: 'الأخبار', href: '/news/' },
  { en: 'Meet the Founder', ar: 'عن المؤسسة', href: '/founder/' },
  { en: 'Code of Conduct', ar: 'ميثاق الشرف', href: '/code-of-conduct/' },
  { en: 'Terms & Conditions', ar: 'الشروط والأحكام', href: '/terms/' },
];
const contactLink = { en: 'Contact Us', ar: 'تواصل معنا', href: '/#contact' };
const joinLinks = joinRoles.map((role) => ({ en: role.titleEn, ar: role.titleAr, href: role.href }));

export function Navbar({
  pathname,
  hash,
  onNavigate,
}: {
  pathname: string;
  hash: string;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [openMenu, setOpenMenu] = useState<'explore' | 'join' | 'mobile' | null>(null);
  const [isLightHeader, setIsLightHeader] = useState(false);
  const header = useRef<HTMLElement>(null);
  const exploreToggle = useRef<HTMLButtonElement>(null);
  const joinToggle = useRef<HTMLButtonElement>(null);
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
  const joinOpen = openMenu === 'join';
  const mobileOpen = openMenu === 'mobile';

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 px-3 pt-3 sm:px-6 pointer-events-none xl:h-[74px]"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !openMenu) return;
        event.preventDefault();
        setOpenMenu(null);
        (exploreOpen ? exploreToggle : joinOpen ? joinToggle : mobileToggle).current?.focus();
      }}
    >
      <div
        className={`pointer-events-auto mx-auto max-w-[1260px] rounded-full border px-3 py-1.5 transition-all duration-300 xl:rounded-[30px] ${
          isLightHeader
            ? 'border-[#e5decb] bg-white/90 shadow-[0_12px_36px_rgba(26,26,26,0.08)] backdrop-blur-xl'
            : 'border-white/15 bg-charcoal/80 text-white shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-xl'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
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
                  desktopLinkClass(moreLinks.some((link) => !!currentFor(link.href)))
                }`}
              >
                {t('More', 'المزيد')}
                <ChevronDown size={14} aria-hidden="true" className={exploreOpen ? 'rotate-180' : ''} />
              </button>
              <div
                id="explore-nav"
                hidden={!exploreOpen}
                className="absolute start-0 top-full z-10 mt-2 min-w-56 rounded-2xl border border-[#e5decb] bg-white p-1.5 shadow-xl"
              >
                {moreLinks.map((link) => renderLink(link, true))}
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

            <div
              className="relative hidden sm:block"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
              }}
            >
              <button
                ref={joinToggle}
                type="button"
                aria-expanded={joinOpen}
                aria-controls="join-nav"
                onClick={() => setOpenMenu(joinOpen ? null : 'join')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gold-metallic px-4 py-2.5 text-[13px] font-bold text-charcoal shadow-gold-glow"
              >
                {t('Join the Planet', 'انضم إلى الكوكب')}
                <ChevronDown size={15} strokeWidth={2.4} aria-hidden="true" className={joinOpen ? 'rotate-180' : ''} />
              </button>
              <div
                id="join-nav"
                hidden={!joinOpen}
                className="absolute end-0 top-full z-10 mt-2 w-72 rounded-2xl border border-[#e5decb] bg-white p-1.5 shadow-xl"
              >
                {joinLinks.map((link) => renderLink(link, true))}
              </div>
            </div>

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
          aria-label={t('Hubs', 'المراكز')}
          className={`mt-1.5 hidden items-center justify-center gap-2 border-t pt-1.5 xl:flex ${
            isLightHeader ? 'border-[#e5decb]' : 'border-white/15'
          }`}
        >
          {hubLinks.map((link) => renderLink(link))}
        </nav>
      </div>

      <nav
        id="mobile-nav"
        hidden={!mobileOpen}
        aria-label={t('Mobile navigation', 'قائمة الجوال')}
        className="pointer-events-auto absolute inset-x-3 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-[#e5decb] bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-6 xl:hidden"
      >
        {[
          { title: t('Main menu', 'القائمة الرئيسية'), links: [...primaryLinks, contactLink] },
          { title: t('Our hubs', 'مراكزنا'), links: hubLinks },
          { title: t('Join the Planet', 'انضم إلى الكوكب'), links: joinLinks },
          { title: t('More', 'المزيد'), links: moreLinks },
        ].map((group) => (
          <div key={group.title} className="mb-3 border-b border-[#eae4d7] pb-3 last:mb-0 last:border-0 last:pb-0">
            <p className="px-3.5 pb-1 text-xs font-bold text-gold-ink">{group.title}</p>
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">{group.links.map((link) => renderLink(link, true))}</div>
          </div>
        ))}
      </nav>
    </header>
  );
}
