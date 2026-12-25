import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  consultationCategories,
  consultationSteps,
  successStories,
  talentCriteria,
  talentServices,
  talentSteps,
  type Text,
} from '../content/hubs';
import { useLanguage } from '../lib/language';
import { PillLink, type Navigate } from './PageParts';

const h2 = 'font-display text-2xl font-semibold text-charcoal sm:text-3xl';

function Steps({ items }: { items: readonly Text[] }) {
  const { t } = useLanguage();
  return (
    <ol className={`mt-6 grid gap-4 sm:grid-cols-2 ${items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {items.map((step, index) => (
        <li key={step.en} className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5">
          <span className="font-display text-2xl font-semibold text-gold-dark">{index + 1}</span>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">{t(step.en, step.ar)}</p>
        </li>
      ))}
    </ol>
  );
}

/** Five consultation services, how a request works, and what is confirmed later. */
export function ConsultationSections({ onRequest }: { onRequest: (category: string) => void }) {
  const { t } = useLanguage();
  const rows = (item: (typeof consultationCategories)[number]): [string, string][] => [
    [t('What it covers', 'نطاق الاستشارة'), t(item.scope.en, item.scope.ar)],
    [t('Who it is for', 'لمن هذه الاستشارة'), t(item.audience.en, item.audience.ar)],
  ];
  return (
    <>
      <section aria-labelledby="services-heading">
        <h2 id="services-heading" className={h2}>{t('Five consultation services', 'خمس خدمات استشارية')}</h2>
        <div className="mt-6 space-y-5">
          {consultationCategories.map((item) => (
            <article key={item.id} id={item.id} className="scroll-mt-28 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col items-start justify-between gap-5 lg:col-span-4">
                  <h3 className="font-display text-xl font-semibold leading-snug text-charcoal sm:text-2xl">{t(item.titleEn, item.titleAr)}</h3>
                  <button
                    type="button"
                    onClick={() => onRequest(item.titleEn)}
                    aria-label={t(`Request a consultation: ${item.titleEn}`, `اطلب استشارة: ${item.titleAr}`)}
                    className="btn-hover hidden items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800 lg:inline-flex"
                  >
                    {t('Request this service', 'اطلب هذه الخدمة')}
                    <ArrowRight size={14} className="rtl:rotate-180" />
                  </button>
                </div>
                <dl className="grid gap-5 text-sm leading-relaxed sm:grid-cols-2 lg:col-span-8">
                  {rows(item).map(([term, text]) => (
                    <div key={term}>
                      <dt className="font-bold text-charcoal">{term}</dt>
                      <dd className="mt-1 text-neutral-600">{text}</dd>
                    </div>
                  ))}
                  <div>
                    <dt className="font-bold text-charcoal">{t('What you receive', 'ما الذي تحصل عليه')}</dt>
                    <dd>
                      <ul className="mt-1 space-y-1 text-neutral-600">
                        {item.deliverables.map((d) => (
                          <li key={d.en} className="flex items-start gap-2">
                            <CheckCircle2 size={14} className="mt-1 shrink-0 text-gold-dark" />
                            {t(d.en, d.ar)}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-charcoal">{t('Format', 'شكل الاستشارة')}</dt>
                    <dd className="mt-1 text-neutral-600">{t(item.format.en, item.format.ar)}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => onRequest(item.titleEn)}
                  aria-label={t(`Request a consultation: ${item.titleEn}`, `اطلب استشارة: ${item.titleAr}`)}
                  className="btn-hover inline-flex items-center gap-2 justify-self-start rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white lg:hidden"
                >
                  {t('Request this service', 'اطلب هذه الخدمة')}
                  <ArrowRight size={14} className="rtl:rotate-180" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="request-heading">
        <h2 id="request-heading" className={h2}>{t('How to request a consultation', 'كيف تطلب استشارة؟')}</h2>
        <Steps items={consultationSteps} />
        <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-neutral-600">
          <Info size={16} className="mt-1 shrink-0 text-gold-dark" />
          {t(
            'Sending the form is not a booking. Consultations are professional guidance and do not replace advice from a licensed lawyer.',
            'إرسال النموذج لا يُعد حجزاً. الاستشارات إرشاد مهني ولا تغني عن الرجوع إلى محامٍ مرخص.'
          )}
        </p>
      </section>
    </>
  );
}

/** Selection criteria, services, limits and the separate talent application. */
export function StardomSections({ onNavigate }: { onNavigate: Navigate }) {
  const { t } = useLanguage();
  return (
    <>
      <section aria-labelledby="criteria-heading">
        <h2 id="criteria-heading" className={h2}>{t('What we look for', 'ما الذي نبحث عنه؟')}</h2>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-600">
          {t('There is no minimum number of followers. We look at the person and the work.', 'لا نشترط حداً أدنى لعدد المتابعين. ما يهمنا هو صاحب الموهبة وعمله.')}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {talentCriteria.map((item) => (
            <div key={item.titleEn} className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5">
              <h3 className="font-display text-base font-semibold text-charcoal">{t(item.titleEn, item.titleAr)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(item.textEn, item.textAr)}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="selection-heading">
        <h2 id="selection-heading" className={h2}>{t('How selection works', 'كيف تتم عملية الاختيار؟')}</h2>
        <Steps items={talentSteps} />
      </section>

      <section aria-labelledby="talent-services-heading">
        <h2 id="talent-services-heading" className={h2}>{t('What selected talents receive', 'ما الذي تحصل عليه المواهب المختارة؟')}</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {talentServices.map((item) => (
            <div key={item.titleEn} className="border-t-2 border-gold pt-4">
              <dt className="font-display text-lg font-semibold text-charcoal">{t(item.titleEn, item.titleAr)}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{t(item.textEn, item.textAr)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 rounded-2xl border border-gold/40 bg-[#fdf8ea] p-5 text-sm leading-relaxed text-charcoal">
          <strong>{t('No guarantees. ', 'لا نقدم ضمانات. ')}</strong>
          {t(
            'Applying or being selected does not guarantee fame, media coverage or commercial deals. Results depend on your work, your audience, and decisions made by media outlets and brands.',
            'لا يضمن التقديم أو الاختيار الشهرة أو التغطية الإعلامية أو الصفقات التجارية. تعتمد النتائج على عملك وجمهورك وقرارات وسائل الإعلام والعلامات التجارية.'
          )}
        </p>
      </section>

      {successStories.length > 0 && (
        <section aria-labelledby="stories-heading">
          <h2 id="stories-heading" className={h2}>{t('Success stories', 'قصص نجاح')}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {successStories.map((story) => (
              <figure key={story.name} className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
                {story.image && <img src={story.image} alt={t(story.name, story.nameAr)} loading="lazy" className="mb-4 h-20 w-20 rounded-2xl object-cover" />}
                <blockquote className="text-sm leading-relaxed text-neutral-700">{t(story.storyEn, story.storyAr)}</blockquote>
                <figcaption className="mt-3 font-display font-semibold text-charcoal">{t(story.name, story.nameAr)}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="paths-heading">
        <h2 id="paths-heading" className={h2}>{t('Talent application or membership?', 'طلب موهبة أم عضوية؟')}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col items-start rounded-3xl bg-charcoal p-7 text-white">
            <h3 className="font-display text-lg font-semibold">{t('Talent application', 'طلب تقديم المواهب')}</h3>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-neutral-300">
              {t(
                'For creators who want to be selected for development and visibility support. Places depend on our review.',
                'لصناع المحتوى الراغبين في الاختيار للحصول على دعم التطوير والظهور، ويتوقف القبول على مراجعتنا.'
              )}
            </p>
            <div className="mt-auto"><PillLink href="/stardom-hub/#apply" onNavigate={onNavigate}>{t('Apply as a Talent', 'قدّم كموهبة')}</PillLink></div>
          </div>
          <div className="flex flex-col items-start rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-7">
            <h3 className="font-display text-lg font-semibold text-charcoal">{t('Influencer membership', 'عضوية المؤثرين')}</h3>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-neutral-600">
              {t(
                'For any active creator who wants to join the network. You do not need to be selected as a talent to become a member.',
                'لكل صانع محتوى نشط يرغب في الانضمام إلى الشبكة. لا يلزم اختيارك كموهبة لتصبح عضواً.'
              )}
            </p>
            <div className="mt-auto"><PillLink href="/join/" onNavigate={onNavigate} variant="dark">{t('Join as an Influencer', 'انضم كمؤثر')}</PillLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
