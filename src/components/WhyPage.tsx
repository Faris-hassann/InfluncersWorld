import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { about } from '../content/about';
import { brandTaglines, platformIdentity } from '../content/services';
import { useHubData } from '../lib/hub-data';
import { useLanguage } from '../lib/language';
import { PageHero, PillLink, type Navigate } from './PageParts';

export function WhyPage({ onNavigate }: { onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const { hubs } = useHubData();
  const points = isArabic ? platformIdentity.differentPointsAr : platformIdentity.differentPointsEn;
  const intro = isArabic ? platformIdentity.introParagraphsAr : platformIdentity.introParagraphsEn;

  return (
    <div className="bg-white">
      <PageHero
        icon={Sparkles}
        badge={t(brandTaglines.enPrimary, brandTaglines.arPrimary)}
        title={
          <>
            <span className="mb-2 block text-gold-metallic">{t('Why Influencer Planet?', 'لماذا كوكب المؤثرين؟')}</span>
            <span className="block sm:text-5xl">
              {t('Because Influence Deserves More Than Followers.', 'لأن التأثير أكبر من مجرد عدد المتابعين.')}
            </span>
          </>
        }
        intro={t(
          'We believe influence is a professional responsibility, not simply a measure of popularity. Influencer Planet brings together knowledge, professional development, ethical standards and industry connections to help shape a more credible and sustainable creator economy.',
          'نؤمن بأن التأثير مسؤولية مهنية ومجتمعية، وليس مجرد أرقام على منصات التواصل الاجتماعي. لذلك نجمع المعرفة والتطوير المهني والمعايير الأخلاقية وفرص التعاون لبناء صناعة تأثير أكثر مصداقية واستدامة.'
        )}
      >
        <PillLink href="/join/" onNavigate={onNavigate}>{t('Join Influencer Planet', 'انضم إلى كوكب المؤثرين')}</PillLink>
        <PillLink href="/about/" onNavigate={onNavigate} variant="glass">{t('About Us', 'من نحن')}</PillLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-4xl">
              {t(platformIdentity.investHeadingEn, platformIdentity.investHeadingAr)}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">{intro[1]}</p>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {t(platformIdentity.investBodyEn, platformIdentity.investBodyAr)}
            </p>
          </div>
          <img
            src="/assets/about/aboutusMobile2.webp"
            alt={t('A team of men and women working on a content strategy', 'فريق من الرجال والسيدات يعملون على استراتيجية محتوى')}
            width="1280"
            height="853"
            className="aspect-[3/2] w-full rounded-3xl object-cover shadow-bento"
          />
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-4xl">
            {t(platformIdentity.differentHeadingEn, platformIdentity.differentHeadingAr)}
          </h2>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {points.map((point) => (
              <li key={point} className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-7">
                <CheckCircle2 size={22} className="text-gold-dark" />
                <p className="mt-4 text-base font-semibold leading-relaxed text-charcoal">{point}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-4xl">
            {t('Five Hubs, One Professional Journey', 'خمسة مراكز.. ورحلة مهنية واحدة')}
          </h2>
          <ul className="mt-8 divide-y divide-[#eae4d7] border-y border-[#eae4d7]">
            {hubs.map((hub) => (
              <li key={hub.id}>
                <a
                  href={lh(hub.href)}
                  onClick={(e) => onNavigate(hub.href, e)}
                  className="group flex items-center justify-between gap-5 py-5"
                >
                  <span>
                    <span className="block font-display text-lg font-semibold text-charcoal group-hover:text-gold-dark">
                      {t(hub.title.en, hub.title.ar)}
                    </span>
                    <span className="mt-1 block text-sm text-neutral-600">{t(hub.tagline.en, hub.tagline.ar)}</span>
                  </span>
                  <ArrowRight size={18} className="shrink-0 text-gold-dark rtl:rotate-180" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-charcoal p-8 text-white">
            <h2 className="font-display text-xl font-semibold text-gold-light">{t('Our Vision', 'رؤيتنا')}</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-200">{t(about.visionEn, about.visionAr)}</p>
          </div>
          <div className="rounded-3xl border border-gold/30 bg-[#faf6eb] p-8">
            <h2 className="font-display text-xl font-semibold text-gold-ink">{t('Our Promise', 'وعدنا لك')}</h2>
            <p className="mt-4 font-display text-lg font-semibold leading-relaxed text-charcoal">
              {t(platformIdentity.promiseEn, platformIdentity.promiseAr)}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
