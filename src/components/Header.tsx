import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';

const links = [
  { en: 'What we offer', ar: 'ماذا نقدم', href: '/influencers/' },
  { en: 'For brands', ar: 'للعلامات التجارية', href: '/for-brands/' },
  { en: 'Articles', ar: 'المقالات', href: '/articles/' },
  { en: 'News', ar: 'الأخبار', href: '/news/' },
  { en: 'About', ar: 'من نحن', href: '/about/' },
  { en: 'Contact', ar: 'تواصل معنا', href: '/contact/' },
];

/** The logo always sits on a white badge. */
export function Logo({ withName = false }: { withName?: boolean }) {
  const { t } = useLanguage();
  return (
    <span className={`inline-flex items-center gap-2.5 rounded-full bg-white ring-1 ring-black/5 ${withName ? 'py-1.5 pe-5 ps-2 shadow-sm' : 'p-1'}`}>
      <img src="/assets/crest.jpg" alt="" width="40" height="40" className="h-10 w-10 rounded-full object-contain" />
      {withName && <span className="font-display text-[15px] font-semibold text-ink">{t('Influencer Planet', 'كوكب المؤثرين')}</span>}
    </span>
  );
}

function LanguageSwitch({ light }: { light: boolean }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div role="group" aria-label={t('Website language', 'لغة الموقع')} className={`flex rounded-full border p-0.5 ${light ? 'border-line bg-mist' : 'border-white/20 bg-white/10'}`}>
      {(['en', 'ar'] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={code === 'en' ? 'English' : 'العربية'}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={`min-h-[38px] rounded-full px-3 text-xs font-bold transition-colors duration-300 ${
            language === code ? 'bg-gold-metallic text-ink' : light ? 'text-ink-soft hover:text-ink' : 'text-neutral-200 hover:text-white'
          }`}
        >
          {code === 'en' ? 'EN' : 'العربية'}
        </button>
      ))}
    </div>
  );
}

/** Floating bar: dark over the page header, white once the page is scrolled. */
export function Header({ pathname }: { pathname: string }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setLight(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const isCurrent = (href: string) => {
    const path = href.replace(/\/$/, '');
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <header
      ref={header}
      className={`pointer-events-none sticky top-0 z-40 h-20 px-3 pt-3 sm:px-6 ${light ? '' : 'on-dark'}`}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <div
        className={`pointer-events-auto mx-auto flex max-w-[1260px] items-center justify-between gap-2 rounded-full border px-2.5 py-1.5 backdrop-blur-xl transition-colors duration-300 sm:gap-3 sm:px-3 ${
          light ? 'border-line bg-white/95 shadow-[0_12px_36px_rgba(26,26,26,0.08)]' : 'border-white/15 bg-ink/80 text-white shadow-[0_12px_36px_rgba(0,0,0,0.28)]'
        }`}
      >
        <Link href="/" aria-label={t('Influencer Planet, home page', 'كوكب المؤثرين، الصفحة الرئيسية')} className="shrink-0 rounded-full">
          <Logo />
        </Link>
        <nav aria-label={t('Main', 'القائمة الرئيسية')} className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                light
                  ? 'hover:bg-neutral-100 aria-[current=page]:bg-ink aria-[current=page]:text-white'
                  : 'text-neutral-200 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white/15 aria-[current=page]:text-gold-light'
              }`}
            >
              {t(link.en, link.ar)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch light={light} />
          <Link href="/join/" className="bg-gold-metallic inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-4 text-sm font-bold text-ink shadow-gold sm:px-5">
            <span className="sm:hidden">{t('Join', 'انضم')}</span>
            <span className="hidden sm:inline">{t('Join the planet', 'انضم إلى الكوكب')}</span>
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('Close menu', 'إغلاق القائمة') : t('Open menu', 'فتح القائمة')}
            onClick={() => setOpen(!open)}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border lg:hidden ${light ? 'border-line bg-white' : 'border-white/20 bg-white/10'}`}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        hidden={!open}
        aria-label={t('Mobile', 'قائمة الجوال')}
        className="pointer-events-auto absolute inset-x-3 top-full mt-1 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-line bg-white p-3 text-ink shadow-2xl sm:inset-x-6 lg:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            aria-current={isCurrent(link.href) ? 'page' : undefined}
            className="block rounded-xl px-4 py-3 text-base font-semibold hover:bg-gold-pale aria-[current=page]:bg-ink aria-[current=page]:text-white"
          >
            {t(link.en, link.ar)}
          </Link>
        ))}
      </nav>
    </header>
  );
}
