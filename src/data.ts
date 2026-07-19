import { Asset, Developer, Transaction, OrderBookItem, InvestorProfile, PortfolioSummary } from './types';

export const mockDevelopers: Developer[] = [
  {
    id: 'dev-1',
    name: 'Prestige Estates Projects',
    logo: 'PE',
    rating: 'CRISIL AA+',
    founded: '1986',
    deliveredSqFt: '150M+ Sq.Ft.',
    totalAUM: 8500, // INR Crores
    activeInvestors: 1840,
    bio: 'One of India\'s leading commercial and residential real estate developers, renowned for pioneering Grade A developments in Bangalore, Chennai, and Hyderabad.'
  },
  {
    id: 'dev-2',
    name: 'Embassy Group',
    logo: 'EG',
    rating: 'ICRA AA',
    founded: '1993',
    deliveredSqFt: '62M+ Sq.Ft.',
    totalAUM: 12400,
    activeInvestors: 3250,
    bio: 'A powerhouse in Indian commercial office spaces and industrial warehousing. Co-sponsor of India\'s first listed REIT (Embassy Office Parks REIT).'
  },
  {
    id: 'dev-3',
    name: 'K Raheja Corp',
    logo: 'KRC',
    rating: 'CRISIL AAA',
    founded: '1956',
    deliveredSqFt: '110M+ Sq.Ft.',
    totalAUM: 14200,
    activeInvestors: 4100,
    bio: 'Renowned for world-class IT parks (Mindspace) and premium retail properties. Leaders in green building certifications and commercial space stewardship.'
  },
  {
    id: 'dev-4',
    name: 'IndoSpace Logistics',
    logo: 'IS',
    rating: 'CARE AAA (Is)',
    founded: '2007',
    deliveredSqFt: '57M+ Sq.Ft.',
    totalAUM: 6800,
    activeInvestors: 950,
    bio: 'India\'s largest developer of Grade A industrial real estate and modern logistics parks, backed by global private equity giant Everstone.'
  },
  {
    id: 'dev-5',
    name: 'Lodha Group (Macrotech)',
    logo: 'LD',
    rating: 'India Ratings AA',
    founded: '1980',
    deliveredSqFt: '85M+ Sq.Ft.',
    totalAUM: 9500,
    activeInvestors: 2200,
    bio: 'A Tier-1 national real estate giant, responsible for iconic skyline transformations in Mumbai and Pune, with an increasing focus on premium business offices.'
  }
];

export const mockAssets: Asset[] = [
  // --- REITs (Public listed) ---
  {
    id: 'asset-reit-1',
    name: 'Embassy Office Parks REIT',
    ticker: 'EMBASSY.REIT',
    type: 'REIT',
    sector: 'Commercial Office',
    city: 'Bangalore',
    yieldRate: 7.25, // Annual Distribution Yield
    occupancy: 91.8,
    nav: 348.50, // INR per unit
    minInvestment: 50000,
    totalSize: 31200, // Cr INR
    description: 'India\'s first listed REIT, comprising prime office assets in Bangalore, Mumbai, Pune, and Noida.',
    detailedDescription: 'Embassy Office Parks REIT owns and operates a premium office portfolio encompassing 45.4 Million Sq.Ft. featuring high-quality multinational clients like Google, Cognizant, and JPMorgan Chase. Over 75% of the portfolio\'s rental revenues are derived from Fortune 500 companies, ensuring extreme stability and compounding cash flows.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 94,
      investmentScore: 93,
      developerScore: 96,
      legalScore: 95,
      bankScore: 92,
      assetQualityScore: 95,
      exitVisibilityScore: 96,
      approvedBanks: ['SBI', 'HDFC', 'ICICI', 'Axis Bank']
    },
    historicalReturns: [
      { year: 'FY21', yieldRate: 6.9 },
      { year: 'FY22', yieldRate: 7.1 },
      { year: 'FY23', yieldRate: 7.2 },
      { year: 'FY24', yieldRate: 7.3 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 5.40 },
      { period: 'Q2 FY26', amount: 5.55 },
      { period: 'Q3 FY26', amount: 5.60 },
      { period: 'Q4 FY26', amount: 5.75 }
    ]
  },
  {
    id: 'asset-reit-2',
    name: 'Mindspace Business Parks REIT',
    ticker: 'MINDSPACE.REIT',
    type: 'REIT',
    sector: 'Commercial Office',
    city: 'Mumbai',
    yieldRate: 6.85,
    occupancy: 94.2,
    nav: 362.00,
    minInvestment: 50000,
    totalSize: 22400,
    description: 'A stellar portfolio of premium micro-market commercial tech parks across Mumbai MMR, Pune, and Hyderabad.',
    detailedDescription: 'Mindspace REIT features premium business ecosystems containing Grade A office structures, built to international specifications. Comprising 32.3 Million Sq.Ft., key tenants include major consulting and technology corporations like Accenture, Qualcomm, and Deloitte.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 92,
      investmentScore: 90,
      developerScore: 94,
      legalScore: 93,
      bankScore: 90,
      assetQualityScore: 93,
      exitVisibilityScore: 92,
      approvedBanks: ['SBI', 'HDFC', 'ICICI']
    },
    historicalReturns: [
      { year: 'FY22', yieldRate: 6.5 },
      { year: 'FY23', yieldRate: 6.7 },
      { year: 'FY24', yieldRate: 6.9 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 4.80 },
      { period: 'Q2 FY26', amount: 4.95 },
      { period: 'Q3 FY26', amount: 5.10 },
      { period: 'Q4 FY26', amount: 5.12 }
    ]
  },
  {
    id: 'asset-reit-3',
    name: 'Brookfield India Real Estate Trust',
    ticker: 'BROOKFIELD.REIT',
    type: 'REIT',
    sector: 'Commercial Office',
    city: 'Delhi NCR',
    yieldRate: 7.90,
    occupancy: 88.5,
    nav: 310.00,
    minInvestment: 50000,
    totalSize: 18600,
    description: 'An institutionally backed commercial real estate vehicle with prime business campuses in Noida, Gurugram, and Kolkata.',
    detailedDescription: 'Brookfield REIT brings institutional-grade property portfolios managed by Brookfield Asset Management. Spread over 25.4 Million Sq.Ft., the portfolio focuses on high-performance office parks in key economic corridors, benefiting from long-term, inflation-indexed MNC tenancy leases.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 91,
      investmentScore: 89,
      developerScore: 95,
      legalScore: 92,
      bankScore: 90,
      assetQualityScore: 92,
      exitVisibilityScore: 90,
      approvedBanks: ['HDFC', 'ICICI', 'Axis Bank']
    },
    historicalReturns: [
      { year: 'FY22', yieldRate: 7.3 },
      { year: 'FY23', yieldRate: 7.5 },
      { year: 'FY24', yieldRate: 7.8 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 4.60 },
      { period: 'Q2 FY26', amount: 4.70 },
      { period: 'Q3 FY26', amount: 4.85 },
      { period: 'Q4 FY26', amount: 4.90 }
    ]
  },

  // --- InvITs (Public listed) ---
  {
    id: 'asset-invit-1',
    name: 'India Grid Trust (IndiGrid)',
    ticker: 'INDIGRID.INVIT',
    type: 'InvIT',
    sector: 'Power Transmission',
    city: 'National Grid',
    sponsor: 'KKR & Sterlite Power',
    sponsorQuality: 'AAA Rated',
    yieldRate: 8.60, // Annual Distribution Yield
    nav: 135.20,
    minInvestment: 50000,
    totalSize: 21000,
    description: 'India\'s first and largest infrastructure trust, holding a massive portfolio of power transmission lines and solar power assets.',
    detailedDescription: 'IndiGrid owns and operates 46 power transmission elements spanning 18 states across India, alongside over 800 MW of solar power assets. These assets operate under long-term Transmission Service Agreements (TSAs) lasting 35 years, providing incredibly resilient, utility-backed sovereign distribution receipts.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 95,
      investmentScore: 94,
      developerScore: 97,
      legalScore: 96,
      bankScore: 93,
      assetQualityScore: 96,
      exitVisibilityScore: 95,
      approvedBanks: ['SBI', 'HDFC', 'ICICI', 'Axis Bank']
    },
    historicalReturns: [
      { year: 'FY21', yieldRate: 8.2 },
      { year: 'FY22', yieldRate: 8.4 },
      { year: 'FY23', yieldRate: 8.5 },
      { year: 'FY24', yieldRate: 8.6 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 3.45 },
      { period: 'Q2 FY26', amount: 3.50 },
      { period: 'Q3 FY26', amount: 3.55 },
      { period: 'Q4 FY26', amount: 3.60 }
    ]
  },
  {
    id: 'asset-invit-2',
    name: 'IRB Infrastructure Trust',
    ticker: 'IRB.INVIT',
    type: 'InvIT',
    sector: 'Toll Roads & Highways',
    city: 'Multi-State Tollways',
    sponsor: 'IRB Infrastructure Developers',
    sponsorQuality: 'AA+ Rated',
    yieldRate: 9.10,
    nav: 68.40,
    minInvestment: 50000,
    totalSize: 12500,
    description: 'An income-yielding infrastructure vehicle managing operational toll road projects under National Highway concessions.',
    detailedDescription: 'IRB InvIT houses a premium portfolio of 10 major national highway toll assets. These arterial assets are critical economic lifelines that benefit directly from increasing commercial vehicular traffic volume, matching inflation via indexed annual toll fee revisions.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 89,
      investmentScore: 88,
      developerScore: 91,
      legalScore: 90,
      bankScore: 88,
      assetQualityScore: 89,
      exitVisibilityScore: 88,
      approvedBanks: ['SBI', 'ICICI', 'IDFC First']
    },
    historicalReturns: [
      { year: 'FY22', yieldRate: 8.7 },
      { year: 'FY23', yieldRate: 8.9 },
      { year: 'FY24', yieldRate: 9.0 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 1.55 },
      { period: 'Q2 FY26', amount: 1.60 },
      { period: 'Q3 FY26', amount: 1.62 },
      { period: 'Q4 FY26', amount: 1.65 }
    ]
  },
  {
    id: 'asset-invit-3',
    name: 'National Highways Infra Trust (NHAI InvIT)',
    ticker: 'NHAI.INVIT',
    type: 'InvIT',
    sector: 'Toll Roads & Highways',
    city: 'National Highway Corridors',
    sponsor: 'NHAI (Govt. of India)',
    sponsorQuality: 'Sovereign Backed',
    yieldRate: 8.20,
    nav: 124.00,
    minInvestment: 100000,
    totalSize: 15400,
    description: 'Sovereign-backed infrastructure trust sponsored directly by the National Highways Authority of India (NHAI).',
    detailedDescription: 'Sponsored directly by NHAI, a statutory body of the Government of India, the NHAI InvIT provides HNIs and family offices an opportunity to own fractions of operating, highly stable national highways with unmatched sovereign credit protection and operational safety margins.',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 96,
      investmentScore: 95,
      developerScore: 98,
      legalScore: 98,
      bankScore: 95,
      assetQualityScore: 95,
      exitVisibilityScore: 96,
      approvedBanks: ['SBI', 'HDFC', 'ICICI', 'PNB', 'BOB']
    },
    historicalReturns: [
      { year: 'FY23', yieldRate: 7.9 },
      { year: 'FY24', yieldRate: 8.1 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 2.50 },
      { period: 'Q2 FY26', amount: 2.55 },
      { period: 'Q3 FY26', amount: 2.55 },
      { period: 'Q4 FY26', amount: 2.60 }
    ]
  },

  // --- Income SPVs (Private Fractional / Single-Asset SPVs) ---
  {
    id: 'asset-income-1',
    name: 'Pune Grade A IT Park (Hinjet Tech Park)',
    ticker: 'WE-HINJE-SPV',
    type: 'Income_SPV',
    sector: 'Commercial IT Park',
    city: 'Pune',
    yieldRate: 9.40, // Rental Yield
    occupancy: 100,
    minInvestment: 1000000, // 10 Lakhs (Institutional Private)
    totalSize: 120, // Cr INR
    wale: '8.5 Years',
    tenantProfile: ['Capgemini', 'NVIDIA Corporation', 'Infosys'],
    exitStrategy: 'Secondary listing or sale to listed REIT at Year 5',
    description: 'Full single-floor Grade A SPV in Hinjewadi, Pune, occupied 100% by investment-grade multinational technology companies.',
    detailedDescription: 'An institutional-grade SPV representing a fully owned commercial floor plate of 120,000 Sq.Ft. inside Hinjewadi phase II. Fully leased out with fixed annual escalations of 15% every 3 years. Superb hard real asset for high cash yielding and reliable monthly rental payouts.',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 88,
      investmentScore: 86,
      developerScore: 90,
      legalScore: 88,
      bankScore: 87,
      assetQualityScore: 91,
      exitVisibilityScore: 85,
      approvedBanks: ['HDFC', 'ICICI', 'Axis Bank']
    },
    historicalReturns: [
      { year: '2023', yieldRate: 9.1 },
      { year: '2024', yieldRate: 9.4 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 23500 }, // per 10L unit
      { period: 'Q2 FY26', amount: 23500 },
      { period: 'Q3 FY26', amount: 23500 },
      { period: 'Q4 FY26', amount: 24000 }
    ]
  },
  {
    id: 'asset-income-2',
    name: 'Bangalore Logistics Hub (IndoSpace Devanahalli)',
    ticker: 'WE-BLR-LOGI-SPV',
    type: 'Income_SPV',
    sector: 'Logistics & Warehousing',
    city: 'Bangalore',
    yieldRate: 10.20,
    occupancy: 95.0,
    minInvestment: 1000000,
    totalSize: 95,
    wale: '10.0 Years',
    tenantProfile: ['Amazon India', 'DHL Express'],
    exitStrategy: 'Acquisition by IndoSpace Core Fund or Warehousing REIT',
    description: 'A modern Grade A fulfillment and cold storage terminal leased to blue-chip global ecommerce and shipping majors.',
    detailedDescription: 'Devanahalli Logistics Hub represents a premium 150,000 Sq.Ft. warehousing complex adjacent to Kempegowda International Airport. Backed by state-of-the-art logistics infrastructure, the property features a 10-year lock-in lease with Amazon India.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 89,
      investmentScore: 87,
      developerScore: 93,
      legalScore: 90,
      bankScore: 85,
      assetQualityScore: 92,
      exitVisibilityScore: 87,
      approvedBanks: ['SBI', 'HDFC', 'Axis Bank']
    },
    historicalReturns: [
      { year: '2023', yieldRate: 9.8 },
      { year: '2024', yieldRate: 10.1 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 25000 },
      { period: 'Q2 FY26', amount: 25000 },
      { period: 'Q3 FY26', amount: 25500 },
      { period: 'Q4 FY26', amount: 26000 }
    ]
  },
  {
    id: 'asset-income-3',
    name: 'Mumbai Retail Plaza (Lower Parel Galleria)',
    ticker: 'WE-BBY-GALL-SPV',
    type: 'Income_SPV',
    sector: 'Retail Commerce',
    city: 'Mumbai',
    yieldRate: 8.95,
    occupancy: 100,
    minInvestment: 1500000,
    totalSize: 180,
    wale: '6.5 Years',
    tenantProfile: ['ZARA Store', 'Starbucks Coffee', 'Marks & Spencer'],
    exitStrategy: 'Sale to institutional Private Equity or retail real estate syndicates',
    description: 'High-footfall anchor retail spaces in the heart of Lower Parel, Mumbai, yielding premium, index-linked consumer rents.',
    detailedDescription: 'This SPV owns 45,000 Sq.Ft. of double-height prime commercial retail space in Lower Parel, leased to marquee international retail and lifestyle brands. Leases have an active revenue share component on top of base rents, offering excellent inflation-protection.',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 87,
      investmentScore: 85,
      developerScore: 90,
      legalScore: 88,
      bankScore: 84,
      assetQualityScore: 93,
      exitVisibilityScore: 83,
      approvedBanks: ['HDFC', 'ICICI', 'Kotak Mahindra']
    },
    historicalReturns: [
      { year: '2023', yieldRate: 8.6 },
      { year: '2024', yieldRate: 8.9 }
    ],
    distributionHistory: [
      { period: 'Q1 FY26', amount: 33200 }, // based on 15L unit
      { period: 'Q2 FY26', amount: 33500 },
      { period: 'Q3 FY26', amount: 33500 },
      { period: 'Q4 FY26', amount: 34000 }
    ]
  },

  // --- Growth SPVs (Development projects / Capital appreciation) ---
  {
    id: 'asset-growth-1',
    name: 'Prestige Grade A Office Development',
    ticker: 'WE-BLR-DEV-SPV',
    type: 'Growth_SPV',
    sector: 'Commercial Development',
    city: 'Bangalore',
    yieldRate: 18.50, // Target IRR
    minInvestment: 2500000, // 25 Lakhs
    totalSize: 220,
    holdPeriod: '4.5 Years',
    constructionProgress: 68,
    developerContribution: '18% Sponsor Co-investment',
    exitStrategy: 'Pre-leased and sold block-deal to global pension asset funds or listed REIT',
    description: 'High-yield development of an 8-story commercial business tower in Outer Ring Road (ORR), Bangalore.',
    detailedDescription: 'Participate in the ground-up development of a 300,000 Sq.Ft. state-of-the-art office building located on Outer Ring Road, Bangalore\'s top tech cluster. Prestige Group sponsors the land equity and co-invests 18%, aligning development schedules with HNI wealth returns.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 86,
      investmentScore: 85,
      developerScore: 94,
      legalScore: 87,
      bankScore: 83,
      assetQualityScore: 88,
      exitVisibilityScore: 82,
      approvedBanks: ['SBI', 'HDFC', 'ICICI']
    },
    historicalReturns: [
      { year: 'Phase 1', yieldRate: 15.0 },
      { year: 'Phase 2', yieldRate: 18.5 }
    ],
    distributionHistory: [] // Growth SPVs accumulate capital and distribute on exits
  },
  {
    id: 'asset-growth-2',
    name: 'KRC Commercial Tower Expansion',
    ticker: 'WE-HYD-TOWR-SPV',
    type: 'Growth_SPV',
    sector: 'Commercial Development',
    city: 'Hyderabad',
    yieldRate: 16.80, // Target IRR
    minInvestment: 2000000,
    totalSize: 150,
    holdPeriod: '3.5 Years',
    constructionProgress: 82,
    developerContribution: '15% Sponsor Co-investment',
    exitStrategy: 'Roll-up to Mindspace REIT portfolio once occupancy hits 90%',
    description: 'An expansion tower addition inside Gachibowli Mindspace Business Park, featuring high capital gain prospects.',
    detailedDescription: 'This SPV finances the expansion tower of the highly successful Mindspace corridor in Hyderabad. The development is 60% pre-committed to existing anchor MNC clients, dramatically mitigating leasing risk while delivering superb development yields to HNIs.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 89,
      investmentScore: 88,
      developerScore: 95,
      legalScore: 90,
      bankScore: 86,
      assetQualityScore: 91,
      exitVisibilityScore: 86,
      approvedBanks: ['SBI', 'HDFC', 'ICICI', 'Axis Bank']
    },
    historicalReturns: [
      { year: 'Phase 1', yieldRate: 14.5 },
      { year: 'Phase 2', yieldRate: 16.8 }
    ],
    distributionHistory: []
  },
  {
    id: 'asset-growth-3',
    name: 'IndoSpace Logistics Park Development',
    ticker: 'WE-NCR-LOGI-DEV',
    type: 'Growth_SPV',
    sector: 'Industrial Development',
    city: 'Delhi NCR',
    yieldRate: 17.20, // Target IRR
    minInvestment: 1500000,
    totalSize: 110,
    holdPeriod: '4.0 Years',
    constructionProgress: 45,
    developerContribution: '20% Sponsor Co-investment',
    exitStrategy: 'Sale to IndoSpace Logistics Core REIT or major Singapore Sovereign Wealth Fund',
    description: 'Ground-up manufacturing and ecommerce hub expansion located strategically on the KMP Expressway.',
    detailedDescription: 'A multi-phase logistics park development covering 22 acres of prime industrial zone in NCR. Leased demand is robust due to manufacturing shifts and ecommerce cold chain requirements. Structured with premium development protections and sponsor capital buffers.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    dueDiligence: {
      overallScore: 85,
      investmentScore: 84,
      developerScore: 93,
      legalScore: 86,
      bankScore: 82,
      assetQualityScore: 86,
      exitVisibilityScore: 80,
      approvedBanks: ['HDFC', 'ICICI', 'Axis Bank']
    },
    historicalReturns: [
      { year: 'Phase 1', yieldRate: 13.0 },
      { year: 'Phase 2', yieldRate: 17.2 }
    ],
    distributionHistory: []
  }
];

export const defaultInvestor: InvestorProfile = {
  name: 'Pratham Badgujar',
  email: 'badgujarpratham5559@gmail.com',
  category: 'Accredited Investor',
  kycStatus: 'VERIFIED',
  pan: 'ABCDE1234F',
  bankAccount: 'ICICI Bank ******8492',
  netWorthBand: 'INR 10 Cr - 25 Cr'
};

export const defaultPortfolio: PortfolioSummary = {
  totalValue: 3845000, // INR
  costBasis: 3450000,
  totalGain: 395000,
  totalGainPercent: 11.45,
  annualizedYield: 8.42,
  xirr: 12.80,
  totalDistributionsReceived: 142300,
  assetAllocation: {
    reits: 35,
    invits: 25,
    incomeSpvs: 25,
    growthSpvs: 15
  }
};

// Seed 50 historical portfolio transactions
export const mockTransactions: Transaction[] = [
  {
    id: 'tx-001',
    assetId: 'asset-reit-1',
    assetName: 'Embassy Office Parks REIT',
    assetType: 'REIT',
    type: 'BUY',
    amount: 120000,
    date: '2026-06-15',
    status: 'COMPLETED',
    referenceId: 'N62312984921'
  },
  {
    id: 'tx-002',
    assetId: 'asset-reit-2',
    assetName: 'Mindspace Business Parks REIT',
    assetType: 'REIT',
    type: 'BUY',
    amount: 80000,
    date: '2026-06-12',
    status: 'COMPLETED',
    referenceId: 'N62312984902'
  },
  {
    id: 'tx-003',
    assetId: 'asset-invit-1',
    assetName: 'India Grid Trust (IndiGrid)',
    assetType: 'InvIT',
    type: 'BUY',
    amount: 150000,
    date: '2026-05-20',
    status: 'COMPLETED',
    referenceId: 'N11204891244'
  },
  {
    id: 'tx-004',
    assetId: 'asset-income-1',
    assetName: 'Pune Grade A IT Park',
    assetType: 'Income_SPV',
    type: 'BUY',
    amount: 1000000,
    date: '2026-02-10',
    status: 'COMPLETED',
    referenceId: 'N94018249012'
  },
  {
    id: 'tx-005',
    assetId: 'asset-growth-2',
    assetName: 'KRC Commercial Tower Expansion',
    assetType: 'Growth_SPV',
    type: 'BUY',
    amount: 2000000,
    date: '2026-01-05',
    status: 'COMPLETED',
    referenceId: 'N11048123951'
  },
  {
    id: 'tx-006',
    assetId: 'asset-income-1',
    assetName: 'Pune Grade A IT Park',
    assetType: 'Income_SPV',
    type: 'DISTRIBUTION',
    amount: 23500,
    date: '2026-07-01',
    status: 'COMPLETED',
    referenceId: 'D9012481023'
  },
  {
    id: 'tx-007',
    assetId: 'asset-invit-1',
    assetName: 'India Grid Trust (IndiGrid)',
    assetType: 'InvIT',
    type: 'DISTRIBUTION',
    amount: 12200,
    date: '2026-07-01',
    status: 'COMPLETED',
    referenceId: 'D9012481025'
  },
  {
    id: 'tx-008',
    assetId: 'asset-reit-1',
    assetName: 'Embassy Office Parks REIT',
    assetType: 'REIT',
    type: 'DISTRIBUTION',
    amount: 4500,
    date: '2026-06-30',
    status: 'COMPLETED',
    referenceId: 'D8921491024'
  },
  {
    id: 'tx-009',
    assetId: 'asset-reit-3',
    assetName: 'Brookfield India Real Estate Trust',
    assetType: 'REIT',
    type: 'BUY',
    amount: 100000,
    date: '2026-04-12',
    status: 'COMPLETED',
    referenceId: 'N48102391039'
  },
  {
    id: 'tx-010',
    assetId: 'asset-invit-3',
    assetName: 'National Highways Trust (NHAI)',
    assetType: 'InvIT',
    type: 'BUY',
    amount: 250000,
    date: '2026-03-18',
    status: 'COMPLETED',
    referenceId: 'N12498124912'
  }
];

// Add 40 additional realistic dummy transactions to hit the "50 Transactions" requirement
for (let i = 11; i <= 50; i++) {
  const assetKeys = mockAssets;
  const targetAsset = assetKeys[i % assetKeys.length];
  const isDistribution = i % 3 === 0;
  const isBuy = i % 3 === 1;
  const dateOffset = i * 4; // spread over previous months
  const txDate = new Date();
  txDate.setDate(txDate.getDate() - dateOffset);
  const dateStr = txDate.toISOString().split('T')[0];
  
  mockTransactions.push({
    id: `tx-0${i}`,
    assetId: targetAsset.id,
    assetName: targetAsset.name,
    assetType: targetAsset.type,
    type: isDistribution ? 'DISTRIBUTION' : (isBuy ? 'BUY' : 'SELL'),
    amount: isDistribution ? Math.floor(3500 + Math.random() * 8000) : Math.floor(50000 + Math.random() * 200000),
    date: dateStr,
    status: 'COMPLETED',
    referenceId: `${isDistribution ? 'D' : 'N'}${723149812 + i}`
  });
}

// Order Book Mock Data (for secondary market simulation)
export const mockOrderBook: OrderBookItem[] = [
  { id: 'ord-101', assetId: 'asset-reit-1', type: 'BUY', price: 347.80, quantity: 500, total: 173900, timestamp: '14:23:10', status: 'OPEN' },
  { id: 'ord-102', assetId: 'asset-reit-1', type: 'BUY', price: 347.50, quantity: 1200, total: 417000, timestamp: '14:22:45', status: 'OPEN' },
  { id: 'ord-103', assetId: 'asset-reit-1', type: 'BUY', price: 346.90, quantity: 2000, total: 693800, timestamp: '14:20:15', status: 'OPEN' },
  { id: 'ord-104', assetId: 'asset-reit-1', type: 'SELL', price: 348.60, quantity: 350, total: 122010, timestamp: '14:23:05', status: 'OPEN' },
  { id: 'ord-105', assetId: 'asset-reit-1', type: 'SELL', price: 348.95, quantity: 1500, total: 523425, timestamp: '14:22:11', status: 'OPEN' },
  { id: 'ord-106', assetId: 'asset-reit-1', type: 'SELL', price: 349.50, quantity: 800, total: 279600, timestamp: '14:19:50', status: 'OPEN' },
  
  { id: 'ord-201', assetId: 'asset-invit-1', type: 'BUY', price: 134.90, quantity: 1000, total: 134900, timestamp: '14:23:02', status: 'OPEN' },
  { id: 'ord-202', assetId: 'asset-invit-1', type: 'BUY', price: 134.60, quantity: 3000, total: 403800, timestamp: '14:21:40', status: 'OPEN' },
  { id: 'ord-203', assetId: 'asset-invit-1', type: 'SELL', price: 135.30, quantity: 1500, total: 202950, timestamp: '14:23:09', status: 'OPEN' },
  { id: 'ord-204', assetId: 'asset-invit-1', type: 'SELL', price: 135.50, quantity: 500, total: 67750, timestamp: '14:22:50', status: 'OPEN' }
];

export const mockRecentTrades = [
  { id: 'trd-1', assetId: 'asset-reit-1', price: 348.50, quantity: 150, time: '14:22:18', type: 'BUY' },
  { id: 'trd-2', assetId: 'asset-reit-1', price: 348.20, quantity: 400, time: '14:21:05', type: 'SELL' },
  { id: 'trd-3', assetId: 'asset-invit-1', price: 135.20, quantity: 1000, time: '14:20:44', type: 'BUY' },
  { id: 'trd-4', assetId: 'asset-reit-2', price: 362.00, quantity: 220, time: '14:18:22', type: 'BUY' }
];

export const faqs = [
  {
    question: "What is WeWealth and how is it different from traditional stock brokers?",
    answer: "WeWealth is an institutional-grade platform designed specifically for real asset investing in India. Unlike standard brokers, WeWealth goes beyond listed stocks to combine highly liquid listed REITs and InvITs with highly structured private income-yielding and growth-oriented real estate Special Purpose Vehicles (SPVs). We perform deep forensic institutional-level due diligence on every private project before it gets listed on our portal."
  },
  {
    question: "What is the minimum ticket size for private real estate SPVs?",
    answer: "To satisfy SEBI guidelines and structure secure, high-yield fractional real estate holdings, private Income SPVs typically start at INR 10 Lakhs, and Growth SPVs start at INR 15 Lakhs. Listed REITs and InvITs have accessible minimum ticket sizes starting from INR 50,000 on WeWealth."
  },
  {
    question: "Are these investments regulated by SEBI?",
    answer: "Listed REITs (Real Estate Investment Trusts) and InvITs (Infrastructure Investment Trusts) are fully regulated under SEBI (REIT) Regulations, 2014, and SEBI (InvIT) Regulations, 2014. Private SPVs are structured as debt/equity instruments through registered private companies adhering strictly to the Companies Act, RERA guidelines, and managed via reputable SEBI-registered trustees."
  },
  {
    question: "How does the Loan Against Securities (LAS) work?",
    answer: "HNIs and Family Offices can leverage their holdings in listed REITs and InvITs to secure instant institutional liquidity without liquidating their yielding assets. You can check eligibility in our portal, secure a competitive LTV (Loan-to-Value) ratio of up to 60%, and receive funding from bank syndicates backed by WeWealth's pledge mechanisms."
  },
  {
    question: "Is there an active secondary market for private SPVs?",
    answer: "Our Secondary Market module simulates active order books and liquidity matches for demonstration purposes. While listed REITs/InvITs offer daily market-making liquidity on the NSE/BSE, private SPVs feature scheduled liquidation windows, developer buyback options, or periodic platform-brokered matching for accredited exits."
  }
];
