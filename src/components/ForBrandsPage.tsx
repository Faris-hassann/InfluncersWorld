import { useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Handshake,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { api } from '../lib/api';
import { trackEvent } from '../lib/analytics';
import { useLanguage } from '../lib/language';

const campaignObjectives = [
  { en: 'Brand Awareness & Reach', ar: 'تعزيز الوعي بالعلامة التجارية والانتشار' },
  { en: 'Product or Service Launch', ar: 'إطلاق منتج أو خدمة جديدة' },
  { en: 'Influencer Selection & Ethical Campaign Strategy', ar: 'اختيار المؤثرين واستراتيجية حملات أخلاقية' },
  { en: 'Corporate Communications & Media Training Workshop', ar: 'ورشة تدريب للاتصال المؤسسي والإعلام' },
  { en: 'Thought Leadership & Research Partnership', ar: 'شراكة بحثية أو قيادة فكرية' },
  { en: 'Event Sponsorship / Keynote Speaking', ar: 'رعاية فعالية أو دعوة للتحدث' },
  { en: 'Long-Term Brand Ambassador Program', ar: 'برنامج سفراء العلامة التجارية طويل المدى' },
];

const sectors = [
  { en: 'Banking, Finance & Fintech', ar: 'البنوك والتمويل والتكنولوجيا المالية' },
  { en: 'Technology, Telecom & AI', ar: 'التكنولوجيا والاتصالات والذكاء الاصطناعي' },
  { en: 'FMCG, Retail & E-Commerce', ar: 'السلع الاستهلاكية والتجزئة والتجارة الإلكترونية' },
  { en: 'Healthcare, Wellness & Pharma', ar: 'الرعاية الصحية والعافية والأدوية' },
  { en: 'Real Estate & Hospitality', ar: 'العقارات والضيافة' },
  { en: 'Education & Academic Institutions', ar: 'التعليم والمؤسسات الأكاديمية' },
  { en: 'Media, PR & Advertising Agency', ar: 'الإعلام والعلاقات العامة ووكالات الإعلان' },
  { en: 'Government, NGO & Social Impact', ar: 'القطاع الحكومي والمنظمات والأثر الاجتماعي' },
  { en: 'Other Sector', ar: 'قطاع آخر' },
];

const budgetRanges = [
  { en: 'Under $5,000', ar: 'أقل من 5,000 دولار' },
  { en: '$5,000 – $15,000', ar: '5,000 – 15,000 دولار' },
  { en: '$15,000 – $50,000', ar: '15,000 – 50,000 دولار' },
  { en: '$50,000+', ar: 'أكثر من 50,000 دولار' },
  { en: 'To be discussed during discovery', ar: 'يُحدد خلال جلسة النقاش' },
];

const nextSteps = [
  {
    step: '01',
    titleEn: 'Brief Review (Within 48 Hours)',
    titleAr: 'مراجعة الطلب (خلال ٤٨ ساعة)',
    descEn: 'Our partnerships and consultancy team reviews your objectives, sector, audience, and timeline.',
    descAr: 'يراجع فريق الشراكات والاستشارات أهداف الحملة والقطاع والجمهور والجدول الزمني.',
  },
  {
    step: '02',
    titleEn: 'Discovery & Alignment Call',
    titleAr: 'جلسة تعارف ومواءمة',
    descEn: 'We schedule a focused consultation to refine KPIs, ethical disclosure standards, and creator fit.',
    descAr: 'نحدد مكالمة مركزة لضبط مؤشرات الأداء ومعايير الإفصاح الأخلاقي ومواءمة المؤثرين.',
  },
  {
    step: '03',
    titleEn: 'Tailored Proposal & Roadmap',
    titleAr: 'عرض مخصص وخارطة تنفيذ',
    descEn: 'You receive a clear campaign or consultancy proposal with recommended creators, milestones, and deliverables.',
    descAr: 'تستلم مقترحاً واضحاً للحملة أو الاستشارة يتضمن المؤثرين المرشحين والمراحل والمخرجات.',
  },
];

export function ForBrandsPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, lh } = useLanguage();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot spam check
    if (String(data.get('companyWebsiteHidden') ?? '').trim()) {
      setState('sent');
      return;
    }

    const read = (name: string) => String(data.get(name) ?? '').trim();
    const fullContact = read('contactName');
    const [firstName = 'Brand', ...rest] = fullContact.split(/\s+/);
    const lastName = rest.join(' ') || read('organization').slice(0, 100) || 'Inquiry';

    const description = [
      '[Brand & Agency Campaign Inquiry]',
      `Organization / Brand: ${read('organization')}`,
      `Contact Person: ${fullContact}`,
      `Sector: ${read('sector')}`,
      `Campaign Objective: ${read('objective')}`,
      `Target Audience: ${read('targetAudience')}`,
      `Budget Range: ${read('budgetRange')}`,
      `Expected Timing: ${read('timing')}`,
      read('notes') ? `Brief & Additional Notes:\n${read('notes')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setState('sending');
    setError('');

    const result = await api.submitContact({
      firstName: firstName.slice(0, 100),
      lastName: lastName.slice(0, 100),
      email: read('email'),
      phoneNumber: read('phoneNumber'),
      description,
    });

    if (result.ok) {
      trackEvent('generate_lead', {
        form: 'for_brands_inquiry',
        sector: read('sector'),
        objective: read('objective'),
      });
      form.reset();
      setState('sent');
    } else {
      setError(
        result.message ||
          t(
            'Your brand inquiry could not be submitted. Please try again.',
            'تعذر إرسال طلبكم. يرجى المحاولة مرة أخرى.'
          )
      );
      setState('error');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#dfd7c5] bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-neutral-400 outline-none focus:border-gold';

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative -mt-20 overflow-hidden bg-white">
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 xl:pt-40 pb-20 sm:pb-24">
          <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 text-center">
            <div className="flex justify-center">
              <a
                href={lh('/')}
                onClick={(e) => onNavigate('/', e)}
                className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-white hover:text-charcoal"
              >
                <ArrowLeft size={13} className="rtl:rotate-180" />
                {t('Back to Home', 'العودة للرئيسية')}
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-charcoal/75 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light backdrop-blur-md">
              <Briefcase size={13} />
              {t('For Brands, Agencies & Institutions', 'للعلامات التجارية والوكالات والمؤسسات')}
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {t(
                'Partner with Credible, Knowledge-Driven Influence.',
                'شراكات تأثير موثوقة قائمة على المعرفة والاحترافية.'
              )}
            </h1>

            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              {t(
                'Tell us your campaign goals, target audience, and timeline. Influencer Planet connects brands and agencies with ethical creators, specialized consultancy, and measurable impact.',
                'شاركنا أهداف حملتك والجمهور المستهدف والجدول الزمني. يربط كوكب المؤثرين العلامات التجارية والوكالات بصناع محتوى موثوقين واستشارات متخصصة وتأثير قابل للقياس.'
              )}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[96px]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #ffffff 100%)',
            }}
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Brand Value + Service Images + What Happens Next */}
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-[#eae4d7] bg-charcoal text-white shadow-bento">
              <img
                src="/assets/services/4.webp"
                alt={t(
                  'Expert Consultancy — Personal Guidance and Professional Support',
                  'الاستشارات المتخصصة — التوجيه الشخصي والدعم المهني'
                )}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6 space-y-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
                  <Handshake size={14} />
                  {t('How We Support Brands & Agencies', 'كيف ندعم العلامات التجارية والوكالات')}
                </p>
                <ul className="space-y-2.5 text-sm text-neutral-200">
                  <li className="flex items-start gap-2">
                    <Target size={15} className="mt-0.5 shrink-0 text-gold-light" />
                    <span>
                      {t(
                        'Creator matching aligned with your sector, values, and target audience',
                        'ترشيح المؤثرين المتوافقين مع قطاعك وقيم علامتك وجمهورك المستهدف'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold-light" />
                    <span>
                      {t(
                        'Ethical disclosure, reputation safety, and professional collaboration frameworks',
                        'الإفصاح الأخلاقي وحماية السمعة وأطر التعاون التعاقدي الاحترافي'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock size={15} className="mt-0.5 shrink-0 text-gold-light" />
                    <span>
                      {t(
                        'Executive workshops, research insights, and campaign ROI evaluation',
                        'ورش عمل تنفيذية ورؤى بحثية وتقييم عائد الاستثمار للحملات'
                      )}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* What Happens After Submission */}
            <div className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:p-7">
              <h2 className="font-display text-lg font-semibold text-charcoal">
                {t('What Happens After You Submit?', 'ماذا يحدث بعد إرسال الطلب؟')}
              </h2>
              <div className="mt-5 space-y-4">
                {nextSteps.map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-metallic font-display text-xs font-bold text-charcoal">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-charcoal">
                        {t(item.titleEn, item.titleAr)}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                        {t(item.descEn, item.descAr)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Brand Inquiry Form */}
          <div className="lg:col-span-7">
            {state === 'sent' ? (
              <div
                role="status"
                className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 sm:p-10 text-charcoal shadow-bento"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                  <CheckCircle2 size={24} />
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  {t('Brand Inquiry Received!', 'تم استلام استفساركم بنجاح!')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  {t(
                    'Thank you for reaching out to Influencer Planet. Our partnerships team will review your campaign brief and contact you within 48 business hours to schedule a discovery call and share tailored next steps.',
                    'شكراً لتواصلكم مع كوكب المؤثرين. سيراجع فريق الشراكات ملخص الحملة ويتواصل معكم خلال ٤٨ ساعة عمل لتحديد جلسة تعارف ومشاركة الخطوات التالية.'
                  )}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setState('idle')}
                    className="rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
                  >
                    {t('Send another brief', 'إرسال طلب آخر')}
                  </button>
                  <a
                    href={lh('/collaboration-agreement/')}
                    onClick={(e) => onNavigate('/collaboration-agreement/', e)}
                    className="rounded-full border border-[#dfd7c5] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-[#faf8f3]"
                  >
                    {t('View Collaboration Agreement', 'عرض مقترح عقد التعاون')}
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-label={t('Brand and Agency Inquiry Form', 'استمارة استفسار العلامات التجارية والوكالات')}
                className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:p-9 shadow-bento space-y-5"
              >
                <div className="hidden" aria-hidden="true">
                  <label>
                    Company Website
                    <input type="text" name="companyWebsiteHidden" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-charcoal">
                    {t('Campaign & Partnership Brief', 'ملخص الحملة أو الشراكة')}
                  </h2>
                  <p className="mt-1 text-xs text-neutral-500">
                    {t(
                      'All fields marked with * are required so our team can prepare an accurate response.',
                      'جميع الحقول المميزة بعلامة * مطلوبة ليتمكن فريقنا من إعداد رد دقيق.'
                    )}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Organization / Brand name *', 'اسم المؤسسة / العلامة التجارية *')}
                    <input
                      name="organization"
                      required
                      maxLength={150}
                      placeholder={t('e.g. Horizon Media Agency', 'مثال: وكالة هورايزون للإعلام')}
                      className={inputClass}
                    />
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Contact person *', 'اسم الشخص المسؤول *')}
                    <input
                      name="contactName"
                      required
                      maxLength={150}
                      placeholder={t('Full name', 'الاسم الكامل')}
                      className={inputClass}
                    />
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Work email *', 'البريد الإلكتروني الرسمي *')}
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Phone number *', 'رقم الهاتف *')}
                    <input
                      name="phoneNumber"
                      type="tel"
                      required
                      pattern={String.raw`[+0-9][0-9 .\(\)\-]{4,31}`}
                      maxLength={32}
                      placeholder="+20 100 000 0000"
                      className={inputClass}
                    />
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Campaign objective *', 'هدف الحملة *')}
                    <select name="objective" required className={inputClass}>
                      {campaignObjectives.map((obj) => (
                        <option key={obj.en} value={obj.en}>
                          {t(obj.en, obj.ar)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Sector / Industry *', 'القطاع / المجال *')}
                    <select name="sector" required className={inputClass}>
                      {sectors.map((sec) => (
                        <option key={sec.en} value={sec.en}>
                          {t(sec.en, sec.ar)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Budget range *', 'نطاق الميزانية *')}
                    <select name="budgetRange" required className={inputClass}>
                      {budgetRanges.map((b) => (
                        <option key={b.en} value={b.en}>
                          {t(b.en, b.ar)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                    {t('Expected timing / launch window *', 'التوقيت المتوقع / موعد الإطلاق *')}
                    <input
                      name="timing"
                      required
                      maxLength={120}
                      placeholder={t('e.g. Q2 2027 or Immediate', 'مثال: الربع الثاني أو فوري')}
                      className={inputClass}
                    />
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal sm:col-span-2">
                    {t('Target audience *', 'الجمهور المستهدف *')}
                    <input
                      name="targetAudience"
                      required
                      maxLength={250}
                      placeholder={t(
                        'e.g. Young professionals 22–40 in Egypt & UAE interested in fintech',
                        'مثال: الشباب والمهنيون ٢٢–٤٠ عاماً في مصر والإمارات المهتمون بالتقنية المالية'
                      )}
                      className={inputClass}
                    />
                  </label>

                  <label className="grid gap-1.5 text-xs font-bold text-charcoal sm:col-span-2">
                    {t('Campaign brief & additional details', 'تفاصيل إضافية حول الحملة أو الدعم المطلوب')}
                    <textarea
                      name="notes"
                      rows={4}
                      maxLength={5000}
                      placeholder={t(
                        'Share key deliverables, preferred platforms, or specific creator profiles you have in mind…',
                        'شاركنا المخرجات المطلوبة أو المنصات المفضلة أو نوعية المؤثرين الذين تبحث عنهم…'
                      )}
                      className={inputClass}
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="btn-hover inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 disabled:opacity-60"
                  >
                    {state === 'sending'
                      ? t('Sending brief…', 'جارٍ إرسال الطلب…')
                      : t('Submit Brand Inquiry', 'إرسال استفسار العلامة التجارية')}
                    <ArrowRight size={15} className="rtl:rotate-180" />
                  </button>

                  {state === 'error' && (
                    <p role="alert" className="text-xs font-semibold text-rose-700">
                      {error}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
