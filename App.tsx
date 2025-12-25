
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import TreatmentsView from './views/TreatmentsView';
import LocateView from './views/LocateView';
import WhyCloveView from './views/WhyCloveView';
import OffersView from './views/OffersView';
import BookingView from './views/BookingView';

export type Page = 'home' | 'treatments' | 'locate' | 'why-clove' | 'offers' | 'booking';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView onNavigate={setCurrentPage} />;
      case 'treatments':
        return <TreatmentsView />;
      case 'locate':
        return <LocateView />;
      case 'why-clove':
        return <WhyCloveView />;
      case 'offers':
        return <OffersView />;
      case 'booking':
        return <BookingView />;
      default:
        return <HomeView onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;
