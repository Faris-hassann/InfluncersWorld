import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AudioLines, Award as AwardIcon, BookOpen, CalendarDays, ChevronLeft, ChevronRight, FileText, Layers3, Newspaper, Play, X } from 'lucide-react';
import { api, htmlToPlainText, type Article, type Award, type News, type Podcast } from '../lib/api';
import { DirectImage } from '../lib/images';
import { documents } from '../content/documents';
import books from '../content/books.json';

export type ReadingItem = {
  title: string;
  titleAr?: string | null;
  description: string;
  descriptionAr?: string | null;
  image?: string;
  date?: string;
  video?: string | null;
  kind: string;
};

const bookItems: ReadingItem[] = books.map(book => ({
  title: book.title,
  titleAr: book.titleAr,
  description: book.description,
  descriptionAr: book.descriptionAr,
  image: book.imageUrl,
  date: book.publishedOn,
  video: book.youtubeUrl,
  kind: 'Book',
}));

const announcement: ReadingItem = {
  title: 'Dr. Germien Amer signs publishing agreement for her eighth book',
  titleAr: documents.newsAr[0],
  description: documents.newsEn.slice(6).join('\n\n'),
  descriptionAr: documents.newsAr.slice(6).join('\n\n'),
  image: '/assets/germien-amer-book-signing.jpg',
  date: '2026-10-06',
  kind: 'News',
};

const podcastIntro: ReadingItem = {
  title: 'The Influencers Planet Podcast',
  description: 'Dr. Germien Amer hosted two seasons on Cairo Business Radio, examining influencer culture, digital credibility and the creator economy.',
  kind: 'Podcast',
  video: 'https://www.youtube.com/@GermienAmer',
};

const eventArchive: ReadingItem = {
  title: 'Influencers Planet at the Cairo International Book Fair',
  image: '/assets/germien-amer-book-signing.jpg',
  description: 'Dr. Germien Amer’s books on influence, responsibility and digital culture have been showcased at the Cairo International Book Fair in Arabic and English.',
  kind: 'Event',
};

const recognition: ReadingItem = {
  title: 'Dr. Germien Amer receives the Inspirers of Change award',
  description: 'The Leaders Platform recognized Dr. Germien Amer for her work in media and communication.',
  image: '/assets/germien-amer-leaders-award.jpg',
  kind: 'Recognition',
};

const desks = [
  { key: 'news', label: 'News', icon: Newspaper },
  { key: 'articles', label: 'Articles', icon: FileText },
  { key: 'podcast', label: 'Podcast', icon: AudioLines },
  { key: 'events', label: 'Events', icon: CalendarDays },
] as const;
type Desk = typeof desks[number]['key'];

const formatDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
function dateLabel(date?: string) {
  if (!date) return '';
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? '' : formatDate.format(value);
}

function toItem(record: News | Podcast, kind: string): ReadingItem {
  const { title, titleAr, description, descriptionAr, imageUrl, publishedOn, youtubeUrl } = record;
  return { title, titleAr, description, descriptionAr, image: imageUrl, date: publishedOn, video: youtubeUrl, kind };
}

function toArticle(record: Article): ReadingItem {
  return {
    title: record.titleEn,
    titleAr: record.titleAr,
    description: record.descriptionEn,
    descriptionAr: record.descriptionAr,
    image: record.imageUrls?.[0],
    date: record.publishedOn,
    kind: 'Article',
  };
}

function toRecognition(record: Award): ReadingItem {
  return { ...toArticle(record), kind: 'Recognition' };
}

export function useEditions() {
  const [content, setContent] = useState({ news: [] as News[], articles: [] as Article[], podcast: [] as Podcast[], awards: [] as Award[], loading: true });
  useEffect(() => {
    let active = true;
    const load = async () => {
      const [news, articles, podcast, awards] = await Promise.all([api.getNews(), api.getArticles(), api.getPodcasts(), api.getAwards()]);
      if (active) setContent({ news, articles, podcast, awards, loading: false });
    };
    void load();
    return () => { active = false; };
  }, []);
  return {
    loading: content.loading,
    news: content.news.length ? content.news.map(record => toItem(record, 'News')) : [announcement],
    articles: content.articles.map(toArticle),
    podcast: content.podcast.length ? content.podcast.map(record => toItem(record, 'Podcast')) : [podcastIntro],
    awards: content.awards.length ? content.awards.map(toRecognition) : [recognition],
    events: [eventArchive, ...content.news
      .filter(record => /\b(?:conference|forum|book fair|world humanitarian day|workshop|summit|seminar|roundtable|on tonight’s .* radio show)\b/i.test(record.title))
      .map(record => toItem(record, 'Event coverage'))],
  };
}

type Editions = ReturnType<typeof useEditions>;
type Read = (item: ReadingItem) => void;

function DeskExplorer({ editions, onRead }: { editions: Editions; onRead: Read }) {
  const [active, setActive] = useState<Desk>('news');
  const items = editions[active];
  const lead = items[0];
  const tab = desks.find(desk => desk.key === active)!;
  const Icon = tab.icon;
  const selectWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextIndex = { ArrowLeft: (index + desks.length - 1) % desks.length, ArrowRight: (index + 1) % desks.length, Home: 0, End: desks.length - 1 }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    const next = desks[nextIndex].key;
    setActive(next);
    document.getElementById('desk-tab-' + next)?.focus();
  };
  return (
    <section className="wrap section-space desk-section" id="explore">
      <div className="section-heading section-heading-center">
        <p className="section-label">The editorial desk</p>
        <h2>Follow the stories<br className="desktop-break" /> shaping influence.</h2>
        <p className="section-intro">Browse our latest reporting, analysis, conversations and event coverage.</p>
      </div>
      <div className="desk">
        <div className="desk-tabs" role="tablist" aria-label="Editorial collections">
          {desks.map(({ key, label, icon: TabIcon }, index) => (
            <button key={key} type="button" role="tab" id={'desk-tab-' + key} aria-controls={'desk-panel-' + key} aria-selected={active === key} tabIndex={active === key ? 0 : -1} onKeyDown={event => selectWithKeyboard(event, index)} onClick={() => setActive(key)}>
              <TabIcon size={18} />{label}
            </button>
          ))}
        </div>
        {desks.map(desk => <div key={desk.key} className="desk-panel" role="tabpanel" id={'desk-panel-' + desk.key} aria-labelledby={'desk-tab-' + desk.key} hidden={active !== desk.key} tabIndex={0}>
          {active === desk.key && (
            <>
              <div className="desk-window">
                <div className="desk-window-bar"><span><Icon size={16} /> {tab.label}</span><Layers3 size={17} aria-hidden="true" /></div>
                {lead ? (
                  <button className="desk-feature" type="button" onClick={() => onRead(lead)}>
                    {lead.image ? <DirectImage src={lead.image} alt="" /> : <div className="desk-fallback"><Icon size={54} strokeWidth={1} /></div>}
                    <div><span className="item-date">{dateLabel(lead.date) || lead.kind}</span><h3>{lead.title}</h3><span className="read-label">{lead.kind === 'Podcast' ? 'Explore the podcast' : 'Read the story'}</span></div>
                  </button>
                ) : <p className="empty-state" role="status">{editions.loading ? 'Loading articles…' : 'No articles are available right now.'}</p>}
              </div>
              <div className="desk-files">
                <h3>{tab.label} archive</h3>
                {items.slice(1, 4).map((item, index) => (
                  <button className="desk-file" type="button" key={index} onClick={() => onRead(item)}>
                    <Icon size={18} /><span><strong>{item.title}</strong><small>{dateLabel(item.date) || item.kind}</small></span>
                  </button>
                ))}
                <a className="read-label" href={'#' + active}>View {tab.label.toLowerCase()}</a>
              </div>
            </>
          )}
        </div>)}
      </div>
    </section>
  );
}

function BookShelf({ onRead }: { onRead: Read }) {
  const shelf = useRef<HTMLUListElement>(null);
  const scroll = (direction: number) => {
    const list = shelf.current;
    if (list) list.scrollBy({ left: direction * list.clientWidth * .75, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return (
    <section className="book-section section-space" id="books">
      <div className="wrap">
        <div className="section-heading book-heading">
          <div><p className="section-label">Books by Dr. Germien Amer</p><h2>The bookshelf.</h2></div>
          <div><p className="section-intro">Explore the books on the creator economy, digital culture and responsible influence. Select a cover to read more.</p>
            <div className="shelf-controls">
              <button className="icon-button" type="button" aria-label="Scroll books left" aria-controls="book-covers" onClick={() => scroll(-1)}><ChevronLeft size={19} /></button>
              <button className="icon-button" type="button" aria-label="Scroll books right" aria-controls="book-covers" onClick={() => scroll(1)}><ChevronRight size={19} /></button>
            </div>
          </div>
        </div>
        <div className="shelf">
          <ul className="book-list" ref={shelf} id="book-covers" aria-label="Book collection">
            {bookItems.map((book, index) => (
              <li key={books[index].id}>
                <button type="button" className="book-button" onClick={() => onRead(book)} aria-label={'About ' + book.title + (book.titleAr ? ' — ' + book.titleAr : '')}>
                  <img src={book.image} alt="" loading="lazy" width="180" height="250" />
                  <span>{book.title}{books[index].id === 7 && <small>English edition</small>}{books[index].id === 6 && <small>Arabic edition</small>}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="shelf-edge" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function textParagraphs(description: string) {
  return description.split(/<\/(?:p|div|li|h[1-6]|blockquote|pre)>|<br\s*\/?>|\n\s*\n/i).map(htmlToPlainText).filter(Boolean);
}

function videoUrl(value?: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

export function ReadingDialog({ item, close }: { item: ReadingItem; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [arabic, setArabic] = useState(false);
  useEffect(() => {
    const element = dialog.current;
    if (!trigger.current && document.activeElement instanceof HTMLElement) trigger.current = document.activeElement;
    element?.showModal();
    return () => element?.close();
  }, []);
  const dismiss = () => {
    dialog.current?.close();
    trigger.current?.focus({ preventScroll: true });
    close();
  };
  const paragraphs = textParagraphs(arabic && item.descriptionAr ? item.descriptionAr : item.description);
  const video = videoUrl(item.video);
  return (
    <dialog ref={dialog} className={'reader' + (item.kind === 'Book' ? ' reader-book' : '')} aria-labelledby="reader-title" onCancel={event => { event.preventDefault(); dismiss(); }} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dismiss();
    }}>
      <button type="button" className="reader-close icon-button" aria-label="Close details" onClick={dismiss} autoFocus><X size={23} /></button>
      <div className="reader-grid">
        <article className="reader-copy">
          <p className="section-label">{item.kind}{item.date ? ' · ' + dateLabel(item.date) : ''}</p>
          {item.descriptionAr && <div className="languages" role="group" aria-label="Reading language">
            <button type="button" aria-pressed={!arabic} onClick={() => setArabic(false)}>English</button>
            <button type="button" lang="ar" aria-pressed={arabic} onClick={() => setArabic(true)}>العربية</button>
          </div>}
          <div lang={arabic ? 'ar' : 'en'} dir={arabic ? 'rtl' : 'ltr'}>
            <h2 id="reader-title">{arabic ? item.titleAr || item.title : item.title}</h2>
            {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="reader-actions">
            {item.kind === 'Book' && <a className="action" href={'mailto:info@influencersplanet.com?subject=' + encodeURIComponent('Book inquiry: ' + item.title)}>Request a copy</a>}
            {video && <a className="action action-outline" href={video} target="_blank" rel="noreferrer"><Play size={15} /> {item.kind === 'Podcast' ? 'Visit YouTube' : 'Watch video'}</a>}
          </div>
        </article>
        {item.image && <div className="reader-image"><DirectImage src={item.image} alt={item.kind === 'Book' ? 'Cover of ' + item.title : ''} /></div>}
      </div>
    </dialog>
  );
}

function RecognitionDock({ items, onRead }: { items: ReadingItem[]; onRead: Read }) {
  const [selected, setSelected] = useState(0);
  const entries = items.slice(0, 5);
  const item = entries[selected] ?? entries[0];
  return (
    <section className="wrap section-space recognition-section" id="recognition">
      <div className="recognition-board">
        <div className="recognition-summary">
          <p className="section-label">Recognition</p>
          <h2>From the founder’s archive.</h2>
          <p className="section-intro">Awards, honors and professional milestones from Dr. Germien Amer’s career.</p>
          <a className="read-label" href="/founder/">Read her biography</a>
        </div>
        <div className="recognition-desktop">
          <div className="recognition-window" id="recognition-preview" aria-live="polite">
            <DirectImage src={item.image} fallbackSrc="/assets/germien-amer-leaders-award.jpg" alt="" />
            <div>
              {item.date && <span className="item-date">{dateLabel(item.date)}</span>}
              <h3>{item.title}</h3>
              <button className="read-label" type="button" onClick={() => onRead(item)}>Read the details</button>
            </div>
          </div>
          <div className="recognition-dock" role="group" aria-label="Select a milestone">
            {entries.map((entry, index) => (
              <button type="button" key={entry.title} aria-label={entry.title} title={entry.title} aria-pressed={selected === index} aria-controls="recognition-preview" onClick={() => setSelected(index)}>
                <AwardIcon size={24} strokeWidth={1.5} />
                <span>{entry.date?.slice(0, 4) || 'Awards'}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryList({ id, label, title, items, loading, onRead }: { id: string; label: string; title: string; items: ReadingItem[]; loading: boolean; onRead: Read }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id={id} className="story-list">
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
      {items.length ? (
        <ul>{(expanded ? items : items.slice(0, 4)).map((item, index) => (
          <li key={index}><button type="button" onClick={() => onRead(item)}>
            <span><small>{dateLabel(item.date) || item.kind}</small><strong>{item.title}</strong></span>
            <span className="story-icon"><BookOpen size={17} aria-hidden="true" /></span>
          </button></li>
        ))}</ul>
      ) : <p className="empty-state" role="status">{loading ? 'Loading articles…' : 'No articles are available right now.'}</p>}
      {items.length > 4 && <button className="action action-outline" type="button" aria-expanded={expanded} onClick={() => {
        setExpanded(!expanded);
        if (expanded) document.getElementById(id)?.scrollIntoView();
      }}>{expanded ? 'Show fewer ' : 'Show all '}{label.toLowerCase()}</button>}
    </section>
  );
}

export function Collections({ editions, onRead, renderAbout }: { editions: Editions; onRead: Read; renderAbout: () => ReactNode }) {
  const featuredPodcast = editions.podcast[0];
  return (
    <>
      <DeskExplorer editions={editions} onRead={onRead} />
      {renderAbout()}
      <BookShelf onRead={onRead} />
      <div className="wrap section-space story-grid">
        <StoryList id="news" label="News" title="Latest updates" items={editions.news} loading={editions.loading} onRead={onRead} />
        <StoryList id="articles" label="Articles" title="Ideas and analysis" items={editions.articles} loading={editions.loading} onRead={onRead} />
      </div>
      <div className="wrap section-space media-grid">
        <section id="podcast" className="podcast-box">
          <div className="podcast-art" aria-hidden="true"><AudioLines size={96} strokeWidth={1.25} /></div>
          <div className="podcast-copy">
            <p className="section-label">Podcast</p><h2>Influencers Planet on air.</h2>
            <p>{featuredPodcast === podcastIntro ? podcastIntro.description : 'Conversations about influencer culture, digital credibility and the creator economy.'}</p>
            <div className="podcast-actions"><a href="https://www.cairobusinessradio.com/" target="_blank" rel="noreferrer" className="action action-gold"><Play size={15} /> Cairo Business Radio</a><a href="https://www.youtube.com/@GermienAmer" target="_blank" rel="noreferrer" className="action action-glass">YouTube</a></div>
            {featuredPodcast !== podcastIntro && <ul className="episode-list">{editions.podcast.map((item, index) => <li key={index}><button type="button" onClick={() => onRead(item)}>{item.title}</button></li>)}</ul>}
          </div>
        </section>
        <StoryList id="events" label="Events" title="On the stage" items={editions.events} loading={editions.loading} onRead={onRead} />
      </div>
      <RecognitionDock items={editions.awards} onRead={onRead} />
    </>
  );
}
