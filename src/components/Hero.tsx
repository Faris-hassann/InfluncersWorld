import type { MouseEvent } from 'react';
import { ArrowRight, Award, BookOpen, Mic2, Newspaper, Sparkles, TrendingUp } from 'lucide-react';
import { SpeechBubbleMark } from './BrandMark';

const featuredAcross = [
  'Cairo Business Radio',
  'Cairo International Book Fair',
  'Al-Ahram',
  'The United Bank',
  'Scopus Indexed Research',
  'Leaders Platform',
];

export function Hero({
  onNavigate,
}: {
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <section id="top" className="relative -mt-20 overflow-hidden bg-white">
      {/* Marqo-inspired Dark-to-White Atmospheric Canvas in Brand Charcoal & Metallic Gold */}
      <div className="marqo-hero-surface relative pt-28 sm:pt-36 pb-16 sm:pb-24">
        {/* Subtle planet horizon texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-25 mix-blend-screen"
          style={{
            backgroundImage: "url('/assets/editorial-planet.webp')",
            backgroundPosition: 'center 70%',
            backgroundSize: 'cover',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 92%)',
          }}
        />

        {/* Floating Tilted Glassmorphic Cards (Marqo signature visual framing) */}
        <div className="pointer-events-none mx-auto max-w-[1380px] relative px-4 sm:px-8">
          <div className="hidden lg:block absolute -left-2 top-6 -rotate-6 animate-hero-float rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
            <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
              <span>Published Books</span>
              <BookOpen size={14} />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight">8 Titles</p>
            <p className="mt-1 text-xs text-neutral-300">Arabic, English &amp; Braille editions</p>
          </div>

          <div className="hidden lg:block absolute -right-2 top-8 rotate-6 animate-hero-float-delayed rounded-2xl border border-gold-light/25 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-60">
            <div className="flex items-center justify-between text-[11px] font-semibold text-gold-light uppercase tracking-wider">
              <span>Thought Leadership</span>
              <TrendingUp size={14} />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight">100+ Articles</p>
            <div className="mt-2 flex items-end gap-1.5 h-7">
              {[42, 68, 54, 86, 72, 95, 88].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-gold-dark to-gold-light"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="hidden xl:block absolute left-6 top-64 -rotate-3 animate-hero-float-delayed rounded-2xl border border-white/15 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-light">
              <Mic2 size={14} />
              <span>#Influencers_Planet</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold">2 Seasons · Cairo Business Radio</p>
            <p className="mt-0.5 text-xs text-neutral-400">Digital trust &amp; creator economy</p>
          </div>

          <div className="hidden xl:block absolute right-6 top-64 rotate-3 animate-hero-float rounded-2xl border border-white/15 bg-charcoal/80 p-4 text-white shadow-2xl backdrop-blur-md w-56">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-light">
              <Award size={14} />
              <span>Global Recognition</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold">25+ Years in Media</p>
            <p className="mt-0.5 text-xs text-neutral-400">G100 · Leaders Platform 2024</p>
          </div>

          {/* Center Hero Copy */}
          <div className="relative z-10 mx-auto max-w-[820px] text-center">
            {/* Proof / Action Pill like Marqo */}
            <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-gold-light/30 bg-charcoal/75 px-3 py-1.5 text-xs text-neutral-200 shadow-lg backdrop-blur-md">
              <span className="flex -space-x-2">
                <img
                  src="/assets/germien-amer-portrait.jpg"
                  alt=""
                  className="h-6 w-6 rounded-full object-cover ring-2 ring-charcoal"
                />
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-metallic text-charcoal ring-2 ring-charcoal">
                  <SpeechBubbleMark className="h-3.5 w-3.5" />
                </span>
              </span>
              <span className="font-medium">
                Founded by <strong className="text-white">Dr. Germien Amer</strong> · Bilingual Platform
              </span>
              <a
                href="/#join"
                onClick={(e) => onNavigate('/#join', e)}
                className="inline-flex items-center gap-1 rounded-full bg-gold-metallic px-3 py-1 font-bold text-charcoal transition-transform hover:scale-[1.03]"
              >
                Join our Planet
                <ArrowRight size={12} />
              </a>
            </div>

            <h1 className="mt-7 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-[68px] lg:leading-[1.05]">
              Where{' '}
              <span className="font-script text-[1.22em] font-normal text-gold-metallic px-1">
                Influencers
              </span>
              <br />
              Shape Real Power.
            </h1>

            <p className="mx-auto mt-6 max-w-[56ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              An editorial, research, and media ecosystem exploring how creators, technology,
              artificial intelligence, and communication ethics reshape public opinion.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/#books"
                onClick={(e) => onNavigate('/#books', e)}
                className="inline-flex items-center gap-2 rounded-full bg-gold-metallic px-7 py-3.5 text-sm font-bold text-charcoal shadow-gold-glow transition-transform hover:-translate-y-0.5"
              >
                Explore the Books
                <BookOpen size={16} />
              </a>
              <a
                href="/founder/"
                onClick={(e) => onNavigate('/founder/', e)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Meet the Founder
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Marqo-inspired 3-Panel Showcase Fan transitioning smoothly into White */}
          <div className="relative z-10 mx-auto mt-14 grid max-w-[1040px] grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
            <a
              href="/#news"
              onClick={(e) => onNavigate('/#news', e)}
              className="group relative overflow-hidden rounded-[26px] border border-white/20 bg-charcoal shadow-2xl sm:translate-y-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src="/assets/germien-amer-book-signing.jpg"
                alt="Dr. Germien Amer signing her eighth book agreement"
                className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-gold/90 px-2.5 py-0.5 text-[11px] font-bold text-charcoal">
                  <Newspaper size={11} /> Eighth Book
                </span>
                <p className="mt-2 font-display text-base font-semibold leading-snug">
                  The Architects of Media Influence
                </p>
              </div>
            </a>

            <a
              href="/founder/"
              onClick={(e) => onNavigate('/founder/', e)}
              className="group relative overflow-hidden rounded-[28px] border-2 border-gold-light/60 bg-charcoal shadow-[0_24px_60px_rgba(26,26,26,0.45)] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <img
                src="/assets/germien-amer-portrait.jpg"
                alt="Dr. Germien Amer at the Cairo International Book Fair"
                className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-charcoal">
                  <Sparkles size={11} className="text-gold-dark" /> Founder Profile
                </span>
                <p className="mt-2 font-display text-lg font-bold leading-snug">
                  Dr. Germien Amer
                </p>
                <p className="text-xs text-neutral-300">PhD Mass Communication · Author &amp; Strategist</p>
              </div>
            </a>

            <a
              href="/#events"
              onClick={(e) => onNavigate('/#events', e)}
              className="group relative overflow-hidden rounded-[26px] border border-white/20 bg-charcoal shadow-2xl sm:translate-y-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src="/assets/germien-amer-leaders-award.jpg"
                alt="Dr. Germien Amer receiving Leaders Platform award"
                className="aspect-[4/4.3] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-gold/90 px-2.5 py-0.5 text-[11px] font-bold text-charcoal">
                  <Award size={11} /> Recognition
                </span>
                <p className="mt-2 font-display text-base font-semibold leading-snug">
                  Inspirers of Change &amp; G100
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Featured & Recognized Strip on Pure White */}
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 border-b border-[#eae4d7]">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Published, Broadcast &amp; Recognized Across
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {featuredAcross.map((org) => (
            <span
              key={org}
              className="font-display text-sm font-semibold tracking-tight text-neutral-700"
            >
              {org}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
