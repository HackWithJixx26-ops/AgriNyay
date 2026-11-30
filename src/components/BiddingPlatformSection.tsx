import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Gavel,
  MapPin,
  Plus,
  Scale,
  ShoppingCart,
  UserCheck,
  X,
} from 'lucide-react';
import { PRODUCE_MANDI_IMAGE } from '../data/agriData';
import { BiddingLot, CropCategory, MarketPrice, PortalRole } from '../types/agri';

interface BiddingPlatformSectionProps {
  lots: BiddingLot[];
  prices: MarketPrice[];
  activeRole: PortalRole;
  onChangeRole: (role: PortalRole) => void;
  selectedLotId: string | null;
  onSelectLotId: (id: string | null) => void;
  cropFilter: string;
  onCropFilterChange: (val: string) => void;
  prefilledFarmerCrop?: { crop: string; price: number } | null;
  onPlaceBid: (lotId: string, buyerName: string, buyerLocation: string, amount: number) => void;
  onCreateLot: (newLot: Omit<BiddingLot, 'id' | 'bids' | 'status' | 'currentBid'>) => void;
  onAcceptHighestBid: (lotId: string) => void;
}

export function BiddingPlatformSection({
  lots,
  prices,
  activeRole,
  onChangeRole,
  selectedLotId,
  onSelectLotId,
  cropFilter,
  onCropFilterChange,
  prefilledFarmerCrop,
  onPlaceBid,
  onCreateLot,
  onAcceptHighestBid,
}: BiddingPlatformSectionProps) {
  // Buyer bid modal state
  const activeModalLot = useMemo(
    () => lots.find((l) => l.id === selectedLotId) ?? null,
    [lots, selectedLotId],
  );
  const [bidBuyerName, setBidBuyerName] = useState('Satpura Agro Mills');
  const [bidBuyerCity, setBidBuyerCity] = useState('Indore, MP');
  const [customBidAmount, setCustomBidAmount] = useState<string>('');
  const [bidError, setBidError] = useState<string>('');
  const [bidConfirmation, setBidConfirmation] = useState<string>('');

  // Farmer listing form state
  const [farmerName, setFarmerName] = useState('Rajendra Patel');
  const [cropName, setCropName] = useState(prefilledFarmerCrop?.crop ?? 'Wheat');
  const [variety, setVariety] = useState('Sharbati / Grade A');
  const [category, setCategory] = useState<Exclude<CropCategory, 'All'>>('Grains & Cereals');
  const [district, setDistrict] = useState('Sehore');
  const [stateName, setStateName] = useState('Madhya Pradesh');
  const [quantity, setQuantity] = useState<number>(250);
  const [grade, setGrade] = useState<BiddingLot['grade']>('Grade A');
  const [moisture, setMoisture] = useState<number>(11.5);
  const [reservePrice, setReservePrice] = useState<number>(prefilledFarmerCrop?.price ?? 2550);
  const [durationMins, setDurationMins] = useState<number>(120);
  const [listingSuccess, setListingSuccess] = useState<string>('');

  useEffect(() => {
    if (!prefilledFarmerCrop) return;
    setCropName(prefilledFarmerCrop.crop);
    setReservePrice(prefilledFarmerCrop.price);
    const match = prices.find((p) => p.crop === prefilledFarmerCrop.crop);
    if (match) {
      setCategory(match.category);
      setVariety(match.variety);
    }
  }, [prefilledFarmerCrop, prices]);

  const filteredLots = useMemo(() => {
    if (cropFilter === 'All') return lots;
    return lots.filter((l) => l.crop.toLowerCase().includes(cropFilter.toLowerCase()));
  }, [lots, cropFilter]);

  const ownerLots = useMemo(() => lots.filter((l) => l.isOwnerListing), [lots]);

  const openBidModal = (lot: BiddingLot) => {
    onSelectLotId(lot.id);
    setCustomBidAmount(String(lot.currentBid + lot.minIncrement));
    setBidError('');
    setBidConfirmation('');
  };

  const handleSubmitBid = (e: FormEvent) => {
    e.preventDefault();
    if (!activeModalLot) return;

    const parsedAmount = Number(customBidAmount);
    const minRequired = activeModalLot.currentBid + activeModalLot.minIncrement;
    if (!bidBuyerName.trim()) {
      setBidError('Please enter your company or trader name.');
      return;
    }
    if (Number.isNaN(parsedAmount) || parsedAmount < minRequired) {
      setBidError(`Minimum valid bid is ₹${minRequired.toLocaleString('en-IN')} / Quintal.`);
      return;
    }

    onPlaceBid(activeModalLot.id, bidBuyerName.trim(), bidBuyerCity.trim() || 'India', parsedAmount);
    setBidError('');
    setBidConfirmation(
      `Bid of ₹${parsedAmount.toLocaleString('en-IN')}/Quintal placed on ${activeModalLot.crop}.`,
    );
    setCustomBidAmount(String(parsedAmount + activeModalLot.minIncrement));
  };

  const handleCropSelectionChange = (selectedCrop: string) => {
    setCropName(selectedCrop);
    const match = prices.find((p) => p.crop === selectedCrop);
    if (match) {
      setCategory(match.category);
      setVariety(match.variety);
      setReservePrice(match.livePrice);
    }
  };

  const handleFarmerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!farmerName.trim() || !district.trim() || quantity <= 0 || reservePrice <= 0) return;

    onCreateLot({
      crop: cropName,
      variety: variety.trim() || 'Standard Grade',
      category,
      farmerName: farmerName.trim(),
      district: district.trim(),
      state: stateName.trim() || 'India',
      quantityQuintals: quantity,
      grade,
      moisturePercent: moisture,
      reservePrice,
      minIncrement: reservePrice >= 4000 ? 25 : 15,
      endsInMinutes: durationMins,
      imageUrl: PRODUCE_MANDI_IMAGE,
      isOwnerListing: true,
    });

    setListingSuccess(
      `Listed ${quantity} Quintals of ${cropName} at ₹${reservePrice.toLocaleString('en-IN')}/Qtl reserve.`,
    );
  };

  return (
    <section id="bidding" className="py-16 lg:py-20 bg-white border-y border-[#e3ebde]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Role Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#2f6f1c] mb-2">
              Direct Farm-to-Buyer Digital Auction
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#11220e] text-balance">
              Transparent Fair-Price Bidding
            </h2>
            <p className="text-sm sm:text-base text-[#495c44] mt-2 leading-relaxed">
              Verified buyers compete openly for quality-graded harvest lots, ensuring farmers
              discover true market value without opaque deductions.
            </p>
          </div>

          {/* Synchronized Farmer / Buyer Portal Switcher */}
          <div
            className="inline-flex items-center p-1.5 rounded-2xl bg-[#eef4ea] border border-[#d6e2cf] self-start lg:self-auto"
            role="tablist"
            aria-label="Choose Bidding Portal Role"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeRole === 'buyer'}
              onClick={() => onChangeRole('buyer')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                activeRole === 'buyer'
                  ? 'bg-[#174d1b] text-white shadow-sm'
                  : 'text-[#364932] hover:text-[#11220e]'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Buyer Bidding Floor</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeRole === 'farmer'}
              onClick={() => onChangeRole('farmer')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                activeRole === 'farmer'
                  ? 'bg-[#9BE62D] text-[#102909] font-bold shadow-sm'
                  : 'text-[#364932] hover:text-[#11220e]'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Farmer Sell Portal</span>
            </button>
          </div>
        </div>

        {/* BUYER BIDDING FLOOR VIEW */}
        {activeRole === 'buyer' ? (
          <div>
            {/* Quick Crop Filter Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                {['All', 'Wheat', 'Paddy', 'Mustard', 'Chana'].map((cropTab) => (
                  <button
                    key={cropTab}
                    type="button"
                    onClick={() => onCropFilterChange(cropTab)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      cropFilter === cropTab
                        ? 'bg-[#174d1b] border-[#174d1b] text-white'
                        : 'bg-[#f8faf5] border-[#dce5d7] text-[#3a4d36] hover:bg-[#eef4ea]'
                    }`}
                  >
                    {cropTab === 'All' ? 'All Active Lots' : cropTab}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#5d7058] tabular-nums">
                Showing {filteredLots.length} verified harvest {filteredLots.length === 1 ? 'lot' : 'lots'}
              </p>
            </div>

            {filteredLots.length === 0 ? (
              <div className="rounded-2xl border border-[#dce5d7] bg-[#f8faf5] p-10 text-center">
                <p className="text-base font-semibold text-[#11220e]">
                  No active lots match "{cropFilter}"
                </p>
                <button
                  type="button"
                  onClick={() => onCropFilterChange('All')}
                  className="mt-3 px-4 py-2 rounded-lg bg-[#174d1b] text-white text-xs font-semibold cursor-pointer"
                >
                  Show All Active Lots
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredLots.map((lot) => {
                  const isAccepted = lot.status === 'Accepted';
                  const totalValue = lot.currentBid * lot.quantityQuintals;

                  return (
                    <article
                      key={lot.id}
                      className="rounded-2xl border border-[#dce5d7] bg-[#fcfdf9] p-6 flex flex-col justify-between transition-shadow duration-150 hover:shadow-md"
                    >
                      <div>
                        {/* Unboxed Metadata Header */}
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <div className="text-xs font-medium text-[#52654d]">
                              {lot.category} · {lot.grade} · {lot.moisturePercent}% Moisture
                            </div>
                            <h3 className="text-xl font-bold text-[#11220e] mt-1">
                              {lot.crop} — {lot.variety}
                            </h3>
                          </div>

                          <span
                            className={`text-xs font-bold whitespace-nowrap shrink-0 ${
                              isAccepted
                                ? 'text-[#15803d]'
                                : lot.status === 'Closing Soon'
                                  ? 'text-[#b45309]'
                                  : 'text-[#174d1b]'
                            }`}
                          >
                            {isAccepted ? 'Deal Locked' : lot.status}
                          </span>
                        </div>

                        {/* Optional Featured Harvest Image */}
                        {lot.imageUrl && (
                          <div className="mb-4 h-40 w-full rounded-xl overflow-hidden bg-[#eaf2e4] border border-[#e0e9da]">
                            <img
                              src={lot.imageUrl}
                              alt={`${lot.crop} harvest lot from ${lot.district}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3.5 border-y border-[#e7efe2]">
                          <div>
                            <p className="text-xs text-[#5d7058]">Lot Volume</p>
                            <p className="text-sm font-bold text-[#11220e] mt-0.5 tabular-nums">
                              {lot.quantityQuintals} Quintals
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-[#5d7058]">Current Highest Bid</p>
                            <p className="text-lg font-bold text-[#15803d] font-mono tabular-nums">
                              ₹{lot.currentBid.toLocaleString('en-IN')}/Qtl
                            </p>
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <p className="text-xs text-[#5d7058]">Est. Lot Value</p>
                            <p className="text-sm font-bold text-[#11220e] mt-0.5 font-mono tabular-nums">
                              ₹{totalValue.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5e46] mt-3.5">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#529d26]" />
                            {lot.farmerName} · {lot.district}, {lot.state}
                          </span>
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-[#529d26]" />
                            {isAccepted ? 'Settled' : `${lot.endsInMinutes}m left`} ·{' '}
                            {lot.bids.length} {lot.bids.length === 1 ? 'bid' : 'bids'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#eef3ea] flex items-center justify-between gap-3">
                        <div className="text-xs text-[#5d7058] tabular-nums">
                          Reserve: ₹{lot.reservePrice.toLocaleString('en-IN')}/Qtl
                        </div>
                        <button
                          type="button"
                          disabled={isAccepted}
                          onClick={() => openBidModal(lot)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            isAccepted
                              ? 'bg-[#e5ece0] text-[#6d7f68] cursor-not-allowed'
                              : 'bg-[#174d1b] hover:bg-[#1f6224] text-white'
                          }`}
                        >
                          <Gavel className="w-4 h-4" />
                          <span>{isAccepted ? 'Bid Accepted' : 'Place Fair Bid'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* FARMER SELL PORTAL VIEW */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List New Harvest Lot Form */}
            <form
              onSubmit={handleFarmerSubmit}
              className="lg:col-span-6 bg-[#f8faf5] border border-[#dce5d7] rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#e2eadc]">
                <div className="w-9 h-9 rounded-xl bg-[#9BE62D] text-[#102909] flex items-center justify-center shrink-0">
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#11220e]">List Your Produce for Bidding</h3>
                  <p className="text-xs text-[#5d7058]">
                    Set your minimum reserve price above mandi rates and let buyers compete
                  </p>
                </div>
              </div>

              {listingSuccess && (
                <div className="p-3.5 rounded-xl bg-[#e6f4de] border border-[#b7dfb0] text-xs font-semibold text-[#14532d] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{listingSuccess}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-name" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Farmer / FPO Name
                  </label>
                  <input
                    id="f-name"
                    type="text"
                    required
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
                <div>
                  <label htmlFor="f-crop" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Crop Commodity
                  </label>
                  <select
                    id="f-crop"
                    value={cropName}
                    onChange={(e) => handleCropSelectionChange(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  >
                    {prices.map((p) => (
                      <option key={p.id} value={p.crop}>
                        {p.crop} (Live: ₹{p.livePrice}/Qtl)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="f-qty" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Quantity (Quintals)
                  </label>
                  <input
                    id="f-qty"
                    type="number"
                    min={5}
                    max={5000}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
                <div>
                  <label htmlFor="f-grade" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Quality Grade
                  </label>
                  <select
                    id="f-grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value as BiddingLot['grade'])}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  >
                    <option value="Grade A">Grade A</option>
                    <option value="Export Grade">Export Grade</option>
                    <option value="FAQ Standard">FAQ Standard</option>
                    <option value="Organic">Organic</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="f-moisture" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Moisture (%)
                  </label>
                  <input
                    id="f-moisture"
                    type="number"
                    step="0.1"
                    min={4}
                    max={25}
                    required
                    value={moisture}
                    onChange={(e) => setMoisture(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-district" className="block text-xs font-semibold text-[#33462f] mb-1">
                    District / Village Mandi
                  </label>
                  <input
                    id="f-district"
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
                <div>
                  <label htmlFor="f-state" className="block text-xs font-semibold text-[#33462f] mb-1">
                    State
                  </label>
                  <input
                    id="f-state"
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-reserve" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Minimum Reserve Price (₹ / Quintal)
                  </label>
                  <input
                    id="f-reserve"
                    type="number"
                    min={500}
                    required
                    value={reservePrice}
                    onChange={(e) => setReservePrice(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
                <div>
                  <label htmlFor="f-duration" className="block text-xs font-semibold text-[#33462f] mb-1">
                    Auction Window
                  </label>
                  <select
                    id="f-duration"
                    value={durationMins}
                    onChange={(e) => setDurationMins(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  >
                    <option value={60}>1 Hour Express</option>
                    <option value={120}>2 Hours Standard</option>
                    <option value={360}>6 Hours Harvest Day</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-[#174d1b] hover:bg-[#1f6224] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Publish Crop Lot to Live Bidding
              </button>
            </form>

            {/* Farmer's Active Lots & Incoming Bids Review */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#11220e]">Your Active Harvest Lots</h3>
                <span className="text-xs font-medium text-[#5d7058] tabular-nums">
                  {ownerLots.length} {ownerLots.length === 1 ? 'listing' : 'listings'}
                </span>
              </div>

              {ownerLots.map((lot) => {
                const isAccepted = lot.status === 'Accepted';
                const topBid = lot.bids[0];

                return (
                  <div
                    key={lot.id}
                    className="rounded-2xl border border-[#dce5d7] bg-white p-5 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#5d7058]">
                          {lot.district}, {lot.state} · {lot.grade}
                        </p>
                        <h4 className="text-base font-bold text-[#11220e] mt-0.5">
                          {lot.crop} — {lot.quantityQuintals} Quintals
                        </h4>
                      </div>
                      <span
                        className={`text-xs font-bold ${
                          isAccepted ? 'text-[#15803d]' : 'text-[#2f6f1c]'
                        }`}
                      >
                        {isAccepted ? 'Sale Confirmed' : 'Receiving Bids'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#f8faf5] border border-[#e6eee1]">
                      <div>
                        <p className="text-xs text-[#5d7058]">Your Reserve</p>
                        <p className="text-sm font-bold font-mono tabular-nums text-[#11220e]">
                          ₹{lot.reservePrice.toLocaleString('en-IN')}/Qtl
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#5d7058]">Highest Offer</p>
                        <p className="text-base font-bold font-mono tabular-nums text-[#15803d]">
                          ₹{lot.currentBid.toLocaleString('en-IN')}/Qtl
                        </p>
                      </div>
                    </div>

                    {topBid ? (
                      <div className="text-xs text-[#445740] flex items-center justify-between">
                        <span>
                          Leading Buyer: <strong>{topBid.buyerName}</strong> ({topBid.buyerLocation})
                        </span>
                        <span>{topBid.timestamp}</span>
                      </div>
                    ) : (
                      <p className="text-xs text-[#5d7058]">
                        Lot is live — awaiting first buyer bid above ₹
                        {lot.reservePrice.toLocaleString('en-IN')}/Qtl.
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#eef3ea]">
                      <button
                        type="button"
                        onClick={() => {
                          onChangeRole('buyer');
                          openBidModal(lot);
                        }}
                        className="text-xs font-semibold text-[#174d1b] hover:underline cursor-pointer"
                      >
                        Inspect Bid History ({lot.bids.length})
                      </button>

                      <button
                        type="button"
                        disabled={isAccepted || lot.bids.length === 0}
                        onClick={() => onAcceptHighestBid(lot.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          isAccepted
                            ? 'bg-[#e6f4de] text-[#15803d] cursor-default'
                            : lot.bids.length === 0
                              ? 'bg-[#edf2ea] text-[#7c8e77] cursor-not-allowed'
                              : 'bg-[#9BE62D] hover:bg-[#8cd622] text-[#102909]'
                        }`}
                      >
                        <Scale className="w-3.5 h-3.5" />
                        <span>{isAccepted ? 'Deal Locked' : 'Accept Highest Bid'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Place Bid Modal */}
      {activeModalLot && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bid-modal-title"
        >
          <div className="bg-white border border-[#dce5d7] rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e8efe3]">
              <div>
                <p className="text-xs font-semibold text-[#2f6f1c]">
                  {activeModalLot.district}, {activeModalLot.state} · {activeModalLot.quantityQuintals}{' '}
                  Quintals
                </p>
                <h3 id="bid-modal-title" className="text-xl font-bold text-[#11220e] mt-0.5">
                  {activeModalLot.crop} — {activeModalLot.variety}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectLotId(null)}
                className="p-2 rounded-lg text-[#4b5e46] hover:bg-[#f2f6ee] cursor-pointer"
                aria-label="Close bidding modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 my-4 p-4 rounded-xl bg-[#f8faf5] border border-[#e3ecdd]">
              <div>
                <p className="text-xs text-[#5d7058]">Current Highest Bid</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#15803d]">
                  ₹{activeModalLot.currentBid.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-[#5d7058]">per Quintal</p>
              </div>
              <div>
                <p className="text-xs text-[#5d7058]">Minimum Next Bid</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#11220e]">
                  ₹{(activeModalLot.currentBid + activeModalLot.minIncrement).toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-[#5d7058]">
                  Min increment +₹{activeModalLot.minIncrement}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmitBid} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-buyer"
                    className="block text-xs font-semibold text-[#33462f] mb-1"
                  >
                    Buyer / Mill Name
                  </label>
                  <input
                    id="modal-buyer"
                    type="text"
                    required
                    value={bidBuyerName}
                    onChange={(e) => setBidBuyerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-city"
                    className="block text-xs font-semibold text-[#33462f] mb-1"
                  >
                    Buyer Location
                  </label>
                  <input
                    id="modal-city"
                    type="text"
                    value={bidBuyerCity}
                    onChange={(e) => setBidBuyerCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="modal-bid-amt"
                    className="text-xs font-semibold text-[#33462f]"
                  >
                    Your Bid (₹ / Quintal)
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[
                      activeModalLot.minIncrement,
                      activeModalLot.minIncrement * 2,
                      activeModalLot.minIncrement * 4,
                    ].map((inc) => (
                      <button
                        key={inc}
                        type="button"
                        onClick={() =>
                          setCustomBidAmount(String(activeModalLot.currentBid + inc))
                        }
                        className="px-2 py-0.5 rounded bg-[#edf5e7] hover:bg-[#dcecd2] text-[#174d1b] text-xs font-mono font-semibold cursor-pointer"
                      >
                        +₹{inc}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="modal-bid-amt"
                  type="number"
                  required
                  value={customBidAmount}
                  onChange={(e) => setCustomBidAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base font-bold font-mono tabular-nums bg-white border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                />
              </div>

              {bidError && (
                <p className="text-xs font-semibold text-[#dc2626]" role="alert">
                  {bidError}
                </p>
              )}
              {bidConfirmation && (
                <div className="p-3 rounded-xl bg-[#e6f4de] border border-[#b7dfb0] text-xs font-semibold text-[#14532d] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{bidConfirmation}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#174d1b] hover:bg-[#1f6224] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Submit Binding Fair Bid
              </button>
            </form>

            {/* Recent Bid Ledger */}
            <div className="mt-6 pt-4 border-t border-[#e8efe3]">
              <h4 className="text-xs font-bold text-[#33462f] mb-2.5">
                Live Bid Ledger ({activeModalLot.bids.length})
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {activeModalLot.bids.map((b, idx) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-[#f9fbf7]"
                  >
                    <div>
                      <span className="font-semibold text-[#11220e]">
                        {idx === 0 ? 'Highest · ' : ''}
                        {b.buyerName}
                      </span>
                      <span className="text-[#5d7058] ml-1.5">· {b.buyerLocation}</span>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <span className="font-bold text-[#174d1b]">
                        ₹{b.amountPerQuintal.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[#6d8068] ml-2">{b.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
