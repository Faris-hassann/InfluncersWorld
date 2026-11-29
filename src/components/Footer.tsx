import type { MouseEvent } from 'react';
import { Mail, Radio } from 'lucide-react';
import { BrandLogoBadge } from './BrandMark';

const colExplore = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/#about' },
  { label: 'Founder', href: '/founder/' },
  { label: 'Join our Planet', href: '/#join' },
  { label: 'Contact us', href: '/#contact' },
];

const colContent = [
  { label: 'Books', href: '/#books' },
  { label: 'Articles', href: '/#articles' },
  { label: 'News', href: '/#news' },
  { label: 'Podcast', href: '/#podcast' },
  { label: 'Events', href: '/#events' },
];

export function Footer({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <footer className="border-t border-[#eae4d7] bg-[#faf9f6] pt-16 pb-8 text-charcoal">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <a href="/" onClick={(e) => onNavigate('/', e)} className="inline-block">
              <BrandLogoBadge size="lg" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-600">
              An independent bilingual platform founded by Dr. Germien Amer exploring digital
              influence, responsible communication, AI literacy, and the creator economy.
            </p>
          </div>

          <nav aria-label="Explore" className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-700">
              {colExplore.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => onNavigate(item.href, e)}
                    className="hover:text-gold-dark transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Publications & Media" className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
              Publishing
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-700">
              {colContent.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => onNavigate(item.href, e)}
                    className="hover:text-gold-dark transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">Connect</p>
            <div className="mt-4 space-y-3 text-sm font-medium text-neutral-700">
              <a
                href="mailto:info@influencersplanet.com"
                className="flex items-center gap-2 hover:text-gold-dark"
              >
                <Mail size={15} className="text-gold-dark" />
                info@influencersplanet.com
              </a>
              <a
                href="mailto:contact@influencersplanet.com"
                className="flex items-center gap-2 hover:text-gold-dark"
              >
                <Mail size={15} className="text-gold-dark" />
                contact@influencersplanet.com
              </a>
              <a
                href="https://www.youtube.com/@GermienAmer"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-gold-dark"
              >
                <Radio size={15} className="text-gold-dark" />
                YouTube · @GermienAmer
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#e5decb] pt-6 text-xs text-neutral-500 sm:flex-row">
          <span>© 2026 Influencers Planet · Dr. Germien Amer. All rights reserved.</span>
          <span lang="ar" dir="rtl" className="font-semibold text-gold-ink">
            كوكب المؤثرين
          </span>
        </div>
      </div>
    </footer>
  );
}
