import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileSpreadsheet,
  Globe2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import {
  consultationTypes,
  joinRoles,
  membershipGoals,
  influencerStages,
  readMembershipDraft,
  noConsultation,
  trainingOnly,
  type JoinField,
  type JoinRoleId,
} from '../content/join';
import { api } from '../lib/api';
import { trackEvent } from '../lib/analytics';
import { useLanguage } from '../lib/language';
import { MembershipJourney } from './MembershipJourney';
import { PageHero, type Navigate } from './PageParts';
import { CONSENT_FIELD, PrivacyConsent, consentRecord } from './PrivacyConsent';

const roleIcons: Record<JoinRoleId, LucideIcon> = {
  influencer: Sparkles,
  research: FileSpreadsheet,
  brand: Briefcase,
  instructor: GraduationCap,
};

/** Stored with the application; shown in the dashboard as "Applied through". */
const roleSources: Record<JoinRoleId, string> = {
  influencer: 'Influencer Membership',
  research: 'Research Contributor',
  brand: 'Brand or Institution',
  instructor: 'Instructor or Consultant',
};

const inputClass =
  'w-full rounded-xl border border-[#dfd7c5] bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-neutral-400 outline-none focus:border-gold';
const labelClass = 'grid content-start gap-1.5 text-xs font-bold text-charcoal';
const headingClass = 'font-display text-xl font-semibold text-charcoal';

function FieldInput({ field }: { field: JoinField }) {
  const { t } = useLanguage();
  const placeholder = field.placeholderEn ? t(field.placeholderEn, field.placeholderAr ?? field.placeholderEn) : undefined;
  const shared = { name: field.name, required: field.required, className: field.type === 'url' ? `${inputClass} rtl:text-right` : inputClass };
  return (
    <label className={`${labelClass} ${field.wide ? 'sm:col-span-2' : ''}`}>
      {t(field.en, field.ar) + (field.required ? ' *' : '')}
      {field.type === 'select' ? (
        <select {...shared} defaultValue="">
          <option value="" disabled>{t('Please choose…', 'اختر…')}</option>
          {field.options?.map((option) => (
            <option key={option.en} value={option.en}>{t(option.en, option.ar)}</option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea {...shared} rows={field.required ? 4 : 2} maxLength={field.maxLength} placeholder={placeholder} />
      ) : (
        <input {...shared} type={field.type ?? 'text'} dir={field.type === 'url' ? 'ltr' : undefined} maxLength={field.maxLength} placeholder={placeholder} />
      )}
    </label>
  );
}

/** Legal links open in a new tab so a half-filled application is never lost. */
function LegalLink({ href, children }: { href: string; children: string }) {
  const { lh } = useLanguage();
  return (
    <a href={lh(href)} target="_blank" rel="noopener" className="font-bold text-gold-ink underline underline-offset-4">
      {children}
    </a>
  );
}

export function JoinPage({ roleId, onNavigate }: { roleId: JoinRoleId; onNavigate: Navigate }) {
  const { isArabic, t, lh } = useLanguage();
  const role = joinRoles.find((item) => item.id === roleId)!;
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  // Answers from the short home page form. Read after mount because the page is prerendered.
  const [draft, setDraft] = useState<ReturnType<typeof readMembershipDraft>>(null);
  useEffect(() => setDraft(readMembershipDraft(roleId)), [roleId]);

  const isInfluencer = roleId === 'influencer';
  const isInstructor = roleId === 'instructor';
  // Research applications ask about the research instead of a consultation.
  const asksConsultation = !isInfluencer && roleId !== 'research';
  const noneOption = isInstructor ? trainingOnly : noConsultation;

  let step = 0;
  const numbered = (en: string, ar: string) => {
    step += 1;
    return t(`${step}. ${en}`, `${step.toLocaleString('ar-EG')}. ${ar}`);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot spam protection
    if (String(data.get('websiteUrl') ?? '').trim()) {
      setState('sent');
      return;
    }

    if (!data.get(CONSENT_FIELD)) {
      setError(t('Please tick the privacy consent box to submit your application.', 'يرجى الموافقة على سياسة الخصوصية ومعالجة البيانات لإرسال طلبك.'));
      setState('error');
      return;
    }

    if (!isInfluencer && (!data.get('acceptTerms') || !data.get('acceptCodeOfConduct'))) {
      setError(
        t(
          'Please accept both the Membership Terms & Conditions and the Code of Conduct to submit your application.',
          'يرجى الموافقة على شروط وأحكام العضوية وميثاق الشرف المهني والأخلاقي قبل إرسال الطلب.'
        )
      );
      setState('error');
      return;
    }

    const read = (name: string) => String(data.get(name) ?? '').trim();
    const line = (label: string, value: string) => (value ? `${label}: ${value}` : '');
    const lines = [
      role.tag,
      line('Membership Goal', draft?.goal ?? ''),
      line('Current Stage', draft?.stage ?? ''),
      ...role.fields.map((field) => line(field.summary, read(field.name))),
      line(isInstructor ? 'Consultation Type Offered' : 'Consultation Type Requested', read('consultationType')),
      line('Consultation Details', read('consultationDetails')),
      `Accepted: Membership Terms & Conditions, Code of Conduct${role.needsCollaborationAgreement ? ', and Collaboration Agreement' : ''}.`,
      consentRecord(),
    ].filter(Boolean);

    setState('sending');
    setError('');

    const result = await api.submitJoinPlanet({
      source: roleSources[roleId],
      firstName: read('firstName'),
      lastName: read('lastName'),
      email: read('email'),
      phoneNumber: read('phoneNumber'),
      description: lines.join('\n'),
    });

    if (result.ok) {
      trackEvent('generate_lead', {
        form: role.analyticsForm,
        ...(!asksConsultation ? {} : { consultation: read('consultationType') }),
      });
      form.reset();
      setState('sent');
    } else {
      setError(
        (!isArabic && result.message) ||
          t(
            'Your application could not be submitted. Please check your details and try again.',
            'تعذر إرسال طلبك. يرجى مراجعة البيانات والمحاولة مرة أخرى.'
          )
      );
      setState('error');
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        icon={Globe2}
        badge={role.headlineEn ? t(role.titleEn, role.titleAr) : t('Membership · Join Influencer Planet', 'العضوية · انضم إلى كوكب المؤثرين')}
        title={t(role.headlineEn ?? role.titleEn, role.headlineAr ?? role.titleAr)}
        intro={t(role.introEn, role.introAr)}
      />

      {/* Membership type */}
      <nav
        id="membership-type"
        aria-label={t('Membership type', 'نوع العضوية')}
        className="mx-auto max-w-[1240px] px-4 pt-10 sm:px-6"
      >
        <h2 className="text-center font-display text-2xl font-semibold text-charcoal">
          {t('How would you like to join?', 'كيف تود الانضمام؟')}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {joinRoles.map((item) => {
            const Icon = roleIcons[item.id];
            const active = item.id === roleId;
            const href = `${item.href}#membership-type`;
            return (
              <li key={item.id}>
                <a
                  href={lh(href)}
                  onClick={(e) => onNavigate(href, e)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-full flex-col rounded-2xl border p-5 transition-colors duration-300 ${
                    active
                      ? 'border-charcoal bg-charcoal text-white'
                      : 'border-[#e5decb] bg-[#faf9f6] text-charcoal hover:border-gold hover:bg-white'
                  }`}
                >
                  <Icon size={20} className={active ? 'text-gold-light' : 'text-gold-dark'} />
                  <span className="mt-3 font-display text-base font-semibold leading-snug">{t(item.titleEn, item.titleAr)}</span>
                  <span className={`mt-1 text-xs ${active ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {t(item.shortEn, item.shortAr)}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-[#eae4d7] bg-charcoal shadow-bento">
              <img src={role.image} alt={t(role.imageAltEn, role.imageAltAr)} className="h-auto w-full" />
              <div className="p-6 text-white">
                <h2 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
                  <Sparkles size={13} />
                  {t('Why Join Influencer Planet?', 'لماذا تنضم إلى كوكب المؤثرين؟')}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
                  {role.benefits.map((benefit) => (
                    <li key={benefit.en} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold-light" />
                      <span>{t(benefit.en, benefit.ar)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
              <h2 className="font-display text-base font-semibold text-charcoal">{t('Application Checklist', 'متطلبات التقديم')}</h2>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-xs leading-relaxed text-neutral-600">
                {role.checklist.map((item) => (
                  <li key={item.en}>{t(item.en, item.ar)}</li>
                ))}
                <li>{t('Your consent to the Privacy Policy.', 'الموافقة على سياسة الخصوصية.')}</li>
                <li>{t('Agreement to the Membership Terms & Conditions and Code of Conduct.', 'الموافقة على شروط وأحكام العضوية وميثاق الشرف.')}</li>
              </ol>
            </div>
          </div>

          <div className="lg:col-span-8">
            {state === 'sent' ? (
              <div role="status" className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-charcoal shadow-bento sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                  <CheckCircle2 size={24} />
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  {t('Application Received Successfully!', 'تم استلام طلب انضمامك بنجاح!')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  {t(
                    'Thank you for applying to join Influencer Planet. Our team will review your application and contact you via email within 3–5 business days. After the review we will email you the decision, whether or not you are approved.',
                    'شكراً لتقديمك للانضمام إلى كوكب المؤثرين. سيقوم فريقنا بمراجعة طلبك والتواصل معك عبر البريد الإلكتروني خلال ٣ إلى ٥ أيام عمل. وبعد المراجعة سنخطرك بالقرار عبر البريد الإلكتروني سواء بالقبول أو عدم القبول.'
                  )}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setState('idle')}
                    className="rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
                  >
                    {t('Submit another application', 'تقديم طلب آخر')}
                  </button>
                  <a
                    href={lh('/knowledge-hub/')}
                    onClick={(e) => onNavigate('/knowledge-hub/', e)}
                    className="rounded-full border border-[#dfd7c5] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-[#faf8f3]"
                  >
                    {t('Explore Knowledge Hub', 'تصفح مركز المعرفة')}
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-label={t(`${role.titleEn} — application form`, `${role.titleAr} — استمارة التقديم`)}
                className="space-y-6 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento sm:p-9"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input type="text" name="websiteUrl" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {draft && (
                  <div className="rounded-2xl border border-gold/40 bg-[#faf6eb] p-4 text-sm leading-relaxed text-charcoal">
                    <p className="font-bold">{t('Your answers so far', 'إجاباتك حتى الآن')}</p>
                    <p className="mt-1">
                      {[membershipGoals.find((item) => item.en === draft.goal), influencerStages.find((item) => item.en === draft.stage)]
                        .filter((item) => item !== undefined)
                        .map((item) => t(item.en, item.ar))
                        .join(t(', ', '، '))}
                    </p>
                    <a href={lh('/#join')} onClick={(e) => onNavigate('/#join', e)} className="mt-1 inline-block font-bold text-gold-ink underline underline-offset-4">
                      {t('Change', 'تغيير')}
                    </a>
                  </div>
                )}

                <div>
                  <h2 className={headingClass}>{isInfluencer ? t('Your Contact Details', 'بيانات التواصل') : numbered('Personal & Contact Details', 'البيانات الشخصية وبيانات التواصل')}</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className={labelClass}>
                      {t('First name *', 'الاسم الأول *')}
                      <input name="firstName" autoComplete="given-name" required maxLength={100} placeholder={t('e.g. Sarah', 'مثال: سارة')} className={inputClass} />
                    </label>
                    <label className={labelClass}>
                      {t('Last name *', 'اسم العائلة *')}
                      <input name="lastName" autoComplete="family-name" required maxLength={100} placeholder={t('e.g. Hassan', 'مثال: حسن')} className={inputClass} />
                    </label>
                    <label className={labelClass}>
                      {t('Email address *', 'البريد الإلكتروني *')}
                      <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="name@example.com" className={inputClass} />
                    </label>
                    <label className={labelClass}>
                      {t('Phone / WhatsApp number *', 'رقم الهاتف / واتساب *')}
                      <input
                        name="phoneNumber"
                        type="tel"
                        autoComplete="tel"
                        required
                        pattern={String.raw`[+0-9][0-9 .\(\)\-]{4,31}`}
                        maxLength={32}
                        placeholder="+20 100 000 0000"
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>

                {!isInfluencer && (
                <>
                <div className="border-t border-[#eae4d7] pt-6">
                  <h2 className={headingClass}>{numbered(role.sectionEn, role.sectionAr)}</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {role.fields.map((field) => (
                      <FieldInput key={field.name} field={field} />
                    ))}
                  </div>
                </div>

                {asksConsultation && (
                <div id="consultation" className="border-t border-[#eae4d7] pt-6">
                  <h2 className={headingClass}>{numbered('Type of Consultation', 'نوعية الاستشارة')}</h2>
                  <div className="mt-4 grid gap-4">
                    <label className={labelClass}>
                      {isInstructor
                        ? t('Which type of consultation can you offer? *', 'ما نوعية الاستشارة التي يمكنك تقديمها؟ *')
                        : t('Which type of consultation do you want? *', 'ما نوعية الاستشارة التي تريدها؟ *')}
                      <select name="consultationType" required defaultValue="" className={inputClass}>
                        <option value="" disabled>{t('Please choose…', 'اختر…')}</option>
                        {[...consultationTypes, noneOption].map((option) => (
                          <option key={option.en} value={option.en}>{t(option.en, option.ar)}</option>
                        ))}
                      </select>
                    </label>
                    <label className={labelClass}>
                      {t('Consultation details (optional)', 'تفاصيل الاستشارة (اختياري)')}
                      <textarea
                        name="consultationDetails"
                        rows={2}
                        maxLength={1500}
                        placeholder={t('Tell us briefly what the consultation should cover…', 'اكتب باختصار ما يجب أن تتناوله الاستشارة…')}
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>
                )}

                <div className="space-y-3 border-t border-[#eae4d7] pt-6">
                  <h2 className={headingClass}>{numbered('Membership Terms & Conditions', 'شروط وأحكام العضوية')}</h2>
                  <ul className="list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-neutral-700">
                    <li>{t('The information in your application must be accurate, complete, and up to date.', 'يجب أن تكون بيانات الطلب صحيحة وكاملة ومحدثة.')}</li>
                    <li>{t('Applications are reviewed before membership is approved.', 'تخضع الطلبات للمراجعة قبل الموافقة على العضوية.')}</li>
                    <li>{t('Members must follow the Professional and Ethical Code of Conduct.', 'يلتزم الأعضاء بميثاق السلوك المهني والأخلاقي للمنصة.')}</li>
                  </ul>
                  <p className="text-sm"><LegalLink href="/terms/">{t('Read the full Terms & Conditions', 'اقرأ الشروط والأحكام كاملة')}</LegalLink></p>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e5decb] bg-white p-4 text-xs leading-relaxed text-neutral-700">
                    <input type="checkbox" name="acceptTerms" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#d49a2a]" />
                    <span className="flex-1">
                      {t('I have read and agree to the ', 'أقر بالاطلاع والموافقة على ')}
                      <LegalLink href="/terms/">{t('Membership Terms & Conditions', 'شروط وأحكام العضوية')}</LegalLink>
                      {role.needsCollaborationAgreement && (
                        <>
                          {isArabic ? ' و' : ' and the '}
                          <LegalLink href="/collaboration-agreement/">{t('Collaboration Agreement', 'مقترح عقد التعاون')}</LegalLink>
                        </>
                      )}
                      . *
                    </span>
                    <ShieldCheck size={16} className="shrink-0 text-gold-dark" aria-hidden="true" />
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e5decb] bg-white p-4 text-xs leading-relaxed text-neutral-700">
                    <input type="checkbox" name="acceptCodeOfConduct" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#d49a2a]" />
                    <span className="flex-1">
                      {t('I pledge to uphold the ', 'أتعهد بالالتزام بـ ')}
                      <LegalLink href="/code-of-conduct/">
                        {t('Influencer Planet Code of Conduct', 'ميثاق الشرف المهني والأخلاقي لكوكب المؤثرين')}
                      </LegalLink>
                      . *
                    </span>
                  </label>
                </div>

                </>
                )}

                {isInfluencer && (
                  <p className="text-sm leading-relaxed text-neutral-600">
                    {t('By submitting, you confirm that you are 18 or older (or applying through a parent or guardian) and agree to the ', 'بإرسال الطلب، تؤكد أن عمرك ١٨ عاماً أو أكثر (أو أنك تقدم من خلال ولي الأمر) وتوافق على ')}
                    <LegalLink href="/terms/">{t('Terms & Conditions', 'الشروط والأحكام')}</LegalLink>
                    {t(', the ', ' و')}
                    <LegalLink href="/collaboration-agreement/">{t('Collaboration Agreement', 'مقترح عقد التعاون')}</LegalLink>
                    {t(' and the ', ' و')}
                    <LegalLink href="/code-of-conduct/">{t('Code of Conduct', 'ميثاق الشرف')}</LegalLink>.
                  </p>
                )}

                <PrivacyConsent />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-7 py-3.5 text-sm font-bold text-charcoal shadow-gold-glow disabled:opacity-60"
                  >
                    {state === 'sending' ? t('Submitting application…', 'جارٍ إرسال الطلب…') : t('Submit Application', 'إرسال طلب الانضمام')}
                    <ArrowRight size={15} className="rtl:rotate-180" />
                  </button>
                  {state === 'error' && (
                    <p role="alert" className="text-xs font-semibold text-rose-700">{error}</p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section id="after-you-apply" aria-labelledby="after-you-apply-heading" className="scroll-mt-28 border-t border-[#eae4d7] bg-[#faf9f6] py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <h2 id="after-you-apply-heading" className="font-display text-2xl font-semibold text-charcoal sm:text-4xl">
            {t('What Happens After You Apply', 'ماذا يحدث بعد تقديم الطلب؟')}
          </h2>
          <MembershipJourney className="mt-8" />
        </div>
      </section>
    </div>
  );
}
