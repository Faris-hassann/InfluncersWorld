import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, FileSpreadsheet, GraduationCap, ShieldCheck } from 'lucide-react';
import { htmlToPlainText } from '../lib/api';
import { dateLabel, staticBookItems, type Editions, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { DirectImage } from './lib_proxy';
import { ReadCard } from './ReadCard';

const academicStudies = [
  {
    badgeEn: 'Scopus-Indexed Research · 2023',
    badgeAr: 'بحث مفهرس في سكوبس · ٢٠٢٣',
    titleEn: 'The Effect of Social Media Influencers’ Communications on Generation-Z Towards e-Banking',
    titleAr: 'تأثير اتصالات مؤثري مواقع التواصل الاجتماعي على الجيل Z تجاه الخدمات المصرفية الإلكترونية',
    summaryEn:
      'A netnographic reflective study examining how digital influencers reshape financial habits, trust, and e-payment adoption among Egyptian Generation-Z audiences across pioneering banking campaigns.',
    summaryAr:
      'دراسة نتنوجرافية تطبيقية تحلل كيف يعيد مؤثرو التواصل الاجتماعي تشكيل العادات المالية والثقة وتبني المدفوعات الإلكترونية لدى شباب الجيل Z في السوق المصري.',
    href: '/#books',
  },
  {
    badgeEn: 'Governance Framework',
    badgeAr: 'إطار حوكمة وميثاق مهني',
    titleEn: 'Egypt’s First Age-Segmented Professional & Ethical Code of Conduct for Influencers',
    titleAr: 'أول ميثاق شرف مهني وأخلاقي للمؤثرين مصنف حسب الفئات العمرية',
    summaryEn:
      'Comprehensive ethical standards covering paid-content disclosure, child influencer protection, intellectual property, digital safety, and accountability across social media platforms.',
    summaryAr:
      'معايير مهنية وأخلاقية شاملة تغطي الإفصاح عن المحتوى الإعلاني وحماية الأطفال المؤثرين والملكية الفكرية والأمان الرقمي والمساءلة.',
    href: '/code-of-conduct/',
  },
  {
    badgeEn: 'Industry Contract Model',
    badgeAr: 'نموذج تعاقدي مهني',
    titleEn: 'Influencer–Agency Collaboration Agreement Framework',
    titleAr: 'مقترح عقد التعاون بين الإنفلونسر والوكالة الإعلانية',
    summaryEn:
      'A structured legal and operational reference defining scope of work, deliverables, compensation, disclosure obligations, and dispute resolution between creators and agencies.',
    summaryAr:
      'مرجع قانوني وتشغيلي يحدد نطاق العمل والمخرجات والمقابل المالي والتزامات الإفصاح وتسوية النزاعات بين صناع المحتوى والوكالات.',
    href: '/collaboration-agreement/',
  },
];

export function ResearchPage({
  editions,
  onRead,
  onNavigate,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { isArabic, t, lh } = useLanguage();
  const featuredArticles = editions.articles.slice(0, 6);

  return (
    <div className="bg-white">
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
              <FileSpreadsheet size={13} />
              {t('Research & Reports · Knowledge Hub', 'الأبحاث والتقارير · مركز المعرفة')}
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {t('Research, Reports & Policy Frameworks.', 'الأبحاث والتقارير والأطر المهنية.')}
            </h1>

            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              {t(
                'Evidence-based studies, regulatory charters, and specialized publications advancing academic and executive understanding of the digital influence industry.',
                'دراسات علمية ومواثيق تنظيمية وإصدارات متخصصة تعزز الفهم الأكاديمي والمهني لصناعة التأثير الرقمي واقتصاد صناع المحتوى.'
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

      {/* Flagship Research & Frameworks */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              <GraduationCap size={13} />
              {t('Flagship Frameworks & Studies', 'الدراسات والأطر الرئيسية')}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-charcoal sm:text-4xl">
              {t('Core Reference Documents.', 'الوثائق والدراسات المرجعية.')}
            </h2>
          </div>
          <a
            href={lh('/for-brands/')}
            onClick={(e) => onNavigate('/for-brands/', e)}
            className="btn-hover self-start inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
          >
            {t('Request Custom Research / Consultancy', 'اطلب دراسة أو استشارة متخصصة')}
            <ArrowRight size={14} className="rtl:rotate-180" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {academicStudies.map((study) => (
            <article
              key={study.titleEn}
              className="flex flex-col justify-between rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6 sm:p-7 shadow-bento"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1 text-[11px] font-bold text-gold-light">
                  <ShieldCheck size={12} />
                  {t(study.badgeEn, study.badgeAr)}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-charcoal">
                  {t(study.titleEn, study.titleAr)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {t(study.summaryEn, study.summaryAr)}
                </p>
              </div>
              <a
                href={lh(study.href)}
                onClick={(e) => onNavigate(study.href, e)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink hover:text-charcoal"
              >
                {t('Explore reference', 'استكشف المرجع')}
                <ArrowRight size={13} className="rtl:rotate-180" />
              </a>
            </article>
          ))}
        </div>

        {/* Published Books Overview */}
        <div className="mt-16 rounded-[32px] border border-[#eae4d7] bg-charcoal p-7 sm:p-10 text-white">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-light">
                <BookOpen size={13} />
                {t('Books & Publications', 'الكتب والإصدارات')}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                {t('8 Specialized Publications (2023–2027).', '٨ إصدارات متخصصة (٢٠٢٣–٢٠٢٧).')}
              </h2>
            </div>
            <a
              href={lh('/#books')}
              onClick={(e) => onNavigate('/#books', e)}
              className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-5 py-2.5 text-xs font-bold text-charcoal"
            >
              {t('Browse Full Book Collection', 'تصفح مجموعة الكتب الكاملة')}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </a>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {staticBookItems.slice(0, 4).map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => onRead(book)}
                className="group rounded-2xl border border-white/10 bg-white/5 p-4 text-start transition-colors hover:border-gold/50 hover:bg-white/10"
              >
                <p className="text-[11px] font-bold text-gold-light">
                  {book.date ? new Date(book.date).getUTCFullYear() : ''}
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-white line-clamp-2 group-hover:text-gold-light">
                  {isArabic && book.titleAr ? book.titleAr : book.title}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Analytical Articles */}
        {featuredArticles.length > 0 && (
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                {t('Latest Analytical Articles', 'أحدث المقالات التحليلية')}
              </h2>
              <a
                href={lh('/articles/')}
                onClick={(e) => onNavigate('/articles/', e)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink hover:text-charcoal"
              >
                {t(`View all ${editions.articles.length} articles`, `عرض جميع المقالات (${editions.articles.length})`)}
                <ArrowRight size={13} className="rtl:rotate-180" />
              </a>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredArticles.map((art, idx) => (
                <ReadCard
                  key={art.id ?? idx}
                  item={art}
                  onRead={onRead}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
                >
                  <div className="h-44 w-full overflow-hidden bg-charcoal">
                    <DirectImage
                      src={art.image}
                      alt={isArabic && art.titleAr ? art.titleAr : art.title}
                      fallbackSrc="/assets/germien-amer-book-signing.webp"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-500">
                        {dateLabel(art.date)} · {t('Dr. Germien Amer', 'د. جرمين عامر')}
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-charcoal line-clamp-2 group-hover:text-gold-dark">
                        {isArabic && art.titleAr ? art.titleAr : art.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-neutral-600 line-clamp-2">
                        {htmlToPlainText(isArabic && art.descriptionAr ? art.descriptionAr : art.description)}
                      </p>
                    </div>
                  </div>
                </ReadCard>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
