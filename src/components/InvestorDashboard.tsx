import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  Percent, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  Building2, 
  ShieldCheck, 
  CreditCard, 
  Download, 
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { PortfolioSummary, Transaction } from '../types';

interface InvestorDashboardProps {
  portfolio: PortfolioSummary;
  transactions: Transaction[];
  onNavigateToTab: (tabId: string) => void;
  onNavigateToAsset: (assetId: string) => void;
}

export default function InvestorDashboard({ portfolio, transactions, onNavigateToTab, onNavigateToAsset }: InvestorDashboardProps) {
  
  // Recharts Chart Data
  const allocationData = [
    { name: 'Listed REITs', value: portfolio.assetAllocation.reits, color: '#D4AF37' }, // Gold
    { name: 'Listed InvITs', value: portfolio.assetAllocation.invits, color: '#F3E5AB' }, // Light gold
    { name: 'Income SPVs', value: portfolio.assetAllocation.incomeSpvs, color: '#B38728' }, // Dark gold
    { name: 'Growth SPVs', value: portfolio.assetAllocation.growthSpvs, color: '#FCD34D' }  // Amber
  ];

  // Distribution timeline projection
  const distributionTimeline = [
    { name: 'Jan', received: 23500, projected: 24000 },
    { name: 'Feb', received: 25000, projected: 25500 },
    { name: 'Mar', received: 33200, projected: 34000 },
    { name: 'Apr', received: 34500, projected: 35000 },
    { name: 'May', received: 28200, projected: 29000 },
    { name: 'Jun', received: 12200, projected: 14000 },
    { name: 'Jul', received: 4500,  projected: 35000 } // current month ongoing
  ];

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const getRecentTransactions = () => {
    return transactions.slice(0, 5);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 bg-[#050505] text-white">
      {/* 1. Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#1A1A1A] pb-6">
        <div>
          <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">Active Terminal Feed</div>
          <h1 className="text-2xl md:text-3xl font-display font-medium mt-1">HNI Investor Console</h1>
        </div>
        
        {/* Dynamic date status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#0A0A0A] border border-[#1A1A1A] font-mono text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>PORTAL ONLINE • UTC 14:23:12</span>
        </div>
      </div>

      {/* 2. Core Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat 1 */}
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative overflow-hidden group hover:border-[#D4AF37]/20 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-xs uppercase font-mono tracking-wider">AUM Portfolio Value</span>
            <Building2 className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-2xl md:text-3xl font-mono font-bold mt-3 text-white">
            {formatCurrency(portfolio.totalValue)}
          </div>
          <div className="flex items-center gap-1.5 text-xs mt-3.5">
            <span className="text-emerald-400 font-semibold font-mono flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +{portfolio.totalGainPercent}%
            </span>
            <span className="text-zinc-600">Unrealized Growth</span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative overflow-hidden group hover:border-[#D4AF37]/20 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-xs uppercase font-mono tracking-wider">Annualized Yield</span>
            <Percent className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-2xl md:text-3xl font-mono font-bold mt-3 text-emerald-400">
            {portfolio.annualizedYield}%
          </div>
          <div className="flex items-center gap-1.5 text-xs mt-3.5 font-mono text-zinc-500">
            <span>XIRR performance:</span>
            <span className="text-white font-bold">{portfolio.xirr}%</span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative overflow-hidden group hover:border-[#D4AF37]/20 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-xs uppercase font-mono tracking-wider">Total Distributions</span>
            <DollarSign className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-2xl md:text-3xl font-mono font-bold mt-3 text-white">
            {formatCurrency(portfolio.totalDistributionsReceived)}
          </div>
          <div className="flex items-center gap-1.5 text-xs mt-3.5 text-zinc-500">
            <span className="text-[#D4AF37] font-semibold font-mono">100% Tax Free</span>
            <span>Dividend flows</span>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative overflow-hidden group hover:border-[#D4AF37]/20 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-xs uppercase font-mono tracking-wider">Upcoming Q2 Payout</span>
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-2xl md:text-3xl font-mono font-bold mt-3 text-[#D4AF37]">
            ₹34,500
          </div>
          <div className="flex items-center gap-1.5 text-xs mt-3.5 text-zinc-500 font-mono">
            <span>Next roll date:</span>
            <span className="text-white font-bold">01-AUG-2026</span>
          </div>
        </div>
      </div>

      {/* 3. CHARTS SECTIONS (Allocation & Timeline Projection) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Allocation Donut Chart */}
        <div className="lg:col-span-5 p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-3 border-b border-[#1A1A1A]">
              Asset Class Allocation
            </h3>
            
            {/* Visual breakdown donut */}
            <div className="h-56 mt-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0A0A0A', borderColor: '#1A1A1A' }}
                    itemStyle={{ color: '#ffffff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none">
                <span className="text-[10px] text-zinc-500 uppercase font-mono">Yield Weighted</span>
                <span className="text-lg font-mono font-bold text-[#D4AF37]">Balanced</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1A1A1A]">
            {allocationData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <div className="text-xs font-mono">
                  <div className="text-zinc-400 font-sans">{item.name}</div>
                  <div className="text-white font-bold">{item.value}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payout history charts */}
        <div className="lg:col-span-7 p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]">
              <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
                Historical & Projected Payouts (INR)
              </h3>
              <span className="text-[10px] text-[#D4AF37] font-mono">Monthly Ledger</span>
            </div>

            <div className="h-56 mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distributionTimeline}>
                  <XAxis dataKey="name" stroke="#3f3f46" fontSize={10} fontFamily="JetBrains Mono" />
                  <YAxis stroke="#3f3f46" fontSize={10} fontFamily="JetBrains Mono" />
                  <Tooltip contentStyle={{ backgroundColor: '#0A0A0A', borderColor: '#1A1A1A' }} />
                  <Bar dataKey="received" name="Received Yield" fill="#D4AF37" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="projected" name="Projected Yield" fill="#1A1A1A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-[#1A1A1A] text-xs font-light text-zinc-500">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span>Realized cash distributions</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
              <span>Projected rent escalation forecasts</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Lower Bento Grid (Transactions vs Quick Tasks Desk) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Transactions Feed */}
        <div className="lg:col-span-7 p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]">
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
              Recent Transactions Ledger
            </h3>
            <button 
              onClick={() => onNavigateToTab('PORTFOLIO')}
              className="text-[10px] text-[#D4AF37] font-mono hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              <span>Full Portfolio</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {getRecentTransactions().map((tx) => (
              <div key={tx.id} className="p-3 bg-[#050505]/60 border border-[#1A1A1A] hover:border-[#1A1A1A]/80 rounded flex justify-between items-center transition-all">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded text-xs font-mono font-bold ${
                    tx.type === 'DISTRIBUTION' 
                      ? 'bg-emerald-500/10 text-emerald-400' 
                      : (tx.type === 'BUY' ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'bg-red-500/10 text-red-400')
                  }`}>
                    {tx.type}
                  </div>
                  <div>
                    <h4 className="text-xs text-white font-medium">{tx.assetName}</h4>
                    <div className="text-[9px] text-zinc-500 font-mono mt-0.5">{tx.referenceId} • {tx.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-white">
                    {tx.type === 'DISTRIBUTION' ? '+' : ''}{formatCurrency(tx.amount)}
                  </div>
                  <div className="text-[9px] text-emerald-400 font-mono mt-0.5 uppercase tracking-wider">{tx.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Rail */}
        <div className="lg:col-span-5 p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded space-y-6">
          <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-3 border-b border-[#1A1A1A]">
            Terminal Quick Commands
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {/* Action 1 */}
            <button 
              onClick={() => onNavigateToTab('DISCOVER')}
              className="p-4 bg-[#050505]/60 border border-[#1A1A1A] hover:border-[#D4AF37]/30 hover:bg-[#0A0A0A]/40 rounded text-left transition-all group cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-xs font-semibold text-white">Acquire New Fractions</span>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <p className="text-[10px] text-zinc-500 mt-1.5 font-light">Browse private Income and growth SPVs starting from ₹10 Lakhs with bank pre-approvals.</p>
            </button>

            {/* Action 2 */}
            <button 
              onClick={() => onNavigateToTab('LAS')}
              className="p-4 bg-[#050505]/60 border border-[#1A1A1A] hover:border-[#D4AF37]/30 hover:bg-[#0A0A0A]/40 rounded text-left transition-all group cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-xs font-semibold text-white">Loan Against Listed Securities</span>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <p className="text-[10px] text-zinc-500 mt-1.5 font-light">Pledge your listed Embassy, Mindspace or IndiGrid securities to obtain instant institutional liquid loans.</p>
            </button>

            {/* Action 3 */}
            <button 
              onClick={() => onNavigateToTab('SECONDARY')}
              className="p-4 bg-[#050505]/60 border border-[#1A1A1A] hover:border-[#D4AF37]/30 hover:bg-[#0A0A0A]/40 rounded text-left transition-all group cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-xs font-semibold text-white">Active Secondary Market</span>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <p className="text-[10px] text-zinc-500 mt-1.5 font-light">Simulate real-time fractional bids and trades in our secondary broker matching terminal desk.</p>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
