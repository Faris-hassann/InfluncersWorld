import { Info } from 'lucide-react';
import type { Text } from '../content/hubs';
import type { Hub } from '../lib/hub-data';
import { useLanguage } from '../lib/language';
import { PillLink, type Navigate } from './PageParts';
import { CardSection } from './Programs';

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

/** The consultation cards, how a request works, and what is confirmed later. */
export function ConsultationSections({ hub, onNavigate }: { hub: Hub; onNavigate: Navigate }) {
  const { t } = useLanguage();
  const text = (key: string) => t(hub.texts[key].en, hub.texts[key].ar);
  return (
    <>
      <CardSection kind="consultations" title={text('servicesTitle')} onNavigate={onNavigate} />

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

      <CardSection kind="stories" title={text('storiesTitle')} onNavigate={onNavigate} />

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
