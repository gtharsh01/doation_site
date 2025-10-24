import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { FeaturedCampaigns } from './components/home/FeaturedCampaigns';
import { About } from './components/home/About';
import { Impact } from './components/home/Impact';
import { DonationModal } from './components/donation/DonationModal';
import { Database } from './lib/database.types';

type Campaign = Database['public']['Tables']['campaigns']['Row'];

function App() {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  useEffect(() => {
    const handleOpenDonationModal = (e: Event) => {
      const customEvent = e as CustomEvent<Campaign>;
      setSelectedCampaign(customEvent.detail);
    };

    window.addEventListener('openDonationModal', handleOpenDonationModal);
    return () => {
      window.removeEventListener('openDonationModal', handleOpenDonationModal);
    };
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <FeaturedCampaigns />
          <About />
          <Impact />
        </main>
        <Footer />
        {selectedCampaign && (
          <DonationModal
            campaign={selectedCampaign}
            onClose={() => setSelectedCampaign(null)}
          />
        )}
      </div>
    </AuthProvider>
  );
}

export default App;
