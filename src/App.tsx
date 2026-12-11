import { useState } from 'react';
import { AdvantagesSection } from './components/AdvantagesSection';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OrderMode, OrderSection } from './components/OrderSection';
import { SubscriptionSection } from './components/SubscriptionSection';
import { CoffeeLot, SubscriptionConfig } from './data/coffee';
import { useLenis } from './hooks/useLenis';

export function App() {
  const { scrollTo } = useLenis();
  const [selectedLotIds, setSelectedLotIds] = useState<string[]>([]);
  const [orderMode, setOrderMode] = useState<OrderMode>('tasting');
  const [subscriptionConfig, setSubscriptionConfig] = useState<SubscriptionConfig>({
    profile: 'filter',
    weight: 500,
    grind: 'beans',
    frequency: 'biweekly',
  });

  const handleToggleLot = (lot: CoffeeLot) => {
    setSelectedLotIds((prev) =>
      prev.includes(lot.id) ? prev.filter((id) => id !== lot.id) : [...prev, lot.id]
    );
  };

  const handleConfirmSubscription = () => {
    setOrderMode('subscription');
    scrollTo('#order');
  };

  const handleGoToOrderFromCatalog = () => {
    setOrderMode('tasting');
    scrollTo('#order');
  };

  return (
    <div className="min-h-dvh bg-[#FAF6F0] text-[#1B1410]">
      <Header onNavigate={scrollTo} />
      <main>
        <Hero onNavigate={scrollTo} />
        <CatalogSection
          selectedLotIds={selectedLotIds}
          onToggleLot={handleToggleLot}
          onGoToOrder={handleGoToOrderFromCatalog}
        />
        <SubscriptionSection
          config={subscriptionConfig}
          onChange={setSubscriptionConfig}
          onConfirmSubscription={handleConfirmSubscription}
        />
        <AdvantagesSection />
        <OrderSection
          mode={orderMode}
          onModeChange={setOrderMode}
          selectedLotIds={selectedLotIds}
          subscriptionConfig={subscriptionConfig}
        />
      </main>
      <Footer onNavigate={scrollTo} />
    </div>
  );
}

export default App;
