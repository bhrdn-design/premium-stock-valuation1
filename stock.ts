export interface StockRawData {
  ticker: string;
  companyName: string;
  currentPrice: number;
  previousClose: number;
  epsTTM: number;
  bvps: number;
  per: number;
  pbv: number;
  roe: number;
  totalAssets: number; // in currency units (e.g., trillions/billions depending on source)
  currency: "IDR" | "USD";
  lastUpdated: string; // ISO timestamp
  exchange: string;
}

export interface GrahamResult {
  grahamPrice: number | null;
  isCalculable: boolean;
  reason?: string; // reason why not calculable (e.g., negative EPS/BVPS)
  gapPercentage: number | null; // (grahamPrice - currentPrice) / currentPrice
  mosPercentage: number | null; // (grahamPrice - currentPrice) / grahamPrice
  upsidePercentage: number | null; // same as gapPercentage, kept separate per spec
  status: "UNDERVALUED" | "OVERVALUED" | "FAIR" | "UNKNOWN";
}

export interface AccumulationZone {
  label: string;
  mosTarget: number; // e.g. 0.10 for 10%
  targetPrice: number | null;
  description: string;
}

export interface AnalyzedStock {
  raw: StockRawData;
  graham: GrahamResult;
  zones: AccumulationZone[];
}

export type PriceDirection = "up" | "down" | "flat";
