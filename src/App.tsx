import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { CategoryId } from './types';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { TrustTicker } from './components/TrustTicker';
import { CategoryStrip } from './components/CategoryStrip';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomBoxBuilder } from './components/CustomBoxBuilder';
import { ConcernSection } from './components/ConcernSection';
import { WhyPurely } from './components/WhyPurely';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { SearchModal } from './components/SearchModal';
import { CheckoutModal } from './components/CheckoutModal';
import { TrackOrderModal } from './components/TrackOrderModal';

const StorefrontContent: React.FC = () => {
  const { toastMessage } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('bestsellers');
  const [activeConcern, setActiveConcern] = useState<string | null>(null);

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveConcern(null);
    setActiveCategory(cat);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFEFC] text-[#2B1B1E]">
      <AnnouncementBar />
      <Header onSelectCategory={handleSelectCategory} />

      <main className="flex-1">
        <HeroCarousel onSelectCategory={handleSelectCategory} />
        <TrustTicker />
        <CategoryStrip onSelectCategory={handleSelectCategory} />
        <ProductCatalog
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          activeConcern={activeConcern}
          onClearConcern={() => setActiveConcern(null)}
        />
        <CustomBoxBuilder />
        <ConcernSection onSelectConcern={(id) => setActiveConcern(id)} />
        <WhyPurely onSelectCategory={handleSelectCategory} />
        <ReviewsSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      {/* Interactive Overlays */}
      <CartDrawer />
      <ProductQuickViewModal />
      <SearchModal />
      <CheckoutModal />
      <TrackOrderModal />

      {/* Subtle Floating Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#2B1B1E] text-[#FFF9F5] text-xs sm:text-sm font-bold shadow-xl animate-fadeIn">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <StorefrontContent />
    </StoreProvider>
  );
}

export default App;
