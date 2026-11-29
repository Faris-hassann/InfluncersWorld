import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  AudioLines,
  CalendarDays,
  ChevronRight,
  FileText,
  Mic2,
  Newspaper,
  Play,
  Radio,
} from 'lucide-react';
import { htmlToPlainText } from '../lib/api';
import { dateLabel, type Editions, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { DirectImage } from './lib_proxy';

const faqs = [
  {
    qEn: 'Who is Dr. Germien Amer?',
    qAr: 'من هي د. جرمين عامر؟',
    aEn: 'Dr. Germien Amer is an Egyptian media and corporate communication leader, author and researcher in influencer media. She has led corporate and internal communication at The United Bank since 2007, holds a PhD in Mass Communication, and founded Influencers Planet.',
    aAr: 'د. جرمين عامر إعلامية مصرية وقائدة في مجال الاتصال المؤسسي، وكاتبة وباحثة في إعلام المؤثرين. تقود الاتصال المؤسسي والداخلي في المصرف المتحد منذ عام ٢٠٠٧، وتحمل دكتوراه في الإعلام، وأسست منصة كوكب المؤثرين.',
  },
  {
    qEn: 'What is Influencers Planet (كوكب المؤثرين)?',
    qAr: 'ما هو كوكب المؤثرين (Influencers Planet)؟',
    aEn: 'Influencers Planet is a bilingual knowledge and media platform founded by Dr. Germien Amer and dedicated to the influence industry. It spans eight books, over 100 articles, academic research, and the #Influencers_Planet podcast on Cairo Business Radio.',
    aAr: 'كوكب المؤثرين هو منصة معرفية وإعلامية ثنائية اللغة أسستها د. جرمين عامر ومخصصة لصناعة التأثير. تضم ثمانية كتب وأكثر من ١٠٠ مقال وأبحاثاً أكاديمية وبودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة.',
  },
  {
    qEn: 'What books has Dr. Germien Amer written?',
    qAr: 'ما هي الكتب التي ألّفتها د. جرمين عامر؟',
    aEn: 'She has published seven books and signed the agreement for her eighth, The Architects of Media Influence on Influencer Planet. Titles include The Power of Influencers on Social Media (2023), 50 Metaversal Shots (2024, also in Braille), Influencers Planet (2025), Tales of Influencer Planet (2026), and Cyber Crime Theatre (2026).',
    aAr: 'أصدرت سبعة كتب ووقّعت عقد كتابها الثامن «مهندسو التأثير الإعلامي على كوكب المؤثرين». ومن أبرز عناوينها: قوة المؤثرين عبر وسائل التواصل الاجتماعي (٢٠٢٣)، و٥٠ لقطة ميتافيرسية (٢٠٢٤ - متاح أيضاً بطريقة برايل)، وكوكب المؤثرين (٢٠٢٥)، وحكايات كوكب المؤثرين (٢٠٢٦)، ومسرح الجريمة السيبرانية (٢٠٢٦).',
  },
  {
    qEn: 'What is the code of conduct for influencers?',
    qAr: 'ما هو ميثاق الشرف المهني للمؤثرين؟',
    aEn: 'Dr. Amer launched the region’s first ethical and professional code of conduct for influencers segmented by age, establishing clear standards for transparency, paid-content disclosure, and child influencer protection.',
    aAr: 'أطلقت د. عامر أول ميثاق شرف مهني وأخلاقي للمؤثرين في المنطقة مصنفاً حسب الفئات العمرية، ليضع معايير واضحة للشفافية والإفصاح عن المحتوى المدفوع وحماية الأطفال المؤثرين.',
  },
  {
    qEn: 'How can I invite Dr. Germien Amer to speak?',
    qAr: 'كيف يمكنني دعوة د. جرمين عامر للتحدث؟',
    aEn: 'Use the Contact us form below and select Speaking invitation or Media inquiry. Include the event date, format, audience, and language (Arabic or English).',
    aAr: 'استخدم نموذج «تواصل معنا» أدناه واختر «دعوة للتحدث» أو «استفسار إعلامي»، مع توضيح تاريخ الفعالية وطبيعتها والجمهور واللغة (العربية أو الإنجليزية).',
  },
] as const;

export function EditorialSections({
  editions,
  onRead,
  onNavigate,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { isArabic, t } = useLanguage();

  const filteredArticles =
    selectedCategory === 'all'
      ? editions.articles
      : editions.articles.filter(
          (art) => art.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  const visibleArticles = filteredArticles.slice(0, 6);
  const leadNews = editions.news[0];
  const moreNews = editions.news.slice(1, 5);

  return (
    <>
      {/* ARTICLES SECTION */}
      <section id="articles" className="bg-[#faf9f6] py-20 sm:py-28 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                <FileText size={13} />
                {t('Articles · Ideas & Analysis', 'المقالات · أفكار وتحليلات')}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
                {t(
                  'Specialized Columns on Influence & Digital Culture.',
                  'مقالات متخصصة في صناعة التأثير والثقافة الرقمية.'
                )}
              </h2>
            </div>

            {editions.categories.length > 0 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter articles by category', 'تصفية المقالات حسب التصنيف')}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                    selectedCategory === 'all'
                      ? 'bg-charcoal text-white'
                      : 'border border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'
                  }`}
                >
                  {t(`All (${editions.articles.length})`, `الكل (${editions.articles.length})`)}
                </button>
                {editions.categories.map((cat) => {
                  const active = selectedCategory.toLowerCase() === cat.nameEn.toLowerCase();
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.nameEn)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                        active
                          ? 'bg-gold-metallic text-charcoal'
                          : 'border border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'
                      }`}
                    >
                      {isArabic && cat.nameAr ? cat.nameAr : cat.nameEn}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {visibleArticles.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleArticles.map((art, idx) => (
                <button
                  key={art.id ?? idx}
                  type="button"
                  onClick={() => onRead(art)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-charcoal">
                    <DirectImage
                      src={art.image}
                      alt={isArabic && art.titleAr ? art.titleAr : art.title}
                      fallbackSrc="/assets/germien-amer-book-signing.jpg"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {art.category && (
                      <span className="absolute top-3 left-3 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-bold text-gold-light backdrop-blur-sm">
                        {art.category}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold text-neutral-500">
                        {dateLabel(art.date) || t('Article', 'مقال')}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-charcoal group-hover:text-gold-dark transition-colors line-clamp-2">
                        {isArabic && art.titleAr ? art.titleAr : art.title}
                      </h3>
                      {!isArabic && art.titleAr && (
                        <p lang="ar" dir="rtl" className="mt-1 text-xs font-medium text-gold-ink line-clamp-1">
                          {art.titleAr}
                        </p>
                      )}
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                        {htmlToPlainText(
                          isArabic && art.descriptionAr ? art.descriptionAr : art.description
                        )}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink">
                      {t('Read article', 'اقرأ المقال')}
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-3xl border border-[#eae4d7] bg-white p-8 text-center text-sm text-neutral-500">
              {editions.loading
                ? t('Loading articles from Influencers Planet…', 'جارٍ تحميل المقالات من كوكب المؤثرين…')
                : t('No articles match this category right now.', 'لا توجد مقالات مطابقة لهذا التصنيف حالياً.')}
            </p>
          )}

          <div className="mt-10 text-center">
            <a
              href="/articles/"
              onClick={(e) => onNavigate('/articles/', e)}
              className="btn-hover inline-flex items-center gap-2 rounded-full border border-[#d7cebb] bg-white px-6 py-3 text-xs font-bold text-charcoal hover:bg-charcoal hover:text-white"
            >
              {t(
                `View all articles (${filteredArticles.length})`,
                `عرض جميع المقالات (${filteredArticles.length})`
              )}
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* NEWS SECTION */}
      <section id="news" className="bg-white py-20 sm:py-28 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                <Newspaper size={13} />
                {t('News & Announcements', 'الأخبار والبيانات')}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
                {t('Latest Dispatches & Press.', 'أحدث الأخبار والتغطيات الصحفية.')}
              </h2>
            </div>
            <a
              href="/news/"
              onClick={(e) => onNavigate('/news/', e)}
              className="btn-hover self-start inline-flex items-center gap-2 rounded-full border border-[#d7cebb] bg-white px-5 py-2.5 text-xs font-bold text-charcoal hover:bg-charcoal hover:text-white"
            >
              {t(`View all news (${editions.news.length})`, `عرض كل الأخبار (${editions.news.length})`)}
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Featured Lead Story */}
          {leadNews && (
            <button
              type="button"
              onClick={() => onRead(leadNews)}
              className="group mt-10 grid w-full overflow-hidden rounded-[28px] border border-[#e5decb] bg-[#faf9f6] text-start shadow-bento transition-all duration-300 hover:border-gold/50 lg:grid-cols-12"
            >
              <div className="relative min-h-[260px] lg:col-span-6 overflow-hidden bg-charcoal">
                <DirectImage
                  src={leadNews.image}
                  alt={isArabic && leadNews.titleAr ? leadNews.titleAr : leadNews.title}
                  fallbackSrc="/assets/germien-amer-book-signing.jpg"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-gold-metallic px-3 py-1 text-[11px] font-bold text-charcoal shadow">
                  {t('Featured Dispatch', 'خبر رئيسي')}
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-ink">
                  {dateLabel(leadNews.date) || t('Latest News', 'أحدث الأخبار')}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-semibold leading-tight text-charcoal group-hover:text-gold-dark transition-colors sm:text-3xl">
                  {isArabic && leadNews.titleAr ? leadNews.titleAr : leadNews.title}
                </h3>
                {!isArabic && leadNews.titleAr && (
                  <p lang="ar" dir="rtl" className="mt-2 text-sm font-semibold text-neutral-500">
                    {leadNews.titleAr}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed text-neutral-600 line-clamp-4">
                  {htmlToPlainText(
                    isArabic && leadNews.descriptionAr ? leadNews.descriptionAr : leadNews.description
                  )}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-charcoal">
                  {t('Read full announcement', 'اقرأ الخبر كاملاً')}
                  <ArrowRight size={14} className="text-gold-dark transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          )}

          {/* Additional News Cards */}
          {moreNews.length > 0 && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {moreNews.map((item, idx) => (
                <button
                  key={item.id ?? idx}
                  type="button"
                  onClick={() => onRead(item)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-start transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-bento"
                >
                  <div className="h-40 w-full overflow-hidden bg-charcoal">
                    <DirectImage
                      src={item.image}
                      alt={isArabic && item.titleAr ? item.titleAr : item.title}
                      fallbackSrc="/assets/germien-amer-book-signing.jpg"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-500">
                        {dateLabel(item.date) || t('News', 'أخبار')}
                      </p>
                      <h4 className="mt-1.5 font-display text-sm font-semibold leading-snug text-charcoal group-hover:text-gold-dark line-clamp-3">
                        {isArabic && item.titleAr ? item.titleAr : item.title}
                      </h4>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-ink">
                      {t('Open story', 'اقرأ التفاصيل')} <ArrowRight size={12} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PODCAST & EVENTS SPLIT SHOWCASE (Marqo alternating style) */}
      <section className="bg-[#faf9f6] py-20 sm:py-28 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-20">
          {/* PODCAST */}
          <div
            id="podcast"
            className="grid items-center gap-8 rounded-[30px] bg-charcoal p-7 sm:p-12 text-white shadow-2xl lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-light">
                <Mic2 size={13} />
                {t('Podcast · Cairo Business Radio', 'البودكاست · راديو بيزنس القاهرة')}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                {t('#Influencers_Planet On Air.', 'بودكاست #كوكب_المؤثرين على الهواء.')}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {t(
                  'Two seasons hosted by Dr. Germien Amer on Cairo Business Radio, unpacking how influence is built, monetised, and regulated across Egypt and the Arab world.',
                  'موسمان من تقديم د. جرمين عامر على راديو بيزنس القاهرة، يناقشان كيف يُبنى التأثير ويُدار ويُنظّم في مصر والعالم العربي.'
                )}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://www.cairobusinessradio.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-5 py-3 text-xs font-bold text-charcoal shadow-gold-glow"
                >
                  <Radio size={15} />
                  {t('Cairo Business Radio', 'راديو بيزنس القاهرة')}
                </a>
                <a
                  href="https://www.youtube.com/@GermienAmer"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20"
                >
                  <Play size={14} />
                  {t('YouTube Channel', 'قناة يوتيوب')}
                </a>
                <a
                  href="/podcasts/"
                  onClick={(e) => onNavigate('/podcasts/', e)}
                  className="btn-hover inline-flex items-center gap-2 rounded-full border border-gold/40 bg-transparent px-5 py-3 text-xs font-bold text-gold-light hover:bg-gold-metallic hover:text-charcoal"
                >
                  {t('View all episodes', 'عرض جميع الحلقات')}
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              {/* Acoustic Visual Header */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-metallic text-charcoal">
                    <AudioLines size={22} />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold">
                      {t('Seasons 1 & 2', 'الموسمان الأول والثاني')}
                    </p>
                    <p className="text-xs text-neutral-400">
                      {t('Select an episode to inspect notes', 'اختر حلقة لعرض التفاصيل')}
                    </p>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-7" aria-hidden="true">
                  {[35, 70, 50, 95, 60, 85, 45, 75].map((h, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-gold-light/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {editions.podcast.slice(0, 3).map((ep, idx) => (
                <button
                  key={ep.id ?? idx}
                  type="button"
                  onClick={() => onRead(ep)}
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#23211d] p-4 text-start transition-all duration-300 hover:border-gold/50 hover:bg-[#2b2720]"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-gold-light">
                      {dateLabel(ep.date) || t('Podcast Episode', 'حلقة بودكاست')}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-white group-hover:text-gold-light">
                      {isArabic && ep.titleAr ? ep.titleAr : ep.title}
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-gold-light group-hover:bg-gold-metallic group-hover:text-charcoal transition-colors duration-300">
                    <Play size={14} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* EVENTS */}
          <div id="events" className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                <CalendarDays size={13} />
                {t('Events · On the Stage', 'الفعاليات · على المنصة')}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-4xl">
                {t(
                  'Book Fairs, Forums & Speaking Appearances.',
                  'معارض الكتب والمنتديات والندوات.'
                )}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t(
                  'From the Cairo International Book Fair to university seminars and international communication summits in Arabic and English.',
                  'من معرض القاهرة الدولي للكتاب إلى الندوات الجامعية وقمم الاتصال الدولية باللغتين العربية والإنجليزية.'
                )}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="btn-hover inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-bold text-white hover:bg-neutral-800"
                >
                  {t('Invite Dr. Amer to Speak', 'ادعُ د. جرمين للتحدث')}
                  <ArrowRight size={14} />
                </a>
                <a
                  href="/events/"
                  onClick={(e) => onNavigate('/events/', e)}
                  className="btn-hover inline-flex items-center gap-2 rounded-full border border-[#d7cebb] bg-white px-5 py-3 text-xs font-bold text-charcoal hover:bg-[#faf8f3]"
                >
                  {t('View all events', 'عرض جميع الفعاليات')}
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#e6dfd0] rounded-3xl border border-[#eae4d7] bg-white px-6 shadow-bento">
              {editions.events.slice(0, 6).map((ev, idx) => (
                <button
                  key={ev.id ?? idx}
                  type="button"
                  onClick={() => onRead(ev)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-start"
                >
                  <div>
                    <p className="text-xs font-semibold text-gold-ink">
                      {dateLabel(ev.date) || ev.kind}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-charcoal group-hover:text-gold-dark transition-colors">
                      {isArabic && ev.titleAr ? ev.titleAr : ev.title}
                    </h3>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#e5decb] text-charcoal transition-colors duration-300 group-hover:border-gold group-hover:bg-gold-metallic">
                    <ChevronRight size={16} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQO-STYLE SPLIT FAQ SECTION */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-4xl">
              {t('Frequently Asked Questions', 'الأسئلة الشائعة')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {t(
                'Answers about Influencers Planet, Dr. Germien Amer’s books, speaking engagements, and the ethical code of conduct.',
                'إجابات حول منصة كوكب المؤثرين، ومؤلفات د. جرمين عامر، والندوات، وميثاق الشرف المهني.'
              )}
            </p>
            <div className="mt-7 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal">
                {t('Got More Questions?', 'هل لديك المزيد من الأسئلة؟')}
              </h3>
              <p className="mt-1.5 text-sm text-neutral-600">
                {t(
                  'Reach out directly for media interviews, institutional workshops, or book orders.',
                  'تواصل معنا مباشرة للمقابلات الإعلامية أو ورش العمل المؤسسية أو طلبات الكتب.'
                )}
              </p>
              <a
                href="#contact"
                className="btn-hover mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-5 py-2.5 text-xs font-bold text-charcoal shadow-sm"
              >
                {t('Contact us', 'تواصل معنا')}
                <ArrowRight size={13} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.qEn}
                className="group rounded-2xl border border-[#eae4d7] bg-[#faf9f6] px-6 py-4 open:border-gold/50 open:bg-white transition-colors"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 list-none font-display text-sm sm:text-base font-semibold text-charcoal">
                  <span>{t(item.qEn, item.qAr)}</span>
                  <ChevronRight
                    size={16}
                    className="shrink-0 text-neutral-500 transition-transform group-open:rotate-90 group-open:text-gold-dark"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {t(item.aEn, item.aAr)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
