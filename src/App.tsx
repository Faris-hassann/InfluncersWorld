import { Analytics } from '@vercel/analytics/react';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { AboutBento } from './components/AboutBento';
import { AboutPage } from './components/AboutPage';
import { BooksSection } from './components/BooksSection';
import { BriefingPage } from './components/Briefing';
import { CodeOfConductPage } from './components/CodeOfConductPage';
import { CodeOfConductSection } from './components/CodeOfConductSection';
import { CollaborationAgreementPage } from './components/CollaborationAgreementPage';
import { CollectionPage, type CollectionKind } from './components/CollectionPage';
import { CommunitySections } from './components/CommunitySections';
import { CoursePage } from './components/CoursePage';
import { ContentDetailPage } from './components/ContentDetailPage';
import { EditorialSections } from './components/EditorialSections';
import { Footer } from './components/Footer';
import { ForBrandsPage } from './components/ForBrandsPage';
import { FounderPage } from './components/FounderPage';
import { GlossaryPage, GlossaryTermPage } from './components/GlossaryPages';
import { Hero } from './components/Hero';
import { HubPage } from './components/HubPage';
import { InfluencersPage } from './components/InfluencersPage';
import { JoinPage } from './components/JoinPage';
import { MediaCenterPage } from './components/MediaCenterPage';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { ReadingDialog } from './components/ReadingDialog';
import { ProgramPage } from './components/Programs';
import { ResearchPage } from './components/ResearchPage';
import { SiteAlert } from './components/SiteAlert';
import { ServicesHubsSection } from './components/ServicesHubsSection';
import { TermsPage } from './components/TermsPage';
import { WhyPage } from './components/WhyPage';
import { findTerm } from './content/glossary';
import { hubIds } from './content/hubs';
import { joinRoles } from './content/join';
import { useEditions, type ReadingItem } from './lib/editions';
import { fetchDetail, parseDetailPath, type ContentDetail } from './lib/content';
import { trackPageView } from './lib/analytics';
import { API_BASE_URL } from './lib/api';
import { findProgram, isProgramPath, refreshHubData, useHubData } from './lib/hub-data';
import { usePageMotion } from './lib/motion';
import { LANGUAGE_STORAGE_KEY, LanguageProvider, useLanguage } from './lib/language';
import { applyHead, buildHead, isKnownPath, localizeHref, splitLangPath, type Lang } from './lib/seo';

const collectionRoutes: Record<string, CollectionKind> = {
  '/articles': 'articles',
  '/news': 'news',
  '/podcasts': 'podcasts',
  '/events': 'events',
};

function AppShell({
  currentHref,
  navigate,
  pageData,
}: {
  currentHref: string;
  navigate: (href: string, replace?: boolean) => void;
  pageData?: ContentDetail | null;
}) {
  const [currentPath, fragment = ''] = currentHref.split('#');
  const hash = fragment ? `#${fragment}` : '';
  const editions = useEditions();
  const hubData = useHubData();
  useEffect(() => void refreshHubData(API_BASE_URL), []);
  const [activeItem, setActiveItem] = useState<ReadingItem | null>(null);
  const { language, t } = useLanguage();

  const normalizedPath = splitLangPath(currentPath.split('?')[0]).path;
  const detailRoute = parseDetailPath(normalizedPath);
  const detailKey = detailRoute ? `${detailRoute.kind}:${detailRoute.id}` : '';
  const matchesRoute = (data?: ContentDetail | null) =>
    Boolean(data && detailRoute && data.kind === detailRoute.kind && data.id === detailRoute.id);

  // Article/news record: prerendered data first, otherwise fetched by id.
  // undefined = loading, null = does not exist.
  const [detail, setDetail] = useState<ContentDetail | null | undefined>(() =>
    matchesRoute(pageData) ? pageData : undefined
  );
  useEffect(() => {
    if (!detailRoute || matchesRoute(detail)) return;
    let active = true;
    setDetail(undefined);
    fetchDetail(detailRoute.kind, detailRoute.id).then((record) => {
      if (active) setDetail(record ?? null);
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailKey]);
  const currentDetail = matchesRoute(detail) ? detail! : detailRoute && detail === null ? null : undefined;

  // Old or mistyped slug for an existing id -> replace with the canonical URL.
  useEffect(() => {
    if (!currentDetail) return;
    const unprefixed = splitLangPath(window.location.pathname).path + '/';
    if (unprefixed !== currentDetail.path) navigate(localizeHref(currentDetail.path, language) + window.location.hash, true);
  }, [currentDetail, language, navigate]);

  // The consultation section of the join page is now its own hub.
  useEffect(() => {
    if (normalizedPath === '/join' && hash === '#consultation') navigate(localizeHref('/consultation-hub/', language), true);
  }, [normalizedPath, hash, language, navigate]);

  const isKnown = detailRoute ? currentDetail !== null : isKnownPath(normalizedPath);
  // A course or study added after the last build is unknown until the API has answered.
  const isProgramPending = !isKnown && !hubData.checked && isProgramPath(normalizedPath);
  const isFounder = normalizedPath === '/founder';
  const isAbout = normalizedPath === '/about';
  const isInfluencers = normalizedPath === '/influencers';
  const isForBrands = normalizedPath === '/for-brands';
  const joinRole = joinRoles.find((role) => role.href === `${normalizedPath}/`);
  const hubId = hubIds.find((id) => normalizedPath === `/${id}`);
  const program = findProgram(normalizedPath);
  const glossaryTerm = findTerm(normalizedPath);
  const isWhy = normalizedPath === '/why-influencer-planet';
  const isMediaCenter = normalizedPath === '/media-center';
  const isResearch = normalizedPath === '/research';
  const isPrivacy = normalizedPath === '/privacy-policy';
  const isCodeOfConduct = normalizedPath === '/code-of-conduct';
  const isTerms = normalizedPath === '/terms';
  const isCollaboration = normalizedPath === '/collaboration-agreement';
  const collectionKind = collectionRoutes[normalizedPath];

  // Scroll on page/anchor changes, but not when only the language prefix changes.
  const locationKey = normalizedPath + hash;
  const previousLocationKey = useRef(locationKey);

  useEffect(() => {
    if (locationKey === previousLocationKey.current) return;
    previousLocationKey.current = locationKey;
    scrollToDestination(hash);
  }, [locationKey, hash]);

  // Keep <head> (title, description, canonical, hreflang, Open Graph, JSON-LD) in sync
  // with the route and language, then record the page view.
  useEffect(() => {
    applyHead(buildHead(normalizedPath, language, currentDetail));
    // hubData: hub, course and research titles can change once the API has answered.
  }, [normalizedPath, language, currentDetail, hubData]);

  usePageMotion(normalizedPath);

  useEffect(() => {
    trackPageView(currentPath, language);
  }, [currentPath, language]);

  const handleNavigate = (href: string, event?: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('/')) return;
    if (event) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }

    const target = localizeHref(href, language);
    if (target === window.location.pathname + window.location.hash) {
      scrollToDestination(target.includes('#') ? '#' + target.split('#')[1] : '');
      return;
    }
    navigate(target);
  };

  // Articles and news open their own page; other items open the reading dialog.
  const openItem = (item: ReadingItem) => (item.href ? handleNavigate(item.href) : setActiveItem(item));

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
        {isProgramPending ? (
          <div className="min-h-[80vh]" aria-busy="true" />
        ) : !isKnown ? (
          <NotFoundPage onNavigate={handleNavigate} />
        ) : detailRoute ? (
          <ContentDetailPage
            detail={currentDetail ?? undefined}
            editions={editions}
            onRead={openItem}
            onNavigate={handleNavigate}
          />
        ) : isAbout ? (
          <AboutPage onNavigate={handleNavigate} />
        ) : isInfluencers ? (
          <InfluencersPage onNavigate={handleNavigate} />
        ) : isForBrands ? (
          <ForBrandsPage onNavigate={handleNavigate} />
        ) : joinRole ? (
          <JoinPage key={joinRole.id} roleId={joinRole.id} onNavigate={handleNavigate} />
        ) : hubId ? (
          <HubPage key={hubId} hubId={hubId} hash={hash} editions={editions} onRead={openItem} onNavigate={handleNavigate} />
        ) : program ? (
          <ProgramPage key={program.slug} item={program} editions={editions} onNavigate={handleNavigate} />
        ) : normalizedPath === '/knowledge-hub/industry-briefing' ? (
          <BriefingPage onNavigate={handleNavigate} />
        ) : normalizedPath === '/how-to-become-an-influencer' ? (
          <CoursePage onNavigate={handleNavigate} />
        ) : glossaryTerm ? (
          <GlossaryTermPage term={glossaryTerm} editions={editions} onNavigate={handleNavigate} />
        ) : normalizedPath === '/glossary' ? (
          <GlossaryPage onNavigate={handleNavigate} />
        ) : isWhy ? (
          <WhyPage onNavigate={handleNavigate} />
        ) : isMediaCenter ? (
          <MediaCenterPage editions={editions} onRead={openItem} onNavigate={handleNavigate} />
        ) : isResearch ? (
          <ResearchPage editions={editions} onRead={openItem} onNavigate={handleNavigate} />
        ) : isPrivacy ? (
          <PrivacyPolicyPage />
        ) : isCodeOfConduct ? (
          <CodeOfConductPage onNavigate={handleNavigate} />
        ) : isTerms ? (
          <TermsPage onNavigate={handleNavigate} />
        ) : isCollaboration ? (
          <CollaborationAgreementPage onNavigate={handleNavigate} />
        ) : isFounder ? (
          <FounderPage
            editions={editions}
            onRead={openItem}
            onNavigate={handleNavigate}
          />
        ) : collectionKind ? (
          <CollectionPage
            kind={collectionKind}
            editions={editions}
            onRead={openItem}
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            <Hero onNavigate={handleNavigate} />
            <AboutBento onNavigate={handleNavigate} />
            <ServicesHubsSection onNavigate={handleNavigate} showFullServices />
            <CodeOfConductSection onNavigate={handleNavigate} />
            <BooksSection onRead={openItem} onNavigate={handleNavigate} />
            <EditorialSections
              editions={editions}
              onRead={openItem}
              onNavigate={handleNavigate}
            />
            <CommunitySections onNavigate={handleNavigate} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {activeItem && <ReadingDialog item={activeItem} close={() => setActiveItem(null)} />}
      <SiteAlert onNavigate={handleNavigate} />
      <Analytics />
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

export default function App({ pathname = '/', pageData }: { pathname?: string; pageData?: ContentDetail | null }) {
  const [currentHref, setCurrentHref] = useState(pathname);
  const language: Lang = splitLangPath(currentHref.split(/[?#]/)[0]).lang;

  const navigate = useCallback((href: string, replace = false) => {
    window.history[replace ? 'replaceState' : 'pushState']({}, '', href);
    setCurrentHref(href);
  }, []);

  useEffect(() => {
    const syncLocation = () => setCurrentHref(window.location.pathname + window.location.hash);
    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);

    // Returning visitors who chose Arabic land on the Arabic URL.
    try {
      const { lang } = splitLangPath(window.location.pathname);
      if (lang === 'en' && window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'ar') {
        navigate(localizeHref(window.location.pathname + window.location.hash, 'ar'), true);
      }
    } catch {
      // Ignore storage access errors
    }

    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, [navigate]);

  const changeLanguage = (lang: Lang) =>
    navigate(localizeHref(window.location.pathname + window.location.hash, lang), true);

  return (
    <LanguageProvider language={language} onChange={changeLanguage}>
      <AppShell currentHref={currentHref} navigate={navigate} pageData={pageData} />
    </LanguageProvider>
  );
}
