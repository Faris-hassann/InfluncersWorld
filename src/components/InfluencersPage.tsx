import type { MouseEvent } from 'react';
import { ArrowRight, Check, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { benefits, membershipCosts, membershipFaqs, requirements, steps, tracks } from '../content/membership';
import { brandTaglines, platformIdentity } from '../content/services';
import { useLanguage } from '../lib/language';
import { charterTabs } from './CodeOfConductSection';
import { FaqList, PillLink } from './PageParts';
import { ServicesHubsSection } from './ServicesHubsSection';

const headingClass = 'font-display text-2xl font-semibold tracking-[-0.03em] text-charcoal sm:text-4xl';

export function InfluencersPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();

  return (
    <div className="bg-white">
      {/* Dark Hero Header */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-20 sm:pb-24">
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
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
              <Sparkles size={13} />
              {t(brandTaglines.enPrimary, brandTaglines.arPrimary)}
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {t(
                'Your Influence Has Potential. Let’s Turn It into a Profession.',
                'لأن تمتلك .. نفوذ التأثير .. استثمر معنا .. في مسارك المهني الاحترافي'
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
                {t('Join Now', 'انضم الآن')}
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

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 pb-16 pt-8 sm:space-y-24 sm:px-6 sm:pb-24">
        {/* Introduction */}
        <section>
          <div className="max-w-[70ch]">
            <h2 className={headingClass}>{t('From Discovery to a Profession', 'من اكتشاف الموهبة إلى الاحتراف')}</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {t(
                'Discover your strengths, join as a member, then keep developing through training, consultation and professional opportunities. Where you begin depends on your stage.',
                'اكتشف نقاط قوتك، وانضم كعضو، ثم واصل تطوير نفسك من خلال التدريب والاستشارات والفرص المهنية. ونقطة البداية تحددها مرحلتك الحالية.'
              )}
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {tracks.map((track, idx) => (
              <div
                key={track.titleEn}
                className={`rounded-3xl p-7 sm:p-8 ${idx ? 'bg-charcoal text-white' : 'border border-gold/30 bg-[#faf6eb] text-charcoal'}`}
              >
                <h3 className="font-display text-xl font-semibold">{t(track.titleEn, track.titleAr)}</h3>
                <p className={`mt-3 text-base leading-relaxed ${idx ? 'text-neutral-200' : 'text-neutral-700'}`}>
                  {t(track.textEn, track.textAr)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Regional context, with sources in the industry briefing */}
        <section id="middle-east-influencers" className="max-w-[75ch]">
          <h2 className={headingClass}>{t('Influencers in the Middle East', 'المؤثرون في الشرق الأوسط')}</h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            {t(
              'Influence is increasingly treated as a profession in the region. Egypt has discussed professional recognition for content creators, and Dubai hosts the 1 Billion Followers Summit. Influencer Planet serves this community in Arabic and English with training, research and a proposed code of conduct.',
              'يزداد التعامل مع التأثير كمهنة في المنطقة؛ فقد ناقشت مصر الاعتراف المهني بصناع المحتوى، وتستضيف دبي قمة المليار متابع. ويخدم كوكب المؤثرين هذا المجتمع بالعربية والإنجليزية من خلال التدريب والأبحاث وميثاق شرف مقترح.'
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PillLink href="/how-to-become-an-influencer/" onNavigate={onNavigate}>{t('How to Become an Influencer', 'كيف تصبح مؤثرًا')}</PillLink>
            <PillLink href="/knowledge-hub/industry-briefing/" onNavigate={onNavigate} variant="dark">{t('Read the Regional News', 'اقرأ أخبار المنطقة')}</PillLink>
          </div>
        </section>

        {/* Who can join */}
        <section id="who-can-join" className="grid items-start gap-8 lg:grid-cols-12">
          <div className="rounded-3xl bg-charcoal p-8 text-white lg:col-span-5 sm:p-10">
            <Users size={26} className="text-gold-light" />
            <h2 className="mt-5 font-display text-2xl font-semibold leading-snug sm:text-3xl">
              {t('There is no minimum follower requirement.', 'لا يوجد حد أدنى لعدد المتابعين.')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-200">
              {t(
                'Nano, micro, macro and mega influencers are all welcome, and so are creators at the start of their journey.',
                'نرحب بالمؤثرين بمختلف فئاتهم: نانو ومايكرو وماكرو وميجا، وبصناع المحتوى في بداية رحلتهم.'
              )}
            </p>
          </div>
          <div className="lg:col-span-7">
            <h2 className={headingClass}>{t('Who Can Join', 'من يمكنه الانضمام؟')}</h2>
            <ul className="mt-6 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
              {requirements.map((item) => (
                <li key={item.en} className="flex items-start gap-3.5 py-4">
                  <Check size={18} className="mt-1 shrink-0 text-gold-dark" />
                  <span className="text-base leading-relaxed text-neutral-700">{t(item.en, item.ar)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Membership benefits, and what is free or paid */}
        <section id="benefits">
          <h2 className={headingClass}>{t('Membership Benefits', 'مزايا العضوية')}</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {benefits.map((item) => (
              <div key={item.titleEn} className="border-t-2 border-gold pt-4">
                <dt className="font-display text-lg font-semibold text-charcoal">{t(item.titleEn, item.titleAr)}</dt>
                <dd className="mt-2 text-base leading-relaxed text-neutral-600">{t(item.textEn, item.textAr)}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-14 font-display text-xl font-semibold text-charcoal sm:text-2xl">
            {t('What Is Free and What Is Paid', 'ما المجاني وما المدفوع؟')}
          </h3>
          <ul className="mt-5 divide-y divide-[#eae4d7] rounded-3xl border border-[#eae4d7] bg-[#faf9f6] px-6 sm:px-8">
            {membershipCosts.map((item, idx) => (
              <li key={item.titleEn} className="grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[9.5rem_1fr] sm:items-start">
                <span
                  className={`justify-self-start rounded-full px-3.5 py-1 text-xs font-bold ${
                    idx ? 'border border-[#dfd7c5] bg-white text-charcoal' : 'bg-gold-metallic text-charcoal'
                  }`}
                >
                  {t(item.tagEn, item.tagAr)}
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-charcoal">{t(item.titleEn, item.titleAr)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t(item.textEn, item.textAr)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Five hubs */}
      <ServicesHubsSection onNavigate={onNavigate} showFullServices={false} />

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-16 sm:space-y-24 sm:px-6 sm:py-24">
        {/* Process */}
        <section id="process">
          <h2 className={headingClass}>{t('How Membership Works', 'كيف تتم العضوية؟')}</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <li key={step.titleEn}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-metallic font-display text-base font-bold text-charcoal">
                  {isArabic ? (idx + 1).toLocaleString('ar-EG') : idx + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">{t(step.titleEn, step.titleAr)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(step.textEn, step.textAr)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Ethics */}
        <section id="ethics" className="rounded-[32px] border border-gold/30 bg-[#faf6eb] p-7 sm:p-11">
          <div className="max-w-[70ch]">
            <h2 className={headingClass}>{t('Ethics and Professional Expectations', 'الأخلاقيات والتوقعات المهنية')}</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {t(
                'Every member agrees to follow the proposed Professional and Ethical Code of Conduct. These are its five principles.',
                'يلتزم كل عضو بميثاق الشرف المهني والأخلاقي المقترح، وهذه مبادئه الخمسة.'
              )}
            </p>
          </div>
          <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {charterTabs[0].items.map((item) => (
              <div key={item.titleEn}>
                <dt className="font-display text-base font-semibold text-charcoal">{t(item.titleEn, item.titleAr)}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-neutral-700">{t(item.textEn, item.textAr)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <PillLink href="/code-of-conduct/" onNavigate={onNavigate} variant="dark">
              {t('Read the Full Code', 'اقرأ الميثاق كاملاً')}
            </PillLink>
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="grid gap-8 lg:grid-cols-12">
          <h2 className={`${headingClass} lg:col-span-4`}>{t('Membership Questions', 'أسئلة حول العضوية')}</h2>
          <div className="lg:col-span-8">
            <FaqList items={membershipFaqs} />
          </div>
        </section>

        {/* Join now */}
        <section className="rounded-[32px] bg-charcoal px-7 py-12 text-center text-white sm:py-16">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {t('Ready to Turn Influence into a Profession?', 'مستعد لتحويل تأثيرك إلى مهنة؟')}
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-base leading-relaxed text-neutral-200">
            {t('Membership is free for the first year, whatever the size of your audience.', 'العضوية مجانية خلال السنة الأولى، مهما كان حجم جمهورك.')}
          </p>
          <div className="mt-8">
            <PillLink href="/join/" onNavigate={onNavigate}>{t('Join Now', 'انضم الآن')}</PillLink>
          </div>
        </section>
      </div>
    </div>
  );
}
