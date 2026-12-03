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
    id: 'space',
    label: { en: 'Knowledge & Media', ar: 'المعرفة والإعلام' },
    role: { en: 'Knowledge-Driven Space', ar: 'مساحة معرفية ومهنية' },
    prompt: {
      en: 'How does Influencer Planet advance the digital influence industry?',
      ar: 'كيف تسعى المنصة لتطوير صناعة التأثير الرقمي؟',
    },
    summary: {
      en: 'Influencer Planet aims to build a professional and knowledge-driven space for understanding, analyzing, and advancing the digital influence industry through insightful media content, research, analysis, and innovative perspectives.',
      ar: 'تسعى المنصة إلى تأسيس مساحة معرفية، ومهنية متخصصة لفهم صناعة التأثير الرقمي، ورصد تطوراتها، وتحليل ابعادها الإعلامية، والاجتماعية، والاقتصادية، والتكنولوجية، من خلال تقديم محتوى إعلامي، وتحليلي، وبحثي يجمع بين المعرفة والابتكار والمسؤولية المهنية.',
    },
    pillars: [
      { en: 'Insightful Media Content', ar: 'محتوى إعلامي وتحليلي متعمق' },
      { en: 'Research & Analysis', ar: 'رصد وبحث الأبعاد المتعددة' },
      { en: 'Innovative Perspectives', ar: 'رؤى تجمع المعرفة والابتكار' },
    ],
  },
  {
    id: 'topics',
    label: { en: 'Topics & Ethics', ar: 'القضايا والأخلاقيات' },
    role: { en: 'Industry Coverage', ar: 'قضايا صناعة التأثير' },
    prompt: {
      en: 'What topics and challenges does the platform cover?',
      ar: 'ما القضايا التي تتناولها منصة كوكب المؤثرين؟',
    },
    summary: {
      en: 'The platform covers a wide range of topics related to influencers and content creators, including influence strategies, the creator economy, professional ethics, artificial intelligence and virtual influencers, cybersecurity, digital media literacy, and the growing impact of social media platforms on society and public opinion.',
      ar: 'وتتناول المنصة مختلف قضايا عالم المؤثرين وصناع المحتوى، بما يشمل استراتيجيات التأثير، واقتصاد صناعة المحتوى، وأخلاقيات المهنة، والذكاء الاصطناعي والمؤثرين الافتراضيين، والأمن السيبراني، والتربية الإعلامية الرقمية، وتأثير المنصات الاجتماعية في تشكيل الوعي والرأي العام.',
    },
    pillars: [
      { en: 'Influence Strategies & Creator Economy', ar: 'استراتيجيات التأثير واقتصاد المحتوى' },
      { en: 'AI, Virtual Influencers & Cybersecurity', ar: 'الذكاء الاصطناعي والأمن السيبراني' },
      { en: 'Professional Ethics & Media Literacy', ar: 'أخلاقيات المهنة والتربية الإعلامية' },
    ],
  },
  {
    id: 'dialogue',
    label: { en: 'Dialogue & Impact', ar: 'الحوار والاستدامة' },
    role: { en: 'Sustainable Influence', ar: 'تأثير مسؤول ومستدام' },
    prompt: {
      en: 'How does Influencer Planet foster a more credible and sustainable industry?',
      ar: 'كيف تسهم المنصة في تطوير صناعة تأثير أكثر وعياً واستدامة؟',
    },
    summary: {
      en: 'Beyond content publishing, Influencer Planet seeks to promote meaningful content, encourage responsible and ethical digital practices, and foster dialogue and collaboration among influencers, media professionals, academic institutions, and businesses.',
      ar: 'كما تعمل منصة كوكب المؤثرين على تعزيز ثقافة المحتوى الهادف، وترسيخ الممارسات المهنية والأخلاقية، وفتح آفاق للحوار والتعاون بين المؤثرين والمؤسسات الإعلامية والأكاديمية والاقتصادية، بما يسهم في تطوير صناعة تأثير أكثر وعيا ومصداقية واستدامة.',
    },
    pillars: [
      { en: 'Meaningful & Ethical Digital Practices', ar: 'تعزيز ثقافة المحتوى الهادف والأخلاقي' },
      { en: 'Cross-Sector Dialogue & Collaboration', ar: 'الحوار بين المؤثرين والمؤسسات' },
      { en: 'Credible, Innovative & Sustainable Industry', ar: 'صناعة تأثير أكثر مصداقية واستدامة' },
    ],
  },
] as const;

const disciplineTags = [
  { en: 'Influence Strategies', ar: 'استراتيجيات التأثير' },
  { en: 'Creator Economy', ar: 'اقتصاد صناعة المحتوى' },
  { en: 'Professional Ethics', ar: 'أخلاقيات المهنة' },
  { en: 'AI & Virtual Influencers', ar: 'الذكاء الاصطناعي والمؤثرون الافتراضيون' },
  { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
  { en: 'Digital Media Literacy', ar: 'التربية الإعلامية الرقمية' },
];

export function AboutBento({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [activeBrief, setActiveBrief] = useState<(typeof studioBriefs)[number]['id']>('space');
  const currentBrief = studioBriefs.find((b) => b.id === activeBrief) ?? studioBriefs[0];
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Marqo-style Bento Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('About us · Influencer Planet', 'من نحن · كوكب المؤثرين')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              {t(
                'A Specialized Media Communication and Knowledge Platform for the Digital Influence Industry.',
                'اول منصة إعلامية ومعرفية متخصصة في إعلام المؤثرين (Influencer Media)، وصناعة التاثير الرقمي.'
              )}
            </h2>
          </div>
          <div className="max-w-[420px]">
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              {t(
                'Influencer Planet was founded in January 2023, aiming to explore one of the most significant transformations in modern media and mass communication: the rise of digital influencers as powerful players in shaping awareness, opinions, and public discourse.',
                'انطلقت فكرتها في يناير 2023، بهدف تسليط الضوء على ظاهرة اعلام المؤثرين باعتبارها احد ابرز التحولات في منظومة الإعلام والاتصال الجماهيري في العصر الرقمي.'
              )}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="/about/"
                onClick={(e) => onNavigate('/about/', e)}
                className="btn-hover inline-flex items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
              >
                {t('View more', 'عرض المزيد')}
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
          {/* Card 1: Shaping Public Discourse */}
          <div className="md:col-span-2 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                <Globe2 size={18} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {t('Shaping Awareness & Discourse', 'تشكيل الوعي والرأي العام')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {t(
                  'Exploring the rise of digital influencers as powerful players in shaping awareness, opinions, and public discourse.',
                  'تسليط الضوء على ظاهرة إعلام المؤثرين وتأثير المنصات الاجتماعية في تشكيل الوعي والرأي العام.'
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

          {/* Card 2: Topics & Disciplines */}
          <div className="md:col-span-2 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-metallic text-charcoal">
                <Users size={18} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {t('Topics Covered', 'قضايا عالم المؤثرين')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {t(
                  'Addressing influence strategies, the creator economy, ethics, AI, cybersecurity, and digital media literacy.',
                  'تتناول المنصة مختلف قضايا عالم المؤثرين وصناع المحتوى بأبعادها الإعلامية والاجتماعية والاقتصادية والتكنولوجية.'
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

          {/* Card 3: Knowledge-Driven Approach */}
          <div className="md:col-span-2 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 shadow-bento flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                <Languages size={18} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {t('Knowledge-Driven Space', 'مساحة معرفية ومهنية')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {t(
                  'Understanding, analyzing, and advancing the digital influence industry through media content, research, and innovative perspectives.',
                  'تقديم محتوى إعلامي وتحليلي وبحثي يجمع بين المعرفة والابتكار والمسؤولية المهنية.'
                )}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-[#eae4d7] bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold-ink">
                  {t('Founded', 'التأسيس')}
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-bold leading-tight text-charcoal">
                  {t('Jan 2023', 'يناير ٢٠٢٣')}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-neutral-500">
                  {t('Influencer Media', 'إعلام المؤثرين')}
                </p>
              </div>
              <div className="rounded-2xl border border-[#eae4d7] bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold-ink">
                  {t('Aspiration', 'الهدف')}
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-bold leading-tight text-charcoal">
                  {t('Sustainable', 'مستدامة')}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-neutral-500">
                  {t('Credible & responsible', 'أكثر وعياً ومصداقية')}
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
                  {t('Influencer Planet Overview', 'نظرة عامة · كوكب المؤثرين')}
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

        {/* Expandable Full Overview Bilingual Reader */}
        <details className="mt-8 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-5 sm:p-6 group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 list-none font-display text-base font-semibold text-charcoal">
            <span>
              {t(
                'Read the complete Influencer Planet Overview',
                'اقرأ النص الكامل للتعريف بمنصة كوكب المؤثرين'
              )}
            </span>
            <ChevronDown
              size={18}
              className="shrink-0 text-gold-dark transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-6 border-t border-[#e7dfd0] pt-6">
            <BilingualCopy
              english={documents.overviewEn}
              arabic={documents.overviewAr}
              englishTitle="Influencer Planet"
              arabicTitle="كوكب المؤثرين"
              skipEnglish={1}
              skipArabic={1}
            />
          </div>
        </details>
      </div>
    </section>
  );
}
