import { ArrowRight, BookOpen, Building2, CalendarDays, FileText, Mic2, Sparkles, UserRound, Users, type LucideIcon } from 'lucide-react';
import { ItemCard, ItemRows } from '../components/Items';
import { Faq, JoinSteps } from '../components/blocks';
import { ButtonLink, Container, HeroSurface, JoinBand, Section, SectionHeading } from '../components/ui';
import { charterSections } from '../content/charter';
import { joinRoles } from '../content/join';
import { hubs, type HubId } from '../content/platform';
import type { Text } from '../content/text';
import { useLibrary } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';

/** What a member receives, and the hub that provides it. */
const benefits: readonly { hub: HubId; title: Text }[] = [
  { hub: 'educational-hub', title: { en: 'Training and workshops', ar: 'تدريب وورش عمل' } },
  { hub: 'consultation-hub', title: { en: 'Personal consultations', ar: 'استشارات خاصة' } },
  { hub: 'stardom-hub', title: { en: 'Brand opportunities', ar: 'فرص مع العلامات التجارية' } },
  { hub: 'community-hub', title: { en: 'Community and events', ar: 'مجتمع وفعاليات' } },
];

const explore: readonly { href: string; icon: LucideIcon; title: Text; text: Text }[] = [
  { href: '/influencers/', icon: Sparkles, title: { en: 'What we offer', ar: 'ماذا نقدم' }, text: { en: 'Our five hubs, explained.', ar: 'تعرّف على مراكزنا الخمسة.' } },
  { href: '/founder/', icon: UserRound, title: { en: 'Dr. Germien Amer', ar: 'د. جرمين عامر' }, text: { en: 'The founder, her career and awards.', ar: 'المؤسِّسة ومسيرتها وجوائزها.' } },
  { href: '/books/', icon: BookOpen, title: { en: 'Books', ar: 'الكتب' }, text: { en: 'Seven published, one on the way.', ar: 'سبعة كتب منشورة وآخر قادم.' } },
  { href: '/research/', icon: FileText, title: { en: 'Research', ar: 'الأبحاث' }, text: { en: 'Studies and reference documents.', ar: 'دراسات ووثائق مرجعية.' } },
  { href: '/podcasts/', icon: Mic2, title: { en: 'Podcast', ar: 'البودكاست' }, text: { en: 'Two seasons on Cairo Business Radio.', ar: 'موسمان على راديو بيزنس القاهرة.' } },
  { href: '/events/', icon: CalendarDays, title: { en: 'Events', ar: 'الفعاليات' }, text: { en: 'Talks, panels and book signings.', ar: 'ندوات وجلسات نقاشية وحفلات توقيع.' } },
  { href: '/for-brands/', icon: Building2, title: { en: 'For brands', ar: 'للعلامات التجارية' }, text: { en: 'Run a campaign with credible creators.', ar: 'نفّذ حملتك مع صنّاع محتوى موثوقين.' } },
  { href: '/about/', icon: Users, title: { en: 'About us', ar: 'من نحن' }, text: { en: 'Our vision, mission and goals.', ar: 'رؤيتنا ورسالتنا وأهدافنا.' } },
];

const phones: readonly { hub: HubId; className: string }[] = [
  { hub: 'educational-hub', className: 'phone-left mt-10 hidden h-[430px] w-[195px] sm:block lg:h-[555px] lg:w-[285px]' },
  { hub: 'community-hub', className: 'h-[520px] w-[280px] md:w-[250px] lg:h-[650px] lg:w-[340px]' },
  { hub: 'stardom-hub', className: 'phone-right mt-10 hidden h-[430px] w-[195px] sm:block lg:h-[555px] lg:w-[285px]' },
];

function Phone({ hub: id, className }: (typeof phones)[number]) {
  const { tx } = useLanguage();
  const hub = hubs.find((item) => item.id === id)!;
  return (
    <Link href={hub.href} className={`phone relative shrink-0 rounded-[46px] ${className}`}>
      <span className="block h-full rounded-[46px] bg-gradient-to-b from-[#2c2b29] to-[#111110] p-[9px] ring-1 ring-white/20">
        <span className="relative block h-full overflow-hidden rounded-[38px] bg-ink">
          <img src={phoneImages[id] ?? hub.image} alt="" className={`h-full w-full object-cover ${id === 'community-hub' ? 'object-[61%_center]' : ''}`} />
          <span aria-hidden="true" className="absolute left-1/2 top-3 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-black/20" />
          <span className="absolute inset-x-0 bottom-[42%] p-4 text-start sm:p-5">
            <span className="bg-gold-metallic inline-block rounded-full px-3 py-1 text-xs font-bold text-ink">{tx(hub.name)}</span>
          </span>
        </span>
      </span>
    </Link>
  );
}

/** The stardom phone shows the studio portrait; the others use their hub's own photo. */
const phoneImages: Partial<Record<HubId, string>> = { 'stardom-hub': '/assets/mobile2.webp' };

function Hero() {
  const { isArabic, t, tx } = useLanguage();
  return (
    <HeroSurface className="pt-32 sm:pt-40">
      <Container className="text-center">
        <h1 className="title-xl mx-auto max-w-[900px]">
          {isArabic ? (
            <>
              اجعل <span className="text-gold-metallic">التأثير</span> مهنتك
            </>
          ) : (
            <>
              Make <span className="text-gold-metallic px-1 font-script text-[1.25em] font-normal tracking-normal">influence</span> your profession
            </>
          )}
        </h1>
        <p className="mx-auto mt-6 max-w-[60ch] text-lg text-neutral-200">
          {t(
            'Influencer Planet gives creators training, consultations, introductions to brands, and a professional community.',
            'يقدّم كوكب المؤثرين لصنّاع المحتوى التدريب والاستشارات والتعريف بالعلامات التجارية ومجتمعًا مهنيًا.'
          )}
        </p>
        <h2 className="mt-10 text-lg text-gold-light">{t('Join as', 'انضم بصفتك')}</h2>
        <ul className="mx-auto mt-4 grid max-w-[1080px] gap-3 text-start sm:grid-cols-2 lg:grid-cols-4">
          {joinRoles.map((role) => (
            <li key={role.id}>
              <Link
                href={role.href}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-gold-light/40 bg-ink/75 px-5 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-gold-light hover:bg-gold-light hover:text-ink"
              >
                <span>
                  <span className="block font-display text-base font-semibold leading-snug">{tx(role.name)}</span>
                  <span className="mt-1 block text-sm leading-snug text-neutral-300 group-hover:text-ink">{tx(role.forWhom)}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-gold-light group-hover:text-ink rtl:rotate-180" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="phone-stage mx-auto mt-14 flex h-[400px] max-w-[1200px] items-start justify-center gap-5 overflow-hidden pt-2 md:gap-7 lg:h-[540px] lg:gap-10">
          {phones.map((phone) => (
            <Phone key={phone.hub} {...phone} />
          ))}
        </div>
      </Container>
    </HeroSurface>
  );
}

function Latest() {
  const { t } = useLanguage();
  const { articles, news } = useLibrary();
  return (
    <Section>
      <SectionHeading title={t('Latest articles', 'أحدث المقالات')} link={{ href: '/articles/', label: t('All articles', 'كل المقالات') }} />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((item) => (
          <li key={item.id}>
            <ItemCard item={item} />
          </li>
        ))}
      </ul>
      <div className="mt-20">
        <SectionHeading title={t('News', 'الأخبار')} link={{ href: '/news/', label: t('All news', 'كل الأخبار') }} />
        <ItemRows items={news.slice(0, 4)} />
      </div>
    </Section>
  );
}

function Standards() {
  const { t } = useLanguage();
  return (
    <Section tone="mist">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="title-lg">{t('Our code of conduct', 'ميثاق الشرف')}</h2>
          <p className="mt-4 text-lg text-ink-soft">
            {t('Every member agrees to five principles.', 'يلتزم كل عضو بخمسة مبادئ.')}
          </p>
          <dl className="mt-8 space-y-6">
            {charterSections[0].items.map((item) => (
              <div key={item.titleEn}>
                <dt className="font-display text-lg font-semibold">{t(item.titleEn, item.titleAr)}</dt>
                <dd className="mt-1 text-ink-soft">{t(item.textEn, item.textAr)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9">
            <ButtonLink href="/code-of-conduct/" variant="secondary">
              {t('Read the full code', 'اقرأ الميثاق كاملًا')}
            </ButtonLink>
          </div>
        </div>
        <div id="faq">
          <h2 className="title-lg">{t('Common questions', 'أسئلة شائعة')}</h2>
          <Faq />
          <p className="mt-8">
            <Link href="/contact/" className="text-link">
              {t('Ask us something else', 'اسألنا عن أمر آخر')}
            </Link>
          </p>
        </div>
      </div>
    </Section>
  );
}

export function HomePage() {
  const { t, tx } = useLanguage();
  return (
    <>
      <Hero />

      <Section tone="mist">
        <SectionHeading title={t('What members get', 'ماذا يحصل عليه الأعضاء')} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ hub: id, title }) => {
            const hub = hubs.find((item) => item.id === id)!;
            return (
              <li key={id}>
                <Link href={hub.href} className="card card-link group block h-full overflow-hidden">
                  <img src={hub.image} alt="" loading="lazy" className="aspect-video w-full bg-gold-pale object-cover object-top" />
                  <div className="p-6">
                  <h3 className="text-lg group-hover:text-gold-ink">{tx(title)}</h3>
                  <p className="mt-2 text-[15px] text-ink-soft">{tx(hub.summary)}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section>
        <SectionHeading title={t('How joining works', 'كيف تنضم')} />
        <JoinSteps />
      </Section>

      <div className="border-t border-line">
        <Latest />
      </div>
      <Standards />

      <Section>
        <SectionHeading title={t('Explore the planet', 'استكشف الكوكب')} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="group block h-full rounded-3xl border border-line bg-mist p-6 transition duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-gold-light">
                  <item.icon size={18} aria-hidden="true" />
                </span>
                <span className="mt-4 block font-display text-lg font-semibold group-hover:text-gold-ink">{tx(item.title)}</span>
                <span className="mt-1 block text-ink-soft">{tx(item.text)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <JoinBand />
    </>
  );
}
