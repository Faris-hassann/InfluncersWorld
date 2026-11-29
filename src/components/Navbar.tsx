import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogoBadge } from './BrandMark';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/#about' },
  { label: 'Founder', href: '/founder/' },
  { label: 'Books', href: '/#books' },
  { label: 'Articles', href: '/#articles' },
  { label: 'News', href: '/#news' },
  { label: 'Podcast', href: '/#podcast' },
  { label: 'Events', href: '/#events' },
  { label: 'Contact us', href: '/#contact' },
];

export function Navbar({
  founder,
  onNavigate,
}: {
  founder: boolean;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      setHash(window.location.hash);
      setOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 24);
    syncHash();
    onScroll();
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleClick = (href: string, event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    onNavigate(href, event);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex max-w-[1260px] items-center justify-between gap-3 rounded-full border px-3 py-1.5 transition-all duration-300 ${
          scrolled || founder
            ? 'border-[#e5decb] bg-white/90 shadow-[0_12px_36px_rgba(26,26,26,0.08)] backdrop-blur-xl'
            : 'border-white/15 bg-charcoal/80 text-white shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-xl'
        }`}
      >
        <a
          href="/"
          aria-label="Influencers Planet home"
          onClick={(e) => handleClick('/', e)}
          className="shrink-0 focus-visible:rounded-full"
        >
          <BrandLogoBadge />
        </a>

        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = founder
              ? link.href === '/founder/'
              : link.href === '/'
                ? !hash
                : link.href === '/' + hash;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(link.href, e)}
                aria-current={isActive ? (founder ? 'page' : 'location') : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? scrolled || founder
                      ? 'bg-charcoal text-white font-semibold'
                      : 'bg-white/15 text-gold-light font-semibold'
                    : scrolled || founder
                      ? 'text-neutral-700 hover:bg-neutral-100 hover:text-charcoal'
                      : 'text-neutral-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/#join"
            onClick={(e) => handleClick('/#join', e)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-4 py-2.5 text-[13px] font-bold text-charcoal shadow-gold-glow transition-transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            Join our Planet
            <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((prev) => !prev)}
            className={`xl:hidden grid h-11 w-11 place-items-center rounded-full border transition-colors ${
              scrolled || founder
                ? 'border-neutral-200 bg-white text-charcoal hover:bg-neutral-100'
                : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="pointer-events-auto mx-auto mt-2 max-w-[1260px] rounded-3xl border border-[#e5decb] bg-white/95 p-4 shadow-2xl backdrop-blur-xl xl:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {navLinks.map((link) => {
              const isActive = founder ? link.href === '/founder/' : link.href === '/' + hash;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(link.href, e)}
                  className={`rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-charcoal text-white'
                      : 'text-charcoal hover:bg-[#faf6eb] hover:text-gold-dark'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <a
            href="/#join"
            onClick={(e) => handleClick('/#join', e)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-gold-metallic px-5 py-3 text-sm font-bold text-charcoal shadow-gold-glow"
          >
            Join our Planet
            <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
