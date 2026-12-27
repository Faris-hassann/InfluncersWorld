import { useState } from 'react';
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
import { hubForms, hubHeadlines, type HubId } from '../content/hubs';
import { planetHubs, platformServices } from '../content/services';
import type { Editions, ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { HubApplyForm } from './HubApplyForm';
import { ConsultationSections, StardomSections } from './HubSections';
import { EducationSections } from './Programs';
import { KnowledgeSections } from './KnowledgeSections';
import { EditionStrip, LinkCards, PageHero, PillLink, type LinkCard, type Navigate } from './PageParts';

const conduct: LinkCard = { href: '/code-of-conduct/', icon: ShieldCheck, titleEn: 'Code of Conduct', titleAr: 'ميثاق الشرف', textEn: 'The professional and ethical standards for creators.', textAr: 'المعايير المهنية والأخلاقية للمؤثرين وصناع المحتوى.' };
const consultation: LinkCard = { href: '/consultation-hub/', icon: MessagesSquare, titleEn: 'Request a Consultation', titleAr: 'اطلب استشارة', textEn: 'Five services, from personal branding to digital reputation.', textAr: 'خمس خدمات، من العلامة الشخصية إلى السمعة الرقمية.' };

const hubPages: Record<HubId, { icon: LucideIcon; links: readonly LinkCard[] }> = {
  'knowledge-hub': {
    icon: BookOpen,
    links: [
      { href: '/research/', icon: FileSpreadsheet, titleEn: 'Research & Reports', titleAr: 'الأبحاث والتقارير', textEn: 'Studies, frameworks, and reference documents.', textAr: 'دراسات وأطر مهنية ووثائق مرجعية.' },
      { href: '/#books', icon: GraduationCap, titleEn: 'Books & Publications', titleAr: 'الكتب والإصدارات', textEn: 'Dr. Germien Amer’s published books.', textAr: 'إصدارات د. جرمين عامر.' },
      { href: '/join/research-contributor/', icon: Users, titleEn: 'Contribute Research', titleAr: 'ساهم بأبحاثك', textEn: 'Join as a research contributor.', textAr: 'انضم كمساهم بحثي.' },
      { href: '/podcasts/', icon: Mic2, titleEn: 'Podcast', titleAr: 'البودكاست', textEn: 'The #Influencer_Planet podcast on Cairo Business Radio.', textAr: 'بودكاست كوكب المؤثرين على راديو بيزنس القاهرة.' },
    ],
  },
  'educational-hub': {
    icon: GraduationCap,
    links: [
      { href: '/how-to-become-an-influencer/', icon: BookOpen, titleEn: 'How to Become an Influencer', titleAr: 'كيف تصبح مؤثرًا', textEn: 'Seven steps, and what the influencer course covers.', textAr: 'سبع خطوات، وما تتناوله دورة إعداد المؤثرين.' },
      { href: '/join/', icon: Sparkles, titleEn: 'Influencer Membership', titleAr: 'عضوية المؤثرين', textEn: 'Join the network of creators.', textAr: 'انضم إلى شبكة صناع المحتوى.' },
      { href: '/join/instructor-consultant/', icon: Users, titleEn: 'Teach With Us', titleAr: 'كن مدرباً معنا', textEn: 'Join as an instructor or consultant.', textAr: 'انضم كمدرب أو استشاري.' },
      conduct,
    ],
  },
  'consultation-hub': {
    icon: MessagesSquare,
    links: [
      conduct,
      { href: '/collaboration-agreement/', icon: Handshake, titleEn: 'Collaboration Agreement', titleAr: 'عقد التعاون', textEn: 'A model contract between creators and agencies.', textAr: 'نموذج عقد بين صناع المحتوى والوكالات.' },
      { href: '/influencers/', icon: Sparkles, titleEn: 'Influencer Membership', titleAr: 'عضوية المؤثرين', textEn: 'Who can join and what members get.', textAr: 'من يمكنه الانضمام وما يحصل عليه الأعضاء.' },
      { href: '/for-brands/', icon: Briefcase, titleEn: 'Consulting for Brands', titleAr: 'استشارات العلامات التجارية', textEn: 'Campaign and creator-selection support for companies.', textAr: 'دعم الشركات في الحملات واختيار المؤثرين.' },
    ],
  },
  'stardom-hub': {
    icon: Star,
    links: [
      { href: '/educational-hub/', icon: GraduationCap, titleEn: 'Training', titleAr: 'التدريب', textEn: 'Build your skills in the Educational Hub.', textAr: 'طوّر مهاراتك في المركز التعليمي.' },
      consultation,
      { href: '/media-center/', icon: Newspaper, titleEn: 'Media Center', titleAr: 'المركز الإعلامي', textEn: 'News, podcast episodes, and event coverage.', textAr: 'الأخبار وحلقات البودكاست وتغطية الفعاليات.' },
      { href: '/for-brands/', icon: Briefcase, titleEn: 'Brand Partnerships', titleAr: 'شراكات العلامات التجارية', textEn: 'How brands and agencies work with us.', textAr: 'كيف تتعاون معنا العلامات التجارية والوكالات.' },
    ],
  },
  'community-hub': {
    icon: Users,
    links: [
      { href: '/events/', icon: CalendarDays, titleEn: 'Events', titleAr: 'الفعاليات', textEn: 'Talks, panels, and book signings.', textAr: 'ندوات وجلسات نقاشية وحفلات توقيع.' },
      { href: '/news/', icon: Newspaper, titleEn: 'News', titleAr: 'الأخبار', textEn: 'The latest platform updates and announcements.', textAr: 'أحدث أخبار المنصة وإعلاناتها.' },
      { href: '/join/brand-institution/', icon: Handshake, titleEn: 'Join as a Brand or Institution', titleAr: 'انضم كعلامة تجارية أو مؤسسة', textEn: 'Partner with creators, experts, and media professionals.', textAr: 'تعاون مع صناع المحتوى والخبراء والإعلاميين.' },
      conduct,
    ],
  },
};

export function HubPage({
  hubId,
  editions,
  onRead,
  onNavigate,
}: {
  hubId: HubId;
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: Navigate;
}) {
  const { t, lh } = useLanguage();
  const hub = planetHubs.find((item) => item.id === hubId)!;
  const page = hubPages[hubId];
  const headline = hubHeadlines[hubId];
  const form = hubForms[hubId];
  const [category, setCategory] = useState('');
  const services = platformServices.filter((service) => service.hubId === hubId);
  // The Educational Hub shows its application right after the brief; the other hubs end with theirs.
  const applyAfterBrief = hubId === 'educational-hub';
  const applyForm = <HubApplyForm hubId={hubId} category={category} onCategoryChange={setCategory} />;

  return (
    <div className="bg-white">
      <PageHero
        icon={page.icon}
        badge={headline ? t(hub.titleEn, hub.titleAr) : t('Influencer Planet Hubs', 'مراكز كوكب المؤثرين')}
        title={headline ? t(headline.en, headline.ar) : t(hub.titleEn, hub.titleAr)}
        intro={t(headline?.introEn ?? hub.taglineEn, headline?.introAr ?? hub.taglineAr)}
      >
        <PillLink href={`${hub.href}#apply`} onNavigate={onNavigate}>{t(form.buttonEn, form.buttonAr)}</PillLink>
        {hubId === 'educational-hub' && (
          <>
            <PillLink href="/educational-hub/#courses" onNavigate={onNavigate} variant="glass">{t('Courses', 'الدورات')}</PillLink>
            <PillLink href="/educational-hub/#research" onNavigate={onNavigate} variant="glass">{t('Research', 'الأبحاث')}</PillLink>
          </>
        )}
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <img
            src={hub.image}
            alt={t(hub.altEn, hub.altAr)}
            className="h-auto w-full rounded-3xl shadow-bento lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-4xl">
              {t('What This Hub Offers', 'ماذا يقدم هذا المركز؟')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">{t(hub.descriptionEn, hub.descriptionAr)}</p>
            <div className="mt-6 space-y-4">
              {services.map((service) => (
                <div key={service.number} className="rounded-2xl border border-[#eae4d7] bg-[#faf9f6] p-5">
                  <h3 className="font-display text-base font-semibold text-charcoal">{t(service.titleEn, service.titleAr)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t(service.descriptionEn, service.descriptionAr)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {applyAfterBrief && applyForm}
        {hubId === 'educational-hub' && <EducationSections onNavigate={onNavigate} />}
        {hubId === 'consultation-hub' && (
          <ConsultationSections
            onRequest={(value) => {
              setCategory(value);
              onNavigate(`${hub.href}#apply`);
            }}
          />
        )}
        {hubId === 'knowledge-hub' && <KnowledgeSections editions={editions} onRead={onRead} onNavigate={onNavigate} />}
        {hubId === 'stardom-hub' && <StardomSections onNavigate={onNavigate} />}

        {!applyAfterBrief && applyForm}

        <section>
          <h2 className="mb-6 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
            {t('Explore This Hub', 'استكشف هذا المركز')}
          </h2>
          <LinkCards cards={page.links} onNavigate={onNavigate} />
        </section>

        {hubId === 'community-hub' && (
          <EditionStrip title={t('Events & Activities', 'الفعاليات والأنشطة')} items={editions.events} allHref="/events/" onRead={onRead} onNavigate={onNavigate} />
        )}

        <nav aria-label={t('Other hubs', 'المراكز الأخرى')} className="rounded-3xl bg-charcoal p-7 text-white sm:p-9">
          <h2 className="font-display text-xl font-semibold">{t('Other Hubs', 'المراكز الأخرى')}</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {planetHubs
              .filter((item) => item.id !== hubId)
              .map((item) => (
                <a
                  key={item.id}
                  href={lh(item.href)}
                  onClick={(e) => onNavigate(item.href, e)}
                  className="btn-hover inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold hover:border-gold-light hover:text-gold-light"
                >
                  {t(item.titleEn, item.titleAr)}
                  <ArrowRight size={13} className="rtl:rotate-180" />
                </a>
              ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
