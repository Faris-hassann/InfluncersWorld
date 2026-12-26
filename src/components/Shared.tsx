import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Link2, Mail } from 'lucide-react';
import { founder, founderBio } from '../content/founder';
import { trackEvent } from '../lib/analytics';
import { api } from '../lib/api';
import { useLanguage } from '../lib/language';
import { SITE_URL } from '../lib/seo';
import { FacebookIcon, LinkedInIcon, XIcon } from './SocialIcons';
import type { Navigate } from './PageParts';

/** Share the current page (or `path`) on social media, or copy its link. */
export function ShareLinks({ path, title }: { path: string; title: string }) {
  const { t, lh } = useLanguage();
  const [copied, setCopied] = useState(false);
  const url = SITE_URL + lh(path);
  const u = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const style = 'grid h-10 w-10 place-items-center rounded-full border border-[#dfd7c5] bg-white text-charcoal hover:border-gold hover:text-gold-ink';
  const targets = [
    { name: 'LinkedIn', icon: LinkedInIcon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'X', icon: XIcon, href: `https://x.com/intent/post?url=${u}&text=${text}` },
    { name: 'Facebook', icon: FacebookIcon, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('Share', 'مشاركة')}>
      <span className="me-1 text-xs font-bold text-charcoal">{t('Share', 'مشاركة')}</span>
      {targets.map(({ name, icon: Icon, href }) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={t(`Share on ${name}`, `مشاركة على ${name}`)} className={style}>
          <Icon className="h-4 w-4" />
        </a>
      ))}
      <a href={`mailto:?subject=${text}&body=${u}`} aria-label={t('Share by email', 'مشاركة عبر البريد الإلكتروني')} className={style}>
        <Mail size={16} />
      </a>
      <button
        type="button"
        aria-label={t('Copy link', 'نسخ الرابط')}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            // Clipboard access was refused; the other share options still work.
          }
        }}
        className={style}
      >
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>
      <span role="status" className="text-xs font-semibold text-gold-ink">{copied ? t('Link copied', 'تم نسخ الرابط') : ''}</span>
    </div>
  );
}

/** The approved biography, reused wherever the founder is introduced. */
export function FounderNote({ heading, onNavigate, invite = false }: { heading: string; onNavigate: Navigate; invite?: boolean }) {
  const { t, lh } = useLanguage();
  return (
    <section className="grid items-center gap-6 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:grid-cols-[140px_1fr] sm:p-8">
      <img src="/assets/founder/germien-amer-portrait.webp" alt={t(founder.name.en, founder.name.ar)} loading="lazy" className="h-36 w-36 rounded-2xl object-cover object-top" />
      <div>
        <h2 className="font-display text-xl font-semibold text-charcoal">{heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(founderBio.en, founderBio.ar)}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-gold-ink">
          <a href={lh('/founder/')} onClick={(e) => onNavigate('/founder/', e)} className="inline-flex items-center gap-1.5 underline underline-offset-4">
            {t('Full biography', 'السيرة الذاتية الكاملة')}
          </a>
          {invite && (
            <a href={lh('/#contact')} onClick={(e) => onNavigate('/#contact', e)} className="inline-flex items-center gap-1.5 underline underline-offset-4">
              {t('Invite her to speak', 'ادعها للتحدث')}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  const { t, isArabic } = useLanguage();
  if (pages < 2) return null;
  const step = 'grid h-10 w-10 place-items-center rounded-full border border-[#dfd7c5] bg-white text-charcoal hover:border-gold disabled:opacity-40';
  return (
    <nav aria-label={t('Pages', 'الصفحات')} className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label={t('Previous page', 'الصفحة السابقة')} className={step}>
        <ChevronLeft size={16} className="rtl:rotate-180" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === page ? 'page' : undefined}
          className={`h-10 min-w-10 rounded-full px-3 text-sm font-bold ${n === page ? 'bg-charcoal text-white' : 'border border-[#dfd7c5] bg-white text-charcoal hover:border-gold'}`}
        >
          {isArabic ? n.toLocaleString('ar-EG') : n}
        </button>
      ))}
      <button type="button" disabled={page === pages} onClick={() => onChange(page + 1)} aria-label={t('Next page', 'الصفحة التالية')} className={step}>
        <ChevronRight size={16} className="rtl:rotate-180" />
      </button>
    </nav>
  );
}

export function NewsletterForm() {
  const { t, isArabic } = useLanguage();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(event.currentTarget);
    if (data.get('websiteUrl')) return setState('sent');
    setState('sending');
    const result = await api.subscribe(String(data.get('email') ?? '').trim(), isArabic ? 'ar' : 'en');
    if (result.ok) trackEvent('sign_up', { method: 'newsletter' });
    setState(result.ok ? 'sent' : 'error');
  };
  return (
    <section id="newsletter" aria-labelledby="newsletter-heading" className="scroll-mt-28 rounded-3xl bg-charcoal p-7 text-white sm:p-10">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <h2 id="newsletter-heading" className="font-display text-2xl font-semibold">{t('Get new articles by email', 'المقالات الجديدة على بريدك')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">{t('Articles, research and event news. Email info@influencer-planet.com to unsubscribe at any time.', 'مقالات وأبحاث وأخبار الفعاليات. لإلغاء الاشتراك في أي وقت راسلنا على info@influencer-planet.com.')}</p>
        </div>
        {state === 'sent' ? (
          <p role="status" className="inline-flex items-center gap-2 text-sm font-bold text-gold-light">
            <Check size={18} /> {t('Thank you, you are subscribed.', 'شكراً لك، تم الاشتراك.')}
          </p>
        ) : (
          <form onSubmit={submit}>
            <div className="hidden" aria-hidden="true"><input type="text" name="websiteUrl" tabIndex={-1} autoComplete="off" /></div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                name="email"
                type="email"
                dir="ltr"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="name@example.com"
                aria-label={t('Email address', 'البريد الإلكتروني')}
                className="w-full rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm text-white outline-none placeholder:text-neutral-400 focus:border-gold-light rtl:text-right"
              />
              <button type="submit" disabled={state === 'sending'} className="btn-hover inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold-metallic px-6 py-3 text-sm font-bold text-charcoal disabled:opacity-60">
                {state === 'sending' ? t('Sending…', 'جارٍ الإرسال…') : t('Subscribe', 'اشترك')}
                <ArrowRight size={15} className="rtl:rotate-180" />
              </button>
            </div>
            {state === 'error' && <p role="alert" className="mt-3 text-xs font-semibold text-rose-300">{t('We could not subscribe you. Please try again.', 'تعذر الاشتراك. يرجى المحاولة مرة أخرى.')}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
