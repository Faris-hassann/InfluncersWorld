import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ItemGrid, ItemLink, ItemRows, useItemText } from '../components/Items';
import { SocialLinks } from '../components/Footer';
import { PhotoFrame, ButtonLink, Container, ExternalLink, JoinBand, PageHeader, Section, SectionHeading, buttonClass } from '../components/ui';
import type { Text } from '../content/text';
import { htmlToPlainText } from '../lib/api';
import { arabicDigits, dateLabel, textParagraphs, useLibrary, videoUrl, type ReadingItem } from '../lib/editions';
import type { ContentDetail } from '../lib/content';
import { DirectImage } from '../lib/images';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';
import { ARTICLE_TOPICS, resolveArticleTopic } from '../lib/topics';

const YOUTUBE = 'https://www.youtube.com/@GermienAmer';
const RADIO = 'https://www.cairobusinessradio.com/';

// ---------------------------------------------------------------------------
// Articles, news and events
// ---------------------------------------------------------------------------

export type LibraryKind = 'articles' | 'news' | 'events';

const libraryCopy: Record<LibraryKind, { title: Text; intro: Text; search: Text }> = {
  articles: {
    title: { en: 'Articles', ar: 'المقالات' },
    intro: {
      en: 'Columns and analysis by Dr. Germien Amer on influence, AI, online safety, the creator economy and ethics.',
      ar: 'مقالات وتحليلات د. جرمين عامر عن صناعة التأثير والذكاء الاصطناعي والأمان الرقمي واقتصاد المحتوى والأخلاقيات.',
    },
    search: { en: 'Search articles', ar: 'ابحث في المقالات' },
  },
  news: {
    title: { en: 'News', ar: 'الأخبار' },
    intro: {
      en: 'Announcements, awards, book releases and press coverage.',
      ar: 'إعلانات وتكريمات وإصدارات كتب وتغطيات صحفية.',
    },
    search: { en: 'Search news', ar: 'ابحث في الأخبار' },
  },
  events: {
    title: { en: 'Events', ar: 'الفعاليات' },
    intro: {
      en: 'Talks, panels, university seminars and book signings, in Arabic and English.',
      ar: 'ندوات وجلسات نقاشية ولقاءات جامعية وحفلات توقيع، بالعربية والإنجليزية.',
    },
    search: { en: 'Search events', ar: 'ابحث في الفعاليات' },
  },
};

export function LibraryPage({ kind }: { kind: LibraryKind }) {
  const { isArabic, t, tx } = useLanguage();
  const library = useLibrary();
  const [topic, setTopic] = useState('all');
  const [query, setQuery] = useState('');
  const copy = libraryCopy[kind];
  const items = library[kind];
  const count = (value: number) => (isArabic ? arabicDigits(value) : String(value));

  const topics = useMemo(
    () =>
      kind === 'articles'
        ? ARTICLE_TOPICS.map((entry) => ({ ...entry, count: items.filter((item) => item.topicId === entry.id).length })).filter((entry) => entry.count)
        : [],
    [kind, items]
  );

  const visible = useMemo(() => {
    const words = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (topic === 'all' || item.topicId === topic) &&
        (!words ||
          [item.title, item.titleAr, htmlToPlainText(item.description), htmlToPlainText(item.descriptionAr)].some((text) =>
            text?.toLowerCase().includes(words)
          ))
    );
  }, [items, query, topic]);

  const chip = (id: string, label: string, total: number) => (
    <button
      key={id}
      type="button"
      aria-pressed={topic === id}
      onClick={() => setTopic(id)}
      className="min-h-[44px] rounded-full border border-[#cfc5ae] bg-white px-4 py-2 text-sm font-semibold transition-colors duration-300 hover:border-gold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
    >
      {label} ({count(total)})
    </button>
  );

  return (
    <>
      <PageHeader title={tx(copy.title)} intro={tx(copy.intro)}>
        {kind === 'events' && <ButtonLink href="/contact/">{t('Invite Dr. Germien to speak', 'ادعُ د. جرمين للتحدث')}</ButtonLink>}
      </PageHeader>
      <Container className="pb-24 pt-10">
        <label className="relative block max-w-xl">
          <span className="sr-only">{tx(copy.search)}</span>
          <Search size={20} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tx(copy.search)} className="field !rounded-full !ps-12" />
        </label>
        {topics.length > 1 && (
          <div role="group" aria-label={t('Filter by topic', 'تصفية حسب الموضوع')} className="mt-5 flex flex-wrap gap-2">
            {chip('all', t('All', 'الكل'), items.length)}
            {topics.map((entry) => chip(entry.id, t(entry.shortEn, entry.shortAr), entry.count))}
          </div>
        )}
        <div className="mt-12" aria-live="polite">
          {visible.length > 0 ? (
            <ItemGrid items={visible} level={2} />
          ) : (
            <p className="text-lg">
              {library.loading
                ? t('Loading…', 'جارٍ التحميل…')
                : t('Nothing matches your search. Try a shorter word or another topic.', 'لا توجد نتائج. جرّب كلمة أقصر أو موضوعًا آخر.')}
            </p>
          )}
        </div>
      </Container>
    </>
  );
}

// ---------------------------------------------------------------------------
// One article or news item
// ---------------------------------------------------------------------------

export function DetailPage({ detail }: { detail: ContentDetail | undefined }) {
  const { isArabic, language, t } = useLanguage();
  const library = useLibrary();

  if (!detail) {
    return (
      <Container className="py-32">
        <p role="status">{t('Loading…', 'جارٍ التحميل…')}</p>
      </Container>
    );
  }

  const isArticle = detail.kind === 'articles';
  const showArabic = isArabic && Boolean(detail.descriptionAr?.trim());
  const title = isArabic && detail.titleAr ? detail.titleAr : detail.title;
  const topic = isArticle
    ? resolveArticleTopic({
        category: detail.category,
        categoryAr: detail.categoryAr,
        title: detail.title,
        titleAr: detail.titleAr,
        description: detail.description,
      })
    : null;
  const paragraphs = textParagraphs(showArabic ? detail.descriptionAr! : detail.description);
  const video = videoUrl(detail.video);
  const [cover, ...photos] = detail.images?.length ? detail.images : detail.image ? [detail.image] : [];

  // Same topic first, then the rest.
  const others = library[detail.kind].filter((item) => item.id !== detail.id);
  const related = [...others.filter((item) => topic && item.topicId === topic.id), ...others.filter((item) => !topic || item.topicId !== topic.id)].slice(0, 3);

  return (
    <>
      <article className="pb-20">
        <PageHeader
          back={{ href: `/${detail.kind}/`, label: isArticle ? t('All articles', 'كل المقالات') : t('All news', 'كل الأخبار') }}
          title={title}
        />
        <Container>
          <p className="mx-auto max-w-prose text-center text-ink-soft">
            {isArticle && (
              <Link href="/founder/" className="text-link">
                {t('Dr. Germien Amer', 'د. جرمين عامر')}
              </Link>
            )}
            {isArticle && t(', ', '، ')}
            <time dateTime={detail.date.slice(0, 10)}>{dateLabel(detail.date, language)}</time>
            {topic && <span className="block">{isArabic ? topic.nameAr : topic.nameEn}</span>}
          </p>
          {cover && (
            <DirectImage src={cover} alt="" loading="eager" className="mt-10 max-h-[560px] w-full rounded-3xl bg-mist object-cover" />
          )}
          <div
            lang={showArabic ? 'ar' : 'en'}
            dir={showArabic ? 'rtl' : 'ltr'}
            className="mx-auto mt-12 max-w-prose space-y-6 text-lg leading-[1.9]"
          >
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {photos.length > 0 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((src, index) => (
                <DirectImage key={src} src={src} alt={t(`Photo ${index + 2}: ${title}`, `صورة ${index + 2}: ${title}`)} className="aspect-[4/3] w-full rounded-xl object-cover" />
              ))}
            </div>
          )}
          {video && (
            <p className="mx-auto mt-10 max-w-prose">
              <ExternalLink href={video} className={buttonClass('secondary')}>
                {t('Watch the video', 'شاهد الفيديو')}
              </ExternalLink>
            </p>
          )}
        </Container>
      </article>
      {related.length > 0 && (
        <Section tone="mist">
          <SectionHeading title={isArticle ? t('More articles', 'مقالات أخرى') : t('More news', 'أخبار أخرى')} />
          <ItemGrid items={related} />
        </Section>
      )}
      <div className="pt-20">
        <JoinBand />
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Books
// ---------------------------------------------------------------------------

export function BookCovers({ items }: { items: ReadingItem[] }) {
  const { isArabic, t } = useLanguage();
  const text = useItemText();
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-10">
      {items.map((book) => {
        const year = new Date(book.date!).getUTCFullYear();
        const label = isArabic ? arabicDigits(year) : String(year);
        return (
          <li key={book.id}>
            <ItemLink item={book} className="group block w-full">
              <img src={book.image} alt="" loading="lazy" className="aspect-[5/7] w-full rounded-2xl bg-mist object-contain" />
              <span className="mt-4 block font-display font-semibold leading-snug group-hover:text-gold-ink">{text.title(book)}</span>
              <span className="mt-1 block text-sm text-ink-soft">{year >= 2027 ? t(`Due in ${label}`, `يصدر في ${label}`) : label}</span>
            </ItemLink>
          </li>
        );
      })}
    </ul>
  );
}

export function BooksPage() {
  const { t } = useLanguage();
  const { books } = useLibrary();
  return (
    <>
      <PageHeader
        title={t('Books', 'الكتب')}
        intro={t(
          'Seven published books by Dr. Germien Amer, with an eighth due in 2027. Choose a cover to read about it or request a copy.',
          'سبعة كتب منشورة للدكتورة جرمين عامر، والثامن يصدر في ٢٠٢٧. اختر غلافًا لتقرأ عن الكتاب أو تطلب نسخة.'
        )}
      />
      <Container className="pb-24 pt-14">
        <BookCovers items={books} />
      </Container>
    </>
  );
}

// ---------------------------------------------------------------------------
// Podcast
// ---------------------------------------------------------------------------

export function PodcastPage() {
  const { t } = useLanguage();
  const { podcast, podcastsLoading } = useLibrary();
  return (
    <>
      <PageHeader
        title={t('The #Influencer_Planet podcast', 'بودكاست #كوكب_المؤثرين')}
        intro={t(
          'Dr. Germien Amer hosted two seasons on Cairo Business Radio. She explores how influence is built, how creators earn from it, and how it is regulated in Egypt and the Arab world.',
          'قدّمت د. جرمين عامر موسمين على راديو بيزنس القاهرة، تناولت فيهما كيف يُبنى التأثير، وكيف يحقق صنّاع المحتوى الدخل منه، وكيف يُنظَّم في مصر والعالم العربي.'
        )}
        image={
          <PhotoFrame>
            <img src="/assets/aboutusMobile1.webp" alt={t('A presenter speaking into a studio microphone', 'مقدّم يتحدث في ميكروفون الاستوديو')} className="aspect-[3/2] w-full object-cover" />
          </PhotoFrame>
        }
      >
        <ExternalLink href={YOUTUBE} className={buttonClass()}>
          {t('Watch on YouTube', 'شاهد على يوتيوب')}
        </ExternalLink>
        <ExternalLink href={RADIO}>{t('Visit Cairo Business Radio', 'زُر راديو بيزنس القاهرة')}</ExternalLink>
      </PageHeader>
      {podcast.length > 0 || podcastsLoading ? (
        <Section>
          <SectionHeading title={t('Episodes', 'الحلقات')} />
          {podcastsLoading ? <p role="status">{t('Loading…', 'جارٍ التحميل…')}</p> : <ItemGrid items={podcast} />}
        </Section>
      ) : (
        <div className="h-20" />
      )}
      <JoinBand />
    </>
  );
}

// ---------------------------------------------------------------------------
// Research and media center
// ---------------------------------------------------------------------------

const references: readonly { href: string; title: Text; about: Text; link: Text }[] = [
  {
    href: '/books/',
    title: {
      en: 'The Effect of Social Media Influencers’ Communications on Generation-Z Towards e-Banking',
      ar: 'تأثير اتصالات مؤثري مواقع التواصل الاجتماعي على الجيل Z تجاه الخدمات المصرفية الإلكترونية',
    },
    about: {
      en: 'A Scopus-indexed study from 2023. It follows online banking campaigns in Egypt and examines how influencers affect young people’s money habits, trust and use of e-payments.',
      ar: 'دراسة مفهرسة في سكوبس عام ٢٠٢٣، تتناول حملات مصرفية رقمية في مصر وأثر المؤثرين في عادات الشباب المالية وثقتهم واستخدامهم للمدفوعات الإلكترونية.',
    },
    link: { en: 'Find it in the books', ar: 'تجدها ضمن الكتب' },
  },
  {
    href: '/code-of-conduct/',
    title: { en: 'Professional and ethical code of conduct for influencers', ar: 'ميثاق الشرف المهني والأخلاقي للمؤثرين' },
    about: {
      en: 'Egypt’s first code for influencers that is divided by age group. It covers paid content, children, intellectual property, online safety and accountability.',
      ar: 'أول ميثاق للمؤثرين في مصر مصنّف حسب الفئات العمرية. يشمل المحتوى المدفوع وحماية الأطفال والملكية الفكرية والأمان الرقمي والمساءلة.',
    },
    link: { en: 'Read the code', ar: 'اقرأ الميثاق' },
  },
  {
    href: '/collaboration-agreement/',
    title: { en: 'Influencer and agency contract template', ar: 'نموذج عقد التعاون بين المؤثر والوكالة' },
    about: {
      en: 'A reference for the scope of work, delivery, payment, disclosure and disputes between creators and agencies.',
      ar: 'مرجع لنطاق العمل والتسليم والمقابل المالي والإفصاح وتسوية النزاعات بين صنّاع المحتوى والوكالات.',
    },
    link: { en: 'Open the template', ar: 'افتح النموذج' },
  },
];

export function ResearchPage() {
  const { t, tx } = useLanguage();
  const { articles, books } = useLibrary();
  return (
    <>
      <PageHeader
        title={t('Research and reference documents', 'الأبحاث والوثائق المرجعية')}
        intro={t(
          'Studies, standards and publications for students, researchers and professionals in digital influence.',
          'دراسات ومعايير وإصدارات للطلاب والباحثين والمهنيين في مجال التأثير الرقمي.'
        )}
      >
        <ButtonLink href="/join/research-contributor/">{t('Contribute research', 'ساهم بأبحاثك')}</ButtonLink>
        <Link href="/contact/" className="text-link">
          {t('Request a study or consultation', 'اطلب دراسة أو استشارة')}
        </Link>
      </PageHeader>
      <Section>
        <ul className="space-y-5">
          {references.map((item) => (
            <li key={item.href} className="card grid gap-4 p-7 sm:p-10 md:grid-cols-2 md:gap-14">
              <h2 className="text-2xl leading-snug">{tx(item.title)}</h2>
              <div>
                <p className="text-ink-soft">{tx(item.about)}</p>
                <p className="mt-4">
                  <Link href={item.href} className="text-link">
                    {tx(item.link)}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="mist">
        <SectionHeading title={t('Books', 'الكتب')} link={{ href: '/books/', label: t('All books', 'كل الكتب') }} />
        <BookCovers items={books.slice(0, 4)} />
      </Section>
      <Section>
        <SectionHeading title={t('Latest articles', 'أحدث المقالات')} link={{ href: '/articles/', label: t('All articles', 'كل المقالات') }} />
        <ItemGrid items={articles.slice(0, 3)} />
      </Section>
    </>
  );
}

export function MediaCenterPage() {
  const { t } = useLanguage();
  const { news, events } = useLibrary();
  return (
    <>
      <PageHeader
        title={t('Media center', 'المركز الإعلامي')}
        intro={t(
          'News, events and the podcast in one place, with a direct contact for journalists.',
          'الأخبار والفعاليات والبودكاست في مكان واحد، مع قناة تواصل مباشرة للصحفيين.'
        )}
        image={
          <PhotoFrame>
            <img src="/assets/germien-amer-book-signing.webp" alt={t('Dr. Germien Amer at a book signing', 'د. جرمين عامر في حفل توقيع كتاب')} className="aspect-[3/2] w-full object-cover object-top" />
          </PhotoFrame>
        }
      >
        <a href="mailto:contact@influencersplanet.com" className={buttonClass()}>
          {t('Email the media team', 'راسل الفريق الإعلامي')}
        </a>
        <Link href="/podcasts/" className="text-link">
          {t('Listen to the podcast', 'استمع إلى البودكاست')}
        </Link>
      </PageHeader>
      <Section>
        <SectionHeading title={t('News', 'الأخبار')} link={{ href: '/news/', label: t('All news', 'كل الأخبار') }} />
        <ItemRows items={news.slice(0, 5)} />
      </Section>
      <Section tone="mist">
        <SectionHeading title={t('Events', 'الفعاليات')} link={{ href: '/events/', label: t('All events', 'كل الفعاليات') }} />
        <ItemGrid items={events.slice(0, 3)} />
      </Section>
      <Section id="media-contact">
        <h2 className="title-lg">{t('For journalists', 'للصحفيين')}</h2>
        <p className="mt-4 max-w-prose text-lg text-ink-soft">
          {t('For interviews, statements, speaking invitations or media partnerships, email ', 'لطلب حوار أو تصريح أو مشاركة أو شراكة إعلامية، راسلنا على ')}
          <a href="mailto:contact@influencersplanet.com" className="text-link">
            contact@influencersplanet.com
          </a>
        </p>
        <div className="mt-6">
          <SocialLinks owner="platform" />
        </div>
      </Section>
    </>
  );
}
