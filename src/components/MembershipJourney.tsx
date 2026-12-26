import { steps } from '../content/membership';
import { useLanguage } from '../lib/language';

/** What happens after an application is sent, from confirmation to fees. */
export function MembershipJourney({ className = '' }: { className?: string }) {
  const { isArabic, t } = useLanguage();
  return (
    <ol className={`grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {steps.map((step, idx) => (
        <li key={step.titleEn} className="border-t-2 border-gold pt-4">
          <p className="font-display text-sm font-bold text-gold-ink">
            {t(`Step ${idx + 1}`, `الخطوة ${(idx + 1).toLocaleString(isArabic ? 'ar-EG' : 'en')}`)}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-charcoal">{t(step.titleEn, step.titleAr)}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(step.textEn, step.textAr)}</p>
        </li>
      ))}
    </ol>
  );
}
