import { useEffect, useState, type MouseEvent } from 'react';
import { AboutBento } from './components/AboutBento';
import { BooksSection } from './components/BooksSection';
import { CommunitySections } from './components/CommunitySections';
import { DockArchive } from './components/DockArchive';
import { EditorialSections } from './components/EditorialSections';
import { Footer } from './components/Footer';
import { FounderPage } from './components/FounderPage';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ReadingDialog } from './components/ReadingDialog';
import { useEditions, type ReadingItem } from './lib/editions';
import { LanguageProvider, useLanguage } from './lib/language';

function AppShell({ pathname = '/' }: { pathname?: string }) {
  const [currentPath, setCurrentPath] = useState(pathname);
  const editions = useEditions();
  const [activeItem, setActiveItem] = useState<ReadingItem | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    setCurrentPath(window.location.pathname);
    const onPop = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const isFounder = currentPath.replace(/\/$/, '') === '/founder';

  const handleNavigate = (href: string, event?: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('/')) return;
    if (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }

    const [pathPart, hashPart] = href.split('#');
    const targetPath = pathPart || '/';
    const normalizedCurrent = currentPath.replace(/\/$/, '') || '/';
    const normalizedTarget = targetPath.replace(/\/$/, '') || '/';

    if (normalizedCurrent !== normalizedTarget) {
      window.history.pushState({}, '', href);
      setCurrentPath(targetPath);
      if (hashPart) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (hashPart) {
      window.history.replaceState({}, '', href);
      document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.history.replaceState({}, '', targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {t('Skip to content', 'تخطي إلى المحتوى')}
      </a>

      <Navbar founder={isFounder} onNavigate={handleNavigate} />

      <main id="main" tabIndex={-1}>
        {isFounder ? (
          <FounderPage
            editions={editions}
            onRead={setActiveItem}
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            <Hero onNavigate={handleNavigate} />
            <AboutBento onNavigate={handleNavigate} />
            <BooksSection onRead={setActiveItem} />
            <DockArchive editions={editions} onRead={setActiveItem} />
            <EditorialSections editions={editions} onRead={setActiveItem} />
            <CommunitySections />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {activeItem && <ReadingDialog item={activeItem} close={() => setActiveItem(null)} />}
    </>
  );
}

export default function App({ pathname = '/' }: { pathname?: string }) {
  return (
    <LanguageProvider>
      <AppShell pathname={pathname} />
    </LanguageProvider>
  );
}
