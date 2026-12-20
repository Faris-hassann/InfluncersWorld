import { useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Sparkles,
  Upload,
  Video,
} from 'lucide-react';
import { api } from '../lib/api';
import { trackEvent } from '../lib/analytics';
import { useLanguage } from '../lib/language';

const contentCategories = [
  { en: 'Lifestyle & Culture', ar: 'أسلوب الحياة والثقافة' },
  { en: 'Business, Finance & Economy', ar: 'الأعمال والمال والاقتصاد' },
  { en: 'Technology, AI & Cybersecurity', ar: 'التكنولوجيا والذكاء الاصطناعي والأمن السيبراني' },
  { en: 'Education & Knowledge', ar: 'التعليم والمعرفة' },
  { en: 'Media, Journalism & Podcasting', ar: 'الإعلام والصحافة والبودكاست' },
  { en: 'Fashion, Beauty & Design', ar: 'الموضة والجمال والتصميم' },
  { en: 'Health, Wellness & Sports', ar: 'الصحة واللياقة والرياضة' },
  { en: 'Social Impact & Sustainability', ar: 'الأثر الاجتماعي والاستدامة' },
  { en: 'Entertainment & Creative Arts', ar: 'الترفيه والفنون الإبداعية' },
  { en: 'Other Specialization', ar: 'تخصص آخر' },
];

const followerTiers = [
  { en: 'Emerging Creator (Under 10K)', ar: 'صانع محتوى ناشئ (أقل من ١٠ آلاف)' },
  { en: 'Nano / Micro Influencer (10K – 100K)', ar: 'مؤثر نانو / مايكرو (١٠ آلاف – ١٠٠ ألف)' },
  { en: 'Mid-Tier Influencer (100K – 500K)', ar: 'مؤثر متوسط (١٠٠ ألف – ٥٠٠ ألف)' },
  { en: 'Macro Influencer (500K – 1M)', ar: 'مؤثر كبير (٥٠٠ ألف – مليون)' },
  { en: 'Mega Influencer (1M+)', ar: 'مؤثر ضخم (أكثر من مليون)' },
];

export function JoinPage({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [videoFileName, setVideoFileName] = useState('');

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

    if (!data.get('acceptTerms') || !data.get('acceptCodeOfConduct')) {
      setError(
        t(
          'Please accept both the Membership Terms & Conditions and the Influencer Code of Conduct to submit your application.',
          'يرجى الموافقة على شروط العضوية وميثاق الشرف المهني والأخلاقي قبل إرسال الطلب.'
        )
      );
      setState('error');
      return;
    }

    const read = (name: string) => String(data.get(name) ?? '').trim();
    const lines = [
      '[Influencer Membership Application]',
      `Public / Creator Name: ${read('creatorName') || 'Same as legal name'}`,
      `Content Category: ${read('contentCategory')}`,
      `Audience Tier: ${read('followerTier')}`,
      `Audience Region & Demographics: ${read('audienceInfo')}`,
      `Primary Social Profile: ${read('primarySocial')}`,
      read('additionalSocials') ? `Additional Profiles: ${read('additionalSocials')}` : '',
      read('introVideoUrl') ? `Intro Video Link: ${read('introVideoUrl')}` : '',
      videoFileName ? `Intro Video Selected File: ${videoFileName}` : '',
      read('bio') ? `Creator Bio / Notes: ${read('bio')}` : '',
      'Accepted: Membership Terms & Conditions, Code of Conduct, and Collaboration Agreement.',
    ].filter(Boolean);

    setState('sending');
    setError('');

    const result = await api.submitJoinPlanet({
      firstName: read('firstName'),
      lastName: read('lastName'),
      email: read('email'),
      phoneNumber: read('phoneNumber'),
      description: lines.join('\n'),
    });

    if (result.ok) {
      trackEvent('generate_lead', {
        form: 'join_as_influencer_page',
        category: read('contentCategory'),
        tier: read('followerTier'),
      });
      form.reset();
      setVideoFileName('');
      setState('sent');
    } else {
      setError(
        result.message ||
          t(
            'Your application could not be submitted. Please check your details and try again.',
            'تعذر إرسال طلبك. يرجى مراجعة البيانات والمحاولة مرة أخرى.'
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
        <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div className="relative z-10 mx-auto max-w-[900px] px-4 sm:px-6 text-center">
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
              <Globe2 size={13} />
              {t('Influencer Membership · Join the Planet', 'عضوية المؤثرين · انضم إلى الكوكب')}
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {t('Join as an Influencer.', 'انضم كمؤثر إلى كوكب المؤثرين.')}
            </h1>

            <p className="mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              {t(
                'Apply directly in minutes to join our verified network of content creators, access professional training, consultancy, and ethical brand collaboration opportunities.',
                'قدّم طلبك مباشرة خلال دقائق للانضمام إلى شبكتنا المهنية من المؤثرين وصناع المحتوى، والاستفادة من التدريب والاستشارات وفرص التعاون الاحترافي.'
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

      {/* Main Content & Application Form */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: What You Need & Visual */}
          <div className="lg:col-span-4 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-[#eae4d7] bg-charcoal shadow-bento">
              <img
                src="/assets/services/2.webp"
                alt={t(
                  'Learn to Influence — Training and Talent Discovery',
                  'تعلّم التأثير — التدريب واكتشاف المواهب'
                )}
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="p-6 text-white">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
                  <Sparkles size={13} />
                  {t('Why Join Influencer Planet?', 'لماذا تنضم إلى كوكب المؤثرين؟')}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold-light" />
                    <span>{t('Specialized training & talent development programs', 'برامج تدريب وتطوير مواهب متخصصة')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold-light" />
                    <span>{t('Personal branding, consultancy & media visibility', 'بناء العلامة الشخصية والاستشارات والظهور الإعلامي')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold-light" />
                    <span>{t('Ethical brand partnerships & industry events', 'شراكات أخلاقية مع العلامات التجارية وفعاليات الصناعة')}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
              <h2 className="font-display text-base font-semibold text-charcoal">
                {t('Application Checklist', 'متطلبات التقديم')}
              </h2>
              <ol className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-600 list-decimal list-inside">
                <li>{t('Active social media account(s) that can be verified.', 'حساب نشط واحد على الأقل يمكن التحقق منه.')}</li>
                <li>{t('Your main content category and audience overview.', 'تحديد مجال المحتوى والجمهور المستهدف.')}</li>
                <li>{t('Optional 60–90 second introduction video link or file.', 'رابط أو ملف اختياري لفيديو تعريفي (٦٠–٩٠ ثانية).')}</li>
                <li>{t('Agreement to Membership Terms & Code of Conduct.', 'الموافقة على شروط العضوية وميثاق الشرف.')}</li>
              </ol>
            </div>
          </div>

          {/* Right Column: Application Form */}
          <div className="lg:col-span-8">
            {state === 'sent' ? (
              <div
                role="status"
                className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 sm:p-10 text-charcoal shadow-bento"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                  <CheckCircle2 size={24} />
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  {t('Application Received Successfully!', 'تم استلام طلب انضمامك بنجاح!')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  {t(
                    'Thank you for applying to join Influencer Planet. Our editorial and community team will review your profile and social channels and contact you via email within 3–5 business days with your next steps.',
                    'شكراً لتقديمك للانضمام إلى كوكب المؤثرين. سيقوم فريق المجتمع والتحرير بمراجعة ملفك وحساباتك والتواصل معك عبر البريد الإلكتروني خلال ٣ إلى ٥ أيام عمل بالخطوات التالية.'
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
                    href={lh('/articles/')}
                    onClick={(e) => onNavigate('/articles/', e)}
                    className="rounded-full border border-[#dfd7c5] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-[#faf8f3]"
                  >
                    {t('Explore Knowledge Hub', 'تصفح مركز المعرفة')}
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-label={t('Influencer Membership Application Form', 'استمارة التقديم لعضوية المؤثرين')}
                className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:p-9 shadow-bento space-y-6"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input type="text" name="websiteUrl" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-charcoal">
                    {t('1. Personal & Contact Details', '١. البيانات الشخصية وبيانات التواصل')}
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('First name *', 'الاسم الأول *')}
                      <input
                        name="firstName"
                        required
                        maxLength={100}
                        placeholder={t('e.g. Sarah', 'مثال: سارة')}
                        className={inputClass}
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('Last name *', 'اسم العائلة *')}
                      <input
                        name="lastName"
                        required
                        maxLength={100}
                        placeholder={t('e.g. Hassan', 'مثال: حسن')}
                        className={inputClass}
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('Email address *', 'البريد الإلكتروني *')}
                      <input
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        placeholder="creator@example.com"
                        className={inputClass}
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('Phone / WhatsApp number *', 'رقم الهاتف / واتساب *')}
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
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal sm:col-span-2">
                      {t('Public / Creator handle or name (optional)', 'الاسم الإعلامي أو اسم الشهرة (اختياري)')}
                      <input
                        name="creatorName"
                        maxLength={120}
                        placeholder={t('e.g. @sarahcreates', 'مثال: @sarahcreates')}
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>

                <div className="border-t border-[#eae4d7] pt-6">
                  <h2 className="font-display text-xl font-semibold text-charcoal">
                    {t('2. Social Profiles & Audience', '٢. حسابات التواصل والجمهور')}
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal sm:col-span-2">
                      {t('Primary social profile link *', 'رابط الحساب الرئيسي على مواقع التواصل *')}
                      <input
                        name="primarySocial"
                        type="url"
                        required
                        placeholder="https://www.instagram.com/yourhandle"
                        className={inputClass}
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal sm:col-span-2">
                      {t('Additional social profile links (TikTok, YouTube, LinkedIn, X)', 'روابط حسابات إضافية (تيك توك، يوتيوب، لينكدإن، إكس)')}
                      <textarea
                        name="additionalSocials"
                        rows={2}
                        placeholder={t('Paste one link per line…', 'أضف رابطاً في كل سطر…')}
                        className={inputClass}
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('Content category *', 'مجال المحتوى *')}
                      <select name="contentCategory" required className={inputClass}>
                        {contentCategories.map((cat) => (
                          <option key={cat.en} value={cat.en}>
                            {t(cat.en, cat.ar)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('Audience size / tier *', 'حجم الجمهور / الفئة *')}
                      <select name="followerTier" required className={inputClass}>
                        {followerTiers.map((tier) => (
                          <option key={tier.en} value={tier.en}>
                            {t(tier.en, tier.ar)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal sm:col-span-2">
                      {t('Relevant audience information (region, age group, language) *', 'معلومات الجمهور (الدول، الفئة العمرية، اللغة) *')}
                      <input
                        name="audienceInfo"
                        required
                        maxLength={300}
                        placeholder={t(
                          'e.g. Egypt & GCC, ages 18–34, Arabic & English speaking',
                          'مثال: مصر والخليج، الفئة العمرية ١٨–٣٤، محتوى عربي وإنجليزي'
                        )}
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>

                <div className="border-t border-[#eae4d7] pt-6">
                  <h2 className="font-display text-xl font-semibold text-charcoal">
                    {t('3. Optional Introduction Video & Bio', '٣. فيديو تعريفي اختياري ونبذة عنك')}
                  </h2>
                  <div className="mt-4 grid gap-4">
                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      <span className="inline-flex items-center gap-1.5">
                        <Video size={14} className="text-gold-dark" />
                        {t('Introduction video link (60–90 seconds, optional — YouTube, Drive, or Reel)', 'رابط فيديو تعريفي (٦٠–٩٠ ثانية، اختياري — يوتيوب أو درايف أو ريل)')}
                      </span>
                      <input
                        name="introVideoUrl"
                        type="url"
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-[#d5cbb5] bg-white px-4 py-3 text-xs text-neutral-600 hover:border-gold">
                      <span className="inline-flex items-center gap-2 font-semibold text-charcoal">
                        <Upload size={15} className="text-gold-dark" />
                        {videoFileName
                          ? `${t('Selected:', 'تم اختيار:')} ${videoFileName}`
                          : t('Or attach an introduction video file (optional, MP4/MOV)', 'أو أرفق ملف فيديو تعريفي (اختياري، MP4/MOV)')}
                      </span>
                      <input
                        type="file"
                        accept="video/*"
                        className="sr-only"
                        onChange={(e) => setVideoFileName(e.target.files?.[0]?.name || '')}
                      />
                      <span className="rounded-full bg-[#faf6eb] px-3 py-1 font-bold text-gold-ink">
                        {t('Choose file', 'اختر ملفاً')}
                      </span>
                    </label>

                    <label className="grid gap-1.5 text-xs font-bold text-charcoal">
                      {t('Short creator bio & goals (optional)', 'نبذة مختصرة عنك وأهدافك (اختياري)')}
                      <textarea
                        name="bio"
                        rows={3}
                        maxLength={2000}
                        placeholder={t(
                          'Tell us about your content journey and what you hope to achieve with Influencer Planet…',
                          'حدثنا باختصار عن رحلتك في صناعة المحتوى وما تتطلع لتحقيقه مع كوكب المؤثرين…'
                        )}
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>

                {/* Agreements */}
                <div className="space-y-3 border-t border-[#eae4d7] pt-6">
                  <label className="flex items-start gap-3 rounded-2xl border border-[#e5decb] bg-white p-4 text-xs leading-relaxed text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#d49a2a]"
                    />
                    <span className="flex-1">
                      {isArabic ? (
                        <>
                          أقر بالاطلاع والموافقة على{' '}
                          <a
                            href={lh('/terms/')}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/terms/', e);
                            }}
                            className="font-bold text-gold-ink underline underline-offset-4"
                          >
                            شروط وقواعد الانضمام والاستخدام
                          </a>{' '}
                          و{' '}
                          <a
                            href={lh('/collaboration-agreement/')}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/collaboration-agreement/', e);
                            }}
                            className="font-bold text-gold-ink underline underline-offset-4"
                          >
                            مقترح عقد التعاون
                          </a>
                          . *
                        </>
                      ) : (
                        <>
                          I agree to the{' '}
                          <a
                            href={lh('/terms/')}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/terms/', e);
                            }}
                            className="font-bold text-gold-ink underline underline-offset-4"
                          >
                            Membership Terms &amp; Conditions
                          </a>{' '}
                          and{' '}
                          <a
                            href={lh('/collaboration-agreement/')}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/collaboration-agreement/', e);
                            }}
                            className="font-bold text-gold-ink underline underline-offset-4"
                          >
                            Collaboration Agreement
                          </a>
                          . *
                        </>
                      )}
                    </span>
                    <ShieldCheck size={16} className="shrink-0 text-gold-dark" aria-hidden="true" />
                  </label>

                  <label className="flex items-start gap-3 rounded-2xl border border-[#e5decb] bg-white p-4 text-xs leading-relaxed text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      name="acceptCodeOfConduct"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#d49a2a]"
                    />
                    <span className="flex-1">
                      {isArabic ? (
                        <>
                          أتعهد بالالتزام بـ{' '}
                          <a
                            href={lh('/code-of-conduct/')}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/code-of-conduct/', e);
                            }}
                            className="font-bold text-gold-ink underline underline-offset-4"
                          >
                            ميثاق الشرف المهني والأخلاقي للمؤثرين
                          </a>
                          . *
                        </>
                      ) : (
                        <>
                          I pledge to uphold the{' '}
                          <a
                            href={lh('/code-of-conduct/')}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/code-of-conduct/', e);
                            }}
                            className="font-bold text-gold-ink underline underline-offset-4"
                          >
                            Influencer Planet Code of Conduct
                          </a>
                          . *
                        </>
                      )}
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-7 py-3.5 text-sm font-bold text-charcoal shadow-gold-glow disabled:opacity-60"
                  >
                    {state === 'sending'
                      ? t('Submitting application…', 'جارٍ إرسال الطلب…')
                      : t('Submit Influencer Application', 'إرسال طلب الانضمام')}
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
