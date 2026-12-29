import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  FileSpreadsheet,
  GraduationCap,
  Handshake,
  MessagesSquare,
  Mic2,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { HubId } from '../content/hubs';
import type { Editions, ReadingItem } from '../lib/editions';
import { useHubData } from '../lib/hub-data';
import { DirectImage } from '../lib/images';
import { useLanguage } from '../lib/language';
import { LatestArticles } from './EditorialSections';
import { HubApplyForm } from './HubApplyForm';
import { ConsultationSections, StardomSections } from './HubSections';
import { CardSection, EducationSections } from './Programs';
import { KnowledgeSections } from './KnowledgeSections';
import { EditionStrip, LinkCards, PageHero, PillLink, type Navigate } from './PageParts';

const hubIcons: Record<HubId, LucideIcon> = {
  'knowledge-hub': BookOpen,
  'educational-hub': GraduationCap,
  'consultation-hub': MessagesSquare,
  'stardom-hub': Star,
  'community-hub': Users,
};

/** Icon names an editor can choose from in the dashboard. */
const linkIcons: Record<string, LucideIcon> = {
  book: BookOpen,
  briefcase: Briefcase,
  calendar: CalendarDays,
  report: FileSpreadsheet,
  graduation: GraduationCap,
  handshake: Handshake,
  messages: MessagesSquare,
  mic: Mic2,
  news: Newspaper,
  shield: ShieldCheck,
  sparkles: Sparkles,
  star: Star,
  users: Users,
};

export function HubPage({
  hubId,
  hash,
  editions,
  onRead,
  onNavigate,
}: {
  hubId: HubId;
  hash: string;
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: Navigate;
}) {
  const { t, lh } = useLanguage();
  const { hubs, programs } = useHubData();
  const hub = hubs.find((item) => item.id === hubId)!;
  const text = (key: string) => t(hub.texts[key].en, hub.texts[key].ar);
  const headline = hub.headline.en ? hub.headline : null;
  const intro = hub.intro.en ? hub.intro : hub.tagline;
  const [category, setCategory] = useState('');
  // A consultation page links here with ?service=…, so its service is already chosen in the form.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    const service = slug && programs.find((item) => item.kind === 'consultations' && item.slug === slug);
    if (service) setCategory(service.title.en);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // The Educational Hub shows its application right after the brief; the other hubs end with theirs.
  const applyAfterBrief = hubId === 'educational-hub';
  const applyForm = <HubApplyForm hub={hub} category={category} onCategoryChange={setCategory} />;

  return (
    <div className="bg-white">
      <PageHero
        icon={hubIcons[hubId]}
        badge={headline ? t(hub.title.en, hub.title.ar) : t('Influencer Planet Hubs', 'مراكز كوكب المؤثرين')}
        title={headline ? t(headline.en, headline.ar) : t(hub.title.en, hub.title.ar)}
        intro={t(intro.en, intro.ar)}
      >
        <PillLink href={`${hub.href}#apply`} onNavigate={onNavigate}>{t(hub.form.button.en, hub.form.button.ar)}</PillLink>
        {hubId === 'educational-hub' && (
          <>
            <PillLink href="/educational-hub/#courses" onNavigate={onNavigate} variant="glass">{text('coursesTitle')}</PillLink>
            <PillLink href="/educational-hub/#research" onNavigate={onNavigate} variant="glass">{text('researchTitle')}</PillLink>
          </>
        )}
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <DirectImage
            src={hub.image}
            fallbackSrc={hub.fallbackImage}
            loading="eager"
            alt={t(hub.alt.en, hub.alt.ar)}
            className="h-auto w-full rounded-3xl shadow-bento lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-4xl">
              {text('offerTitle')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">{t(hub.description.en, hub.description.ar)}</p>
            <div className="mt-6 space-y-4">
              {hub.services.map((service) => (
                <div key={service.number + service.title.en} className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5">
                  <h3 className="font-display text-base font-semibold text-charcoal">{t(service.title.en, service.title.ar)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(service.text.en, service.text.ar)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {applyAfterBrief && applyForm}
        {hubId === 'educational-hub' && <EducationSections hub={hub} onNavigate={onNavigate} />}
        {hubId === 'consultation-hub' && (
          <ConsultationSections hub={hub} onNavigate={onNavigate} />
        )}
        {hubId === 'knowledge-hub' && <KnowledgeSections hub={hub} showArchive={hash === '#archive'} editions={editions} onRead={onRead} onNavigate={onNavigate} />}
        {hubId === 'stardom-hub' && <StardomSections hub={hub} onNavigate={onNavigate} />}

        {hubId === 'community-hub' && <CardSection kind="events" title={text('cardsTitle')} onNavigate={onNavigate} />}

        {hubId !== 'knowledge-hub' && (
          <LatestArticles inHub editions={editions} onRead={onRead} onNavigate={onNavigate} />
        )}

        {!applyAfterBrief && applyForm}

        <section>
          <h2 className="mb-6 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
            {text('exploreTitle')}
          </h2>
          <LinkCards
            cards={hub.links.map((link) => ({ href: link.href, icon: linkIcons[link.icon] ?? Sparkles, titleEn: link.title.en, titleAr: link.title.ar, textEn: link.text.en, textAr: link.text.ar }))}
            onNavigate={onNavigate}
          />
        </section>

        {hubId === 'community-hub' && (
          <EditionStrip title={text('eventsTitle')} items={editions.events.filter((item) => item.id)} allHref="/events/" onRead={onRead} onNavigate={onNavigate} />
        )}

        <nav aria-label={t('Other hubs', 'المراكز الأخرى')} className="rounded-3xl bg-charcoal p-7 text-white sm:p-9">
          <h2 className="font-display text-xl font-semibold">{t('Other Hubs', 'المراكز الأخرى')}</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {hubs
              .filter((item) => item.id !== hubId)
              .map((item) => (
                <a
                  key={item.id}
                  href={lh(item.href)}
                  onClick={(e) => onNavigate(item.href, e)}
                  className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold hover:border-gold-light hover:text-gold-light"
                >
                  {t(item.title.en, item.title.ar)}
                  <ArrowRight size={13} className="rtl:rotate-180" />
                </a>
              ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
