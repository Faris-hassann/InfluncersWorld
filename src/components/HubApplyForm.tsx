import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  consultationCategories,
  consultationFormats,
  consultationLanguages,
  hubForms,
  type HubId,
  type Text,
} from '../content/hubs';
import { trackEvent } from '../lib/analytics';
import { api } from '../lib/api';
import { useLanguage } from '../lib/language';

export const inputClass =
  'w-full rounded-xl border border-[#dfd7c5] bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-neutral-400 outline-none focus:border-gold';
const labelClass = 'grid content-start gap-1.5 text-xs font-bold text-charcoal';

function Choice({ legend, name, options, defaultValue }: { legend: string; name: string; options: readonly Text[]; defaultValue?: string }) {
  const { t } = useLanguage();
  return (
    <fieldset>
      <legend className="text-xs font-bold text-charcoal">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.en}
            className="cursor-pointer rounded-full border border-[#dfd7c5] bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:border-gold has-[:checked]:border-charcoal has-[:checked]:bg-charcoal has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-dark"
          >
            <input type="radio" name={name} value={option.en} defaultChecked={option.en === defaultValue} required className="sr-only" />
            {t(option.en, option.ar)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Application form at the end of every hub page. It only asks for a name, an
 * email and a phone number; the Consultation Hub adds the request details.
 */
export function HubApplyForm({
  hubId,
  category = '',
  onCategoryChange,
}: {
  hubId: HubId;
  category?: string;
  onCategoryChange?: (value: string) => void;
}) {
  const { isArabic, t, lh } = useLanguage();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const copy = hubForms[hubId];
  const consultation = hubId === 'consultation-hub';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    // Honeypot: people never see this field, so only bots fill it in.
    if (read('websiteUrl')) return setState('sent');

    setState('sending');
    const result = await api.submitJoinPlanet({
      firstName: read('firstName'),
      lastName: read('lastName'),
      email: read('email'),
      phoneNumber: read('phoneNumber'),
      source: copy.source,
      description: [
        `[${copy.source}] ${copy.titleEn}`,
        ...(consultation
          ? [
              `Consultation category: ${read('category')}`,
              `Preferred language: ${read('preferredLanguage')}`,
              `Preferred format: ${read('preferredFormat')}`,
            ]
          : []),
        `Website language: ${isArabic ? 'Arabic' : 'English'}`,
      ].join('\n'),
    });
    if (result.ok) {
      trackEvent('generate_lead', { form: hubId, ...(consultation ? { consultation: read('category') } : {}) });
      setState('sent');
    } else {
      setState('error');
    }
  };

  return (
    <section id="apply" aria-labelledby="apply-heading" className="scroll-mt-28 overflow-hidden rounded-[32px] border border-[#eae4d7] bg-[#faf9f6]">
      <div className="grid lg:grid-cols-12">
        <div className="bg-charcoal p-7 text-white sm:p-10 lg:col-span-5">
          <h2 id="apply-heading" className="font-display text-2xl font-semibold sm:text-3xl">{t(copy.titleEn, copy.titleAr)}</h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">{t(copy.introEn, copy.introAr)}</p>
        </div>

        <div className="p-6 sm:p-10 lg:col-span-7">
          {state === 'sent' ? (
            <div role="status">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal text-gold-light">
                <CheckCircle2 size={24} />
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">{t('We received your request', 'وصلنا طلبك')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {t('Thank you. Our team will review it and contact you by email or phone.', 'شكراً لك. سيراجع فريقنا الطلب ويتواصل معك عبر البريد الإلكتروني أو الهاتف.')}
              </p>
              <button type="button" onClick={() => setState('idle')} className="mt-5 text-xs font-bold text-gold-ink underline underline-offset-4">
                {t('Send another request', 'إرسال طلب آخر')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-labelledby="apply-heading" className="space-y-5">
              <div className="hidden" aria-hidden="true">
                <input type="text" name="websiteUrl" tabIndex={-1} autoComplete="off" />
              </div>

              {consultation && (
                <>
                  <label className={labelClass}>
                    {t('Consultation category', 'نوع الاستشارة')}
                    <select name="category" required value={category} onChange={(e) => onCategoryChange?.(e.target.value)} className={inputClass}>
                      <option value="" disabled>{t('Please choose…', 'اختر…')}</option>
                      {consultationCategories.map((item) => (
                        <option key={item.id} value={item.titleEn}>{t(item.titleEn, item.titleAr)}</option>
                      ))}
                    </select>
                  </label>
                  <Choice legend={t('Preferred language', 'اللغة المفضلة')} name="preferredLanguage" options={consultationLanguages} defaultValue={isArabic ? 'Arabic' : 'English'} />
                  <Choice legend={t('Preferred format', 'طريقة الاستشارة المفضلة')} name="preferredFormat" options={consultationFormats} defaultValue={consultationFormats[0].en} />
                </>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelClass}>
                  {t('First name', 'الاسم الأول')}
                  <input name="firstName" autoComplete="given-name" required maxLength={100} className={inputClass} />
                </label>
                <label className={labelClass}>
                  {t('Last name', 'اسم العائلة')}
                  <input name="lastName" autoComplete="family-name" required maxLength={100} className={inputClass} />
                </label>
                <label className={labelClass}>
                  {t('Email address', 'البريد الإلكتروني')}
                  <input name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} placeholder="name@example.com" className={`${inputClass} rtl:text-right`} />
                </label>
                <label className={labelClass}>
                  {t('Phone number', 'رقم الهاتف')}
                  <input
                    name="phoneNumber"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    required
                    pattern={String.raw`[+0-9][0-9 .\(\)\-]{4,31}`}
                    title={t('Digits only, with an optional + at the start', 'أرقام فقط، ويمكن أن تبدأ بعلامة +')}
                    maxLength={32}
                    placeholder="+20 100 000 0000"
                    className={`${inputClass} rtl:text-right`}
                  />
                </label>
              </div>

              <p className="text-xs leading-relaxed text-neutral-600">
                {t('We only use these details to answer your request. See the ', 'نستخدم هذه البيانات للرد على طلبك فقط. اطلع على ')}
                <a href={lh('/privacy-policy/')} target="_blank" rel="noopener" className="font-bold text-gold-ink underline underline-offset-4">
                  {t('Privacy Policy', 'سياسة الخصوصية')}
                </a>
                .
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-7 py-3.5 text-sm font-bold text-charcoal shadow-gold-glow disabled:opacity-60"
                >
                  {state === 'sending' ? t('Sending…', 'جارٍ الإرسال…') : t(copy.buttonEn, copy.buttonAr)}
                  <ArrowRight size={15} className="rtl:rotate-180" />
                </button>
                {state === 'error' && (
                  <p role="alert" className="text-xs font-semibold text-rose-700">
                    {t(
                      'We could not send your request. Check your details and try again, or email contact@influencersplanet.com.',
                      'تعذر إرسال طلبك. راجع بياناتك وحاول مرة أخرى، أو راسلنا على contact@influencersplanet.com.'
                    )}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
