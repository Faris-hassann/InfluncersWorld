import { Mail } from 'lucide-react';
import { CheckList, Steps } from '../components/blocks';
import { ContactForm } from '../components/ContactForm';
import { SocialLinks } from '../components/Footer';
import { ItemGrid, ItemRows } from '../components/Items';
import { PhotoFrame, ButtonLink, Container, JoinBand, PageHeader, Section, SectionHeading, buttonClass } from '../components/ui';
import { founderBio, founderIntro, founderQuote } from '../content/founder';
import { about, hubs, type Hub } from '../content/platform';
import type { Text } from '../content/text';
import { useLibrary } from '../lib/editions';
import { useLanguage } from '../lib/language';
import { Link } from '../lib/navigation';
import { BookCovers } from './LibraryPages';

export function AboutPage() {
  const { t, tx } = useLanguage();
  return (
    <>
      <PageHeader
        title={tx(about.title)}
        intro={tx(about.intro)}
        image={
          <PhotoFrame>
            <img src="/assets/aboutusMobile3.webp" alt="" className="aspect-[3/2] w-full object-cover" />
          </PhotoFrame>
        }
      >
        <ButtonLink href="/join/">{t('Join the planet', 'انضم إلى الكوكب')}</ButtonLink>
        <Link href="/founder/" className="text-link">
          {t('Meet the founder', 'تعرّف على المؤسِّسة')}
        </Link>
      </PageHeader>
      <Section>
        <div className="max-w-[62ch] space-y-6 text-xl leading-relaxed">
          {about.story.map((paragraph) => (
            <p key={paragraph.en}>{tx(paragraph)}</p>
          ))}
        </div>
        <h2 className="title-lg mt-20">{tx(about.beliefsTitle)}</h2>
        <dl className="mt-10 grid gap-5 md:grid-cols-3">
          {about.beliefs.map((belief) => (
            <div key={belief.title.en} className="card !bg-mist p-7">
              <dt className="font-display text-xl font-semibold leading-snug">{tx(belief.title)}</dt>
              <dd className="mt-2 text-ink-soft">{tx(belief.text)}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section tone="mist">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-ink p-8 text-white sm:p-10">
            <h2 className="title-md text-gold-light">{t('Our vision', 'رؤيتنا')}</h2>
            <p className="mt-4 text-lg">{tx(about.vision)}</p>
          </div>
          <div className="card p-8 sm:p-10">
            <h2 className="title-md">{t('Our mission', 'رسالتنا')}</h2>
            <p className="mt-4 text-lg">{tx(about.mission)}</p>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className="title-lg">{tx(about.goalsTitle)}</h2>
        <dl className="mt-10 grid gap-5 md:grid-cols-2">
          {about.goals.map((goal) => (
            <div key={goal.title.en} className="card !bg-mist p-6">
              <dt className="font-display text-lg font-semibold">{tx(goal.title)}</dt>
              <dd className="mt-2 text-ink-soft">{tx(goal.text)}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <JoinBand />
    </>
  );
}

export function OfferPage() {
  const { t, tx } = useLanguage();
  return (
    <>
      <PageHeader
        title={t('What we offer', 'ماذا نقدم')}
        intro={t(
          'Five hubs support you at different points in your career. Start with the one you need now.',
          'خمسة مراكز تدعمك في مراحل مختلفة من مسيرتك. ابدأ بما تحتاجه الآن.'
        )}
      />
      <Container className="py-16 sm:py-20">
        <ul className="space-y-6">
          {hubs.map((hub) => (
            <li key={hub.id} id={hub.id} className="card grid items-center overflow-hidden md:grid-cols-[400px_1fr]">
              <div className="relative aspect-video self-stretch bg-gold-pale md:aspect-auto md:min-h-[225px]">
                <img src={hub.image} alt={tx(hub.alt)} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
              </div>
              <div className="p-7 sm:p-10">
                <h2 className="title-md">{tx(hub.name)}</h2>
                <p className="mt-3 max-w-[60ch] text-lg text-ink-soft">{tx(hub.description)}</p>
                <p className="mt-5">
                  <Link href={hub.href} className="text-link">
                    {t(`Open the ${hub.name.en}`, `افتح ${hub.name.ar}`)}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
      <JoinBand />
    </>
  );
}

export function HubPage({ hub }: { hub: Hub }) {
  const { t, tx } = useLanguage();
  const { articles, events } = useLibrary();
  return (
    <>
      <PageHeader
        back={{ href: '/influencers/', label: t('What we offer', 'ماذا نقدم') }}
        title={tx(hub.name)}
        intro={tx(hub.description)}
        image={
          <PhotoFrame>
            <img src={hub.image} alt={tx(hub.alt)} className="aspect-video w-full object-cover object-top" />
          </PhotoFrame>
        }
      >
        <ButtonLink href="/join/">{t('Join the planet', 'انضم إلى الكوكب')}</ButtonLink>
      </PageHeader>
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div className="text-lg">
            <h2 className="title-md mb-7">{t('What it helps you do', 'كيف يساعدك')}</h2>
            <CheckList items={hub.offers} />
          </div>
          <div>
            <h2 className="title-md mb-5">{t('Go to', 'انتقل إلى')}</h2>
            <ul>
              {hub.links.map((link) => (
                <li key={link.href} className="border-t border-line py-4">
                  <Link href={link.href} className="text-link">
                    {tx(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      {hub.id === 'knowledge-hub' && (
        <Section tone="mist">
          <SectionHeading title={t('Latest articles', 'أحدث المقالات')} link={{ href: '/articles/', label: t('All articles', 'كل المقالات') }} />
          <ItemGrid items={articles.slice(0, 3)} />
        </Section>
      )}
      {hub.id === 'community-hub' && (
        <Section tone="mist">
          <SectionHeading title={t('Events', 'الفعاليات')} link={{ href: '/events/', label: t('All events', 'كل الفعاليات') }} />
          <ItemGrid items={events.slice(0, 3)} />
        </Section>
      )}
      <div className="pt-16">
        <JoinBand />
      </div>
    </>
  );
}

const brandSupport: readonly Text[] = [
  { en: 'Creators who suit your sector, values and audience', ar: 'صنّاع محتوى يناسبون قطاعك وقيمك وجمهورك' },
  { en: 'Clear disclosure, protection for your reputation, and a professional contract framework', ar: 'إفصاح واضح وحماية لسمعتك وإطار تعاقدي مهني' },
  { en: 'Workshops for your team, research insights and campaign evaluation', ar: 'ورش عمل لفريقك ورؤى بحثية وتقييم للحملات' },
];

const brandSteps: readonly { title: Text; text: Text }[] = [
  {
    title: { en: 'We review your brief', ar: 'نراجع طلبك' },
    text: { en: 'Our team looks at your goal, sector, audience and timing.', ar: 'يدرس فريقنا هدفك وقطاعك وجمهورك وتوقيتك.' },
  },
  {
    title: { en: 'We talk', ar: 'نتحدث معك' },
    text: { en: 'A call to agree on results, disclosure and the right creators.', ar: 'مكالمة نتفق فيها على النتائج والإفصاح وصنّاع المحتوى المناسبين.' },
  },
  {
    title: { en: 'You receive a proposal', ar: 'تستلم عرضًا' },
    text: { en: 'It names the suggested creators, the stages and what will be delivered.', ar: 'يتضمن صنّاع المحتوى المقترحين والمراحل والمخرجات.' },
  },
];

export function ForBrandsPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        title={t('Work with creators you can trust', 'تعاون مع صنّاع محتوى تثق بهم')}
        intro={t(
          'We connect brands, agencies and institutions with credible creators, and advise on campaigns that respect the audience.',
          'نربط العلامات التجارية والوكالات والمؤسسات بصنّاع محتوى موثوقين، ونقدّم المشورة لحملات تحترم الجمهور.'
        )}
        image={
          <PhotoFrame>
            <img src="/assets/aboutusMobile2.webp" alt={t('A team planning a marketing strategy together', 'فريق يخطط معًا لاستراتيجية تسويق')} className="aspect-[3/2] w-full object-cover" />
          </PhotoFrame>
        }
      >
        <a href="#brief" className={buttonClass()}>
          {t('Tell us about your campaign', 'أخبرنا عن حملتك')}
        </a>
        <Link href="/join/brand-institution/" className="text-link">
          {t('Or join as a member', 'أو انضم كعضو')}
        </Link>
      </PageHeader>
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="text-lg">
            <h2 className="title-md mb-7">{t('How we help', 'كيف نساعدك')}</h2>
            <CheckList items={brandSupport} />
            <p className="mt-8">
              <Link href="/collaboration-agreement/" className="text-link">
                {t('See the contract template', 'اطّلع على نموذج العقد')}
              </Link>
            </p>
          </div>
          <div>
            <h2 className="title-md mb-7">{t('How it works', 'كيف نعمل معًا')}</h2>
            <Steps steps={brandSteps} stacked />
          </div>
        </div>
      </Section>
      <Section tone="mist" id="brief">
        <div className="mx-auto max-w-3xl">
          <h2 className="title-lg mb-10">{t('Tell us about your campaign', 'أخبرنا عن حملتك')}</h2>
          <ContactForm brand />
        </div>
      </Section>
    </>
  );
}

function EmailLink({ address }: { address: string }) {
  return (
    <a href={`mailto:${address}`} className="text-link inline-flex items-center gap-2">
      <Mail size={18} aria-hidden="true" />
      {address}
    </a>
  );
}

export function ContactPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        title={t('Contact us', 'تواصل معنا')}
        intro={t(
          'Invite Dr. Germien Amer to speak, ask about a workshop, or send any question.',
          'ادعُ د. جرمين عامر للتحدث، أو اسأل عن ورشة عمل، أو أرسل أي استفسار.'
        )}
      />
      <Container className="grid gap-14 pb-24 pt-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <ContactForm />
        <div className="space-y-10">
          <div>
            <h2 className="text-xl">{t('By email', 'عبر البريد الإلكتروني')}</h2>
            <p className="mt-4 text-ink-soft">{t('General questions', 'الاستفسارات العامة')}</p>
            <EmailLink address="info@influencersplanet.com" />
            <p className="mt-5 text-ink-soft">{t('Journalists and media', 'الصحفيون ووسائل الإعلام')}</p>
            <EmailLink address="contact@influencersplanet.com" />
          </div>
          <div>
            <h2 className="mb-2 text-xl">{t('On social media', 'على مواقع التواصل')}</h2>
            <SocialLinks owner="platform" />
          </div>
          <div>
            <h2 className="text-xl">{t('Want to become a member?', 'تريد الانضمام؟')}</h2>
            <p className="mt-3">
              <Link href="/join/" className="text-link">
                {t('Use the join form', 'استخدم نموذج الانضمام')}
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}

export function FounderPage() {
  const { t, tx } = useLanguage();
  const { awards, books } = useLibrary();
  return (
    <>
      <PageHeader
        title={t('Dr. Germien Amer', 'د. جرمين عامر')}
        intro={tx(founderIntro)}
        image={
          <PhotoFrame>
            <img
              src="/assets/germien-amer-portrait.webp"
              alt={t('Portrait of Dr. Germien Amer', 'صورة د. جرمين عامر')}
              width="780"
              height="984"
              className="aspect-square w-full object-cover object-top"
            />
          </PhotoFrame>
        }
      >
        <ButtonLink href="/contact/">{t('Invite her to speak', 'ادعُها للتحدث')}</ButtonLink>
        <SocialLinks owner="founder" />
      </PageHeader>
      <Section>
        <blockquote className="title-md max-w-[28ch] font-medium leading-snug">
          {t('“', '«')}
          {tx(founderQuote)}
          {t('”', '»')}
        </blockquote>
        <div className="mt-14">
          {founderBio.map((group) => (
            <section key={group.title.en} className="grid gap-4 border-t border-line py-9 md:grid-cols-[1fr_2.4fr] md:gap-10">
              <h2 className="text-xl text-gold-ink">{tx(group.title)}</h2>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.en}>{tx(item)}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="title-lg">{t('Awards and recognition', 'الجوائز والتكريمات')}</h2>
            <img
              src="/assets/germien-amer-leaders-award.webp"
              alt={t('Dr. Germien Amer at the Leaders Platform awards', 'د. جرمين عامر في حفل جوائز منصة القادة')}
              loading="lazy"
              className="mt-8 w-full rounded-2xl"
            />
          </div>
          <ItemRows items={awards} />
        </div>
      </Section>
      <Section>
        <SectionHeading title={t('Her books', 'كتبها')} link={{ href: '/books/', label: t('All books', 'كل الكتب') }} />
        <BookCovers items={books.slice(0, 4)} />
      </Section>
    </>
  );
}
