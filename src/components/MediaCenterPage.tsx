import { BookOpen, CalendarDays, Mail, Mic2, Newspaper } from 'lucide-react';
import type { Editions, ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { EditionStrip, LinkCards, PageHero, PillLink, type LinkCard, type Navigate } from './PageParts';
import { platformSocials } from './SocialIcons';

const sections: readonly LinkCard[] = [
  { href: '/news/', icon: Newspaper, titleEn: 'News', titleAr: 'الأخبار', textEn: 'Announcements and press releases.', textAr: 'الإعلانات والبيانات الصحفية.' },
  { href: '/podcasts/', icon: Mic2, titleEn: 'Podcast', titleAr: 'البودكاست', textEn: '#Influencer_Planet on Cairo Business Radio.', textAr: 'بودكاست كوكب المؤثرين على راديو بيزنس القاهرة.' },
  { href: '/events/', icon: CalendarDays, titleEn: 'Events', titleAr: 'الفعاليات', textEn: 'Talks, panels, and book signings.', textAr: 'ندوات وجلسات نقاشية وحفلات توقيع.' },
  { href: '/articles/', icon: BookOpen, titleEn: 'Articles', titleAr: 'المقالات', textEn: 'Columns and analysis by Dr. Germien Amer.', textAr: 'مقالات وتحليلات د. جرمين عامر.' },
];

export function MediaCenterPage({
  editions,
  onRead,
  onNavigate,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: Navigate;
}) {
  const { t } = useLanguage();
  return (
    <div className="bg-white">
      <PageHero
        icon={Newspaper}
        badge={t('News · Podcast · Events', 'أخبار · بودكاست · فعاليات')}
        title={t('Media Center', 'المركز الإعلامي')}
        intro={t(
          'Everything published and broadcast by Influencer Planet in one place, with a direct contact for journalists and media organizations.',
          'كل ما ينشره ويبثه كوكب المؤثرين في مكان واحد، مع قناة تواصل مباشرة للصحفيين والمؤسسات الإعلامية.'
        )}
        onNavigate={onNavigate}
      >
        <PillLink href="/media-center/#media-contact" onNavigate={onNavigate}>{t('Media Inquiries', 'الاستفسارات الإعلامية')}</PillLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section>
          <h2 className="mb-6 font-display text-2xl font-semibold text-charcoal sm:text-3xl">{t('Browse by Section', 'تصفح الأقسام')}</h2>
          <LinkCards cards={sections} onNavigate={onNavigate} />
        </section>
        <EditionStrip title={t('Latest News', 'أحدث الأخبار')} items={editions.news} allHref="/news/" onRead={onRead} onNavigate={onNavigate} />
        <EditionStrip title={t('Podcast', 'البودكاست')} items={editions.podcast} allHref="/podcasts/" onRead={onRead} onNavigate={onNavigate} />
        <EditionStrip title={t('Events', 'الفعاليات')} items={editions.events} allHref="/events/" onRead={onRead} onNavigate={onNavigate} />

        <section id="media-contact" className="rounded-3xl bg-charcoal p-8 text-white sm:p-10">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{t('Media Inquiries', 'الاستفسارات الإعلامية')}</h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-neutral-300">
            {t(
              'For interviews, statements, speaking invitations, or media partnerships, contact our team directly.',
              'لطلبات الحوارات والتصريحات ودعوات التحدث والشراكات الإعلامية، تواصل مع فريقنا مباشرة.'
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="mailto:contact@influencersplanet.com"
              className="btn-hover inline-flex items-center gap-2 rounded-full bg-gold-metallic px-4 py-3 text-xs font-bold text-charcoal sm:px-6 sm:text-sm"
            >
              <Mail size={15} className="shrink-0" />
              contact@influencersplanet.com
            </a>
            {platformSocials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Influencer Planet ${name}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 hover:border-gold-light hover:text-gold-light"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
