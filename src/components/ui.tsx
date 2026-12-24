import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** A page section with consistent vertical rhythm. */
export function Section({
  id,
  tone = 'white',
  children,
}: {
  id?: string;
  tone?: 'white' | 'mist';
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${tone === 'mist' ? 'border-y border-line bg-mist' : ''}`}>
      <Container>{children}</Container>
    </section>
  );
}

const buttonStyles = {
  primary: 'bg-gold-metallic text-ink shadow-gold',
  secondary: 'border border-[#cfc5ae] bg-white text-ink hover:border-ink hover:bg-ink hover:text-white',
} as const;

export const buttonClass = (variant: keyof typeof buttonStyles = 'primary') =>
  `inline-flex min-h-[51px] items-center justify-center gap-2 rounded-full px-7 py-3 text-center text-[15px] font-bold transition duration-300 hover:-translate-y-0.5 disabled:opacity-60 ${buttonStyles[variant]}`;

export function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className ?? 'text-link'}>
      {children}
    </a>
  );
}

export function PhotoFrame({ children }: { children: ReactNode }) {
  return <div className="overflow-hidden rounded-[28px] border border-gold-light/40 bg-ink shadow-2xl">{children}</div>;
}

/** Dark, gold-lit top of a page. It runs under the floating menu and fades into the white page. */
export function HeroSurface({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`on-dark hero-surface relative -mt-20 overflow-hidden text-white ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-cover opacity-25 mix-blend-screen"
        style={{
          backgroundImage: "url('/assets/editorial-planet.webp')",
          backgroundPosition: 'center 70%',
          maskImage: 'linear-gradient(180deg, black 0%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 0%, transparent 92%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-white/0 to-white" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function PageHeader({
  title,
  intro,
  back,
  image,
  children,
}: {
  title: string;
  intro?: string;
  /** Parent page, when there is one. */
  back?: { href: string; label: string };
  image?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <HeroSurface className="pb-32 pt-32 sm:pb-36 sm:pt-40">
      <Container className={image ? 'grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16' : 'text-center'}>
        <div>
          {back && (
            <Link
              href={back.href}
              className="mb-6 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold transition-colors duration-300 hover:bg-white hover:text-ink"
            >
              <ArrowLeft size={14} className="rtl:rotate-180" aria-hidden="true" />
              {back.label}
            </Link>
          )}
          <h1 className={`title-lg ${image ? '' : 'mx-auto max-w-[900px]'} lg:text-[3.4rem] lg:leading-[1.1]`}>{title}</h1>
          {intro && <p className={`mt-5 max-w-[60ch] text-lg text-neutral-200 ${image ? '' : 'mx-auto'}`}>{intro}</p>}
          {children && <div className={`mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 ${image ? '' : 'justify-center'}`}>{children}</div>}
        </div>
        {image}
      </Container>
    </HeroSurface>
  );
}

/** Section heading with an optional "see all" link on the far side. */
export function SectionHeading({ title, text, link }: { title: string; text?: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div>
        <h2 className="title-lg">{title}</h2>
        {text && <p className="mt-3 max-w-[60ch] text-lg text-ink-soft">{text}</p>}
      </div>
      {link && (
        <Link href={link.href} className="text-link">
          {link.label}
        </Link>
      )}
    </div>
  );
}

/** Closing invitation used at the end of most pages. */
export function JoinBand() {
  const { t } = useLanguage();
  return (
    <Container className="pb-20 pt-4 sm:pb-28">
      <section className="on-dark relative isolate overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-center text-white shadow-2xl sm:px-14 sm:py-20">
        <div aria-hidden="true" className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[640px] max-w-full -translate-x-1/2 rounded-full bg-gold/40 blur-3xl" />
        <h2 className="title-lg">{t('There is a place for you on the planet', 'لك مكان على الكوكب')}</h2>
        <p className="mt-4 text-lg text-neutral-200">{t('The form is short. We reply on WhatsApp.', 'النموذج قصير، ونرد عليك عبر واتساب.')}</p>
        <div className="mt-8">
          <ButtonLink href="/join/">{t('Join the planet', 'انضم إلى الكوكب')}</ButtonLink>
        </div>
      </section>
    </Container>
  );
}
