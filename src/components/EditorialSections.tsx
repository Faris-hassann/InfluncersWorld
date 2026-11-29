import { useState } from 'react';
import {
  ArrowRight,
  AudioLines,
  CalendarDays,
  ChevronRight,
  FileText,
  Mic2,
  Newspaper,
  Play,
  Radio,
} from 'lucide-react';
import { htmlToPlainText } from '../lib/api';
import { dateLabel, type Editions, type ReadingItem } from '../lib/editions';
import { DirectImage } from './lib_proxy';

const faqs = [
  [
    'Who is Dr. Germien Amer?',
    'Dr. Germien Amer is an Egyptian media and corporate communication leader, author and researcher in influencer media. She has led corporate and internal communication at The United Bank since 2007, holds a PhD in Mass Communication, and founded Influencers Planet.',
  ],
  [
    'What is Influencers Planet (كوكب المؤثرين)?',
    'Influencers Planet is a bilingual knowledge and media platform founded by Dr. Germien Amer and dedicated to the influence industry. It spans eight books, over 100 articles, academic research, and the #Influencers_Planet podcast on Cairo Business Radio.',
  ],
  [
    'What books has Dr. Germien Amer written?',
    'She has published seven books and signed the agreement for her eighth, The Architects of Media Influence on Influencer Planet. Titles include The Power of Influencers on Social Media (2023), 50 Metaversal Shots (2024, also in Braille), Influencers Planet (2025), Tales of Influencer Planet (2026), and Cyber Crime Theatre (2026).',
  ],
  [
    'What is the code of conduct for influencers?',
    'Dr. Amer launched the region’s first ethical and professional code of conduct for influencers segmented by age, establishing clear standards for transparency, paid-content disclosure, and child influencer protection.',
  ],
  [
    'How can I invite Dr. Germien Amer to speak?',
    'Use the Contact us form below and select Speaking invitation or Media inquiry. Include the event date, format, audience, and language (Arabic or English).',
  ],
] as const;

export function EditorialSections({
  editions,
  onRead,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAllArticles, setShowAllArticles] = useState(false);
  const [showAllNews, setShowAllNews] = useState(false);

  const filteredArticles =
    selectedCategory === 'all'
      ? editions.articles
      : editions.articles.filter(
          (art) => art.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  const visibleArticles = showAllArticles ? filteredArticles : filteredArticles.slice(0, 6);
  const leadNews = editions.news[0];
  const moreNews = showAllNews ? editions.news.slice(1) : editions.news.slice(1, 5);

  return (
    <>
      {/* ARTICLES SECTION */}
      <section id="articles" className="bg-[#faf9f6] py-20 sm:py-28 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                <FileText size={13} />
                Articles · Ideas &amp; Analysis
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
                Specialized Columns on Influence &amp; Digital Culture.
              </h2>
            </div>

            {editions.categories.length > 0 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-charcoal text-white'
                      : 'border border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'
                  }`}
                >
                  All ({editions.articles.length})
                </button>
                {editions.categories.map((cat) => {
                  const active = selectedCategory.toLowerCase() === cat.nameEn.toLowerCase();
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.nameEn)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                        active
                          ? 'bg-gold-metallic text-charcoal'
                          : 'border border-[#e0d8c7] bg-white text-neutral-700 hover:border-gold'
                      }`}
                    >
                      {cat.nameEn}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {visibleArticles.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleArticles.map((art, idx) => (
                <button
                  key={art.id ?? idx}
                  type="button"
                  onClick={() => onRead(art)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-left shadow-bento transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-charcoal">
                    <DirectImage
                      src={art.image}
                      alt={art.title}
                      fallbackSrc="/assets/germien-amer-book-signing.jpg"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {art.category && (
                      <span className="absolute top-3 left-3 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-bold text-gold-light backdrop-blur-sm">
                        {art.category}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold text-neutral-500">
                        {dateLabel(art.date) || 'Article'}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-charcoal group-hover:text-gold-dark transition-colors line-clamp-2">
                        {art.title}
                      </h3>
                      {art.titleAr && (
                        <p lang="ar" dir="rtl" className="mt-1 text-xs font-medium text-gold-ink line-clamp-1">
                          {art.titleAr}
                        </p>
                      )}
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                        {htmlToPlainText(art.description)}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink">
                      Read article
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-3xl border border-[#eae4d7] bg-white p-8 text-center text-sm text-neutral-500">
              {editions.loading ? 'Loading articles from Influencers Planet…' : 'No articles match this category right now.'}
            </p>
          )}

          {filteredArticles.length > 6 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllArticles((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[#d7cebb] bg-white px-6 py-3 text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-white"
              >
                {showAllArticles
                  ? 'Show fewer articles'
                  : `View all ${filteredArticles.length} articles`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* NEWS SECTION */}
      <section id="news" className="bg-white py-20 sm:py-28 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                <Newspaper size={13} />
                News &amp; Announcements
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
                Latest Dispatches &amp; Press.
              </h2>
            </div>
            {editions.news.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllNews((v) => !v)}
                className="self-start rounded-full border border-[#d7cebb] bg-white px-5 py-2.5 text-xs font-bold text-charcoal transition-colors hover:bg-[#faf8f3]"
              >
                {showAllNews ? 'Show fewer updates' : `Show all ${editions.news.length} news`}
              </button>
            )}
          </div>

          {/* Featured Lead Story */}
          {leadNews && (
            <button
              type="button"
              onClick={() => onRead(leadNews)}
              className="group mt-10 grid w-full overflow-hidden rounded-[28px] border border-[#e5decb] bg-[#faf9f6] text-left shadow-bento transition-all hover:border-gold/50 lg:grid-cols-12"
            >
              <div className="relative min-h-[260px] lg:col-span-6 overflow-hidden bg-charcoal">
                <DirectImage
                  src={leadNews.image}
                  alt={leadNews.title}
                  fallbackSrc="/assets/germien-amer-book-signing.jpg"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-gold-metallic px-3 py-1 text-[11px] font-bold text-charcoal shadow">
                  Featured Dispatch
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-ink">
                  {dateLabel(leadNews.date) || 'Latest News'}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-semibold leading-tight text-charcoal group-hover:text-gold-dark transition-colors sm:text-3xl">
                  {leadNews.title}
                </h3>
                {leadNews.titleAr && (
                  <p lang="ar" dir="rtl" className="mt-2 text-sm font-semibold text-neutral-500">
                    {leadNews.titleAr}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed text-neutral-600 line-clamp-4">
                  {htmlToPlainText(leadNews.description)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-charcoal">
                  Read full announcement
                  <ArrowRight size={14} className="text-gold-dark transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          )}

          {/* Additional News Cards */}
          {moreNews.length > 0 && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {moreNews.map((item, idx) => (
                <button
                  key={item.id ?? idx}
                  type="button"
                  onClick={() => onRead(item)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eae4d7] bg-white text-left transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-bento"
                >
                  <div className="h-40 w-full overflow-hidden bg-charcoal">
                    <DirectImage
                      src={item.image}
                      alt={item.title}
                      fallbackSrc="/assets/germien-amer-book-signing.jpg"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-500">
                        {dateLabel(item.date) || 'News'}
                      </p>
                      <h4 className="mt-1.5 font-display text-sm font-semibold leading-snug text-charcoal group-hover:text-gold-dark line-clamp-3">
                        {item.title}
                      </h4>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-ink">
                      Open story <ArrowRight size={12} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PODCAST & EVENTS SPLIT SHOWCASE (Marqo alternating style) */}
      <section className="bg-[#faf9f6] py-20 sm:py-28 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-20">
          {/* PODCAST */}
          <div
            id="podcast"
            className="grid items-center gap-8 rounded-[30px] bg-charcoal p-7 sm:p-12 text-white shadow-2xl lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-light">
                <Mic2 size={13} />
                Podcast · Cairo Business Radio
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                #Influencers_Planet On Air.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Two seasons hosted by Dr. Germien Amer on Cairo Business Radio, unpacking how
                influence is built, monetised, and regulated across Egypt and the Arab world.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://www.cairobusinessradio.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-metallic px-5 py-3 text-xs font-bold text-charcoal shadow-gold-glow transition-transform hover:-translate-y-0.5"
                >
                  <Radio size={15} />
                  Cairo Business Radio
                </a>
                <a
                  href="https://www.youtube.com/@GermienAmer"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/20"
                >
                  <Play size={14} />
                  YouTube Channel
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              {/* Acoustic Visual Header */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-metallic text-charcoal">
                    <AudioLines size={22} />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold">Seasons 1 &amp; 2</p>
                    <p className="text-xs text-neutral-400">Select an episode to inspect notes</p>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-7" aria-hidden="true">
                  {[35, 70, 50, 95, 60, 85, 45, 75].map((h, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-gold-light/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {editions.podcast.slice(0, 3).map((ep, idx) => (
                <button
                  key={ep.id ?? idx}
                  type="button"
                  onClick={() => onRead(ep)}
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#23211d] p-4 text-left transition-colors hover:border-gold/50 hover:bg-[#2b2720]"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-gold-light">
                      {dateLabel(ep.date) || 'Podcast Episode'}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-white group-hover:text-gold-light">
                      {ep.title}
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-gold-light group-hover:bg-gold-metallic group-hover:text-charcoal transition-colors">
                    <Play size={14} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* EVENTS */}
          <div id="events" className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
                <CalendarDays size={13} />
                Events · On the Stage
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-4xl">
                Book Fairs, Forums &amp; Speaking Appearances.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                From the Cairo International Book Fair to university seminars and international
                communication summits in Arabic and English.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
              >
                Invite Dr. Amer to Speak
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#e6dfd0] rounded-3xl border border-[#eae4d7] bg-white px-6 shadow-bento">
              {editions.events.slice(0, 6).map((ev, idx) => (
                <button
                  key={ev.id ?? idx}
                  type="button"
                  onClick={() => onRead(ev)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <div>
                    <p className="text-xs font-semibold text-gold-ink">
                      {dateLabel(ev.date) || ev.kind}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-charcoal group-hover:text-gold-dark transition-colors">
                      {ev.title}
                    </h3>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#e5decb] text-charcoal transition-colors group-hover:border-gold group-hover:bg-gold-metallic">
                    <ChevronRight size={16} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQO-STYLE SPLIT FAQ SECTION */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#eae4d7]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              Answers about Influencers Planet, Dr. Germien Amer’s books, speaking engagements, and
              the ethical code of conduct.
            </p>
            <div className="mt-7 rounded-3xl border border-[#eae4d7] bg-[#faf9f6] p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal">
                Got More Questions?
              </h3>
              <p className="mt-1.5 text-sm text-neutral-600">
                Reach out directly for media interviews, institutional workshops, or book orders.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-5 py-2.5 text-xs font-bold text-charcoal shadow-sm"
              >
                Contact us
                <ArrowRight size={13} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map(([q, a]) => (
              <details
                key={q}
                className="group rounded-2xl border border-[#eae4d7] bg-[#faf9f6] px-6 py-4 open:border-gold/50 open:bg-white transition-colors"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 list-none font-display text-sm sm:text-base font-semibold text-charcoal">
                  <span>{q}</span>
                  <ChevronRight
                    size={16}
                    className="shrink-0 text-neutral-500 transition-transform group-open:rotate-90 group-open:text-gold-dark"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
