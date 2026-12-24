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

export function Logo() {
  const { t } = useLanguage();
  return (
    <span className="flex items-center gap-2.5">
      <img src="/assets/watermark.webp" alt="" width="52" height="52" className="h-[52px] w-[52px] rounded-lg bg-white" />
      <span className="font-semibold leading-tight">{t('Influencer Planet', 'كوكب المؤثرين')}</span>
    </span>
  );
}

function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  const other = language === 'en' ? 'ar' : 'en';
  return (
    <button
      type="button"
      lang={other}
      onClick={() => setLanguage(other)}
      className="min-h-[44px] rounded-lg px-3 font-medium hover:bg-mist"
    >
      {other === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}

export function Header({ pathname }: { pathname: string }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  const isCurrent = (href: string) => {
    const path = href.replace(/\/$/, '');
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <div className="mx-auto flex h-[76px] max-w-page items-center gap-4 px-5 sm:px-8">
        <Link href="/" aria-label={t('Influencer Planet, home page', 'كوكب المؤثرين، الصفحة الرئيسية')} className="me-auto">
          <Logo />
        </Link>
        <nav aria-label={t('Main', 'القائمة الرئيسية')} className="hidden items-center lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className="whitespace-nowrap px-3 py-2 text-[15px] font-medium decoration-brand decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {t(link.en, link.ar)}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <LanguageSwitch />
        </div>
        <Link
          href="/join/"
          className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg bg-brand px-4 text-[15px] font-semibold hover:bg-brand-dark sm:px-5"
        >
          {t('Join', 'انضم إلينا')}
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('Close menu', 'إغلاق القائمة') : t('Open menu', 'فتح القائمة')}
          onClick={() => setOpen(!open)}
          className="-me-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-mist lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="mobile-menu"
        hidden={!open}
        aria-label={t('Mobile', 'قائمة الجوال')}
        className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line px-5 pb-6 pt-2 lg:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            aria-current={isCurrent(link.href) ? 'page' : undefined}
            className="block border-b border-line py-4 text-lg font-medium"
          >
            {t(link.en, link.ar)}
          </Link>
        ))}
        <div className="-mx-3 pt-3 sm:hidden">
          <LanguageSwitch />
        </div>
      </nav>
    </header>
  );
}
