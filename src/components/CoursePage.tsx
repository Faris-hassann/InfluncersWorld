import { ArrowRight, BookOpenText, Check, GraduationCap, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { courseDifferences, courseFaqs, courseHero, courseSteps, courseTopics } from '../content/course';
import { founder } from '../content/founder';
import { useLanguage } from '../lib/language';
import { FaqList, LinkCards, PageHero, PillLink, type LinkCard, type Navigate } from './PageParts';

const h2 = 'font-display text-2xl font-semibold tracking-[-0.03em] text-charcoal sm:text-4xl rtl:tracking-normal';
const applyHref = '/educational-hub/#apply';

const related: readonly LinkCard[] = [
  { href: '/educational-hub/', icon: GraduationCap, titleEn: 'Educational Hub', titleAr: 'المركز التعليمي', textEn: 'Influencer training and professional development.', textAr: 'تدريب المؤثرين والتطوير المهني.' },
  { href: '/influencers/', icon: Sparkles, titleEn: 'Influencer Membership', titleAr: 'عضوية المؤثرين', textEn: 'Who can join and what members get.', textAr: 'من يمكنه الانضمام وما يحصل عليه الأعضاء.' },
  { href: '/code-of-conduct/', icon: ShieldCheck, titleEn: 'Code of Conduct', titleAr: 'ميثاق الشرف', textEn: 'The professional and ethical standards for creators.', textAr: 'المعايير المهنية والأخلاقية للمؤثرين وصناع المحتوى.' },
  { href: '/glossary/', icon: BookOpenText, titleEn: 'Influencer Glossary', titleAr: 'قاموس مصطلحات التأثير', textEn: 'Engagement rate, tiers, disclosure and other terms explained.', textAr: 'شرح معدل التفاعل وفئات المؤثرين والإفصاح ومصطلحات أخرى.' },
];

export function CoursePage({ onNavigate }: { onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();

  return (
    <div className="bg-white">
      <PageHero
        icon={GraduationCap}
        badge={t(courseHero.badge.en, courseHero.badge.ar)}
        title={t(courseHero.title.en, courseHero.title.ar)}
        intro={t(courseHero.intro.en, courseHero.intro.ar)}
      >
        <PillLink href={applyHref} onNavigate={onNavigate}>{t('Apply for Training', 'قدّم للتدريب')}</PillLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:space-y-24 sm:px-6 sm:py-16">
        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading" className={h2}>{t('Seven Steps to Becoming an Influencer', 'سبع خطوات لتصبح مؤثرًا')}</h2>
          <ol className="mt-8 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
            {courseSteps.map((step, idx) => (
              <li key={step.titleEn} className="grid gap-x-6 gap-y-3 py-6 sm:grid-cols-[3rem_1fr] lg:grid-cols-[3rem_1fr_auto] lg:items-center">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-metallic font-display text-base font-bold text-charcoal">
                  {isArabic ? (idx + 1).toLocaleString('ar-EG') : idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-charcoal">{t(step.titleEn, step.titleAr)}</h3>
                  <p className="mt-1.5 max-w-[65ch] text-base leading-relaxed text-neutral-600">{t(step.textEn, step.textAr)}</p>
                </div>
                <a
                  href={lh(step.href)}
                  onClick={(e) => onNavigate(step.href, e)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-ink hover:text-charcoal sm:col-start-2 lg:col-start-3"
                >
                  {t(step.linkEn, step.linkAr)}
                  <ArrowRight size={14} className="shrink-0 rtl:rotate-180" />
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="topics-heading" className="grid items-start gap-8 rounded-[32px] border border-gold/30 bg-[#faf6eb] p-7 sm:p-11 lg:grid-cols-2">
          <div>
            <h2 id="topics-heading" className={h2}>{t('What Influencer Training Covers', 'موضوعات تدريب المؤثرين')}</h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-neutral-700">
              {t(
                'The Educational Hub works through these areas. Our team recommends where to start after you apply.',
                'يتناول المركز التعليمي هذه المجالات، ويرشح لك فريقنا نقطة البداية بعد تقديم الطلب.'
              )}
            </p>
            <div className="mt-7">
              <PillLink href={applyHref} onNavigate={onNavigate} variant="dark">{t('Apply for Training', 'قدّم للتدريب')}</PillLink>
            </div>
          </div>
          <ul className="space-y-4">
            {courseTopics.map((topic) => (
              <li key={topic.en} className="flex items-start gap-3 text-base font-semibold text-charcoal">
                <Check size={18} className="mt-1 shrink-0 text-gold-dark" />
                {t(topic.en, topic.ar)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="different-heading">
          <h2 id="different-heading" className={h2}>{t('Why Learn with Influencer Planet', 'لماذا تتعلم مع كوكب المؤثرين؟')}</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {courseDifferences.map((item) => (
              <div key={item.titleEn} className="border-t-2 border-gold pt-4">
                <dt className="font-display text-lg font-semibold text-charcoal">{t(item.titleEn, item.titleAr)}</dt>
                <dd className="mt-2 text-base leading-relaxed text-neutral-600">{t(item.textEn, item.textAr)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="course-founder-heading" className="grid items-center gap-8 rounded-[32px] bg-charcoal p-7 text-white sm:p-11 lg:grid-cols-[220px_1fr]">
          <img
            src="/assets/founder/germien-amer-portrait.webp"
            alt={t('Dr. Germien Amer, founder of Influencer Planet', 'د. جرمين عامر، مؤسِّسة كوكب المؤثرين')}
            width="780"
            height="984"
            loading="lazy"
            className="aspect-[4/5] w-full max-w-[220px] rounded-3xl object-cover object-top"
          />
          <div>
            <h2 id="course-founder-heading" className="font-display text-2xl font-semibold sm:text-3xl">{t(founder.name.en, founder.name.ar)}</h2>
            <p className="mt-2 text-sm font-semibold text-gold-light">{t(founder.roles.en, founder.roles.ar)}</p>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-neutral-200">{t(founder.summary.en, founder.summary.ar)}</p>
            <a href={lh('/founder/')} onClick={(e) => onNavigate('/founder/', e)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-light hover:text-white">
              <UserRound size={15} />
              {t('Read about Dr. Germien Amer', 'تعرّف على د. جرمين عامر')}
            </a>
          </div>
        </section>

        <section id="faq" className="grid gap-8 lg:grid-cols-12">
          <h2 className={`${h2} lg:col-span-4`}>{t('Influencer Course Questions', 'أسئلة حول دورة المؤثرين')}</h2>
          <div className="lg:col-span-8"><FaqList items={courseFaqs} /></div>
        </section>

        <section>
          <h2 className="mb-6 font-display text-2xl font-semibold text-charcoal sm:text-3xl">{t('Continue Learning', 'واصل التعلم')}</h2>
          <LinkCards cards={related} onNavigate={onNavigate} />
        </section>
      </div>
    </div>
  );
}
