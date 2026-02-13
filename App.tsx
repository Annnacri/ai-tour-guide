
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DemoSection from './components/DemoSection';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import InfoModal from './components/InfoModal';
import { LanguageProvider } from './LanguageContext';

const AppContent: React.FC = () => {
  const [activeInfoTab, setActiveInfoTab] = useState<string | null>(null);

  const handleOpenInfo = (tab: string) => {
    setActiveInfoTab(tab);
  };

  const handleCloseInfo = () => {
    setActiveInfoTab(null);
  };

  return (
    <div className="bg-gray-50 text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <DemoSection />
        <Features />
        <Pricing />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer onOpenInfo={handleOpenInfo} />
      
      {activeInfoTab && (
        <InfoModal tab={activeInfoTab} onClose={handleCloseInfo} />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
