import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesHomePreview } from './components/ServicesHomePreview';
import { ServicesExplorer } from './components/ServicesExplorer';
import { SolutionsSection } from './components/SolutionsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { QuickQuoteSection } from './components/QuickQuoteSection';
import { ContactFooter } from './components/ContactFooter';
import { QuoteDrawerModal } from './components/QuoteDrawerModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import type { ServiceTab } from './data/agencyData';
import {
  buildHomeHash,
  buildServicesHash,
  parseRouteFromHash,
  type AppPage,
} from './utils/navigation';

export default function App() {
  const initialRoute = parseRouteFromHash(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const [currentPage, setCurrentPage] = useState<AppPage>(initialRoute.page);
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceTab>(
    initialRoute.serviceTab
  );
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(
    initialRoute.sectionId
  );
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalServices, setModalServices] = useState<string[]>([]);

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteFromHash(window.location.hash);
      setCurrentPage(parsed.page);
      if (parsed.page === 'services') {
        setActiveServiceTab(parsed.serviceTab);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } else if (parsed.sectionId) {
        setPendingSectionId(parsed.sectionId);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to target Home section once Home page is rendered
  useEffect(() => {
    if (currentPage !== 'home' || !pendingSectionId) {
      return;
    }

    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      setPendingSectionId(null);
    }, 40);

    return () => window.clearTimeout(timer);
  }, [currentPage, pendingSectionId]);

  const handleNavigateServices = useCallback((tab: ServiceTab = 'All') => {
    setActiveServiceTab(tab);
    setCurrentPage('services');
    setPendingSectionId(null);
    const nextHash = buildServicesHash(tab);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleChangeServiceTab = useCallback((tab: ServiceTab) => {
    setActiveServiceTab(tab);
    const nextHash = buildServicesHash(tab);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const targetId = sectionId && sectionId !== 'top' ? sectionId : null;
      const nextHash = buildHomeHash(sectionId);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      if (currentPage !== 'home') {
        setCurrentPage('home');
        if (targetId) {
          setPendingSectionId(targetId);
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
        return;
      }

      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage]
  );

  const handleOpenQuote = (services: string[] = []) => {
    setModalServices(services);
    setQuoteModalOpen(true);
  };

  const handleScrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleOpenQuote();
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        currentPage={currentPage}
        onNavigateHome={handleNavigateHome}
        onNavigateServices={() => handleNavigateServices('All')}
        onOpenQuote={handleOpenQuote}
      />

      <main>
        {currentPage === 'services' ? (
          <>
            <ServicesExplorer
              activeTab={activeServiceTab}
              onChangeTab={handleChangeServiceTab}
              onBackHome={() => handleNavigateHome('top')}
              onRequestServiceQuote={(services) => handleOpenQuote(services)}
            />
            <ContactFooter
              compactFooterOnly
              onOpenQuote={() => handleOpenQuote()}
              onNavigateHome={handleNavigateHome}
              onNavigateServices={() => handleNavigateServices('All')}
            />
          </>
        ) : (
          <>
            <HeroSection onStartProject={handleOpenQuote} />

            <ServicesHomePreview onNavigateServices={handleNavigateServices} />

            <SolutionsSection
              onSelectSolutionStack={(services) => handleOpenQuote(services)}
            />

            <PortfolioSection
              onRequestSimilarProject={(serviceTitle) => handleOpenQuote([serviceTitle])}
            />

            <ProcessSection onStartStepOne={handleScrollToQuote} />

            <QuickQuoteSection />

            <ContactFooter
              onOpenQuote={() => handleOpenQuote()}
              onNavigateHome={handleNavigateHome}
              onNavigateServices={() => handleNavigateServices('All')}
            />
          </>
        )}
      </main>

      <QuoteDrawerModal
        isOpen={quoteModalOpen}
        initialServices={modalServices}
        onClose={() => setQuoteModalOpen(false)}
      />

      <WhatsAppWidget />
    </div>
  );
}
