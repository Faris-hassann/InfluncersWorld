import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { brandTaglines, platformIdentity } from '../content/services';
import { useLanguage } from '../lib/language';
import { ServicesHubsSection } from './ServicesHubsSection';

export function InfluencersPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, lh } = useLanguage();

  return (
    <div className="bg-white">
      {/* Dark Hero Header */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 xl:pt-40 pb-20 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-25 mix-blend-screen"
            style={{
              backgroundImage: "url('/assets/editorial-planet.webp')",
              backgroundPosition: 'center 70%',
              backgroundSize: 'cover',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 text-center">
            <div className="flex justify-center">
              <a
                href={lh('/')}
                onClick={(e) => onNavigate('/', e)}
                className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-white hover:text-charcoal"
              >
                <ArrowLeft size={13} className="rtl:rotate-180" />
                {t('Back to Home', 'العودة للرئيسية')}
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
              <Sparkles size={13} />
              {t(brandTaglines.enPrimary, brandTaglines.arPrimary)}
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {t(
                'Where Influencers Grow, Knowledge Leads, and Influence Becomes a Profession.',
                'حيث ينمو المؤثرون، وتقود المعرفة، ويصبح التأثير مهنة احترافية.'
              )}
            </h1>

            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              {t(platformIdentity.introParagraphsEn[0], platformIdentity.introParagraphsAr[0])}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={lh('/join/')}
                onClick={(e) => onNavigate('/join/', e)}
                className="btn-hover inline-flex h-[51px] items-center gap-2 rounded-full bg-gold-metallic px-7 text-sm font-bold text-charcoal shadow-gold-glow"
              >
                {t('Join as an Influencer', 'انضم كمؤثر')}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </a>
              <a
                href={lh('/code-of-conduct/')}
                onClick={(e) => onNavigate('/code-of-conduct/', e)}
                className="btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md hover:bg-white hover:text-charcoal"
              >
                <ShieldCheck size={16} />
                {t('Read Code of Conduct', 'اقرأ ميثاق الشرف')}
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[96px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      {/* Full 5 Hubs + 6 Services Showcase */}
      <ServicesHubsSection onNavigate={onNavigate} showFullServices />
    </div>
  );
}
