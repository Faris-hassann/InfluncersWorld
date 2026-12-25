import { useMemo, useState } from 'react';
import {
  Award as AwardIcon,
  BookOpen,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Mail,
  Newspaper,
  Search,
  Sparkles,
  StickyNote,
} from 'lucide-react';
import { DirectImage } from './lib_proxy';
import { SpeechBubbleMark } from './BrandMark';
import { dateLabel, type Editions, type ReadingItem } from '../lib/editions';
import { useLanguage } from '../lib/language';

type DockWindow = 'all' | 'news' | 'articles' | 'books' | 'awards' | 'notes' | 'photos';

const dockApps: {
  id: DockWindow;
  label: string;
  labelAr: string;
  color: string;
  textColor: string;
  icon: typeof FolderOpen;
}[] = [
  { id: 'all', label: 'All Archive', labelAr: 'كل الأرشيف', color: '#E8B948', textColor: '#1A1A1A', icon: FolderOpen },
  { id: 'news', label: 'News', labelAr: 'الأخبار', color: '#D49A2A', textColor: '#FFFFFF', icon: Newspaper },
  { id: 'articles', label: 'Articles', labelAr: 'المقالات', color: '#1A1A1A', textColor: '#E8B948', icon: FileText },
  { id: 'books', label: 'Books', labelAr: 'الكتب', color: '#9E6B14', textColor: '#FFFFFF', icon: BookOpen },
  { id: 'awards', label: 'Awards', labelAr: 'الجوائز', color: '#27241E', textColor: '#E8B948', icon: AwardIcon },
  { id: 'notes', label: 'Founder Notes', labelAr: 'ملاحظات المؤسسة', color: '#F6E6B4', textColor: '#1A1A1A', icon: StickyNote },
  { id: 'photos', label: 'Photos', labelAr: 'الصور', color: '#383024', textColor: '#FFFFFF', icon: ImageIcon },
];

export function DockArchive({
  editions,
  onRead,
}: {
  editions: Editions;
  onRead: (item: ReadingItem) => void;
}) {
  const [activeWin, setActiveWin] = useState<DockWindow>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const { isArabic, t } = useLanguage();

  const allItems = useMemo(() => {
    return [
      ...editions.articles,
      ...editions.news,
      ...editions.awards,
      ...editions.dbBooks,
    ];
  }, [editions.articles, editions.news, editions.awards, editions.dbBooks]);

  const tableRows = useMemo(() => {
    let base: ReadingItem[] = allItems;
    if (activeWin === 'news') base = editions.news;
    else if (activeWin === 'articles') base = editions.articles;
    else if (activeWin === 'books') base = editions.dbBooks;
    else if (activeWin === 'awards') base = editions.awards;

    if (selectedCategory !== 'all' && (activeWin === 'all' || activeWin === 'articles')) {
      base = editions.articles.filter(
        (item) => item.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      base = base.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.titleAr && item.titleAr.toLowerCase().includes(q)) ||
          item.kind.toLowerCase().includes(q)
      );
    }
    return base.slice(0, 12);
  }, [activeWin, allItems, editions, query, selectedCategory]);

  const photoItems = useMemo(() => {
    return [...editions.awards, ...editions.news, ...editions.articles]
      .filter((item) => Boolean(item.image))
      .slice(0, 6);
  }, [editions.awards, editions.news, editions.articles]);

  const desktopShortcuts: { label: string; item: ReadingItem; accent: string }[] = [
    {
      label: 'Latest Book.pdf',
      item: editions.dbBooks[0],
      accent: 'bg-gold-metallic text-charcoal',
    },
    {
      label: 'Latest News.pdf',
      item: editions.news[0],
      accent: 'bg-charcoal text-gold-light',
    },
    {
      label: 'Featured Article.txt',
      item: editions.articles[0] ?? editions.news[0],
      accent: 'bg-white text-charcoal border border-[#ddd4c1]',
    },
    {
      label: 'G100 & Awards.jpg',
      item: editions.awards[0],
      accent: 'bg-[#2a241a] text-gold-light',
    },
  ];

  return (
    <section id="archive-dock" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              {t('Interactive DB Workspace · Dock Experience', 'مساحة العمل التفاعلية · تجربة الأرشيف')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              {t('Explore the Live Editorial Desktop.', 'استكشف سطح المكتب التحريري المباشر.')}
            </h2>
          </div>
          <p className="max-w-[400px] text-sm leading-relaxed text-neutral-600 sm:text-base">
            {t(
              'Browse real-time Articles, News, Books, Categories, and Awards synced straight from the Influencer Planet database inside a macOS-inspired Dock workspace.',
              'تصفح المقالات والأخبار والكتب والتصنيفات والجوائز المحدثة مباشرة من قاعدة بيانات كوكب المؤثرين.'
            )}
          </p>
        </div>

        {/* Dock OS Desktop Shell */}
        <div className="relative mt-10 overflow-hidden rounded-[28px] border border-[#e3dac7] bg-[#f4f1ea] shadow-os-window">
          {/* Soft Blurred Portrait Wallpaper Backdrop matching Dock template */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 blur-3xl scale-110"
            style={{
              backgroundImage: "url('/assets/germien-amer-portrait.webp')",
              backgroundPosition: 'center 25%',
              backgroundSize: 'cover',
            }}
          />

          {/* macOS-style Top Menu Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-black/5 bg-white/70 px-4 py-2 text-xs font-medium text-charcoal backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <SpeechBubbleMark className="h-4 w-4 text-gold-dark" />
                <span>Influencer OS</span>
              </span>
              <div className="hidden sm:flex items-center gap-3 text-neutral-700">
                <button
                  type="button"
                  onClick={() => {
                    setActiveWin('all');
                    setSelectedCategory('all');
                  }}
                  className="hover:text-gold-dark"
                >
                  Finder
                </button>
                <button
                  type="button"
                  onClick={() => setActiveWin('articles')}
                  className="hover:text-gold-dark"
                >
                  Articles ({editions.articles.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveWin('news')}
                  className="hover:text-gold-dark"
                >
                  News ({editions.news.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveWin('awards')}
                  className="hover:text-gold-dark"
                >
                  Awards ({editions.awards.length})
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live DB Connected
              </span>
              <button
                type="button"
                aria-label="Toggle Spotlight Search"
                onClick={() => setSpotlightOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 hover:bg-black/5"
              >
                <Search size={13} />
                <span className="hidden sm:inline">Spotlight</span>
              </button>
              <span className="text-[11px] text-neutral-500">Cairo · EN / AR</span>
            </div>
          </div>

          {/* Spotlight Search Bar when toggled */}
          {spotlightOpen && (
            <div className="relative z-30 mx-auto mt-3 max-w-md px-4">
              <div className="flex items-center gap-2 rounded-2xl border border-[#dfd5c1] bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-xl">
                <Search size={16} className="text-gold-dark shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (activeWin === 'notes' || activeWin === 'photos') setActiveWin('all');
                  }}
                  placeholder="Search DB articles, news, books, awards..."
                  className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-neutral-400"
                />
              </div>
            </div>
          )}

          {/* Desktop Canvas: Side Desktop Icons + Central Active Window */}
          <div className="relative z-10 grid gap-5 p-4 sm:p-7 lg:grid-cols-12 items-start min-h-[520px]">
            {/* Left Desktop File Icons */}
            <div className="hidden lg:flex lg:col-span-2 flex-col gap-5 pt-2">
              {desktopShortcuts.slice(0, 2).map((sc) => (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => sc.item && onRead(sc.item)}
                  className="group flex flex-col items-center gap-1.5 text-center"
                >
                  <span
                    className={`grid h-14 w-12 place-items-center rounded-xl shadow-md transition-transform group-hover:scale-105 ${sc.accent}`}
                  >
                    <FileText size={22} />
                  </span>
                  <span className="rounded-md bg-white/75 px-2 py-0.5 text-[11px] font-semibold text-charcoal shadow-sm backdrop-blur-sm max-w-[110px] truncate">
                    {sc.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Central Finder / Notes / Photos OS Window */}
            <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-black/10 bg-white/95 shadow-os-window backdrop-blur-xl">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between border-b border-[#ece6d9] bg-[#faf8f4] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                  <span className="ml-2 font-display text-xs font-bold text-charcoal">
                    {(() => {
                      const found = dockApps.find((d) => d.id === activeWin);
                      return found ? t(found.label, found.labelAr) : t('All Archive', 'كل الأرشيف');
                    })()}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-neutral-500">
                  {activeWin === 'photos'
                    ? t(`${photoItems.length} gallery items`, `${photoItems.length} صورة`)
                    : activeWin === 'notes'
                      ? t('Founder Brief', 'نبذة المؤسسة')
                      : t(`${tableRows.length} records`, `${tableRows.length} سجل`)}
                </span>
              </div>

              {/* Window Body */}
              {activeWin === 'notes' ? (
                <div className="grid sm:grid-cols-3 min-h-[340px]">
                  <div className="border-b sm:border-b-0 sm:border-r border-[#ece6d9] bg-[#f9f6ef] p-4 space-y-2">
                    <div className="rounded-xl bg-[#f4dc9c]/60 p-3">
                      <p className="text-xs font-bold text-charcoal">About Dr. Germien Amer</p>
                      <p className="text-[11px] text-neutral-600 mt-0.5 line-clamp-2">
                        25+ years in corporate communication &amp; digital media.
                      </p>
                    </div>
                    <div className="rounded-xl p-3">
                      <p className="text-xs font-bold text-charcoal">8 Books Published</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        Including Braille edition &amp; 8th book signed Oct 2026.
                      </p>
                    </div>
                    <div className="rounded-xl p-3">
                      <p className="text-xs font-bold text-charcoal">Influencer Code</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        First age-segmented ethical code in the region.
                      </p>
                    </div>
                  </div>
                  <div className="sm:col-span-2 p-6 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gold-ink">
                          Founder Note
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-charcoal">
                          From Studying Influence to Documenting Its Future
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                          Dr. Germien Amer leads Corporate &amp; Internal Communication at The United
                          Bank (Egypt) and founded Influencer Planet as a specialized knowledge
                          platform examining digital credibility, AI-driven communication, and
                          responsible content creation.
                        </p>
                      </div>
                      <img
                        src="/assets/germien-amer-portrait.webp"
                        alt="Dr. Germien Amer"
                        loading="lazy"
                        decoding="async"
                        width="80"
                        height="96"
                        className="hidden sm:block h-24 w-20 shrink-0 rounded-xl object-cover border border-[#e5decb]"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 border-t border-[#ece6d9] pt-4 text-xs text-neutral-600">
                      <span className="rounded-full bg-[#faf6eb] px-3 py-1 font-semibold">
                        PhD Mass Communication
                      </span>
                      <span className="rounded-full bg-[#faf6eb] px-3 py-1 font-semibold">
                        Cairo Business Radio Host
                      </span>
                      <span className="rounded-full bg-[#faf6eb] px-3 py-1 font-semibold">
                        G100 Member
                      </span>
                    </div>
                  </div>
                </div>
              ) : activeWin === 'photos' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-4 min-h-[340px]">
                  {photoItems.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onRead(photo)}
                      className="group relative overflow-hidden rounded-xl bg-charcoal aspect-[4/3] text-left"
                    >
                      <DirectImage
                        src={photo.image}
                        alt={photo.title}
                        fallbackSrc="/assets/germien-amer-leaders-award.webp"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2 right-2 text-[11px] font-semibold text-white line-clamp-1">
                        {photo.title}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid sm:grid-cols-12 min-h-[340px]">
                  {/* Finder Sidebar */}
                  <aside className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-[#ece6d9] bg-[#f8f6f0] p-3.5 text-xs">
                    <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Favourites
                    </p>
                    <ul className="mt-1.5 space-y-0.5">
                      {(['all', 'articles', 'news', 'books', 'awards'] as const).map((tab) => (
                        <li key={tab}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveWin(tab);
                              setSelectedCategory('all');
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-semibold transition-colors ${
                              activeWin === tab && selectedCategory === 'all'
                                ? 'bg-black/10 text-charcoal'
                                : 'text-neutral-600 hover:bg-black/5'
                            }`}
                          >
                            <span className="capitalize">
                              {tab === 'all' ? 'All Archive' : tab}
                            </span>
                            <span className="text-[10px] text-neutral-400">
                              {tab === 'all'
                                ? allItems.length
                                : tab === 'books'
                                  ? editions.dbBooks.length
                                  : editions[tab].length}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>

                    {editions.categories.length > 0 && (
                      <>
                        <p className="mt-4 px-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          DB Categories
                        </p>
                        <ul className="mt-1.5 space-y-0.5">
                          {editions.categories.map((cat) => (
                            <li key={cat.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveWin('articles');
                                  setSelectedCategory(cat.nameEn);
                                }}
                                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-medium transition-colors ${
                                  selectedCategory === cat.nameEn
                                    ? 'bg-gold/25 text-charcoal font-semibold'
                                    : 'text-neutral-600 hover:bg-black/5'
                                }`}
                              >
                                <span className="h-2 w-2 rounded-full bg-gold shrink-0" />
                                <span className="truncate">{cat.nameEn}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </aside>

                  {/* Finder Table */}
                  <div className="sm:col-span-8 max-h-[340px] overflow-y-auto">
                    <div className="grid grid-cols-12 border-b border-[#ece6d9] bg-[#fcfbf8] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      <span className="col-span-7">Title</span>
                      <span className="col-span-3">Published</span>
                      <span className="col-span-2 text-right">Type</span>
                    </div>
                    {tableRows.length > 0 ? (
                      <ul className="divide-y divide-[#f1ece0]">
                        {tableRows.map((row, idx) => (
                          <li key={`${row.kind}-${row.id ?? idx}`}>
                            <button
                              type="button"
                              onClick={() => onRead(row)}
                              className="grid w-full grid-cols-12 items-center px-4 py-2.5 text-left text-xs transition-colors hover:bg-[#faf5e8]"
                            >
                              <span className="col-span-7 flex items-center gap-2 pr-2 font-semibold text-charcoal">
                                <Sparkles size={12} className="shrink-0 text-gold-dark" />
                                <span className="truncate">
                                  {isArabic && row.titleAr ? row.titleAr : row.title}
                                </span>
                              </span>
                              <span className="col-span-3 text-[11px] text-neutral-500">
                                {dateLabel(row.date) || 'Archive'}
                              </span>
                              <span className="col-span-2 text-right">
                                <span className="inline-block rounded-full bg-[#f4efe2] px-2 py-0.5 text-[10px] font-bold text-gold-ink">
                                  {row.kind}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="p-6 text-center text-xs text-neutral-500">
                        {editions.loading
                          ? 'Loading live records from database...'
                          : 'No matching records found.'}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Desktop File Icons */}
            <div className="hidden lg:flex lg:col-span-2 flex-col gap-5 pt-2">
              {desktopShortcuts.slice(2, 4).map((sc) => (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => sc.item && onRead(sc.item)}
                  className="group flex flex-col items-center gap-1.5 text-center"
                >
                  <span
                    className={`grid h-14 w-12 place-items-center rounded-xl shadow-md transition-transform group-hover:scale-105 ${sc.accent}`}
                  >
                    <ImageIcon size={22} />
                  </span>
                  <span className="rounded-md bg-white/75 px-2 py-0.5 text-[11px] font-semibold text-charcoal shadow-sm backdrop-blur-sm max-w-[110px] truncate">
                    {sc.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* macOS Frosted Glass Bottom Dock */}
          <div className="relative z-20 flex justify-center px-4 pb-5 pt-2">
            <nav
              aria-label="Archive Dock"
              className="dock-glass flex items-center gap-2 sm:gap-2.5 rounded-[22px] px-3 py-2 overflow-x-auto max-w-full"
            >
              {dockApps.map((app) => {
                const Icon = app.icon;
                const isSelected = activeWin === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    title={t(app.label, app.labelAr)}
                    aria-label={t(app.label, app.labelAr)}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setActiveWin(app.id);
                      setSelectedCategory('all');
                    }}
                    className="dock-app-btn group relative flex flex-col items-center"
                  >
                    <span className="pointer-events-none -top-8 absolute hidden rounded-lg bg-charcoal px-2 py-0.5 text-[10px] font-semibold text-white shadow group-hover:block whitespace-nowrap">
                      {t(app.label, app.labelAr)}
                    </span>
                    <span
                      className="grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-[14px] shadow-md"
                      style={{ backgroundColor: app.color, color: app.textColor }}
                    >
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <span
                      className={`mt-1 h-1 w-1 rounded-full ${
                        isSelected ? 'bg-charcoal' : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
              <span className="mx-1 h-8 w-px bg-black/15 shrink-0" aria-hidden="true" />
              <a
                href="#contact"
                title="Contact Dr. Amer"
                aria-label="Contact Dr. Amer"
                className="dock-app-btn group relative flex flex-col items-center"
              >
                <span className="pointer-events-none -top-8 absolute hidden rounded-lg bg-charcoal px-2 py-0.5 text-[10px] font-semibold text-white shadow group-hover:block whitespace-nowrap">
                  Contact
                </span>
                <span className="grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-[14px] bg-gold-metallic text-charcoal shadow-md">
                  <Mail size={20} strokeWidth={1.9} />
                </span>
                <span className="mt-1 h-1 w-1 rounded-full bg-transparent" />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
