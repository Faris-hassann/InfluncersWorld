import { useState, type FormEvent, type ReactNode } from 'react';
import type { Text } from '../content/text';
import { trackEvent } from '../lib/analytics';
import { api } from '../lib/api';
import { useLanguage } from '../lib/language';
import { buttonClass } from './ui';

export const PHONE_PATTERN = String.raw`[+0-9][0-9 .\(\)\-]{4,31}`;

const BRAND_PURPOSE = 'Brand campaign or partnership';
const purposes: readonly Text[] = [
  { en: 'Speaking invitation', ar: 'دعوة للتحدث' },
  { en: 'Media inquiry', ar: 'استفسار إعلامي' },
  { en: BRAND_PURPOSE, ar: 'حملة أو شراكة مع علامة تجارية' },
  { en: 'Consulting', ar: 'استشارات' },
  { en: 'Workshop or training', ar: 'ورشة عمل أو تدريب' },
  { en: 'Books and publishing', ar: 'الكتب والنشر' },
  { en: 'Something else', ar: 'موضوع آخر' },
];

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-ink-soft">{hint}</span>}
    </label>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="hidden">
      <input type="text" name="websiteUrl" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export type SendState = 'idle' | 'sending' | 'sent' | 'error';

/** Email, brand and general inquiries. `brand` asks for the organisation instead of a topic. */
export function ContactForm({ brand = false }: { brand?: boolean }) {
  const { t, tx } = useLanguage();
  const [state, setState] = useState<SendState>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    if (read('websiteUrl')) return setState('sent');

    const purpose = brand ? BRAND_PURPOSE : read('purpose');
    setState('sending');
    const result = await api.submitContact({
      firstName: read('firstName'),
      lastName: read('lastName'),
      email: read('email'),
      phoneNumber: read('phoneNumber'),
      description: [`[Purpose: ${purpose}]`, brand && `Organization: ${read('organization')}`, read('message')].filter(Boolean).join('\n'),
    });
    if (result.ok) {
      trackEvent('generate_lead', { form: brand ? 'for_brands_inquiry' : 'contact', purpose });
      form.reset();
    }
    setState(result.ok ? 'sent' : 'error');
  };

  if (state === 'sent') {
    return (
      <div role="status" className="card !bg-gold-pale p-8">
        <h2 className="title-md">{t('Message sent', 'تم إرسال رسالتك')}</h2>
        <p className="mt-3">{t('Our team will read it and get back to you.', 'سيقرأها فريقنا ويتواصل معك.')}</p>
        <button type="button" onClick={() => setState('idle')} className="text-link mt-5">
          {t('Send another message', 'إرسال رسالة أخرى')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card grid gap-6 !bg-mist p-6 sm:grid-cols-2 sm:p-9">
      <Honeypot />
      <Field label={t('First name', 'الاسم الأول')}>
        <input name="firstName" autoComplete="given-name" required maxLength={100} className="field" />
      </Field>
      <Field label={t('Last name', 'اسم العائلة')}>
        <input name="lastName" autoComplete="family-name" required maxLength={100} className="field" />
      </Field>
      <Field label={t('Email', 'البريد الإلكتروني')}>
        <input name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} className="field rtl:text-end" />
      </Field>
      <Field label={t('Phone number', 'رقم الهاتف')}>
        <input name="phoneNumber" type="tel" dir="ltr" autoComplete="tel" required pattern={PHONE_PATTERN} maxLength={32} placeholder="+20 100 000 0000" className="field rtl:text-end" />
      </Field>
      <div className="sm:col-span-2">
        {brand ? (
          <Field label={t('Organisation', 'اسم المؤسسة')}>
            <input name="organization" autoComplete="organization" required maxLength={150} className="field" />
          </Field>
        ) : (
          <Field label={t('What is it about?', 'ما موضوع رسالتك؟')}>
            <select name="purpose" required defaultValue="" className="field">
              <option value="" disabled>
                {t('Choose a topic', 'اختر موضوعًا')}
              </option>
              {purposes.map((purpose) => (
                <option key={purpose.en} value={purpose.en}>
                  {tx(purpose)}
                </option>
              ))}
            </select>
          </Field>
        )}
      </div>
      <div className="sm:col-span-2">
        <Field
          label={brand ? t('What do you want to achieve?', 'ما الذي تريد تحقيقه؟') : t('Your message', 'رسالتك')}
          hint={brand ? t('Your goal, audience, timing and budget, if you know them.', 'الهدف والجمهور والتوقيت والميزانية، إن كانت محددة.') : undefined}
        >
          <textarea name="message" required rows={5} maxLength={9000} className="field" />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'sending'} className={buttonClass()}>
          {state === 'sending' ? t('Sending…', 'جارٍ الإرسال…') : t('Send message', 'أرسل الرسالة')}
        </button>
        {state === 'error' && <SendError />}
      </div>
    </form>
  );
}

export function SendError() {
  const { t } = useLanguage();
  return (
    <p role="alert" className="mt-4 rounded-xl border-2 border-[#b3261e] p-4">
      {t('It was not sent. Check your connection and try again, or email ', 'لم يتم الإرسال. تحقق من اتصالك وحاول مرة أخرى، أو راسلنا على ')}
      <a href="mailto:info@influencersplanet.com" className="text-link">
        info@influencersplanet.com
      </a>
    </p>
  );
}
