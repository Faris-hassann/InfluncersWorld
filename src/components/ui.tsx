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
    <section id={id} className={`py-16 sm:py-24 ${tone === 'mist' ? 'bg-mist' : ''}`}>
      <Container>{children}</Container>
    </section>
  );
}

const buttonStyles = {
  primary: 'bg-brand text-ink hover:bg-brand-dark',
  secondary: 'border-2 border-ink text-ink hover:bg-ink hover:text-white',
  inverse: 'border-2 border-white text-white hover:bg-white hover:text-ink',
} as const;

export const buttonClass = (variant: keyof typeof buttonStyles = 'primary') =>
  `inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-center text-base font-semibold transition-colors duration-150 disabled:opacity-60 ${buttonStyles[variant]}`;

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

/** Photo inside the logo's speech bubble. */
export function Bubble({ children }: { children: ReactNode }) {
  return (
    <div className="bubble">
      <div className="bubble-frame">{children}</div>
      <svg className="bubble-tail" viewBox="0 0 64 54" aria-hidden="true">
        <path d="M0 0h64L6 53c-3 2.5-6 .5-6-3z" />
      </svg>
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
    <Container className={`pt-10 sm:pt-16 ${image ? 'grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16' : ''}`}>
      <div>
        {back && (
          <Link href={back.href} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
            <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
            {back.label}
          </Link>
        )}
        <h1 className="title-lg max-w-[22ch] lg:text-5xl lg:leading-tight">{title}</h1>
        {intro && <p className="mt-5 max-w-[58ch] text-lg text-ink-soft">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>}
      </div>
      {image}
    </Container>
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
    <Container className="pb-20 sm:pb-28">
      <section className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-white sm:px-14 sm:py-20">
        <img
          src="/assets/editorial-planet.webp"
          alt=""
          width="1700"
          height="850"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-bottom opacity-80"
        />
        <div className="relative max-w-xl">
          <h2 className="title-lg">{t('There is a place for you on the planet', 'لك مكان على الكوكب')}</h2>
          <p className="mt-4 text-lg">
            {t('The form is short. We reply on WhatsApp.', 'النموذج قصير، ونرد عليك عبر واتساب.')}
          </p>
          <div className="mt-8">
            <ButtonLink href="/join/">{t('Join the planet', 'انضم إلى الكوكب')}</ButtonLink>
          </div>
        </div>
      </section>
    </Container>
  );
}
