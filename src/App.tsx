import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AboutBento } from './components/AboutBento';
import { AboutPage } from './components/AboutPage';
import { BooksSection } from './components/BooksSection';
import { CodeOfConductPage } from './components/CodeOfConductPage';
import { CodeOfConductSection } from './components/CodeOfConductSection';
import { CollaborationAgreementPage } from './components/CollaborationAgreementPage';
import { CollectionPage, type CollectionKind } from './components/CollectionPage';
import { CommunitySections } from './components/CommunitySections';
import { DockArchive } from './components/DockArchive';
import { EditorialSections } from './components/EditorialSections';
import { Footer } from './components/Footer';
import { FounderPage } from './components/FounderPage';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ReadingDialog } from './components/ReadingDialog';
import { TermsPage } from './components/TermsPage';
import { useEditions, type ReadingItem } from './lib/editions';
import { LanguageProvider, useLanguage } from './lib/language';
import { getRouteSeo } from './lib/seo';

const collectionRoutes: Record<string, CollectionKind> = {
  '/articles': 'articles',
  '/news': 'news',
  '/podcasts': 'podcasts',
  '/events': 'events',
};

function AppShell({ pathname = '/' }: { pathname?: string }) {
  const [currentHref, setCurrentHref] = useState(pathname);
  const previousHref = useRef(pathname);
  const [currentPath, fragment = ''] = currentHref.split('#');
  const hash = fragment ? `#${fragment}` : '';
  const editions = useEditions();
  const [activeItem, setActiveItem] = useState<ReadingItem | null>(null);
  const { isArabic, t } = useLanguage();

  useEffect(() => {
    const syncLocation = () => setCurrentHref(window.location.pathname + window.location.hash);
    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  const normalizedPath = currentPath.replace(/\/$/, '') || '/';
  const isFounder = normalizedPath === '/founder';
  const isAbout = normalizedPath === '/about';
  const isCodeOfConduct = normalizedPath === '/code-of-conduct';
  const isTerms = normalizedPath === '/terms';
  const isCollaboration = normalizedPath === '/collaboration-agreement';
  const collectionKind = collectionRoutes[normalizedPath];

  useEffect(() => {
    if (currentHref === previousHref.current) return;
    previousHref.current = currentHref;
    scrollToDestination(hash);
  }, [currentHref, hash]);

  // Sync per-route & per-language SEO metadata
  useEffect(() => {
    const seo = getRouteSeo(normalizedPath);
    const title = isArabic ? seo.titleAr : seo.titleEn;
    const description = isArabic ? seo.descriptionAr : seo.descriptionEn;
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [normalizedPath, isArabic]);

  const handleNavigate = (href: string, event?: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('/')) return;
    if (event) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }

    if (href === window.location.pathname + window.location.hash) {
      scrollToDestination(hash);
      return;
    }

    window.history.pushState({}, '', href);
    setCurrentHref(href);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {t('Skip to content', 'تخطي إلى المحتوى')}
      </a>

      <Navbar pathname={normalizedPath} hash={hash} onNavigate={handleNavigate} />

      <main id="main" tabIndex={-1}>
        {isAbout ? (
          <AboutPage onNavigate={handleNavigate} />
        ) : isCodeOfConduct ? (
          <CodeOfConductPage onNavigate={handleNavigate} />
        ) : isTerms ? (
          <TermsPage onNavigate={handleNavigate} />
        ) : isCollaboration ? (
          <CollaborationAgreementPage onNavigate={handleNavigate} />
        ) : isFounder ? (
          <FounderPage
            editions={editions}
            onRead={setActiveItem}
            onNavigate={handleNavigate}
          />
        ) : collectionKind ? (
          <CollectionPage
            kind={collectionKind}
            editions={editions}
            onRead={setActiveItem}
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            <Hero onNavigate={handleNavigate} />
            <AboutBento onNavigate={handleNavigate} />
            <CodeOfConductSection onNavigate={handleNavigate} />
            <BooksSection onRead={setActiveItem} />
            <DockArchive editions={editions} onRead={setActiveItem} />
            <EditorialSections
              editions={editions}
              onRead={setActiveItem}
              onNavigate={handleNavigate}
            />
            <CommunitySections onNavigate={handleNavigate} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {activeItem && <ReadingDialog item={activeItem} close={() => setActiveItem(null)} />}
    </>
  );
}

function scrollToDestination(hash: string) {
  if (hash) {
    document.getElementById(hash.slice(1))?.scrollIntoView();
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

export default function App({ pathname = '/' }: { pathname?: string }) {
  return (
    <LanguageProvider>
      <AppShell pathname={pathname} />
    </LanguageProvider>
  );
}
