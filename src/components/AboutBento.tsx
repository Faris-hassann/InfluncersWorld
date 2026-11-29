import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  Globe2,
  Languages,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import BilingualCopy from './BilingualCopy';
import { documents } from '../content/documents';
import { useLanguage } from '../lib/language';

const studioBriefs = [
  {
    id: 'credibility',
    label: { en: 'Credibility & Trust', ar: 'المصداقية والثقة' },
    role: { en: 'Influencers Communications', ar: 'اتصالات المؤثرين' },
    prompt: {
      en: 'How do brands and institutions evaluate an influencer beyond follower count?',
      ar: 'كيف تقيّم المؤسسات والعلامات التجارية المؤثر بعيداً عن عدد المتابعين؟',
    },
    summary: {
      en: 'Influencers Communications moves from vanity metrics to credibility engineering, audience alignment, and long-term reputation value.',
      ar: 'ينتقل مفهوم اتصالات المؤثرين من الأرقام الشكلية إلى هندسة المصداقية، وتوافق الجمهور، وبناء قيمة السمعة على المدى الطويل.',
    },
    pillars: [
      { en: 'Credibility & Authenticity Index', ar: 'مؤشر المصداقية والأصالة' },
      { en: 'Audience Behaviour & Narrative Fit', ar: 'سلوك الجمهور وتوافق السرد' },
      { en: 'Institutional Reputation Safeguards', ar: 'حماية السمعة المؤسسية' },
    ],
  },
  {
    id: 'ethics',
    label: { en: 'Code of Conduct', ar: 'ميثاق الشرف' },
    role: { en: 'Age-Segmented Standards', ar: 'معايير مصنفة عمرياً' },
    prompt: {
      en: 'What protects both audiences and child creators in the creator economy?',
      ar: 'ما الذي يحمي الجمهور والأطفال صناع المحتوى في اقتصاد المؤثرين؟',
    },
    summary: {
      en: 'Dr. Germien Amer launched the region’s first age-segmented ethical and professional code of conduct for influencers, backed by a Child Influencer Protection Framework.',
      ar: 'أطلقت د. جرمين عامر أول ميثاق شرف مهني وأخلاقي للمؤثرين مصنفاً حسب الفئات العمرية، مدعوماً بإطار لحماية الطفل المؤثر.',
    },
    pillars: [
      { en: 'Mandatory Paid-Partnership Disclosure', ar: 'الإفصاح الإلزامي عن المحتوى المدفوع' },
      { en: 'Child Privacy & Financial Rights', ar: 'خصوصية الطفل وحقوقه المالية' },
      { en: 'Anti-Misinformation Accountability', ar: 'المساءلة ضد التضليل الإعلامي' },
    ],
  },
  {
    id: 'cyber',
    label: { en: 'AI & Cyber Safety', ar: 'الذكاء الاصطناعي والأمن السيبراني' },
    role: { en: 'Digital Resilience', ar: 'المرونة الرقمية' },
    prompt: {
      en: 'How are AI-generated personas and cyber risks transforming digital influence?',
      ar: 'كيف تغير الشخصيات الافتراضية بالذكاء الاصطناعي والمخاطر السيبرانية صناعة التأثير؟',
    },
    summary: {
      en: 'Explored in Cyber Crime Theatre and Scopus-published research on Generation Alpha, connecting cybersecurity awareness with everyday social media literacy.',
      ar: 'يتناولها كتاب مسرح الجريمة السيبرانية والأبحاث المنشورة في سكوبس حول جيل ألفا، لربط الوعي السيبراني بالثقافة الرقمية اليومية.',
    },
    pillars: [
      { en: 'Virtual & AI-Generated Influencers', ar: 'المؤثرون الافتراضيون والذكاء الاصطناعي' },
      { en: 'Generation Alpha Cyber Hygiene', ar: 'الوعي السيبراني لجيل ألفا' },
      { en: 'Digital Identity & Fraud Prevention', ar: 'الهوية الرقمية والوقاية من الاحتيال' },
    ],
  },
] as const;

const disciplineTags = [
  { en: 'Public Relations', ar: 'العلاقات العامة' },
  { en: 'Digital Culture', ar: 'الثقافة الرقمية' },
  { en: 'AI Literacy', ar: 'الذكاء الاصطناعي' },
  { en: 'Media Ethics', ar: 'أخلاقيات الإعلام' },
  { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
  { en: 'Creator Economy', ar: 'اقتصاد صناع المحتوى' },
];

export function AboutBento({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [activeBrief, setActiveBrief] = useState<(typeof studioBriefs)[number]['id']>('credibility');
  const currentBrief = studioBriefs.find((b) => b.id === activeBrief) ?? studioBriefs[0];
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Marqo-style Bento Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('About us · Influencers Planet', 'من نحن · كوكب المؤثرين')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              {t(
                'Understanding How Influence Becomes Real-World Power.',
                'فهم كيف يتحول التأثير الرقمي إلى قوة حقيقية.'
              )}
            </h2>
          </div>
          <div className="max-w-[400px]">
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              {t(
                'An independent bilingual knowledge & media platform founded by Dr. Germien Amer, bridging academic research, corporate communication, and digital culture.',
                'منصة معرفية وإعلامية مستقلة ثنائية اللغة أسستها د. جرمين عامر، تجمع بين البحث الأكاديمي والاتصال المؤسسي والثقافة الرقمية.'
              )}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="/founder/"
                onClick={(e) => onNavigate('/founder/', e)}
                className="btn-hover inline-flex items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
              >
                {t('Meet Dr. Germien Amer', 'تعرّف على د. جرمين عامر')}
                <ArrowRight size={14} />
              </a>
              <a
                href="/#books"
                onClick={(e) => onNavigate('/#books', e)}
                className="btn-hover inline-flex items-center gap-1.5 rounded-full border border-[#dfd7c5] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-[#faf8f3]"
              >
                {t('Browse 8 Books', 'تصفح ٨ كتب')}
              </a>
            </div>
          </div>
        </div>

        {/* Marqo-style 2-Row Asymmetric Bento Grid on Pure White */}
        <div className="mt-12 grid gap-5 md:grid-cols-6">
          {/* Card 1: Influence Ecosystem */}
          <div className="md:col-span-2 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                <Globe2 size={18} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {t('Beyond Follower Counts', 'ما وراء أعداد المتابعين')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {t(
                  'Measuring credibility, narrative depth, and audience trust rather than fleeting likes.',
                  'قياس المصداقية وعمق السرد وثقة الجمهور بدلاً من الإعجابات العابرة.'
                )}
              </p>
            </div>
            <div className="mt-6 flex items-end gap-2 rounded-2xl border border-[#eae4d7] bg-white p-4 h-28">
              {[38, 52, 64, 48, 76, 92, 84, 100].map((v, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className={`w-full rounded-t-md ${
                      idx >= 5 ? 'bg-gold-metallic' : 'bg-neutral-200'
                    }`}
                    style={{ height: `${v}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Multidisciplinary Integration */}
          <div className="md:col-span-2 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-metallic text-charcoal">
                <Users size={18} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {t('Connected Disciplines', 'تخصصات متكاملة')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {t(
                  'Where PR, strategic communication, psychology, AI, and digital law converge.',
                  'حيث تلتقي العلاقات العامة والاتصال الاستراتيجي وعلم النفس والذكاء الاصطناعي والقانون الرقمي.'
                )}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {disciplineTags.map((tag) => (
                <span
                  key={tag.en}
                  className="rounded-full border border-[#e5decb] bg-white px-3 py-1.5 text-xs font-semibold text-charcoal"
                >
                  {t(tag.en, tag.ar)}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: Bilingual Knowledge Forecast */}
          <div className="md:col-span-2 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                <Languages size={18} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {t('Bilingual Archive (EN / AR)', 'أرشيف ثنائي اللغة (AR / EN)')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {t(
                  'Books, articles, Braille editions, and radio broadcasts bridging Arab & global media.',
                  'كتب ومقالات وطبعات بطريقة برايل وبرامج إذاعية تربط الإعلام العربي بالعالمي.'
                )}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-[#eae4d7] bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-ink">
                  {t('Publications', 'الإصدارات')}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-charcoal">7 + 1</p>
                <p className="text-[11px] text-neutral-500">
                  {t('8th signed Oct 2026', 'الثامن وُقّع أكتوبر ٢٠٢٦')}
                </p>
              </div>
              <div className="rounded-2xl border border-[#eae4d7] bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-ink">
                  {t('Research', 'الأبحاث')}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-charcoal">100+</p>
                <p className="text-[11px] text-neutral-500">
                  {t('Articles & 4 papers', 'مقال و٤ أبحاث علمية')}
                </p>
              </div>
            </div>
          </div>

          {/* Card 4 (Wide): Lume Stitches–inspired Editorial Studio */}
          <div className="md:col-span-4 rounded-3xl border border-[#eae4d7] bg-white p-6 sm:p-7 shadow-bento">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe9dc] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-charcoal/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {t('Influencers Communications Studio', 'استوديو اتصالات المؤثرين')}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t('Communication focus', 'محاور الاتصال')}>
                {studioBriefs.map((brief) => (
                  <button
                    key={brief.id}
                    type="button"
                    role="tab"
                    aria-selected={activeBrief === brief.id}
                    onClick={() => setActiveBrief(brief.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 ${
                      activeBrief === brief.id
                        ? 'bg-charcoal text-white'
                        : 'bg-[#f6f3ec] text-neutral-700 hover:bg-[#ede7d9]'
                    }`}
                  >
                    {t(brief.label.en, brief.label.ar)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-5">
              <div className="lg:col-span-3 flex flex-col justify-between rounded-2xl bg-[#faf8f3] p-5 border border-[#eee7d8]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1 text-[11px] font-semibold text-gold-light">
                    <BrainCircuit size={12} /> {t(currentBrief.role.en, currentBrief.role.ar)}
                  </span>
                  <p className="mt-3 font-display text-base font-semibold text-charcoal">
                    “{t(currentBrief.prompt.en, currentBrief.prompt.ar)}”
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {t(currentBrief.summary.en, currentBrief.summary.ar)}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 flex flex-col justify-between rounded-2xl bg-charcoal p-5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gold-light">
                  {t('Framework Pillars', 'ركائز الإطار')}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {currentBrief.pillars.map((pillar) => (
                    <li key={pillar.en} className="flex items-start gap-2 text-xs leading-snug text-neutral-200">
                      <ShieldCheck size={15} className="shrink-0 text-gold-light mt-0.5" />
                      <span>{t(pillar.en, pillar.ar)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Card 5 (Founder Redirect Spotlight) */}
          <a
            href="/founder/"
            onClick={(e) => onNavigate('/founder/', e)}
            className="group md:col-span-2 relative overflow-hidden rounded-3xl bg-charcoal text-white shadow-bento min-h-[260px] flex items-end"
          >
            <img
              src="/assets/germien-amer-portrait.jpg"
              alt={t('Dr. Germien Amer', 'د. جرمين عامر')}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-transparent" />
            <div className="relative z-10 p-6">
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-metallic px-2.5 py-0.5 text-[11px] font-bold text-charcoal">
                <Sparkles size={11} /> {t('Founder Page', 'صفحة المؤسسة')}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold">
                {t('Dr. Germien Amer', 'د. جرمين عامر')}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light underline underline-offset-4">
                {t('Open full biography & credentials', 'افتح السيرة الذاتية الكاملة')}
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </p>
            </div>
          </a>
        </div>

        {/* Expandable Full Mission & Vision Bilingual Reader */}
        <details className="mt-8 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-5 sm:p-6 group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 list-none font-display text-base font-semibold text-charcoal">
            <span>
              {t(
                'Read our complete Mission & Vision statement',
                'اقرأ بيان الرسالة والرؤية الكامل'
              )}
            </span>
            <ChevronDown
              size={18}
              className="shrink-0 text-gold-dark transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-6 border-t border-[#e7dfd0] pt-6">
            <BilingualCopy
              english={documents.missionEn}
              arabic={documents.missionAr}
              englishTitle="Our Mission"
              arabicTitle="رسالتنا"
              skipEnglish={1}
              skipArabic={1}
            />
          </div>
        </details>
      </div>
    </section>
  );
}
