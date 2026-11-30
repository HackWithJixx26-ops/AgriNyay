export type CropCategory = 'All' | 'Grains & Cereals' | 'Oilseeds' | 'Pulses' | 'Cash Crops';

export type PortalRole = 'buyer' | 'farmer';

export interface MarketPrice {
  id: string;
  crop: string;
  variety: string;
  category: Exclude<CropCategory, 'All'>;
  mandi: string;
  state: string;
  msp: number;
  livePrice: number;
  previousPrice: number;
  changePercent: number;
  arrivalsQuintals: number;
  history: number[];
  updatedAt: string;
}

export interface BidEntry {
  id: string;
  buyerName: string;
  buyerLocation: string;
  amountPerQuintal: number;
  timestamp: string;
}

export interface BiddingLot {
  id: string;
  crop: string;
  variety: string;
  category: Exclude<CropCategory, 'All'>;
  farmerName: string;
  district: string;
  state: string;
  quantityQuintals: number;
  grade: 'Grade A' | 'FAQ Standard' | 'Export Grade' | 'Organic';
  moisturePercent: number;
  reservePrice: number;
  currentBid: number;
  minIncrement: number;
  endsInMinutes: number;
  status: 'Live' | 'Accepted' | 'Closing Soon';
  imageUrl?: string;
  isOwnerListing?: boolean;
  bids: BidEntry[];
}

export interface RewardBenefit {
  id: string;
  title: string;
  pointsCost: number;
  category: string;
  benefitValue: string;
  description: string;
}
