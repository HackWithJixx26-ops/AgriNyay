import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calculator,
  Pause,
  Play,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { CropCategory, MarketPrice } from '../types/agri';
import { Sparkline } from './Sparkline';

interface MarketPricesSectionProps {
  prices: MarketPrice[];
  isLiveFeedActive: boolean;
  onToggleLiveFeed: () => void;
  onSelectCropForFarmer: (cropName: string, benchmarkPrice: number) => void;
  onSelectCropForBuyer: (cropName: string) => void;
}

const CATEGORIES: CropCategory[] = [
  'All',
  'Grains & Cereals',
  'Oilseeds',
  'Pulses',
  'Cash Crops',
];

export function MarketPricesSection({
  prices,
  isLiveFeedActive,
  onToggleLiveFeed,
  onSelectCropForFarmer,
  onSelectCropForBuyer,
}: MarketPricesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CropCategory>('All');
  const [calcCropId, setCalcCropId] = useState<string>(prices[0]?.id ?? 'paddy-basmati');
  const [calcQuintals, setCalcQuintals] = useState<number>(150);
  const [calcGradeMultiplier, setCalcGradeMultiplier] = useState<number>(1.04);

  const filteredPrices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return prices.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.crop.toLowerCase().includes(q) ||
        item.variety.toLowerCase().includes(q) ||
        item.mandi.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [prices, searchQuery, activeCategory]);

  const selectedCalcCrop = useMemo(
    () => prices.find((p) => p.id === calcCropId) ?? prices[0],
    [prices, calcCropId],
  );

  const estimatedGross = Math.round(
    (selectedCalcCrop?.livePrice ?? 2320) * calcQuintals * calcGradeMultiplier,
  );
  const traditionalMiddlemanCut = Math.round(estimatedGross * 0.065);
  const agriNyayDirectNet = estimatedGross - Math.round(estimatedGross * 0.008);
  const farmerExtraEarnings = Math.max(0, agriNyayDirectNet - (estimatedGross - traditionalMiddlemanCut));

  return (
    <section id="market-prices" className="py-16 lg:py-20 bg-[#f8faf5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#2f6f1c] mb-2">
              Real-Time APMC &amp; e-NAM Mandi Benchmarks
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#11220e] text-balance">
              Live Crop Market Prices
            </h2>
            <p className="text-sm sm:text-base text-[#495c44] mt-2 leading-relaxed">
              Track verified mandi modal rates, minimum support price (MSP) spreads, and 7-day
              price movement before listing or placing a bid.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleLiveFeed}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isLiveFeedActive
                  ? 'bg-[#e9f5e1] border-[#b7dfb0] text-[#174d1b]'
                  : 'bg-white border-[#d6e0d2] text-[#495c44] hover:bg-[#f0f4ed]'
              }`}
            >
              {isLiveFeedActive ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Live Ticker Active</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Resume Live Ticker</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#edf3e8] border border-[#dce6d5] rounded-xl"
            role="tablist"
            aria-label="Filter crops by category"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#174d1b] text-white shadow-sm'
                      : 'text-[#3d5039] hover:text-[#11220e] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5d7058] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crop, variety, or mandi..."
              aria-label="Search crop, variety, or mandi"
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl text-[#11220e] placeholder:text-[#6f826a] focus:outline-none focus:ring-2 focus:ring-[#529d26]"
            />
          </div>
        </div>

        {/* Main Split: Live Table (8 cols) + Fair Value Estimator (4 cols) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Live Mandi Prices Table */}
          <div className="xl:col-span-8 bg-white border border-[#dce5d7] rounded-2xl overflow-hidden shadow-sm">
            {filteredPrices.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-base font-semibold text-[#11220e]">No matching commodities found</p>
                <p className="text-sm text-[#5a6d55] mt-1">
                  Try clearing your search filter or switching to All categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#174d1b] text-white text-xs font-semibold hover:bg-[#1f6224] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#f3f7ef] border-b border-[#e2eadc] text-[12px] font-semibold text-[#485b44]">
                      <th className="py-3.5 px-4">Crop &amp; Variety</th>
                      <th className="py-3.5 px-4">Mandi Center</th>
                      <th className="py-3.5 px-4 text-right">MSP</th>
                      <th className="py-3.5 px-4 text-right">Live Rate / Qtl</th>
                      <th className="py-3.5 px-4 text-right">24h Change</th>
                      <th className="py-3.5 px-4 text-center">7d Trend</th>
                      <th className="py-3.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf2e8] text-sm">
                    {filteredPrices.map((item) => {
                      const isUp = item.changePercent >= 0;
                      const aboveMsp = item.livePrice >= item.msp;
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-[#f9fcf6] transition-colors duration-100"
                        >
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-[#11220e]">{item.crop}</div>
                            <div className="text-xs text-[#5d7058] mt-0.5">
                              {item.variety} · {item.category}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-[#1c3118]">{item.mandi}</div>
                            <div className="text-xs text-[#5d7058] mt-0.5">
                              {item.state} · {item.arrivalsQuintals.toLocaleString('en-IN')} Qtl
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-[#5a6d55]">
                            ₹{item.msp.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="font-mono tabular-nums font-bold text-[#11220e]">
                              ₹{item.livePrice.toLocaleString('en-IN')}
                            </div>
                            <div
                              className={`text-[11px] font-medium ${
                                aboveMsp ? 'text-[#15803d]' : 'text-[#b45309]'
                              }`}
                            >
                              {aboveMsp
                                ? `+₹${item.livePrice - item.msp} vs MSP`
                                : `-₹${item.msp - item.livePrice} vs MSP`}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <span
                              className={`inline-flex items-center justify-end gap-1 font-mono tabular-nums text-xs font-semibold ${
                                isUp ? 'text-[#15803d]' : 'text-[#dc2626]'
                              }`}
                            >
                              {isUp ? (
                                <TrendingUp className="w-3.5 h-3.5" />
                              ) : (
                                <TrendingDown className="w-3.5 h-3.5" />
                              )}
                              {isUp ? '+' : ''}
                              {item.changePercent.toFixed(2)}%
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex justify-center">
                              <Sparkline
                                data={item.history}
                                positive={isUp}
                                width={76}
                                height={26}
                                showEndDot={false}
                                id={`tbl-${item.id}`}
                              />
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onSelectCropForFarmer(item.crop, item.livePrice)}
                                className="px-3 py-1.5 rounded-lg bg-[#e9f5e1] hover:bg-[#d8eccb] text-[#174d1b] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                              >
                                Sell Crop
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectCropForBuyer(item.crop)}
                                className="p-1.5 rounded-lg border border-[#dce5d7] hover:bg-[#f2f6ee] text-[#33462f] transition-colors cursor-pointer"
                                title={`View live ${item.crop} bids`}
                                aria-label={`View live ${item.crop} bids`}
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Fair-Price Harvest Value Estimator */}
          <aside className="xl:col-span-4 bg-white border border-[#dce5d7] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#e9f5e1] text-[#174d1b] flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#11220e]">Fair-Value Estimator</h3>
                <p className="text-xs text-[#5d7058]">Compare direct bidding vs mandi cut</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="calc-crop"
                  className="block text-xs font-semibold text-[#33462f] mb-1.5"
                >
                  Select Commodity
                </label>
                <select
                  id="calc-crop"
                  value={calcCropId}
                  onChange={(e) => setCalcCropId(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#f9fbf7] border border-[#d6e0d2] rounded-xl text-[#11220e] focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                >
                  {prices.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.crop} ({p.mandi}) — ₹{p.livePrice}/Qtl
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="calc-qty" className="text-xs font-semibold text-[#33462f]">
                    Harvest Quantity
                  </label>
                  <span className="font-mono tabular-nums text-xs font-bold text-[#174d1b]">
                    {calcQuintals} Quintals
                  </span>
                </div>
                <input
                  id="calc-qty"
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={calcQuintals}
                  onChange={(e) => setCalcQuintals(Number(e.target.value))}
                  className="w-full accent-[#2d7a1f] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#6d8068] mt-0.5 tabular-nums">
                  <span>10 Qtl</span>
                  <span>500 Qtl</span>
                  <span>1,000 Qtl</span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#33462f] mb-1.5">
                  Produce Quality Grade
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { label: 'FAQ', mult: 1.0 },
                    { label: 'Grade A', mult: 1.04 },
                    { label: 'Export', mult: 1.09 },
                  ].map((g) => (
                    <button
                      key={g.label}
                      type="button"
                      onClick={() => setCalcGradeMultiplier(g.mult)}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        calcGradeMultiplier === g.mult
                          ? 'bg-[#174d1b] border-[#174d1b] text-white'
                          : 'bg-[#f8faf5] border-[#dce5d7] text-[#33462f] hover:bg-[#eef4ea]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#e5ede0] space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#51644d]">
                  <span>Estimated Fair Market Gross</span>
                  <span className="font-mono tabular-nums font-semibold text-[#11220e]">
                    ₹{estimatedGross.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#51644d]">
                  <span>Traditional Middleman Cut (6.5%)</span>
                  <span className="font-mono tabular-nums font-semibold text-[#b91c1c]">
                    -₹{traditionalMiddlemanCut.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#eef7e6] border border-[#cde6be]">
                  <div>
                    <p className="text-xs font-semibold text-[#174d1b]">AgriNyay Direct Net</p>
                    <p className="text-[11px] text-[#2f6f1c]">
                      +₹{farmerExtraEarnings.toLocaleString('en-IN')} extra saved
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-lg font-bold text-[#14532d]">
                    ₹{agriNyayDirectNet.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectCropForFarmer(
                    selectedCalcCrop?.crop ?? 'Paddy (Rice)',
                    Math.round((selectedCalcCrop?.livePrice ?? 2320) * calcGradeMultiplier),
                  )
                }
                className="w-full py-2.5 px-4 rounded-xl bg-[#9BE62D] hover:bg-[#8cd622] text-[#102909] font-bold text-sm transition-colors cursor-pointer"
              >
                List {calcQuintals} Quintals for Bidding
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
