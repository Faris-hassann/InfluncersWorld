import { applicationPrivacy } from '../content/privacy';
import { useLanguage } from '../lib/language';

export const CONSENT_FIELD = 'acceptPrivacy';

/** Stored with the application as a record of what the applicant agreed to. */
export const consentRecord = () =>
  `Privacy: read and accepted the Privacy Policy and consented to personal data processing (${new Date().toISOString().slice(0, 10)}).`;

/** Required and never pre-ticked. The link opens in a new tab so a half-filled form is kept. */
export function PrivacyConsent() {
  const { t, lh } = useLanguage();
  return (
    <div className="space-y-3">
      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e5decb] bg-white p-4 text-sm leading-relaxed text-neutral-700">
        <input type="checkbox" name={CONSENT_FIELD} value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-[#9e6b14]" />
        <span>
          {t('I have read and accept the ', 'قرأت ')}
          <a href={lh('/privacy-policy/')} target="_blank" rel="noopener" className="font-bold text-gold-ink underline underline-offset-4">
            {t('Privacy Policy', 'سياسة الخصوصية')}
          </a>
          {t(', and I consent to the processing of my personal data to review and manage my application. *', ' وأوافق عليها، وأوافق على معالجة بياناتي الشخصية لمراجعة طلبي وإدارته. *')}
        </span>
      </label>
      <details className="rounded-2xl border border-[#e5decb] bg-white px-4 py-3 text-sm text-neutral-700">
        <summary className="cursor-pointer font-bold text-charcoal">
          {t('Who sees your data, how videos are used and how long we keep it', 'من يطّلع على بياناتك وكيف تُستخدم الفيديوهات ومدة الاحتفاظ بها')}
        </summary>
        <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed">
          {Object.values(applicationPrivacy).map((item) => <li key={item.en}>{t(item.en, item.ar)}</li>)}
        </ul>
      </details>
    </div>
  );
}
