import { useState, useEffect } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/home/Hero";
import { FeaturedCampaigns } from "./components/home/FeaturedCampaigns";
import { About } from "./components/home/About";
import { Impact } from "./components/home/Impact";
import { DonationModal } from "./components/donation/DonationModal";
import { Dashboard } from "./components/dashboard/Dashboard";
import { Database } from "./lib/database.types";
import { BrowserRouter, Routes, Route } from "react-router-dom";

type Campaign = Database["public"]["Tables"]["campaigns"]["Row"];

function App() {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  useEffect(() => {
    const handleOpenDonationModal = (e: Event) => {
      const customEvent = e as CustomEvent<Campaign>;
      setSelectedCampaign(customEvent.detail);
    };

    window.addEventListener("openDonationModal", handleOpenDonationModal);
    return () => {
      window.removeEventListener("openDonationModal", handleOpenDonationModal);
    };
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          {/* --- Homepage --- */}
          <Route
            path="/"
            element={
              <main className="min-h-screen bg-white">
                <Hero />
                <FeaturedCampaigns />
                <About />
                <Impact />
              </main>
            }
          />

          {/* --- Dashboard --- */}
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>

        <Footer />

        {selectedCampaign && (
          <DonationModal
            campaign={selectedCampaign}
            onClose={() => setSelectedCampaign(null)}
          />
        )}
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
