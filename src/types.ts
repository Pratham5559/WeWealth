export type AssetType = 'REIT' | 'InvIT' | 'Income_SPV' | 'Growth_SPV';

export interface DueDiligenceScore {
  overallScore: number;
  investmentScore: number;
  developerScore: number;
  legalScore: number;
  bankScore: number; // APF Bank Score
  assetQualityScore: number;
  exitVisibilityScore: number;
  approvedBanks: string[];
}

export interface ReturnHistory {
  year: string;
  yieldRate: number;
}

export interface DistributionRecord {
  period: string; // e.g. "Q1 FY26"
  amount: number; // in INR per unit
}

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  type: AssetType;
  sector: string;
  city: string;
  sponsor?: string;
  sponsorQuality?: 'AAA Rated' | 'AA+ Rated' | 'Sovereign Backed' | 'Institutional';
  
  // High-level main metrics
  yieldRate: number; // Dividend/Distribution/Rental/Target IRR rate
  occupancy?: number; // e.g. 94.5 (%)
  nav?: number; // Net Asset Value in INR per unit or SPV value in Cr
  minInvestment: number; // Minimum investment in INR (e.g. 50,000 or 10,00,000)
  totalSize: number; // Total size of asset/fund in INR Crores
  
  // Specific properties
  wale?: string; // Weighted Average Lease Expiry (e.g. "7.2 Years")
  tenantProfile?: string[]; // e.g. ["Amazon", "Google", "Cognizant"]
  exitStrategy?: string;
  constructionProgress?: number; // e.g. 75 (%)
  developerContribution?: string; // e.g. "15% Co-investment"
  holdPeriod?: string; // e.g. "5 Years"
  
  // Meta
  description: string;
  detailedDescription: string;
  image: string;
  dueDiligence: DueDiligenceScore;
  historicalReturns: ReturnHistory[];
  distributionHistory: DistributionRecord[];
}

export interface Developer {
  id: string;
  name: string;
  logo: string;
  rating: string;
  founded: string;
  deliveredSqFt: string;
  totalAUM: number; // in Cr INR
  activeInvestors: number;
  bio: string;
}

export interface Transaction {
  id: string;
  assetId: string;
  assetName: string;
  assetType: AssetType;
  type: 'BUY' | 'SELL' | 'DISTRIBUTION' | 'LOAN_PAYOUT' | 'LOAN_REPAY';
  amount: number; // in INR
  date: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  referenceId: string;
}

export interface OrderBookItem {
  id: string;
  assetId: string;
  type: 'BUY' | 'SELL';
  price: number; // Price per unit/fraction
  quantity: number;
  total: number;
  timestamp: string;
  status: 'OPEN' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELLED';
}

export interface InvestorProfile {
  name: string;
  email: string;
  category: 'HNI' | 'Family Office' | 'Accredited Investor' | 'Retail HNI' | 'NRI';
  kycStatus: 'VERIFIED' | 'PENDING' | 'NOT_STARTED';
  pan: string;
  bankAccount: string;
  netWorthBand: string;
}

export interface PortfolioSummary {
  totalValue: number;
  costBasis: number;
  totalGain: number;
  totalGainPercent: number;
  annualizedYield: number;
  xirr: number;
  totalDistributionsReceived: number;
  assetAllocation: {
    reits: number; // percentages
    invits: number;
    incomeSpvs: number;
    growthSpvs: number;
  };
}
