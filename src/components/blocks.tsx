import type { ReactNode } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import { faqs } from '../content/faqs';
import { joinSteps } from '../content/join';
import type { Text } from '../content/text';
import { arabicDigits } from '../lib/editions';
import { useLanguage } from '../lib/language';

/** Numbered because it is a real sequence. */
export function Steps({ steps, stacked = false }: { steps: readonly { title: Text; text: Text }[]; stacked?: boolean }) {
  const { isArabic, tx } = useLanguage();
  return (
    <ol className={`grid ${stacked ? 'gap-6' : 'gap-5 md:grid-cols-3'}`}>
      {steps.map((step, index) => (
        <li key={step.title.en} className={`flex gap-4 ${stacked ? '' : 'card p-6'}`}>
          <span aria-hidden="true" className="bg-gold-metallic grid h-10 w-10 shrink-0 place-items-center rounded-full font-display font-bold text-ink">
            {isArabic ? arabicDigits(index + 1) : index + 1}
          </span>
          <div>
            <h3 className="pt-1.5 text-lg">{tx(step.title)}</h3>
            <p className="mt-1.5 text-ink-soft">{tx(step.text)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export const JoinSteps = ({ stacked }: { stacked?: boolean }) => <Steps steps={joinSteps} stacked={stacked} />;

export function CheckList({ items }: { items: readonly Text[] }) {
  const { tx } = useLanguage();
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.en} className="flex gap-3">
          <CheckCircle2 size={20} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
          <span>{tx(item)}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faq() {
  const { t } = useLanguage();
  return (
    <div className="mt-8 space-y-3">
      {faqs.map((faq) => (
        <details key={faq.qEn} className="group rounded-2xl border border-line bg-white px-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
            {t(faq.qEn, faq.qAr)}
            <Plus size={22} className="shrink-0 text-gold-ink transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-prose pb-5 text-ink-soft">{t(faq.aEn, faq.aAr)}</p>
        </details>
      ))}
    </div>
  );
}

/** Long reference text with a table of contents that stays in view on wide screens. */
export function DocumentLayout({ contents, children }: { contents: readonly { id: string; label: string }[]; children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="mx-auto grid w-full max-w-page gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[260px_1fr] lg:gap-20">
      <nav aria-label={t('On this page', 'محتويات الصفحة')} className="self-start lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
        <p className="font-display font-semibold">{t('On this page', 'محتويات الصفحة')}</p>
        <ul className="mt-3 border-s-2 border-line">
          {contents.map((entry) => (
            <li key={entry.id}>
              <a href={`#${entry.id}`} className="-ms-0.5 block border-s-2 border-transparent py-1.5 ps-4 text-[15px] leading-snug text-ink-soft hover:border-gold hover:text-ink">
                {entry.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0 max-w-[72ch] space-y-14 leading-[1.85]">{children}</div>
    </div>
  );
}
