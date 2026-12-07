import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesExplorer } from './components/ServicesExplorer';
import { SolutionsSection } from './components/SolutionsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { QuickQuoteSection } from './components/QuickQuoteSection';
import { ContactFooter } from './components/ContactFooter';
import { QuoteDrawerModal } from './components/QuoteDrawerModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalServices, setModalServices] = useState<string[]>([]);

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
    <div className="min-h-screen bg-[#0B0F19] text-slate-100">
      <Navbar onOpenQuote={handleOpenQuote} />

      <main>
        <HeroSection onStartProject={handleOpenQuote} />

        <ServicesExplorer
          onRequestServiceQuote={(serviceTitle) => handleOpenQuote([serviceTitle])}
        />

        <SolutionsSection
          onSelectSolutionStack={(services) => handleOpenQuote(services)}
        />

        <PortfolioSection
          onRequestSimilarProject={(serviceTitle) => handleOpenQuote([serviceTitle])}
        />

        <ProcessSection onStartStepOne={handleScrollToQuote} />

        <QuickQuoteSection />

        <ContactFooter onOpenQuote={() => handleOpenQuote()} />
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
