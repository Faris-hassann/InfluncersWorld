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
import { planetHubs, platformServices } from '../content/services';
import type { Editions, ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { EditionStrip, LinkCards, PageHero, PillLink, type LinkCard, type Navigate } from './PageParts';

export type HubPageId = 'knowledge-hub' | 'educational-hub' | 'stardom-hub' | 'community-hub';

const articles: LinkCard = { href: '/articles/', icon: BookOpen, titleEn: 'Articles', titleAr: 'المقالات', textEn: 'Columns and analysis on digital influence and media ethics.', textAr: 'مقالات وتحليلات حول التأثير الرقمي وأخلاقيات الإعلام.' };
const conduct: LinkCard = { href: '/code-of-conduct/', icon: ShieldCheck, titleEn: 'Code of Conduct', titleAr: 'ميثاق الشرف', textEn: 'The professional and ethical standards for creators.', textAr: 'المعايير المهنية والأخلاقية للمؤثرين وصناع المحتوى.' };
const consultation: LinkCard = { href: '/join/#consultation', icon: MessagesSquare, titleEn: 'Request a Consultation', titleAr: 'اطلب استشارة', textEn: 'Choose the type of consultation you need in your application.', textAr: 'اختر نوع الاستشارة التي تحتاجها ضمن طلب العضوية.' };

const hubPages: Record<HubPageId, { icon: LucideIcon; links: readonly LinkCard[]; ctaHref: string; ctaEn: string; ctaAr: string }> = {
  'knowledge-hub': {
    icon: BookOpen,
    ctaHref: '/join/research-contributor/',
    ctaEn: 'Join as a Research Contributor',
    ctaAr: 'انضم كمساهم بحثي',
    links: [
      articles,
      { href: '/research/', icon: FileSpreadsheet, titleEn: 'Research & Reports', titleAr: 'الأبحاث والتقارير', textEn: 'Studies, frameworks, and reference documents.', textAr: 'دراسات وأطر مهنية ووثائق مرجعية.' },
      { href: '/#books', icon: GraduationCap, titleEn: 'Books & Publications', titleAr: 'الكتب والإصدارات', textEn: 'Dr. Germien Amer’s published books.', textAr: 'إصدارات د. جرمين عامر.' },
      { href: '/podcasts/', icon: Mic2, titleEn: 'Podcast', titleAr: 'البودكاست', textEn: 'The #Influencer_Planet podcast on Cairo Business Radio.', textAr: 'بودكاست كوكب المؤثرين على راديو بيزنس القاهرة.' },
    ],
  },
  'educational-hub': {
    icon: GraduationCap,
    ctaHref: '/join/',
    ctaEn: 'Join as an Influencer',
    ctaAr: 'انضم كمؤثر',
    links: [
      { href: '/join/', icon: Sparkles, titleEn: 'Apply for Training', titleAr: 'التقديم للتدريب', textEn: 'Submit your application to join as an influencer.', textAr: 'قدّم طلبك للانضمام كمؤثر.' },
      { href: '/join/instructor-consultant/', icon: Users, titleEn: 'Teach With Us', titleAr: 'كن مدرباً معنا', textEn: 'Join as an instructor or consultant.', textAr: 'انضم كمدرب أو استشاري.' },
      articles,
      conduct,
    ],
  },
  'stardom-hub': {
    icon: Star,
    ctaHref: '/join/',
    ctaEn: 'Join as an Influencer',
    ctaAr: 'انضم كمؤثر',
    links: [
      { href: '/join/', icon: Sparkles, titleEn: 'Start Your Journey', titleAr: 'ابدأ رحلتك', textEn: 'Tell us about your content and audience.', textAr: 'عرّفنا على محتواك وجمهورك.' },
      consultation,
      { href: '/media-center/', icon: Newspaper, titleEn: 'Media Center', titleAr: 'المركز الإعلامي', textEn: 'News, podcast episodes, and event coverage.', textAr: 'الأخبار وحلقات البودكاست وتغطية الفعاليات.' },
      { href: '/for-brands/', icon: Briefcase, titleEn: 'Brand Partnerships', titleAr: 'شراكات العلامات التجارية', textEn: 'How brands and agencies work with us.', textAr: 'كيف تتعاون معنا العلامات التجارية والوكالات.' },
    ],
  },
  'community-hub': {
    icon: Users,
    ctaHref: '/join/',
    ctaEn: 'Join the Community',
    ctaAr: 'انضم إلى المجتمع',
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
  hubId: HubPageId;
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: Navigate;
}) {
  const { t, lh } = useLanguage();
  const hub = planetHubs.find((item) => item.id === hubId)!;
  const page = hubPages[hubId];
  const services = platformServices.filter((service) => service.hubId === hubId);

  return (
    <div className="bg-white">
      <PageHero
        icon={page.icon}
        badge={t('Influencer Planet Hubs', 'مراكز كوكب المؤثرين')}
        title={t(hub.titleEn, hub.titleAr)}
        intro={t(hub.taglineEn, hub.taglineAr)}
        onNavigate={onNavigate}
      >
        <PillLink href={page.ctaHref} onNavigate={onNavigate}>{t(page.ctaEn, page.ctaAr)}</PillLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <img
            src={hub.image}
            alt={t(hub.altEn, hub.altAr)}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-bento lg:col-span-5"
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

        <section>
          <h2 className="mb-6 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
            {t('Explore This Hub', 'استكشف هذا المركز')}
          </h2>
          <LinkCards cards={page.links} onNavigate={onNavigate} />
        </section>

        {hubId === 'knowledge-hub' && (
          <EditionStrip title={t('Latest Articles', 'أحدث المقالات')} items={editions.articles} allHref="/articles/" onRead={onRead} onNavigate={onNavigate} />
        )}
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
