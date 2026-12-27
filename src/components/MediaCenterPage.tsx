import { useMemo, useState } from 'react';
import { Copy, Download, Mail, Newspaper } from 'lucide-react';
import { founder, founderBio } from '../content/founder';
import type { Editions, ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { Archive, type ArchiveEntry, type ArchiveType } from './Archive';
import { PageHero, PillLink, type Navigate } from './PageParts';
import { ShareLinks } from './Shared';
import { platformSocials } from './SocialIcons';

const types: readonly ArchiveType[] = [
  { id: 'news', en: 'News and Press Releases', ar: 'الأخبار والبيانات الصحفية' },
  { id: 'interviews', en: 'Podcast and Media Interviews', ar: 'البودكاست واللقاءات الإعلامية' },
  { id: 'events', en: 'Events and Speaking Engagements', ar: 'الفعاليات والمشاركات' },
  { id: 'articles', en: 'Articles and Editorial Contributions', ar: 'المقالات والمساهمات التحريرية' },
];

const photos = [
  { file: '/assets/founder/germien-amer-portrait.jpg', preview: '/assets/founder/germien-amer-portrait.webp', en: 'Portrait', ar: 'صورة شخصية' },
  { file: '/assets/founder/germien-amer-book-signing.jpg', preview: '/assets/founder/germien-amer-book-signing.webp', en: 'Book signing', ar: 'توقيع كتاب' },
  { file: '/assets/founder/germien-amer-leaders-award.jpg', preview: '/assets/founder/germien-amer-leaders-award.webp', en: 'Leaders award', ar: 'جائزة Leaders' },
  { file: '/assets/brand/logo.jpg', preview: '/assets/brand/logo.jpg', en: 'Influencer Planet logo', ar: 'شعار كوكب المؤثرين بالإنجليزية' },
  { file: '/assets/brand/arabiclogo.jpeg', preview: '/assets/brand/logo-mark-ar.webp', en: 'Influencer Planet Arabic logo', ar: 'شعار كوكب المؤثرين بالعربية' },
];

function PressKit() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState('');
  const download = () => {
    const text = `${founder.name.en}\n${founder.roles.en}\n\n${founderBio.en}\n\n${founder.name.ar}\n${founder.roles.ar}\n\n${founderBio.ar}\n`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' }));
    link.download = 'dr-germien-amer-biography.txt';
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      // Clipboard access was refused; the text can still be selected or downloaded.
    }
  };
  return (
    <section id="press-kit" aria-labelledby="press-kit-heading" className="scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="press-kit-heading" className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">{t('Press kit', 'الملف الصحفي')}</h2>
          <p className="mt-2 text-sm text-neutral-600">{t('Founder biography, photographs and logo for editorial use.', 'السيرة الذاتية للمؤسسة والصور والشعار للاستخدام التحريري.')}</p>
        </div>
        <button type="button" onClick={download} className="btn-hover inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold text-white">
          <Download size={14} /> {t('Download biography', 'تنزيل السيرة الذاتية')}
        </button>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {([['en', 'English', 'ltr'], ['ar', 'العربية', 'rtl']] as const).map(([lang, label, dir]) => (
          <div key={lang} lang={lang} dir={dir} className="rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-charcoal">{label}</h3>
              <button type="button" onClick={() => copy(lang, founderBio[lang])} className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink">
                <Copy size={13} /> {copied === lang ? t('Copied', 'تم النسخ') : t('Copy text', 'نسخ النص')}
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">{founderBio[lang]}</p>
          </div>
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {photos.map((photo) => (
          <li key={photo.file}>
            <a href={photo.file} download className="group block overflow-hidden rounded-2xl border border-[#eae4d7] bg-white">
              <img src={photo.preview} alt={t(photo.en, photo.ar)} loading="lazy" className={`aspect-[4/3] w-full ${photo.file.includes('logo') ? 'object-contain p-4' : 'object-cover object-[50%_60%]'}`} />
              <span className="flex items-center justify-between gap-2 px-4 py-3 text-xs font-bold text-charcoal group-hover:text-gold-ink">
                {t(photo.en, photo.ar)} <Download size={14} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function MediaCenterPage({ editions, onRead, onNavigate }: { editions: Editions; onRead: (item: ReadingItem) => void; onNavigate: Navigate }) {
  const { t } = useLanguage();
  const [type, setType] = useState('all');

  // A news record is listed once: as an interview, as an event, or as news.
  const entries = useMemo<ArchiveEntry[]>(() => {
    const isInterview = (item: ReadingItem) => /\b(?:interview|radio show)\b/i.test(item.title);
    const events = editions.events.filter((item) => !isInterview(item));
    const eventIds = new Set(events.map((item) => item.id).filter(Boolean));
    return [
      ...editions.news.filter((item) => !(item.id && eventIds.has(item.id))).map((item) => ({ item, type: isInterview(item) ? 'interviews' : 'news' })),
      ...editions.podcast.map((item) => ({ item, type: 'interviews' })),
      ...events.map((item) => ({ item, type: 'events' })),
      ...editions.articles.map((item) => ({ item, type: 'articles' })),
    ];
  }, [editions]);

  return (
    <div className="bg-white">
      <PageHero
        icon={Newspaper}
        badge={t('News · Interviews · Events · Articles', 'أخبار · لقاءات · فعاليات · مقالات')}
        title={t('Media Center', 'المركز الإعلامي')}
        intro={t(
          'The Influencer Planet Media Center brings together our latest news, media appearances, podcast episodes, events, publications and professional contributions to the digital influence industry.',
          'المركز الإعلامي لكوكب المؤثرين نافذة على أحدث الأخبار والبيانات الصحفية واللقاءات الإعلامية وحلقات البودكاست والفعاليات والمشاركات المهنية والإصدارات المتخصصة في صناعة التأثير الرقمي.'
        )}
      >
        <PillLink href="/media-center/#media-contact" onNavigate={onNavigate}>{t('Media Inquiries', 'الاستفسارات الإعلامية')}</PillLink>
        <PillLink href="/media-center/#press-kit" onNavigate={onNavigate} variant="glass">{t('Press Kit', 'الملف الصحفي')}</PillLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section aria-label={t('Media archive', 'الأرشيف الإعلامي')}>
          <Archive entries={entries} types={types} type={type} onType={setType} splitEvents loading={editions.loading} onRead={onRead} />
        </section>

        <PressKit />

        <section id="media-contact" className="scroll-mt-28 rounded-3xl bg-charcoal p-8 text-white sm:p-10">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{t('Media Inquiries', 'الاستفسارات الإعلامية')}</h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-neutral-300">
            {t(
              'For interviews, statements, speaking invitations or media partnerships, contact our team. Please include your outlet, topic and deadline.',
              'لطلبات الحوارات والتصريحات ودعوات التحدث والشراكات الإعلامية، تواصل مع فريقنا مع ذكر اسم الوسيلة الإعلامية والموضوع والموعد النهائي.'
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="mailto:info@influencer-planet.com?subject=Media%20inquiry" className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-4 py-3 text-xs font-bold text-charcoal sm:px-6 sm:text-sm">
              <Mail size={15} className="shrink-0" />
              info@influencer-planet.com
            </a>
            <PillLink href="/#contact" onNavigate={onNavigate} variant="glass">{t('Contact Form', 'نموذج التواصل')}</PillLink>
            {platformSocials.map(({ name, nameAr, href, icon: Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={t(`Influencer Planet on ${name}`, `كوكب المؤثرين على ${nameAr}`)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 hover:border-gold-light hover:text-gold-light">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </section>

        <ShareLinks path="/media-center/" title={t('Influencer Planet Media Center', 'المركز الإعلامي لكوكب المؤثرين')} />
      </div>
    </div>
  );
}
