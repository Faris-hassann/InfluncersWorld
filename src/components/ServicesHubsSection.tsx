import type { MouseEvent } from 'react';
import { ArrowRight, CheckCircle2, Compass, Sparkles, Star } from 'lucide-react';
import {
  brandTaglines,
  platformIdentity,
} from '../content/services';
import { useHubData } from '../lib/hub-data';
import { FitImage } from '../lib/images';
import { useLanguage } from '../lib/language';

export function ServicesHubsSection({
  onNavigate,
  showFullServices = true,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
  showFullServices?: boolean;
}) {
  const { isArabic, t, lh } = useLanguage();
  const { hubs } = useHubData();
  const services = hubs.flatMap((hub) => hub.services).sort((a, b) => a.number.localeCompare(b.number, 'en', { numeric: true }));

  return (
    <section id="services" className="bg-[#faf9f6] py-20 sm:py-28 border-t border-[#eae4d7]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              <Sparkles size={13} />
              {t('Our 5 Hubs · Empowering Influencers', 'مراكزنا الخمسة · تمكين المؤثرين')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              {t(
                'We Invest in the Influencer Behind the Content.',
                'الاستثمار في الإنسان المؤثر .. والمحتوى.'
              )}
            </h2>
          </div>
          <div className="max-w-[440px]">
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              {t(platformIdentity.investBodyEn, platformIdentity.investBodyAr)}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={lh('/join/')}
                onClick={(e) => onNavigate('/join/', e)}
                className="btn-hover inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-5 py-2.5 text-xs font-bold text-charcoal shadow-gold-glow"
              >
                {t('Join as an Influencer', 'انضم كمؤثر')}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </a>
              <a
                href={lh('/for-brands/')}
                onClick={(e) => onNavigate('/for-brands/', e)}
                className="btn-hover inline-flex items-center gap-1.5 rounded-full border border-[#dfd7c5] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-charcoal hover:text-white"
              >
                {t('For Brands', 'للعلامات التجارية')}
              </a>
              <a
                href={lh('/how-to-become-an-influencer/')}
                onClick={(e) => onNavigate('/how-to-become-an-influencer/', e)}
                className="btn-hover inline-flex items-center gap-1.5 rounded-full border border-[#dfd7c5] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-charcoal hover:text-white"
              >
                {t('How to Become an Influencer', 'كيف تصبح مؤثرًا')}
              </a>
            </div>
          </div>
        </div>

        {/* 5 Hubs Visual Cards Showcase (texts and images come from the dashboard) */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {hubs.map((hub, idx) => {
            // The fifth card is alone on its row on tablets, so it takes the full width there.
            const spanClass = idx < 2 ? 'lg:col-span-3' : idx === 4 ? 'md:col-span-2' : 'lg:col-span-2';
            return (
              <article
                key={hub.id}
                className={`group flex flex-col overflow-hidden rounded-[28px] border border-[#e5decb] bg-white shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 ${spanClass}`}
              >
                <div className={`relative ${idx === 3 ? 'aspect-video' : 'aspect-square'} md:aspect-[4/3] ${idx === 4 ? 'md:max-lg:aspect-[16/9]' : ''} w-full overflow-hidden bg-charcoal`}>
                  <FitImage src={hub.image} alt={t(hub.alt.en, hub.alt.ar)} fallbackSrc={hub.fallbackImage} />
                  <span className="absolute top-3.5 start-3.5 rounded-full bg-gold-metallic px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal shadow">
                    {isArabic ? hub.arabicOrder : `Hub ${hub.roman}`}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-charcoal group-hover:text-gold-dark transition-colors sm:text-xl">
                      {t(hub.title.en, hub.title.ar)}
                    </h3>
                    <p className="mt-2 text-xs font-bold text-gold-ink">
                      {t(hub.tagline.en, hub.tagline.ar)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {t(hub.description.en, hub.description.ar)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#f0eadc]">
                    <a
                      href={lh(hub.href)}
                      onClick={(e) => onNavigate(hub.href, e)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal hover:text-gold-dark transition-colors"
                    >
                      {t('Explore this hub', 'استكشف هذا المركز')}
                      <ArrowRight size={13} className="rtl:rotate-180 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 6 Services Grid ("Our Services: Your Journey to Professional Influence") */}
        {showFullServices && (
          <div className="mt-16 rounded-[32px] border border-[#e5decb] bg-white p-7 sm:p-11 shadow-bento">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end border-b border-[#efe9dc] pb-6">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                  <Compass size={13} />
                  {t('Our Services', 'خدماتنا')}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                  {t(
                    'Your Journey to Professional Influence.',
                    'رحلتك نحو التأثير الاحترافي.'
                  )}
                </h3>
              </div>
              <p className="text-xs font-semibold text-neutral-500 max-w-sm">
                {t(brandTaglines.enPrimary, brandTaglines.arPrimary)}
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.number + service.title.en}
                  className="rounded-2xl border border-[#eee7d8] bg-[#faf9f6] p-5 transition-colors hover:border-gold/50 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal font-display text-xs font-bold text-gold-light">
                      {service.number}
                    </span>
                    <Star size={14} className="text-gold" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold text-charcoal">
                    {t(service.title.en, service.title.ar)}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {t(service.text.en, service.text.ar)}
                  </p>
                </div>
              ))}
            </div>

            {/* What Makes Us Different + Vision & Promise Banner */}
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-2xl bg-charcoal p-6 sm:p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
                  {t(platformIdentity.differentHeadingEn, platformIdentity.differentHeadingAr)}
                </p>
                <ul className="mt-4 space-y-3">
                  {(isArabic
                    ? platformIdentity.differentPointsAr
                    : platformIdentity.differentPointsEn
                  ).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-200">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-light" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-gold/30 bg-[#faf6eb] p-6 sm:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gold-ink">
                    {t('Our Promise', 'وعدنا لك')}
                  </p>
                  <p className="mt-3 font-display text-lg font-semibold leading-snug text-charcoal">
                    “{t(platformIdentity.promiseEn, platformIdentity.promiseAr)}”
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                    {t(brandTaglines.enClosing, brandTaglines.arClosing)}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={lh('/join/')}
                    onClick={(e) => onNavigate('/join/', e)}
                    className="btn-hover inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-bold text-white hover:bg-neutral-800"
                  >
                    {t('Start Your Application', 'ابدأ طلب الانضمام')}
                    <ArrowRight size={13} className="rtl:rotate-180" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
