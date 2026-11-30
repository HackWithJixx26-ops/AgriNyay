import { useState } from 'react';
import {
  ArrowRight,
  Gavel,
  Leaf,
  Menu,
  ShieldCheck,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { FARMER_PORTRAIT_IMAGE, HERO_PADDY_IMAGE } from '../data/agriData';
import { BiddingLot, MarketPrice, PortalRole } from '../types/agri';
import { AgriNyayLogo } from './AgriNyayLogo';
import { Sparkline } from './Sparkline';

interface HeroSectionProps {
  featuredCommodity: MarketPrice;
  featuredLot: BiddingLot;
  activeNav: string;
  onNavigate: (sectionId: string) => void;
  onSelectRole: (role: PortalRole) => void;
  onInspectLot: (lotId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'market-prices', label: 'Market Prices' },
  { id: 'bidding', label: 'Live Bidding' },
  { id: 'rewards', label: 'Rewards' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function HeroSection({
  featuredCommodity,
  featuredLot,
  activeNav,
  onNavigate,
  onSelectRole,
  onInspectLot,
}: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isPositive = featuredCommodity.changePercent >= 0;

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#102909] text-white min-h-[760px] flex flex-col justify-between"
    >
      {/* Full-Bleed Paddy Field Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_PADDY_IMAGE}
          alt="Sunlit golden rice paddy crop in lush emerald green field"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        {/* Measured contrast scrims for WCAG AA legibility on left & bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(11, 32, 6, 0.90) 0%, rgba(16, 44, 9, 0.72) 42%, rgba(18, 48, 10, 0.35) 75%, rgba(12, 34, 7, 0.55) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              'linear-gradient(to top, rgba(11, 32, 6, 0.88) 0%, rgba(11, 32, 6, 0.45) 55%, transparent 100%)',
          }}
        />
        {/* Soft white radial glow behind top-left logo matching reference */}
        <div
          className="absolute -top-24 -left-16 w-[430px] h-[220px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.72) 42%, rgba(255,255,255,0) 76%)',
          }}
        />
      </div>

      {/* Top Bar (3-Zone Contract: Brand Wordmark | Single-Line Nav Links | 1 Primary CTA) */}
      <header className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-5 pb-3 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9BE62D] rounded-lg px-1 py-0.5 shrink-0"
          aria-label="AgriNyay Home"
        >
          <AgriNyayLogo variant="light-bg" size="lg" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9BE62D] rounded ${
                  isActive ? 'text-white font-semibold' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#9BE62D]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onSelectRole('buyer');
              handleNavClick('bidding');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9BE62D] hover:bg-[#8cd622] text-[#102909] text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start Bidding
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-30 mx-5 mb-4 rounded-xl bg-[#0e2608]/95 backdrop-blur-md border border-white/15 p-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeNav === item.id
                    ? 'bg-[#9BE62D]/20 text-[#9BE62D] font-semibold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Main Hero Viewport Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-6 pb-8 lg:pt-8 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Value Proposition & Farmer/Buyer Action Switcher */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1a3f11]/75 border border-[#9BE62D]/40 text-[#d9f99d] text-xs sm:text-sm font-medium">
              <Leaf className="w-3.5 h-3.5 text-[#9BE62D] shrink-0" />
              <span>Empowering Farmers. Ensuring Fair Prices</span>
            </div>

            <h1 className="text-[clamp(2.2rem,3.8vw,3.45rem)] font-bold tracking-tight leading-[1.12] text-white text-balance max-w-xl">
              Real-Time Market Insights &amp; Fair Bidding for a{' '}
              <span className="text-[#9BE62D]">Prosperous Farming</span>
            </h1>

            <div className="w-12 h-1 rounded-full bg-[#9BE62D]" aria-hidden="true" />

            {/* Dual Role Action Dock: Farmer & Buyer */}
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-3 p-3 rounded-2xl bg-[#10290a]/65 backdrop-blur-md border border-white/20 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  onSelectRole('farmer');
                  onNavigate('bidding');
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#9BE62D] hover:bg-[#8cd622] text-[#0f2908] font-bold text-sm sm:text-base whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <UserCheck className="w-4 h-4 stroke-[2.2]" />
                <span>Farmer</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="hidden sm:block w-px h-8 bg-white/25" aria-hidden="true" />

              <button
                type="button"
                onClick={() => {
                  onSelectRole('buyer');
                  onNavigate('bidding');
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/75 text-white font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9BE62D]"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Buyer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-md">
              Get live market prices, discover the best buyers, and sell your produce at the right
              price — with AgriNyay.
            </p>
          </div>

          {/* Right Column: Live Floating Commodity Card + Farmer Portrait + Live Bid Card */}
          <div className="lg:col-span-6 relative flex flex-col sm:flex-row items-center lg:items-end justify-end gap-5 min-h-[340px] lg:min-h-[410px]">
            {/* Floating Live Mandi Commodity Ticker Card */}
            <button
              type="button"
              onClick={() => onNavigate('market-prices')}
              className="lg:self-start lg:mt-4 w-full sm:w-[276px] text-left rounded-2xl bg-[#eef6e8]/92 hover:bg-[#f4faef] backdrop-blur-md border border-white/70 shadow-2xl p-4 text-[#11220e] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9BE62D] z-20"
              aria-label={`View live market prices for ${featuredCommodity.crop}`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 font-semibold text-sm text-[#1a3a14]">
                  <TrendingUp className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span className="truncate">{featuredCommodity.crop}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] shrink-0">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
                  Live
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-3xl font-bold tracking-tight text-[#0f240b] tabular-nums font-mono">
                  ₹{featuredCommodity.livePrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-medium text-[#4a5d45]">/ Quintal</span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs">
                  <span
                    className={`inline-flex items-center gap-0.5 font-bold tabular-nums ${
                      isPositive ? 'text-[#15803d]' : 'text-[#dc2626]'
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    {isPositive ? '+' : ''}
                    {featuredCommodity.changePercent.toFixed(1)}%
                  </span>
                  <span className="text-[#4a5d45]">vs yesterday</span>
                </div>

                <Sparkline
                  data={featuredCommodity.history}
                  positive={isPositive}
                  width={84}
                  height={32}
                  id="hero-commodity"
                />
              </div>
            </button>

            {/* Farmer Portrait & Overlapping New Bidding Live Card */}
            <div className="relative w-full max-w-[300px] sm:w-[290px] lg:w-[320px] shrink-0 flex flex-col items-center">
              <div className="relative w-full h-[310px] sm:h-[340px] lg:h-[375px] rounded-3xl overflow-hidden shadow-2xl border border-white/25 bg-[#193b10]">
                <img
                  src={FARMER_PORTRAIT_IMAGE}
                  alt="Indian farmer checking live market bids on a smartphone"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(12, 33, 8, 0.75) 0%, transparent 100%)',
                  }}
                />
              </div>

              {/* Overlapping Live Bidding Floating Card */}
              <button
                type="button"
                onClick={() => onInspectLot(featuredLot.id)}
                className="relative -mt-12 sm:-ml-10 w-[92%] sm:w-[278px] text-left rounded-2xl bg-white/95 hover:bg-white backdrop-blur-md border border-white shadow-2xl px-3.5 py-3 flex items-center justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9BE62D] z-20"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#fef3c7] text-[#d97706] flex items-center justify-center shrink-0">
                    <Gavel className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#11220e] leading-tight truncate">
                      New Bidding Live
                    </p>
                    <p className="text-xs text-[#4b5e46] mt-0.5 truncate tabular-nums">
                      {featuredLot.crop} · {featuredLot.quantityQuintals} Quintals
                    </p>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#15803d] text-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 4-Pillar Trust Bar matching Reference */}
        <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0">
          {[
            {
              icon: TrendingUp,
              title: 'Live Market Prices',
              desc: 'Know the best rates',
            },
            {
              icon: Gavel,
              title: 'Transparent Bidding',
              desc: 'Get fair prices',
            },
            {
              icon: ShieldCheck,
              title: 'Trusted Platform',
              desc: 'Trade with confidence',
            },
            {
              icon: Users,
              title: 'Farmer Focused',
              desc: 'For a better tomorrow',
            },
          ].map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`flex items-center gap-3.5 lg:px-6 ${
                  index === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-white/20'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#5ea826]/30 border border-[#9BE62D]/50 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#a7f345]" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white leading-tight">{pillar.title}</h2>
                  <p className="text-xs text-white/75 mt-0.5">{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Curved Organic Double-Wave Transition matching Reference Bottom Edge */}
      <div className="relative z-10 w-full leading-none pointer-events-none -mb-px">
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-14 md:h-16"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 24C220 68 480 68 760 40C1040 12 1260 4 1440 34V84H0V24Z"
            fill="#6EB829"
            fillOpacity="0.92"
          />
          <path
            d="M0 36C260 76 540 72 840 42C1120 14 1300 18 1440 46V84H0V36Z"
            fill="#F8FAF5"
          />
        </svg>
      </div>
    </section>
  );
}
