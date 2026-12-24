import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OpenItemContext, ReadingDialog } from './components/ReadingDialog';
import { joinRoles } from './content/join';
import { hubs } from './content/platform';
import { trackPageView } from './lib/analytics';
import { fetchDetail, parseDetailPath, type ContentDetail } from './lib/content';
import { EditionsContext, useEditions, type ReadingItem } from './lib/editions';
import { LanguageProvider, useLanguage } from './lib/language';
import { NavigationContext, type Navigate } from './lib/navigation';
import { applyHead, buildHead, isKnownPath, localizeHref, splitLangPath, type Lang } from './lib/seo';
import { HomePage } from './pages/HomePage';
import { JoinPage } from './pages/JoinPage';
import { AgreementPage, CodeOfConductPage, NotFoundPage, PrivacyPage, TermsPage } from './pages/LegalPages';
import { BooksPage, DetailPage, LibraryPage, MediaCenterPage, PodcastPage, ResearchPage } from './pages/LibraryPages';
import { AboutPage, ContactPage, ForBrandsPage, FounderPage, HubPage, OfferPage } from './pages/PlatformPages';

/** Addresses from the previous site (mostly home-page anchors) and where that content lives now. */
const movedPages: Record<string, string> = {
  '/why-influencer-planet': '/about/',
  '/#contact': '/contact/',
  '/#books': '/books/',
  '/#join': '/join/',
  '/#podcast': '/podcasts/',
  '/#services': '/influencers/',
  '/#articles': '/articles/',
  '/#news': '/news/',
  '/#events': '/events/',
  '/#about-overview': '/about/',
  '/#code-of-conduct': '/code-of-conduct/',
};

function movedTo(href: string): string | undefined {
  const { path } = splitLangPath(href.split(/[?#]/)[0]);
  const hash = href.includes('#') ? '#' + href.split('#')[1] : '';
  return movedPages[path === '/' ? '/' + hash : path];
}

/** Page component for a known path without trailing slash or language prefix. */
function renderPage(path: string) {
  const joinRole = joinRoles.find((role) => role.href === `${path}/`);
  if (joinRole) return <JoinPage role={joinRole} />;
  const hub = hubs.find((item) => item.href === `${path}/`);
  if (hub) return <HubPage key={hub.id} hub={hub} />;

  switch (path) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/influencers':
      return <OfferPage />;
    case '/for-brands':
      return <ForBrandsPage />;
    case '/contact':
      return <ContactPage />;
    case '/founder':
      return <FounderPage />;
    case '/articles':
      return <LibraryPage key="articles" kind="articles" />;
    case '/news':
      return <LibraryPage key="news" kind="news" />;
    case '/events':
      return <LibraryPage key="events" kind="events" />;
    case '/books':
      return <BooksPage />;
    case '/podcasts':
      return <PodcastPage />;
    case '/research':
      return <ResearchPage />;
    case '/media-center':
      return <MediaCenterPage />;
    case '/terms':
      return <TermsPage />;
    case '/code-of-conduct':
      return <CodeOfConductPage />;
    case '/collaboration-agreement':
      return <AgreementPage />;
    case '/privacy-policy':
      return <PrivacyPage />;
    default:
      return <NotFoundPage />;
  }
}

/**
 * The article or news record for the current URL: prerendered data first,
 * otherwise fetched by id. undefined = loading, null = does not exist.
 */
function useDetail(path: string, pageData?: ContentDetail | null) {
  const route = parseDetailPath(path);
  const matches = (data?: ContentDetail | null) => Boolean(data && route && data.kind === route.kind && data.id === route.id);
  const [detail, setDetail] = useState<ContentDetail | null | undefined>(() => (matches(pageData) ? pageData : undefined));
  const key = route ? `${route.kind}:${route.id}` : '';

  useEffect(() => {
    if (!route || matches(detail)) return;
    let active = true;
    setDetail(undefined);
    fetchDetail(route.kind, route.id).then((record) => {
      if (active) setDetail(record ?? null);
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { isDetail: Boolean(route), detail: matches(detail) ? detail! : route && detail === null ? null : undefined };
}

function AppShell({
  currentHref,
  setLocation,
  pageData,
}: {
  currentHref: string;
  setLocation: (href: string, replace?: boolean) => void;
  pageData?: ContentDetail | null;
}) {
  const { language, t } = useLanguage();
  const editions = useEditions();
  const [openItem, setOpenItem] = useState<ReadingItem | null>(null);
  const main = useRef<HTMLElement>(null);

  const [currentPath, fragment = ''] = currentHref.split('#');
  const path = splitLangPath(currentPath.split('?')[0]).path;
  const { isDetail, detail } = useDetail(path, pageData);

  // Old or mistyped slug for an existing id -> replace with the canonical URL.
  useEffect(() => {
    if (detail && path + '/' !== detail.path) setLocation(localizeHref(detail.path, language) + window.location.hash, true);
  }, [detail, path, language, setLocation]);

  // Scroll on page/anchor changes, but not when only the language changes.
  const locationKey = `${path}#${fragment}`;
  const previousLocationKey = useRef(locationKey);
  const keepScroll = useRef(false);
  useEffect(() => {
    if (locationKey === previousLocationKey.current) return;
    previousLocationKey.current = locationKey;
    setOpenItem(null);
    if (keepScroll.current) {
      keepScroll.current = false;
      return;
    }
    scrollToFragment(fragment);
    if (!fragment) main.current?.focus({ preventScroll: true });
  }, [locationKey, fragment]);

  // Keep <head> in sync with the route and language, then record the page view.
  useEffect(() => {
    applyHead(buildHead(path, language, detail));
  }, [path, language, detail]);
  useEffect(() => {
    trackPageView(currentPath, language);
  }, [currentPath, language]);

  const navigate: Navigate = (href, event, options) => {
    if (event) {
      const newTab = event.currentTarget.target === '_blank';
      if (newTab || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }
    const target = localizeHref(movedTo(href) ?? href, language);
    if (target === window.location.pathname + window.location.hash) {
      scrollToFragment(target.split('#')[1]);
      return;
    }
    keepScroll.current = Boolean(options?.keepScroll);
    setLocation(target);
  };

  const page = isDetail ? detail === null ? <NotFoundPage /> : <DetailPage detail={detail} /> : isKnownPath(path) ? renderPage(path) : <NotFoundPage />;

  return (
    <NavigationContext.Provider value={navigate}>
      <EditionsContext.Provider value={editions}>
        <OpenItemContext.Provider value={setOpenItem}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-5 focus:py-3 focus:font-semibold">
            {t('Skip to content', 'تخطَّ إلى المحتوى')}
          </a>
          <Header pathname={path} />
          <main id="main" ref={main} tabIndex={-1} className="focus-visible:outline-none">
            {page}
          </main>
          <Footer />
          {openItem && <ReadingDialog item={openItem} close={() => setOpenItem(null)} />}
        </OpenItemContext.Provider>
      </EditionsContext.Provider>
    </NavigationContext.Provider>
  );
}

function scrollToFragment(fragment?: string) {
  if (fragment) document.getElementById(fragment)?.scrollIntoView();
  else window.scrollTo({ top: 0, behavior: 'instant' });
}

export default function App({ pathname = '/', pageData }: { pathname?: string; pageData?: ContentDetail | null }) {
  const [currentHref, setCurrentHref] = useState(pathname);
  const language: Lang = splitLangPath(currentHref.split(/[?#]/)[0]).lang;

  const setLocation = useCallback((href: string, replace = false) => {
    window.history[replace ? 'replaceState' : 'pushState']({}, '', href);
    setCurrentHref(href);
  }, []);

  useEffect(() => {
    const sync = () => {
      const href = window.location.pathname + window.location.hash;
      const moved = movedTo(href);
      if (moved) setLocation(localizeHref(moved, splitLangPath(window.location.pathname).lang), true);
      else setCurrentHref(href);
    };
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, [setLocation]);

  const changeLanguage = (lang: Lang) => setLocation(localizeHref(window.location.pathname + window.location.hash, lang), true);

  return (
    <LanguageProvider language={language} onChange={changeLanguage}>
      <AppShell currentHref={currentHref} setLocation={setLocation} pageData={pageData} />
    </LanguageProvider>
  );
}
