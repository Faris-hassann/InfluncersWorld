import { useState } from 'react';
import { ItemCard, ItemRows } from '../components/Items';
import { Faq, JoinSteps } from '../components/blocks';
import { Bubble, ButtonLink, Container, JoinBand, Section, SectionHeading } from '../components/ui';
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

const explore: readonly { href: string; title: Text; text: Text }[] = [
  { href: '/influencers/', title: { en: 'What we offer', ar: 'ماذا نقدم' }, text: { en: 'Our five hubs, explained.', ar: 'تعرّف على مراكزنا الخمسة.' } },
  { href: '/founder/', title: { en: 'Dr. Germien Amer', ar: 'د. جرمين عامر' }, text: { en: 'The founder, her career and awards.', ar: 'المؤسِّسة ومسيرتها وجوائزها.' } },
  { href: '/books/', title: { en: 'Books', ar: 'الكتب' }, text: { en: 'Seven published, one on the way.', ar: 'سبعة كتب منشورة وآخر قادم.' } },
  { href: '/research/', title: { en: 'Research', ar: 'الأبحاث' }, text: { en: 'Studies and reference documents.', ar: 'دراسات ووثائق مرجعية.' } },
  { href: '/podcasts/', title: { en: 'Podcast', ar: 'البودكاست' }, text: { en: 'Two seasons on Cairo Business Radio.', ar: 'موسمان على راديو بيزنس القاهرة.' } },
  { href: '/events/', title: { en: 'Events', ar: 'الفعاليات' }, text: { en: 'Talks, panels and book signings.', ar: 'ندوات وجلسات نقاشية وحفلات توقيع.' } },
  { href: '/for-brands/', title: { en: 'For brands', ar: 'للعلامات التجارية' }, text: { en: 'Run a campaign with credible creators.', ar: 'نفّذ حملتك مع صنّاع محتوى موثوقين.' } },
  { href: '/about/', title: { en: 'About us', ar: 'من نحن' }, text: { en: 'Our vision, mission and goals.', ar: 'رؤيتنا ورسالتنا وأهدافنا.' } },
];

function Hero() {
  const { t, tx } = useLanguage();
  const [active, setActive] = useState(joinRoles[0].id);

  return (
    <Container className="grid items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pb-24">
      <div>
        <h1 className="title-xl">{t('Make influence your profession', 'اجعل التأثير مهنتك')}</h1>
        <p className="mt-6 max-w-[52ch] text-lg text-ink-soft sm:text-xl sm:leading-relaxed">
          {t(
            'Influencer Planet gives creators training, consultations, introductions to brands, and a professional community.',
            'يقدّم كوكب المؤثرين لصنّاع المحتوى التدريب والاستشارات والتعريف بالعلامات التجارية ومجتمعًا مهنيًا.'
          )}
        </p>
        <h2 className="mt-10 text-lg">{t('Join as', 'انضم بصفتك')}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {joinRoles.map((role) => (
            <li key={role.id}>
              <Link
                href={role.href}
                onMouseEnter={() => setActive(role.id)}
                onFocus={() => setActive(role.id)}
                className="block h-full rounded-xl bg-brand px-5 py-4 transition-colors duration-150 hover:bg-brand-dark"
              >
                <span className="block text-lg font-semibold leading-snug">{tx(role.name)}</span>
                <span className="mt-1 block text-[15px] leading-snug">{tx(role.forWhom)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Bubble>
        <div className="relative aspect-[4/3] lg:aspect-square">
          {joinRoles.map((role, index) => (
            <img
              key={role.id}
              src={role.image}
              alt={role.id === active ? tx(role.alt) : ''}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${role.id === active ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </Bubble>
    </Container>
  );
}

function Latest() {
  const { t } = useLanguage();
  const { articles, news } = useLibrary();
  return (
    <Section>
      <SectionHeading title={t('Latest articles', 'أحدث المقالات')} link={{ href: '/articles/', label: t('All articles', 'كل المقالات') }} />
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
                <dt className="text-lg font-semibold">{t(item.titleEn, item.titleAr)}</dt>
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
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ hub: id, title }) => {
            const hub = hubs.find((item) => item.id === id)!;
            return (
              <li key={id}>
                <Link href={hub.href} className="group block">
                  <img src={hub.image} alt="" loading="lazy" className="aspect-video w-full rounded-xl object-cover object-top" />
                  <h3 className="mt-4 text-lg decoration-brand decoration-2 underline-offset-4 group-hover:underline">{tx(title)}</h3>
                  <p className="mt-1.5 text-ink-soft">{tx(hub.summary)}</p>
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
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {explore.map((item) => (
            <li key={item.href} className="border-t border-line">
              <Link href={item.href} className="group block py-5">
                <span className="block text-xl font-semibold decoration-brand decoration-2 underline-offset-4 group-hover:underline">{tx(item.title)}</span>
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
