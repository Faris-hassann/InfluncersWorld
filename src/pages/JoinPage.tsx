import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckList, JoinSteps } from '../components/blocks';
import { Field, Honeypot, PHONE_PATTERN, SendError, type SendState } from '../components/ContactForm';
import { SocialLinks } from '../components/Footer';
import { Container, PageHeader, buttonClass } from '../components/ui';
import { joinRoles, type JoinRole } from '../content/join';
import { trackEvent } from '../lib/analytics';
import { api } from '../lib/api';
import { useLanguage } from '../lib/language';
import { Link, useNavigate } from '../lib/navigation';

/** One short form for all four roles. Changing role changes the URL but keeps what was typed. */
export function JoinPage({ role }: { role: JoinRole }) {
  const { t, tx } = useLanguage();
  return (
    <>
      <PageHeader title={tx(role.title)} intro={tx(role.intro)} />
      <Container className="grid items-start gap-8 pb-24 pt-10 lg:grid-cols-[1.9fr_1fr] lg:gap-10">
        <JoinForm role={role} />
        <aside className="space-y-6">
          <div className="on-dark overflow-hidden rounded-3xl bg-ink text-white">
            <img src={role.image} alt={tx(role.alt)} className="aspect-[3/2] w-full object-cover" />
            <div className="p-7">
              <h2 className="mb-5 text-xl text-gold-light">{t('What you get', 'ماذا ستحصل عليه')}</h2>
              <CheckList items={role.benefits} />
            </div>
          </div>
          <div className="card !bg-mist p-7">
            <h2 className="mb-5 text-xl">{t('What happens next', 'ماذا يحدث بعد ذلك')}</h2>
            <JoinSteps stacked />
          </div>
        </aside>
      </Container>
    </>
  );
}

function JoinForm({ role }: { role: JoinRole }) {
  const { t, tx } = useLanguage();
  const navigate = useNavigate();
  const [state, setState] = useState<SendState>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    if (read('websiteUrl')) return setState('sent');

    setState('sending');
    const result = await api.submitJoinPlanet({
      firstName: read('firstName'),
      lastName: read('lastName'),
      email: read('email'),
      phoneNumber: read('phoneNumber'),
      description: [
        role.tag,
        `Link: ${read('link') || 'not provided'}`,
        `Contact by: WhatsApp (${read('phoneNumber')})`,
        `Accepted: Terms, Code of Conduct, Privacy Policy${role.needsCollaborationAgreement ? ', Collaboration Agreement' : ''}${role.id === 'influencer' ? ', 18+ or applying through a guardian' : ''}`,
      ].join('\n'),
    });
    if (result.ok) trackEvent('generate_lead', { form: role.analyticsForm });
    setState(result.ok ? 'sent' : 'error');
  };

  if (state === 'sent') return <Received />;

  const legal = (href: string, label: string) => (
    <Link href={href} target="_blank" className="text-link">
      {label}
    </Link>
  );

  return (
    <form onSubmit={submit} className="card grid gap-6 !bg-mist p-6 sm:grid-cols-2 sm:p-10">
      <Honeypot />
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 font-semibold">{t('I am joining as', 'أنضم بصفتي')}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {joinRoles.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#cfc5ae] bg-white px-4 py-3.5 font-semibold transition-colors duration-300 hover:border-gold has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold"
            >
              <input
                type="radio"
                name="role"
                value={option.id}
                checked={option.id === role.id}
                onChange={() => navigate(option.href, undefined, { keepScroll: true })}
                className="h-5 w-5 accent-gold outline-none"
              />
              {tx(option.name)}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label={t('First name', 'الاسم الأول')}>
        <input name="firstName" autoComplete="given-name" required maxLength={100} className="field" />
      </Field>
      <Field label={t('Last name', 'اسم العائلة')}>
        <input name="lastName" autoComplete="family-name" required maxLength={100} className="field" />
      </Field>
      <Field label={t('Email', 'البريد الإلكتروني')}>
        <input name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} className="field rtl:text-end" />
      </Field>
      <Field label={t('WhatsApp number', 'رقم واتساب')} hint={t('Include the country code. We will message you here.', 'اكتب رمز الدولة. سنراسلك على هذا الرقم.')}>
        <input name="phoneNumber" type="tel" dir="ltr" autoComplete="tel" required pattern={PHONE_PATTERN} maxLength={32} placeholder="+20 100 000 0000" className="field rtl:text-end" />
      </Field>
      <div className="sm:col-span-2">
        <Field label={tx(role.link.label)} hint={tx(role.link.hint)}>
          <input
            key={role.id}
            name="link"
            inputMode="url"
            autoCapitalize="none"
            dir="ltr"
            required={role.link.required}
            maxLength={500}
            placeholder={role.link.placeholder}
            className="field rtl:text-end"
          />
        </Field>
      </div>
      <label className="flex gap-3 sm:col-span-2">
        <input type="checkbox" name="accepted" required className="mt-1 h-5 w-5 shrink-0 accent-gold-ink" />
        <span>
          {t('I accept the ', 'أوافق على ')}
          {legal('/terms/', t('terms', 'الشروط والأحكام'))}
          {t(', the ', ' و')}
          {legal('/code-of-conduct/', t('code of conduct', 'ميثاق الشرف'))}
          {role.needsCollaborationAgreement && (
            <>
              {t(', the ', ' و')}
              {legal('/collaboration-agreement/', t('collaboration agreement', 'عقد التعاون'))}
            </>
          )}
          {t(' and the ', ' و')}
          {legal('/privacy-policy/', t('privacy policy', 'سياسة الخصوصية'))}
          {role.id === 'influencer'
            ? t('. I am 18 or older, or a parent or guardian is applying for me.', '، وعمري ١٨ عامًا أو أكثر، أو يتقدم ولي أمري نيابةً عني.')
            : t('.', '.')}
        </span>
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'sending'} className={`${buttonClass()} w-full sm:w-auto sm:px-10`}>
          {state === 'sending' ? t('Sending…', 'جارٍ الإرسال…') : t('Send my application', 'أرسل طلبي')}
        </button>
        {state === 'error' && <SendError />}
      </div>
    </form>
  );
}

function Received() {
  const { t } = useLanguage();
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: 'center' });
  }, []);
  return (
    <div ref={panel} tabIndex={-1} role="status" className="rounded-3xl border border-line bg-gold-pale p-8 outline-none sm:p-10">
      <h2 className="title-md">{t('We have your application', 'وصلنا طلبك')}</h2>
      <p className="mt-4 text-lg">
        {t(
          'Our team will read it and message you on WhatsApp about the next step.',
          'سيقرأه فريقنا ويراسلك على واتساب بالخطوة التالية.'
        )}
      </p>
      <p className="mt-6">
        {t('Until then, read ', 'وحتى ذلك الحين، اقرأ ')}
        <Link href="/articles/" className="text-link">
          {t('the latest articles', 'أحدث المقالات')}
        </Link>
        {t(' or follow us:', ' أو تابعنا:')}
      </p>
      <div className="mt-2">
        <SocialLinks owner="platform" />
      </div>
    </div>
  );
}
