/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BiddingPlatformSection } from './components/BiddingPlatformSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarketPricesSection } from './components/MarketPricesSection';
import { RewardsAndAboutSection } from './components/RewardsAndAboutSection';
import { INITIAL_BIDDING_LOTS, INITIAL_MARKET_PRICES } from './data/agriData';
import { BiddingLot, MarketPrice, PortalRole } from './types/agri';

export default function App() {
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>(INITIAL_MARKET_PRICES);
  const [isLiveFeedActive, setIsLiveFeedActive] = useState<boolean>(true);
  const [lots, setLots] = useState<BiddingLot[]>(INITIAL_BIDDING_LOTS);
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeRole, setActiveRole] = useState<PortalRole>('buyer');
  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);
  const [cropFilter, setCropFilter] = useState<string>('All');
  const [prefilledFarmerCrop, setPrefilledFarmerCrop] = useState<{
    crop: string;
    price: number;
  } | null>(null);
  const [rewardPoints, setRewardPoints] = useState<number>(480);
  const [redeemedIds, setRedeemedIds] = useState<string[]>([]);

  // Real-time simulated APMC mandi price updates
  useEffect(() => {
    if (!isLiveFeedActive) return;

    const timer = window.setInterval(() => {
      setMarketPrices((prev) =>
        prev.map((item, idx) => {
          // Rotate subtle price updates across 2-3 commodities per tick
          if ((Date.now() + idx) % 3 !== 0) return item;
          const delta = Math.round((Math.random() - 0.44) * 14);
          if (delta === 0) return item;
          const nextPrice = Math.max(item.msp - 120, item.livePrice + delta);
          const nextChange = Number(
            (((nextPrice - item.previousPrice) / item.previousPrice) * 100).toFixed(2),
          );
          const nextHistory = [...item.history.slice(1), nextPrice];
          return {
            ...item,
            livePrice: nextPrice,
            changePercent: nextChange,
            history: nextHistory,
            updatedAt: 'Just now',
          };
        }),
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isLiveFeedActive]);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveNav(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCropForFarmer = useCallback(
    (crop: string, benchmarkPrice: number) => {
      setPrefilledFarmerCrop({ crop, price: benchmarkPrice });
      setActiveRole('farmer');
      navigateToSection('bidding');
    },
    [navigateToSection],
  );

  const handleSelectCropForBuyer = useCallback(
    (crop: string) => {
      const shortFilter = crop.includes('Paddy')
        ? 'Paddy'
        : crop.includes('Mustard')
          ? 'Mustard'
          : crop.includes('Chana')
            ? 'Chana'
            : crop.includes('Wheat')
              ? 'Wheat'
              : 'All';
      setCropFilter(shortFilter);
      setActiveRole('buyer');
      navigateToSection('bidding');
    },
    [navigateToSection],
  );

  const handleInspectLot = useCallback(
    (lotId: string) => {
      setActiveRole('buyer');
      setCropFilter('All');
      setSelectedLotId(lotId);
      navigateToSection('bidding');
    },
    [navigateToSection],
  );

  const handlePlaceBid = useCallback(
    (lotId: string, buyerName: string, buyerLocation: string, amount: number) => {
      setLots((prev) =>
        prev.map((lot) => {
          if (lot.id !== lotId) return lot;
          const newEntry = {
            id: `b-${Date.now()}`,
            buyerName,
            buyerLocation,
            amountPerQuintal: amount,
            timestamp: 'Just now',
          };
          return {
            ...lot,
            currentBid: amount,
            bids: [newEntry, ...lot.bids],
          };
        }),
      );
    },
    [],
  );

  const handleCreateLot = useCallback(
    (newLotData: Omit<BiddingLot, 'id' | 'bids' | 'status' | 'currentBid'>) => {
      const created: BiddingLot = {
        ...newLotData,
        id: `lot-${Date.now()}`,
        currentBid: newLotData.reservePrice,
        status: 'Live',
        bids: [],
      };
      setLots((prev) => [created, ...prev]);
      setRewardPoints((pts) => pts + 60);
    },
    [],
  );

  const handleAcceptHighestBid = useCallback((lotId: string) => {
    setLots((prev) =>
      prev.map((lot) => (lot.id === lotId ? { ...lot, status: 'Accepted' } : lot)),
    );
    setRewardPoints((pts) => pts + 120);
  }, []);

  const handleRedeemReward = useCallback((id: string, cost: number) => {
    setRewardPoints((pts) => Math.max(0, pts - cost));
    setRedeemedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const featuredCommodity = marketPrices[0];
  const featuredLot = lots[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf5] text-[#11220e]">
      <HeroSection
        featuredCommodity={featuredCommodity}
        featuredLot={featuredLot}
        activeNav={activeNav}
        onNavigate={navigateToSection}
        onSelectRole={setActiveRole}
        onInspectLot={handleInspectLot}
      />

      <main className="flex-1">
        <MarketPricesSection
          prices={marketPrices}
          isLiveFeedActive={isLiveFeedActive}
          onToggleLiveFeed={() => setIsLiveFeedActive((prev) => !prev)}
          onSelectCropForFarmer={handleSelectCropForFarmer}
          onSelectCropForBuyer={handleSelectCropForBuyer}
        />

        <BiddingPlatformSection
          lots={lots}
          prices={marketPrices}
          activeRole={activeRole}
          onChangeRole={setActiveRole}
          selectedLotId={selectedLotId}
          onSelectLotId={setSelectedLotId}
          cropFilter={cropFilter}
          onCropFilterChange={setCropFilter}
          prefilledFarmerCrop={prefilledFarmerCrop}
          onPlaceBid={handlePlaceBid}
          onCreateLot={handleCreateLot}
          onAcceptHighestBid={handleAcceptHighestBid}
        />

        <RewardsAndAboutSection
          rewardPoints={rewardPoints}
          onRedeemReward={handleRedeemReward}
          redeemedIds={redeemedIds}
        />

        <ContactSection />
      </main>

      <Footer onNavigate={navigateToSection} />
    </div>
  );
}
