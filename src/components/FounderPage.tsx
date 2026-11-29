import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Award as AwardIcon, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import BilingualCopy from './BilingualCopy';
import { documents } from '../content/documents';
import { dateLabel, type Editions, type ReadingItem } from '../lib/editions';
import { DirectImage } from './lib_proxy';

const milestones = [
  {
    icon: GraduationCap,
    label: 'Academic',
    title: 'PhD in Mass Communication',
    detail: 'Lincoln University College, MA (Liverpool John Moores), BA (AUC)',
  },
  {
    icon: ShieldCheck,
    label: 'Leadership',
    title: 'Head of Corporate Communication',
    detail: 'Leading strategic & internal communications at The United Bank since 2007',
  },
  {
    icon: BookOpen,
    label: 'Authorship',
    title: '8 Books & 100+ Articles',
    detail: 'Translated across Arabic, English & Braille at Cairo International Book Fair',
  },
];

export function FounderPage({
  editions,
  onRead,
  onNavigate,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <div className="bg-white">
      {/* Founder Hero */}
      <section className="mx-auto max-w-[1240px] px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
        <a
          href="/"
          onClick={(e) => onNavigate('/', e)}
          className="inline-flex items-center gap-2 rounded-full border border-[#e5decb] bg-[#faf8f3] px-4 py-2 text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-white"
        >
          <ArrowLeft size={14} />
          Back to Home
        </a>

        <div className="mt-6 grid overflow-hidden rounded-[32px] border border-[#eae4d7] bg-[#faf9f6] lg:grid-cols-12 shadow-bento">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 lg:col-span-7">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-gold-metallic px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-charcoal">
              Founder of Influencers Planet
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] text-charcoal sm:text-6xl">
              Dr. Germien Amer
            </h1>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-neutral-600 sm:text-lg">
              Writer, corporate communication executive, media professional, and researcher
              pioneering the study of digital influence and creator ethics in the Arab world.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/#contact"
                onClick={(e) => onNavigate('/#contact', e)}
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
              >
                Invite Dr. Amer
                <ArrowRight size={14} />
              </a>
              <a
                href="/#books"
                onClick={(e) => onNavigate('/#books', e)}
                className="inline-flex items-center gap-2 rounded-full border border-[#d7cebb] bg-white px-6 py-3.5 text-xs font-bold text-charcoal transition-colors hover:bg-[#f4efe3]"
              >
                Explore Her 8 Books
              </a>
            </div>
          </div>

          <div className="relative min-h-[380px] lg:col-span-5 bg-charcoal">
            <img
              src="/assets/germien-amer-portrait.jpg"
              alt="Dr. Germien Amer"
              width="780"
              height="984"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Credentials Strip */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {milestones.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#eae4d7] bg-white p-6 shadow-bento"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold-light">
                  <Icon size={18} />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-gold-ink">
                  {item.label}
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Bilingual Biography */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 grid gap-10 lg:grid-cols-12 items-start border-t border-[#eae4d7]">
        <figure className="lg:col-span-5 lg:sticky lg:top-28 overflow-hidden rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-3 shadow-bento">
          <img
            src="/assets/germien-amer-leaders-award.jpg"
            alt="Dr. Germien Amer accepting an award on stage"
            loading="lazy"
            className="w-full rounded-2xl object-cover"
          />
          <figcaption className="p-3 text-xs font-medium text-neutral-600">
            Dr. Germien Amer receiving the “Inspirers of Change” honour at the Leaders Platform awards.
          </figcaption>
        </figure>

        <div className="lg:col-span-7">
          <BilingualCopy
            english={documents.profileEn}
            arabic={documents.profileAr}
            englishTitle="Career & Biography"
            arabicTitle="عن د. جرمين عامر"
            skipEnglish={2}
            skipArabic={1}
          />
        </div>
      </section>

      {/* Live DB Awards & Honours */}
      <section className="bg-[#faf9f6] py-16 sm:py-24 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-[640px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              <AwardIcon size={13} />
              Honours &amp; Recognition
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-charcoal sm:text-4xl">
              Awards &amp; Professional Milestones.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {editions.awards.map((award, idx) => (
              <button
                key={award.id ?? idx}
                type="button"
                onClick={() => onRead(award)}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-left shadow-bento transition-all hover:-translate-y-1 hover:border-gold/50"
              >
                <div className="h-52 w-full overflow-hidden bg-charcoal">
                  <DirectImage
                    src={award.image}
                    alt={award.title}
                    fallbackSrc="/assets/germien-amer-leaders-award.jpg"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-gold-ink">
                      {dateLabel(award.date) || 'Award'}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-charcoal group-hover:text-gold-dark">
                      {award.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-charcoal">
                    View details <ArrowRight size={12} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
