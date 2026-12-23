export type PerfumeCategory =
  | 'all'
  | 'best-deals'
  | 'doces'
  | 'amadeirados'
  | 'frescos'
  | 'femininos';

export interface VerifiedOffer {
  store: string;
  sellerBadge: string;
  price: number;
  url: string;
  affiliateUrl?: string;
  verified: boolean;
  freeShipping: boolean;
  checkedAt: string;
}

export interface PerfumeNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  volume: string;
  concentration: string;
  gender: 'Masculino' | 'Feminino' | 'Unissex';
  inspiredBy: string;
  category: Exclude<PerfumeCategory, 'all' | 'best-deals'>;
  occasions: string[];
  seasons: string[];
  rating: number;
  longevityHours: number;
  projection: 'Moderada' | 'Forte' | 'Extrema';
  image: string;
  searchQuery: string;
  minValidPrice: number;
  maxValidPrice: number;
  averageMarketPrice: number;
  description: string;
  notes: PerfumeNotes;
  offers: VerifiedOffer[];
}

export interface CatalogData {
  lastUpdatedAt: string;
  verifiedStoresCount: number;
  perfumes: Perfume[];
}

export function getBestOffer(perfume: Perfume): VerifiedOffer {
  return [...perfume.offers].sort((a, b) => a.price - b.price)[0];
}

export function getSavingsPercent(perfume: Perfume): number {
  const best = getBestOffer(perfume);
  if (!best || perfume.averageMarketPrice <= best.price) return 0;
  return Math.round(((perfume.averageMarketPrice - best.price) / perfume.averageMarketPrice) * 100);
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
