import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Briefcase, 
  Percent, 
  ShieldAlert, 
  TrendingUp, 
  Building2, 
  Coins, 
  ChevronRight, 
  X, 
  Check, 
  FileCheck, 
  ShieldCheck,
  Zap,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { Asset, AssetType } from '../types';
import { mockAssets } from '../data';

interface DiscoverPageProps {
  onInvest: (asset: Asset, amount: number) => void;
  selectedAssetId?: string | null;
  onCloseAssetDetail?: () => void;
}

export default function DiscoverPage({ onInvest, selectedAssetId, onCloseAssetDetail }: DiscoverPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedCity, setSelectedCity] = useState<string>('ALL');
  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [minYield, setMinYield] = useState<number>(0);
  const [ticketSize, setTicketSize] = useState<string>('ALL'); // ALL, LOW (<= 1L), MID (1L-10L), HIGH (>10L)
  const [minDiligenceScore, setMinDiligenceScore] = useState<number>(0);

  // Selected asset for deep inspection
  const [inspectedAssetId, setInspectedAssetId] = useState<string | null>(selectedAssetId || null);
  
  // State for interactive investment calculator inside inspector
  const [calcInvestment, setCalcInvestment] = useState<number>(0);
  const [investmentSuccess, setInvestmentSuccess] = useState(false);
  const [successReference, setSuccessReference] = useState('');

  // Handle outside prop selectedAssetId
  React.useEffect(() => {
    if (selectedAssetId) {
      setInspectedAssetId(selectedAssetId);
      const asset = mockAssets.find(a => a.id === selectedAssetId);
      if (asset) {
        setCalcInvestment(asset.minInvestment);
      }
    }
  }, [selectedAssetId]);

  const activeInspectedAsset = useMemo(() => {
    return mockAssets.find(a => a.id === inspectedAssetId) || null;
  }, [inspectedAssetId]);

  // Set default calc investment when changing inspected asset
  React.useEffect(() => {
    if (activeInspectedAsset) {
      setCalcInvestment(activeInspectedAsset.minInvestment);
      setInvestmentSuccess(false);
    }
  }, [activeInspectedAsset]);

  // Unique cities, sectors for filters
  const cities = useMemo(() => {
    const list = new Set(mockAssets.map(a => a.city));
    return ['ALL', ...Array.from(list)];
  }, []);

  const sectors = useMemo(() => {
    const list = new Set(mockAssets.map(a => a.sector));
    return ['ALL', ...Array.from(list)];
  }, []);

  // Filtered Assets
  const filteredAssets = useMemo(() => {
    return mockAssets.filter(asset => {
      // Search
      const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            asset.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            asset.sector.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Asset Type
      const matchesType = selectedType === 'ALL' || asset.type === selectedType;
      
      // City
      const matchesCity = selectedCity === 'ALL' || asset.city === selectedCity;
      
      // Sector
      const matchesSector = selectedSector === 'ALL' || asset.sector === selectedSector;
      
      // Yield
      const matchesYield = asset.yieldRate >= minYield;
      
      // Diligence
      const matchesDiligence = asset.dueDiligence.overallScore >= minDiligenceScore;

      // Ticket Size
      let matchesTicket = true;
      if (ticketSize === 'LOW') matchesTicket = asset.minInvestment <= 100000;
      else if (ticketSize === 'MID') matchesTicket = asset.minInvestment > 100000 && asset.minInvestment <= 1000000;
      else if (ticketSize === 'HIGH') matchesTicket = asset.minInvestment > 1000000;

      return matchesSearch && matchesType && matchesCity && matchesSector && matchesYield && matchesDiligence && matchesTicket;
    });
  }, [searchQuery, selectedType, selectedCity, selectedSector, minYield, ticketSize, minDiligenceScore]);

  // Handle calculator math
  const calculatedOutput = useMemo(() => {
    if (!activeInspectedAsset) return { income: 0, capitalAppreciation: 0, totalReturn: 0 };
    
    const rate = activeInspectedAsset.yieldRate / 100;
    const isGrowth = activeInspectedAsset.type === 'Growth_SPV';
    
    if (isGrowth) {
      // growth compounds capital and releases at hold period end
      const years = parseFloat(activeInspectedAsset.holdPeriod || '4');
      const finalCapital = calcInvestment * Math.pow(1 + rate, years);
      return {
        income: 0,
        capitalAppreciation: finalCapital - calcInvestment,
        totalReturn: finalCapital
      };
    } else {
      // income yields annual rental/distribution pay
      const annualIncome = calcInvestment * rate;
      return {
        income: annualIncome,
        capitalAppreciation: calcInvestment * 0.05, // simulated 5% property price appreciation
        totalReturn: calcInvestment + (annualIncome * 3) + (calcInvestment * 0.15) // 3 year project projection
      };
    }
  }, [activeInspectedAsset, calcInvestment]);

  const handleSimulatedInvest = () => {
    if (!activeInspectedAsset) return;
    if (calcInvestment < activeInspectedAsset.minInvestment) {
      alert(`Minimum investment for this asset is ₹${activeInspectedAsset.minInvestment.toLocaleString('en-IN')}`);
      return;
    }
    
    // Call parents trigger
    onInvest(activeInspectedAsset, calcInvestment);
    
    // Show local checkout success
    const ref = 'WE' + Math.floor(Math.random() * 1000000000);
    setSuccessReference(ref);
    setInvestmentSuccess(true);
  };

  const formatCurrency = (val: number) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    } else if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 bg-[#050505] min-h-[90vh]">
      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-medium text-white">Discover Opportunities</h1>
          <p className="text-zinc-500 text-xs mt-1">Browse, filter, and stress-test prime Indian listed assets and private placements.</p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-400 bg-[#0A0A0A] px-4 py-2 border border-[#1A1A1A] rounded">
          <div>Assets Listed: <span className="text-[#D4AF37] font-bold">{mockAssets.length}</span></div>
          <div className="h-4 w-[1px] bg-[#1A1A1A]" />
          <div>Filtered: <span className="text-[#D4AF37] font-bold">{filteredAssets.length}</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: FILTERS RAIL */}
        <div className="lg:col-span-3 space-y-6 bg-[#0A0A0A] border border-[#1A1A1A] p-5 rounded-lg">
          <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]">
            <div className="flex items-center gap-2 font-semibold text-xs text-white uppercase tracking-wider font-mono">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Filters Desk</span>
            </div>
            <button 
              onClick={() => {
                setSelectedType('ALL');
                setSelectedCity('ALL');
                setSelectedSector('ALL');
                setMinYield(0);
                setTicketSize('ALL');
                setMinDiligenceScore(0);
                setSearchQuery('');
              }}
              className="text-[10px] text-[#D4AF37]/70 hover:text-[#D4AF37] font-mono transition-colors cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Search bar */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Search Ticker / Asset</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search EMBASSY, INDIGRID..."
                className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs text-white rounded pl-9 pr-3 py-2.5 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Asset Type */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Asset Class</label>
            <div className="grid grid-cols-2 gap-1.5">
              {['ALL', 'REIT', 'InvIT', 'Income_SPV', 'Growth_SPV'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`py-1.5 px-2.5 rounded text-[10px] font-mono font-medium transition-all text-left ${
                    selectedType === type 
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#B5962F] text-black font-bold' 
                    : 'bg-[#050505]/40 text-zinc-400 border border-[#1A1A1A] hover:border-[#D4AF37]/30'
                  }`}
                >
                  {type.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Ticket Size Filter */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Min Ticket Size</label>
            <div className="space-y-1">
              {[
                { id: 'ALL', label: 'All Minimums' },
                { id: 'LOW', label: 'Under ₹1 Lakh (REIT/InvIT)' },
                { id: 'MID', label: '₹1 Lakh - ₹10 Lakhs' },
                { id: 'HIGH', label: 'Above ₹10 Lakhs (Private SPV)' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setTicketSize(opt.id)}
                  className={`w-full py-1.5 px-3 rounded text-[10px] text-left font-mono border transition-all ${
                    ticketSize === opt.id
                    ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5 font-semibold'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* City Selector */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">City Location</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-2.5 font-mono focus:outline-none focus:border-[#D4AF37]/50"
            >
              {cities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Sector Selector */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Sector focus</label>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-2.5 font-mono focus:outline-none focus:border-[#D4AF37]/50"
            >
              {sectors.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Yield Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
              <span className="text-zinc-500">Min Yield / IRR</span>
              <span className="text-[#D4AF37] font-bold">{minYield}% +</span>
            </div>
            <input
              type="range"
              min="0"
              max="15"
              step="1"
              value={minYield}
              onChange={(e) => setMinYield(parseInt(e.target.value))}
              className="w-full accent-[#D4AF37] h-1 bg-[#1A1A1A] rounded-lg cursor-pointer"
            />
          </div>

          {/* Due Diligence score */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
              <span className="text-zinc-500">Min Diligence Score</span>
              <span className="text-[#D4AF37] font-bold">{minDiligenceScore}/100</span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="5"
              value={minDiligenceScore}
              onChange={(e) => setMinDiligenceScore(parseInt(e.target.value))}
              className="w-full accent-[#D4AF37] h-1 bg-[#1A1A1A] rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: ASSETS BENTO GRID */}
        <div className="lg:col-span-9 space-y-6">
          {filteredAssets.length === 0 ? (
            <div className="text-center py-20 bg-[#0A0A0A] border border-[#1A1A1A] rounded-lg space-y-4">
              <ShieldAlert className="w-12 h-12 text-zinc-600 mx-auto" />
              <h3 className="text-white font-medium">No matching assets found</h3>
              <p className="text-zinc-500 text-xs max-w-sm mx-auto font-light">Adjust your filtration parameters above to search our full real asset platform inventory.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAssets.map((asset) => (
                <div 
                  key={asset.id} 
                  className={`bg-[#0A0A0A] border transition-all duration-300 rounded overflow-hidden flex flex-col justify-between group ${
                    inspectedAssetId === asset.id 
                    ? 'border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)] bg-[#0A0A0A]/40' 
                    : 'border-[#1A1A1A] hover:border-[#D4AF37]/30'
                  }`}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={asset.image} 
                      alt={asset.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    
                    {/* Badge */}
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 border border-[#1A1A1A] text-[10px] text-zinc-300 font-mono rounded">
                      {asset.type.replace('_', ' ')}
                    </span>

                    {/* Overall diligence score */}
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] text-black font-mono font-bold text-[10px] rounded">
                      Score: {asset.dueDiligence.overallScore}/100
                    </span>
                  </div>

                  <div className="p-5 flex-grow space-y-4">
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">{asset.ticker}</div>
                      <h3 className="text-white font-semibold text-sm group-hover:text-[#D4AF37] transition-colors truncate mt-0.5">{asset.name}</h3>
                      <p className="text-zinc-400 text-[11px] font-light line-clamp-2 mt-1 leading-relaxed">{asset.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1A1A1A]">
                      <div>
                        <div className="text-[9px] text-zinc-500 font-mono uppercase">
                          {asset.type === 'Growth_SPV' ? 'Target IRR' : 'Yield Rate'}
                        </div>
                        <div className="text-emerald-400 font-mono font-bold text-sm">
                          {asset.yieldRate.toFixed(2)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-zinc-500 font-mono uppercase">Min Subscription</div>
                        <div className="text-white font-mono font-semibold text-xs">
                          {formatCurrency(asset.minInvestment)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-zinc-500 font-mono uppercase">City Location</div>
                        <div className="text-zinc-300 text-[11px] font-light flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-zinc-500" />
                          <span>{asset.city}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-zinc-500 font-mono uppercase">Sector</div>
                        <div className="text-zinc-300 text-[11px] font-light truncate">{asset.sector}</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-[#1A1A1A] bg-black/20 flex gap-2">
                    <button 
                      onClick={() => setInspectedAssetId(asset.id)}
                      className="flex-grow py-2 bg-[#111111] hover:bg-[#1A1A1A] border border-[#222222] text-zinc-300 font-medium text-[11px] font-mono rounded tracking-wide transition-all cursor-pointer"
                    >
                      Diligence Desk
                    </button>
                    <button 
                      onClick={() => setInspectedAssetId(asset.id)}
                      className="px-3.5 py-2 bg-[#D4AF37]/10 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/20 text-xs rounded transition-all cursor-pointer"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DETAILED INSPECTION MODAL/SLIDE OVER PANEL */}
      {activeInspectedAsset && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end transition-opacity duration-300">
          <div className="w-full max-w-2xl bg-[#090909] border-l border-[#1A1A1A] h-full overflow-y-auto relative p-6 md:p-8 space-y-8 flex flex-col justify-between">
            
            {/* Header */}
            <div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="px-2 py-0.5 bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/25 text-[10px] font-mono rounded font-medium uppercase tracking-wider">
                    {activeInspectedAsset.type.replace('_', ' ')}
                  </span>
                  <div className="text-xs font-mono text-zinc-500 mt-1">{activeInspectedAsset.ticker}</div>
                </div>
                <button 
                  onClick={() => {
                    setInspectedAssetId(null);
                    if (onCloseAssetDetail) onCloseAssetDetail();
                  }}
                  className="p-1.5 rounded bg-[#111111] border border-[#222222] hover:border-[#333333] text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="text-2xl font-display font-medium text-white mt-3 leading-snug">{activeInspectedAsset.name}</h2>
              <p className="text-zinc-500 text-xs mt-1">Managed Asset Fund • Registered Escrow Trustee: Vistra ITCL</p>
            </div>

            {/* Asset Images / Basic Stats */}
            <div className="space-y-6">
              <div className="relative h-56 rounded overflow-hidden border border-[#1A1A1A]">
                <img 
                  src={activeInspectedAsset.image} 
                  alt={activeInspectedAsset.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 text-left font-mono">
                  <div className="bg-black/70 p-2.5 rounded border border-[#1A1A1A]">
                    <div className="text-[9px] text-zinc-500 uppercase">
                      {activeInspectedAsset.type === 'Growth_SPV' ? 'Target IRR' : 'Yield Rate'}
                    </div>
                    <div className="text-emerald-400 text-sm font-bold mt-0.5">{activeInspectedAsset.yieldRate.toFixed(2)}%</div>
                  </div>
                  <div className="bg-black/70 p-2.5 rounded border border-[#1A1A1A]">
                    <div className="text-[9px] text-zinc-500 uppercase">Min Ticket</div>
                    <div className="text-white text-xs font-bold mt-0.5">{formatCurrency(activeInspectedAsset.minInvestment)}</div>
                  </div>
                  <div className="bg-black/70 p-2.5 rounded border border-[#1A1A1A]">
                    <div className="text-[9px] text-zinc-500 uppercase">Fund Size</div>
                    <div className="text-[#D4AF37] text-xs font-bold mt-0.5">₹{activeInspectedAsset.totalSize} Cr</div>
                  </div>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest border-b border-[#1A1A1A] pb-2">Asset Intelligence</h3>
                <p className="text-zinc-300 text-xs md:text-sm font-light leading-relaxed">{activeInspectedAsset.detailedDescription}</p>
              </div>

              {/* Specific Metadata Cards */}
              <div className="grid grid-cols-2 gap-4">
                {activeInspectedAsset.sponsor && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">Asset Sponsor</div>
                    <div className="text-white text-xs font-semibold mt-1">{activeInspectedAsset.sponsor}</div>
                    <div className="text-[9px] text-[#D4AF37] font-mono mt-0.5">{activeInspectedAsset.sponsorQuality}</div>
                  </div>
                )}
                {activeInspectedAsset.occupancy !== undefined && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">Current Occupancy</div>
                    <div className="text-white text-xs font-semibold mt-1">{activeInspectedAsset.occupancy}%</div>
                    <div className="text-[9px] text-zinc-500 mt-0.5">Anchored spaces</div>
                  </div>
                )}
                {activeInspectedAsset.wale && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">WALE (Lease Expiry)</div>
                    <div className="text-white text-xs font-semibold mt-1">{activeInspectedAsset.wale}</div>
                    <div className="text-[9px] text-zinc-500 mt-0.5">Contractual locked in</div>
                  </div>
                )}
                {activeInspectedAsset.holdPeriod && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">Hold Period</div>
                    <div className="text-white text-xs font-semibold mt-1">{activeInspectedAsset.holdPeriod}</div>
                    <div className="text-[9px] text-zinc-500 mt-0.5">Exit timeline window</div>
                  </div>
                )}
                {activeInspectedAsset.tenantProfile && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded col-span-2">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">Anchor Corporate Occupants</div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {activeInspectedAsset.tenantProfile.map((ten, i) => (
                        <span key={i} className="px-2 py-1 bg-black text-zinc-300 border border-[#1A1A1A] text-[10px] font-mono rounded">
                          {ten}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {activeInspectedAsset.constructionProgress !== undefined && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded col-span-2">
                    <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono uppercase mb-1">
                      <span>Construction Progress</span>
                      <span className="text-white font-semibold">{activeInspectedAsset.constructionProgress}% Completed</span>
                    </div>
                    <div className="h-2 w-full bg-[#050505] border border-[#1A1A1A] rounded-full overflow-hidden">
                      <div className="h-full bg-[#D4AF37]" style={{ width: `${activeInspectedAsset.constructionProgress}%` }} />
                    </div>
                  </div>
                )}
                {activeInspectedAsset.exitStrategy && (
                  <div className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded col-span-2">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">Exit Liquidation Strategy</div>
                    <div className="text-zinc-300 text-xs font-light mt-1 italic">"{activeInspectedAsset.exitStrategy}"</div>
                  </div>
                )}
              </div>

              {/* Forensic Scorecard Panel */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest border-b border-[#1A1A1A] pb-2">Forensic Due Diligence Report</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#0A0A0A]/40 p-4 rounded border border-[#1A1A1A]">
                  <div className="flex flex-col justify-center items-center p-3 bg-black border border-[#1A1A1A] rounded text-center">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase">Audit Trust Rating</div>
                    <div className="text-2xl font-mono font-bold text-[#D4AF37] mt-1">{activeInspectedAsset.dueDiligence.overallScore}/100</div>
                    <span className="text-[9px] text-emerald-400 mt-1 font-mono flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Institutional Grade
                    </span>
                  </div>

                  <div className="space-y-2 text-[10px] font-mono">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Investment Framework:</span>
                      <span className="text-zinc-200">{activeInspectedAsset.dueDiligence.investmentScore}/100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Developer Track Record:</span>
                      <span className="text-zinc-200">{activeInspectedAsset.dueDiligence.developerScore}/100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Forensic Legal Clearance:</span>
                      <span className="text-zinc-200">{activeInspectedAsset.dueDiligence.legalScore}/100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Bank Valuation APF:</span>
                      <span className="text-zinc-200">{activeInspectedAsset.dueDiligence.bankScore}/100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Asset Valuation Clearance:</span>
                      <span className="text-zinc-200">{activeInspectedAsset.dueDiligence.assetQualityScore}/100</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[9px] text-zinc-500 font-mono uppercase">Bank APF Approved Trust Badges:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeInspectedAsset.dueDiligence.approvedBanks.map((bk, i) => (
                      <span key={i} className="px-2.5 py-1 bg-[#111111] border border-[#222222] text-[10px] font-mono text-zinc-300 font-medium rounded flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-400" />
                        {bk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Investment Calculator Module */}
              <div className="bg-[#0A0A0A]/40 p-5 rounded border border-[#1A1A1A] space-y-4">
                <h4 className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
                  <Coins className="w-4 h-4" />
                  <span>Real Yield Subscription Desk</span>
                </h4>

                {investmentSuccess ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded space-y-3">
                    <div className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      <span className="font-semibold text-sm">Investment Intent Registered Successfully!</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      WeWealth has issued subscription receipt reference <span className="font-mono text-white font-bold">{successReference}</span>. These fractions are now mapped to your portfolio balance ledger.
                    </p>
                    <button 
                      onClick={() => setInvestmentSuccess(false)}
                      className="text-xs text-[#D4AF37] underline font-mono cursor-pointer"
                    >
                      Subscribe Another Fraction
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">Subscription Amount (INR)</span>
                        <span className="text-zinc-400">Min. {formatCurrency(activeInspectedAsset.minInvestment)}</span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={calcInvestment || ''}
                          onChange={(e) => setCalcInvestment(Math.max(0, parseInt(e.target.value) || 0))}
                          className="flex-grow bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-sm font-mono text-white px-3 py-2 focus:outline-none rounded"
                        />
                        <button
                          onClick={() => setCalcInvestment(activeInspectedAsset.minInvestment)}
                          className="px-3 py-2 bg-[#111111] hover:bg-[#1A1A1A] text-xs font-mono text-zinc-300 rounded cursor-pointer"
                        >
                          Min
                        </button>
                      </div>
                    </div>

                    {/* Outputs */}
                    <div className="grid grid-cols-2 gap-3 text-left font-mono border-t border-[#1A1A1A] pt-3 text-[11px]">
                      <div>
                        <span className="text-zinc-500 uppercase block">
                          {activeInspectedAsset.type === 'Growth_SPV' ? 'Expected Compounding Yield' : 'Estimated Annual Payout'}
                        </span>
                        <span className="text-emerald-400 font-bold text-xs">
                          {activeInspectedAsset.type === 'Growth_SPV' 
                            ? `₹${calculatedOutput.capitalAppreciation.toLocaleString('en-IN', { maximumFractionDigits: 0 })} (Appreciation)`
                            : `₹${calculatedOutput.income.toLocaleString('en-IN', { maximumFractionDigits: 0 })} / Year`
                          }
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 uppercase block">Estimated 3Y Returns</span>
                        <span className="text-white font-bold text-xs">
                          ₹{calculatedOutput.totalReturn.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleSimulatedInvest}
                      className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-xs tracking-wide uppercase rounded flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <span>Acquire Real Asset Fraction</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-900 flex justify-end gap-3 font-mono text-[10px]">
              <span className="text-zinc-500">Platform Escrow Verified</span>
              <span className="text-zinc-500">•</span>
              <span className="text-zinc-500">Custody via SEBI Trustee</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
