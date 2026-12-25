import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, FileSignature, Scale, ShieldCheck } from 'lucide-react';
import { charterTabs } from './CodeOfConductSection';
import { useLanguage } from '../lib/language';

export function CodeOfConductPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();

  return (
    <div className="bg-white">
      {/* Hero-Matched Dark-to-White Atmospheric Canvas */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-20">
          <div
            aria-hidden="true"
            className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[640px] opacity-25 mix-blend-screen"
            style={{
              backgroundImage: "url('/assets/editorial-planet.webp')",
              backgroundPosition: 'center 70%',
              backgroundSize: 'cover',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
            }}
          />

          <div className="pointer-events-none mx-auto max-w-[1380px] relative px-4 sm:px-8">
            <div className="hidden lg:block absolute -left-2 top-6 -rotate-6 animate-hero-float rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Charter Pillars', 'ركائز الميثاق')}</span>
                <ShieldCheck size={14} />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t('5 Sections', '٥ أقسام')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Principles, ethics & accountability', 'المبادئ والأخلاقيات والمساءلة')}
              </p>
            </div>

            <div className="hidden lg:block absolute -right-2 top-8 rotate-6 animate-hero-float-delayed rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-60">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                <span>{t('Reference Standard', 'الإطار المرجعي')}</span>
                <Scale size={14} />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight">
                {t('Ethical Media', 'إعلام أخلاقي')}
              </p>
              <p className="mt-1 text-xs text-neutral-300">
                {t('Credibility, transparency & respect', 'المصداقية والشفافية والاحترام')}
              </p>
            </div>

            <div className="pointer-events-auto relative z-10 mx-auto max-w-[860px] text-center">
              <a
                href={lh('/')}
                onClick={(e) => onNavigate('/', e)}
                className="btn-hover inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-semibold text-neutral-200 shadow-lg backdrop-blur-md hover:border-gold-light hover:text-white"
              >
                <ArrowLeft size={13} />
                {t('Back to Home', 'العودة للرئيسية')}
              </a>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:leading-[1.06]">
                {t(
                  'Code of Conduct for Influencer & Content Creators',
                  'ميثاق الشرف المهني والأخلاقي للمؤثرين وصُنّاع المحتوى'
                )}{' '}
              <span className="inline-block whitespace-nowrap rounded-full bg-gold-metallic px-3.5 py-1 align-middle text-sm font-bold tracking-normal text-charcoal">
                {t('Proposed', 'مقترح')}
              </span>
              </h1>

              <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
                {t(
                  'Promoting Responsible Influence, Professional Integrity, and Ethical Digital Communication.',
                  'نحو تعزيز التأثير المسؤول، والنزاهة المهنية، والتواصل الرقمي الأخلاقي.'
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={lh('/terms/')}
                  onClick={(e) => onNavigate('/terms/', e)}
                  className="group btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-transparent bg-gradient-to-br from-[#e8b948] via-[#d49a2a] to-[#9e6b14] px-7 text-sm font-bold text-charcoal shadow-gold-glow hover:border-gold-light hover:from-[#1a1a1a] hover:via-[#1a1a1a] hover:to-[#1a1a1a] hover:text-gold-light"
                >
                  <span>{t('Terms & Conditions', 'شروط وقواعد الانضمام')}</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href={lh('/#join')}
                  onClick={(e) => onNavigate('/#join', e)}
                  className="btn-hover inline-flex h-[51px] items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-charcoal"
                >
                  {t('Join Influencer Hub', 'انضم إلى Influencer Hub')}
                </a>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[140px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      {/* Preamble */}
      <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-[#faf9f6] p-8 sm:p-12 shadow-bento">
          <div aria-hidden="true" className="editorial-dot-pattern pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative space-y-4 text-base leading-relaxed text-neutral-700">
            <p>
              {t(
                'In recognition of the influential role played by influencer and content creators in shaping digital public opinion and promoting digital literacy among millions of followers, and in pursuit of the highest standards of integrity, credibility, and transparency in their collaborations with brands.',
                'انطلاقًا من الدور المؤثر للمؤثرين وصُنّاع المحتوى في تشكيل الرأي العام الرقمي وتعزيز الثقافة الرقمية لملايين المتابعين، وحرصًا على ضمان أعلى معايير النزاهة والمصداقية والشفافية في التعاون مع العلامات التجارية،'
              )}
            </p>
            <p>
              {t(
                'Influencer Planet presents a proposed Professional and Ethical Code of Conduct for influencer and content creators, following an in-depth review of several international media codes of ethics and professional conduct.',
                'يُقدّم كوكب المؤثرين مقترحًا لميثاق شرف مهني وأخلاقي للمؤثرين وصُنّاع المحتوى، وذلك عقب دراسة دقيقة لعدد من مواثيق الشرف الإعلامية الدولية.'
              )}
            </p>
            <p className="font-semibold text-charcoal">
              {t(
                'This proposed Code has been designed to serve as a professional and ethical reference framework to be adopted by influencer, content creators, and media organizations in all their media-related activities.',
                'صُمّم هذا الميثاق المقترح ليكون مرجعًا مهنيًا وأخلاقيًا يلتزم به المؤثرون وصُنّاع المحتوى والمؤسسات الإعلامية في جميع أنشطتهم الإعلامية.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* All 5 Sections */}
      <section className="mx-auto max-w-[1240px] px-4 pt-4 pb-20 sm:px-6 space-y-8">
        {charterTabs.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.id}
              className="relative overflow-hidden rounded-[32px] border border-[#eae4d7] bg-white p-8 sm:p-10 shadow-bento"
            >
              <div aria-hidden="true" className="editorial-grid-pattern pointer-events-none absolute inset-0 opacity-30" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-charcoal">
                      {t(section.labelEn, section.labelAr)}
                    </h2>
                    <p className="text-sm font-medium text-gold-ink">
                      {t(section.descEn, section.descAr)}
                    </p>
                  </div>
                </div>

                <div className={`mt-6 grid gap-4 ${section.items.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {section.items.map((item, idx) => (
                    <div
                      key={item.titleEn}
                      className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-metallic font-display text-xs font-bold text-charcoal">
                          {idx + 1}
                        </span>
                        <h3 className="font-display text-base font-semibold text-charcoal">
                          {t(item.titleEn, item.titleAr)}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                        {t(item.textEn, item.textAr)}
                      </p>
                    </div>
                  ))}
                </div>

                {'signatureEn' in section && (
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-2 rounded-2xl border border-dashed border-gold/50 bg-[#faf6eb] p-4 font-mono text-xs text-charcoal">
                      <FileSignature size={16} className="shrink-0 text-gold-dark" />
                      <span>{t(section.signatureEn, section.signatureAr)}</span>
                    </div>
                    {isArabic && 'noteAr' in section && (
                      <p className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-4 text-xs leading-relaxed text-neutral-600">
                        {section.noteAr}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
