import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import type { Text } from '../content/hubs';
import type { Hub } from '../lib/hub-data';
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

/** The consultation services, how a request works, and what is confirmed later. */
export function ConsultationSections({ hub, onRequest }: { hub: Hub; onRequest: (category: string) => void }) {
  const { t } = useLanguage();
  const text = (key: string) => t(hub.texts[key].en, hub.texts[key].ar);
  const rows = (item: Hub['consultations'][number]): [string, string][] => [
    [t('What it covers', 'نطاق الاستشارة'), t(item.scope.en, item.scope.ar)],
    [t('Who it is for', 'لمن هذه الاستشارة'), t(item.audience.en, item.audience.ar)],
  ];
  return (
    <>
      <section aria-labelledby="services-heading">
        <h2 id="services-heading" className={h2}>{text('servicesTitle')}</h2>
        <div className="mt-6 space-y-5">
          {hub.consultations.map((item) => (
            <article key={item.title.en} id={item.id || undefined} className="scroll-mt-28 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col items-start justify-between gap-5 lg:col-span-4">
                  <h3 className="font-display text-xl font-semibold leading-snug text-charcoal sm:text-2xl">{t(item.title.en, item.title.ar)}</h3>
                  <button
                    type="button"
                    onClick={() => onRequest(item.title.en)}
                    aria-label={t(`Request a consultation: ${item.title.en}`, `اطلب استشارة: ${item.title.ar}`)}
                    className="btn-hover hidden items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800 lg:inline-flex"
                  >
                    {t('Request this service', 'اطلب هذه الخدمة')}
                    <ArrowRight size={14} className="rtl:rotate-180" />
                  </button>
                </div>
                <dl className="grid gap-5 text-sm leading-relaxed sm:grid-cols-2 lg:col-span-8">
                  {rows(item).map(([term, value]) => (
                    <div key={term}>
                      <dt className="font-bold text-charcoal">{term}</dt>
                      <dd className="mt-1 text-neutral-600">{value}</dd>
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
                  onClick={() => onRequest(item.title.en)}
                  aria-label={t(`Request a consultation: ${item.title.en}`, `اطلب استشارة: ${item.title.ar}`)}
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
        <h2 id="request-heading" className={h2}>{text('requestTitle')}</h2>
        <Steps items={hub.steps} />
        <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-neutral-600">
          <Info size={16} className="mt-1 shrink-0 text-gold-dark" />
          {text('requestNote')}
        </p>
      </section>
    </>
  );
}

/** Selection criteria, services, limits and the separate talent application. */
export function StardomSections({ hub, onNavigate }: { hub: Hub; onNavigate: Navigate }) {
  const { t } = useLanguage();
  const text = (key: string) => t(hub.texts[key].en, hub.texts[key].ar);
  return (
    <>
      <section aria-labelledby="criteria-heading">
        <h2 id="criteria-heading" className={h2}>{text('criteriaTitle')}</h2>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-600">
          {text('criteriaIntro')}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hub.criteria.map((item) => (
            <div key={item.title.en} className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5">
              <h3 className="font-display text-base font-semibold text-charcoal">{t(item.title.en, item.title.ar)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(item.text.en, item.text.ar)}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="selection-heading">
        <h2 id="selection-heading" className={h2}>{text('stepsTitle')}</h2>
        <Steps items={hub.steps} />
      </section>

      <section aria-labelledby="talent-services-heading">
        <h2 id="talent-services-heading" className={h2}>{text('benefitsTitle')}</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {hub.benefits.map((item) => (
            <div key={item.title.en} className="border-t-2 border-gold pt-4">
              <dt className="font-display text-lg font-semibold text-charcoal">{t(item.title.en, item.title.ar)}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{t(item.text.en, item.text.ar)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 rounded-2xl border border-gold/40 bg-[#fdf8ea] p-5 text-sm leading-relaxed text-charcoal">
          <strong>{text('noticeTitle')}</strong>{' '}
          {text('notice')}
        </p>
      </section>

      {hub.stories.length > 0 && (
        <section aria-labelledby="stories-heading">
          <h2 id="stories-heading" className={h2}>{text('storiesTitle')}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {hub.stories.map((story) => (
              <figure key={story.name.en} className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
                {story.image && <img src={story.image} alt={t(story.name.en, story.name.ar)} loading="lazy" className="mb-4 h-20 w-20 rounded-2xl object-cover" />}
                <blockquote className="text-sm leading-relaxed text-neutral-700">{t(story.story.en, story.story.ar)}</blockquote>
                <figcaption className="mt-3 font-display font-semibold text-charcoal">
                  {story.link ? (
                    <a href={story.link} target="_blank" rel="noopener noreferrer" className="underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark">{t(story.name.en, story.name.ar)}</a>
                  ) : t(story.name.en, story.name.ar)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="paths-heading">
        <h2 id="paths-heading" className={h2}>{text('pathsTitle')}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col items-start rounded-3xl bg-charcoal p-7 text-white">
            <h3 className="font-display text-lg font-semibold">{text('pathTalentTitle')}</h3>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-neutral-300">
              {text('pathTalentText')}
            </p>
            <div className="mt-auto"><PillLink href="/stardom-hub/#apply" onNavigate={onNavigate}>{t(hub.form.button.en, hub.form.button.ar)}</PillLink></div>
          </div>
          <div className="flex flex-col items-start rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-7">
            <h3 className="font-display text-lg font-semibold text-charcoal">{text('pathMemberTitle')}</h3>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-neutral-600">
              {text('pathMemberText')}
            </p>
            <div className="mt-auto"><PillLink href="/join/" onNavigate={onNavigate} variant="dark">{t('Join as an Influencer', 'انضم كمؤثر')}</PillLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
