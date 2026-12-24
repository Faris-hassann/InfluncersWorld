import { useState, type FormEvent, type MouseEvent } from 'react';
import { ArrowRight, Globe2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { consultationTypes, joinRoles, noConsultation } from '../content/join';
import { api } from '../lib/api';
import { trackEvent } from '../lib/analytics';
import { useLanguage } from '../lib/language';

const topics = [
  { en: 'Articles and analysis', ar: 'المقالات والتحليلات' },
  { en: 'Podcasts and events', ar: 'البودكاست والفعاليات' },
  { en: 'Books and excerpts', ar: 'الكتب والمقتطفات' },
];

const purposes = [
  { en: 'Speaking invitation', ar: 'دعوة للتحدث' },
  { en: 'Media inquiry', ar: 'استفسار إعلامي' },
  { en: 'Communication consulting', ar: 'استشارات اتصال' },
  { en: 'Workshop or training', ar: 'ورشة عمل أو تدريب' },
  { en: 'Books and publishing', ar: 'الكتب والنشر' },
  { en: 'Other inquiry', ar: 'استفسار آخر' },
];

function InquiryForm({
  join = false,
  onNavigate,
}: {
  join?: boolean;
  onNavigate?: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const { isArabic, t, lh } = useLanguage();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (join && !data.get('acceptTerms')) {
      setError(
        t(
          'Please agree to the Terms & Conditions and Collaboration Agreement before joining.',
          'يرجى الموافقة على شروط وقواعد الانضمام ومقترح عقد التعاون قبل إرسال الطلب.'
        )
      );
      setState('error');
      return;
    }
    const read = (name: string) => String(data.get(name) ?? '').trim();
    const interests = data.getAll('interests').join(', ');
    const description = join
      ? 'Join Influencer Hub request' +
        `\nConsultation Type Requested: ${read('consultationType')}` +
        (interests ? '\nInterests: ' + interests : '') +
        '\nAccepted: Membership Terms & Conditions and Collaboration Agreement.'
      : `[Purpose: ${read('purpose')}]\n${read('message')}`;

    setState('sending');
    setError('');
    const payload = {
      firstName: read('firstName'),
      lastName: read('lastName'),
      phoneNumber: read('phoneNumber'),
      email: read('email'),
      description,
    };
    const result = join ? await api.submitJoinPlanet(payload) : await api.submitContact(payload);

    if (result.ok) {
      trackEvent('generate_lead', { form: join ? 'join_influencer_hub' : 'contact', purpose: join ? 'join' : read('purpose') });
      form.reset();
      setState('sent');
    } else {
      setError(
        result.message ||
          t('Your request could not be sent. Please try again.', 'تعذر إرسال طلبك. يرجى المحاولة مرة أخرى.')
      );
      setState('error');
    }
  };

  const inputClass = join
    ? 'w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400 outline-none focus:border-gold-light'
    : 'w-full rounded-xl border border-[#dfd7c5] bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-neutral-400 outline-none focus:border-gold';

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={join ? t('Join Influencer Hub', 'انضم إلى Influencer Hub') : t('Contact Influencer Planet', 'تواصل مع كوكب المؤثرين')}
      className={`rounded-3xl p-6 sm:p-8 ${
        join
          ? 'border border-white/15 bg-white/5 text-white backdrop-blur-md'
          : 'border border-[#eae4d7] bg-[#faf9f6] text-charcoal shadow-bento'
      }`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs font-bold">
          {t('First name', 'الاسم الأول')}
          <input
            name="firstName"
            autoComplete="given-name"
            placeholder={t('e.g. Sarah', 'مثال: سارة')}
            required
            maxLength={100}
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-xs font-bold">
          {t('Last name', 'اسم العائلة')}
          <input
            name="lastName"
            autoComplete="family-name"
            placeholder={t('e.g. Hassan', 'مثال: حسن')}
            required
            maxLength={100}
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-xs font-bold">
          {t('Email address', 'البريد الإلكتروني')}
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t('name@example.com', 'name@example.com')}
            required
            maxLength={254}
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-xs font-bold">
          {t('Phone number', 'رقم الهاتف')}
          <input
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            pattern={String.raw`[+0-9][0-9 .\(\)\-]{4,31}`}
            placeholder="+20 100 000 0000"
            required
            maxLength={32}
            className={inputClass}
          />
        </label>
      </div>

      {join && (
        <label className="mt-4 grid gap-1.5 text-xs font-bold">
          {t('Which type of consultation do you want?', 'ما نوعية الاستشارة التي تريدها؟')}
          <select name="consultationType" required defaultValue="" className={inputClass}>
            <option value="" disabled className="text-charcoal">{t('Please choose…', 'اختر…')}</option>
            {[...consultationTypes, noConsultation].map((option) => (
              <option key={option.en} value={option.en} className="text-charcoal">
                {t(option.en, option.ar)}
              </option>
            ))}
          </select>
        </label>
      )}

      {join ? (
        <fieldset className="mt-5">
          <legend className="text-xs font-bold text-gold-light">
            {t('What would you like to hear about?', 'ما الموضوعات التي تهمك؟')}
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {topics.map((topic) => (
              <label
                key={topic.en}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition-colors duration-300 hover:border-gold-light/50"
              >
                <input type="checkbox" name="interests" value={topic.en} className="accent-gold" />
                {t(topic.en, topic.ar)}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="mt-4 space-y-4">
          <label className="grid gap-1.5 text-xs font-bold">
            {t('Purpose of inquiry', 'غرض التواصل')}
            <select name="purpose" className={inputClass}>
              {purposes.map((purpose) => (
                <option key={purpose.en} value={purpose.en}>
                  {t(purpose.en, purpose.ar)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-xs font-bold">
            {t('Your message', 'رسالتك')}
            <textarea
              name="message"
              placeholder={t(
                'Share your event details, inquiry topic, or how we can collaborate…',
                'اكتب تفاصيل الفعالية أو موضوع الاستفسار أو كيفية التعاون…'
              )}
              required
              rows={4}
              maxLength={9700}
              className={inputClass}
            />
          </label>
        </div>
      )}

      {join && (
        <label className="mt-5 flex items-start gap-3 rounded-2xl border border-gold-light/25 bg-white/5 p-4 text-xs leading-relaxed text-neutral-200 cursor-pointer transition-colors hover:border-gold-light/50 hover:bg-white/10">
          <input
            type="checkbox"
            name="acceptTerms"
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-charcoal accent-[#e8b948] cursor-pointer"
          />
          <span className="flex-1">
            {isArabic ? (
              <>
                أقر بالاطلاع والموافقة على{' '}
                <a
                  href={lh('/terms/')}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate?.('/terms/', e);
                  }}
                  className="font-bold text-gold-light underline underline-offset-4 hover:text-white"
                >
                  شروط وقواعد الانضمام والاستخدام
                </a>{' '}
                و{' '}
                <a
                  href={lh('/collaboration-agreement/')}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate?.('/collaboration-agreement/', e);
                  }}
                  className="font-bold text-gold-light underline underline-offset-4 hover:text-white"
                >
                  مقترح عقد التعاون بين الإنفلونسر والوكالة الإعلانية
                </a>
                . <span className="text-gold-light font-bold">*</span>
              </>
            ) : (
              <>
                I agree to the{' '}
                <a
                  href={lh('/terms/')}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate?.('/terms/', e);
                  }}
                  className="font-bold text-gold-light underline underline-offset-4 hover:text-white"
                >
                  Terms &amp; Conditions of Membership and Use
                </a>{' '}
                and the{' '}
                <a
                  href={lh('/collaboration-agreement/')}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate?.('/collaboration-agreement/', e);
                  }}
                  className="font-bold text-gold-light underline underline-offset-4 hover:text-white"
                >
                  Collaboration Agreement
                </a>
                . <span className="text-gold-light font-bold">*</span>
              </>
            )}
          </span>
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold-light/80" aria-hidden="true" />
        </label>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === 'sending'}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold disabled:opacity-60 ${
            join ? 'bg-gold-metallic text-charcoal shadow-gold-glow' : 'bg-charcoal text-white hover:bg-neutral-800'
          }`}
        >
          {state === 'sending'
            ? t('Sending…', 'جارٍ الإرسال…')
            : join
              ? t('Join Influencer Hub', 'انضم إلى Influencer Hub')
              : t('Send inquiry', 'إرسال الاستفسار')}
          <ArrowRight size={14} />
        </button>

        <p
          role="status"
          className={`text-xs font-semibold ${
            state === 'sent'
              ? join
                ? 'text-emerald-300'
                : 'text-emerald-700'
              : state === 'error'
                ? join
                  ? 'text-rose-300'
                  : 'text-rose-700'
                : 'hidden'
          }`}
        >
          {state === 'sent'
            ? join
              ? t('Your request to join Influencer Hub has been received.', 'تم استلام طلب انضمامك إلى Influencer Hub بنجاح.')
              : t('Your inquiry has been received. Thank you.', 'تم استلام رسالتك بنجاح. شكراً لتواصلك.')
            : state === 'error'
              ? error
              : ''}
        </p>
      </div>
    </form>
  );
}

export function CommunitySections({
  onNavigate,
}: {
  onNavigate?: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [joinExpanded, setJoinExpanded] = useState(false);
  const { t, lh } = useLanguage();

  return (
    <>
      {/* JOIN INFLUENCER HUB (Marqo-style Dark Rounded CTA Banner) */}
      <section id="join" className="scroll-mt-24 bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-charcoal p-7 sm:p-12 lg:p-16 text-white shadow-2xl relative isolate">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gold/25 blur-3xl -z-10"
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-metallic text-charcoal">
                <Globe2 size={24} />
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-light">
                {t('Join Influencer Hub', 'انضم إلى Influencer Hub')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">
                {t(
                  'Calling All Influencer & Content Creators… Your Place Is Here!',
                  'إلى كل مؤثر وصانع محتوى.. مكانك هنا!'
                )}
              </h2>
              <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-300">
                <p>
                  {t(
                    'Are you an influencer or content creator? Do you have a story to tell, a message to share, or a community that follows and engages with your content? Influencer Planet is opening its doors to you!',
                    'هل أنت مؤثر؟ صانع محتوى؟ تمتلك فكرة، أو رسالة، أو مجتمعًا يتابعك ويتفاعل مع ما تقدمه؟ كوكب المؤثرين يفتح أبوابه أمامك!'
                  )}
                </p>
                {joinExpanded && (
                  <>
                    <p>
                      {t(
                        'Join the Influencer Planet community and become part of a platform dedicated to advancing the digital influence industry, empowering creative talent, and promoting professionalism, credibility, and responsibility.',
                        'انضم إلى مجتمع كوكب المؤثرين، وكن جزءًا من منصة تسعى إلى تطوير صناعة التأثير الرقمي، ودعم المواهب، وتعزيز الاحترافية والمصداقية والمسؤولية في عالم المؤثرين.'
                      )}
                    </p>
                    <p>
                      {t(
                        'Expand your knowledge, exchange experiences, explore content creation trends, discover collaboration and partnership opportunities, and share your vision—whether you are a macro, micro, or nano influencer, or just starting your journey.',
                        'هنا ستجد مساحة لاكتساب المعرفة، وتبادل الخبرات، والتعرف على أحدث اتجاهات صناعة المحتوى، واستكشاف فرص التعاون والشراكات—سواء كنت مؤثرًا كبيرًا أو متوسطًا أو صغيرًا، أو في بداية رحلتك.'
                      )}
                    </p>
                    <p className="font-semibold text-gold-light">
                      {t(
                        'Don’t just follow what is happening on Influencer Planet… Be one of the people shaping it! Influencer Planet… Your Influence Deserves a Place.',
                        'لا تكن مجرد متابع لما يحدث على كوكب المؤثرين.. كن أحد صُنّاعه! كوكب المؤثرين.. تأثيرك يستحق أن يكون له مكان.'
                      )}
                    </p>
                  </>
                )}
              </div>
              <button
                type="button"
                aria-expanded={joinExpanded}
                onClick={() => setJoinExpanded((prev) => !prev)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gold-light underline underline-offset-4 hover:text-white transition-colors"
              >
                {joinExpanded ? t('Show less', 'عرض أقل') : t('View more', 'عرض المزيد')}
              </button>
              <p className="mt-7 text-sm font-bold">{t('Not an influencer? You can also:', 'لست مؤثراً؟ يمكنك أيضاً:')}</p>
              <ul className="mt-3 space-y-2">
                {joinRoles.slice(1).map((role) => (
                  <li key={role.id}>
                    <a
                      href={lh(role.href)}
                      onClick={(e) => onNavigate?.(role.href, e)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light hover:text-white"
                    >
                      <ArrowRight size={14} className="shrink-0 rtl:rotate-180" />
                      {t(role.titleEn, role.titleAr)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <InquiryForm join onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US */}
      <section id="contact" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('Contact us', 'تواصل معنا')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              {t('Let’s Start a Conversation.', 'لنبدأ حواراً مثمراً.')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {t(
                'Get in touch for keynote speaking, media commentary, corporate communication consulting, training workshops, or book inquiries.',
                'تواصل معنا لدعوات التحدث الرئيسية، أو التصريحات الإعلامية، أو استشارات الاتصال المؤسسي، أو الورش التدريبية، أو الاستفسار عن الكتب.'
              )}
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#eae4d7] pt-6">
              <div className="flex items-start gap-3.5">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="text-sm font-bold text-charcoal">
                    {t('Media & Speaking', 'الإعلام والندوات')}
                  </dt>
                  <dd className="text-sm text-neutral-600">
                    <a href="mailto:contact@influencersplanet.com" className="hover:underline">
                      contact@influencersplanet.com
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="text-sm font-bold text-charcoal">
                    {t('General & Books', 'الاستفسارات العامة والكتب')}
                  </dt>
                  <dd className="text-sm text-neutral-600">
                    <a href="mailto:info@influencersplanet.com" className="hover:underline">
                      info@influencersplanet.com
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="text-sm font-bold text-charcoal">
                    {t('Based in Cairo', 'المقر في القاهرة')}
                  </dt>
                  <dd className="text-sm text-neutral-600">
                    {t('Available in Arabic and English', 'متاح باللغتين العربية والإنجليزية')}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
