import React, { useState } from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  DollarSign, 
  FileText, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight, 
  Sparkles, 
  CheckCircle2, 
  Printer, 
  HelpCircle,
  Building,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Asset, PortfolioSummary, Transaction } from '../types';
import { mockAssets } from '../data';

interface PortfolioPageProps {
  portfolio: PortfolioSummary;
  transactions: Transaction[];
  onNavigateToTab: (tabId: string) => void;
  onNavigateToAsset: (assetId: string) => void;
}

export default function PortfolioPage({ portfolio, transactions, onNavigateToTab, onNavigateToAsset }: PortfolioPageProps) {
  const [downloadingReport, setDownloadingReport] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  // Derive active holdings from mock state or transactions
  const holdings = [
    {
      id: 'asset-reit-1',
      name: 'Embassy Office Parks REIT',
      ticker: 'EMBASSY.REIT',
      type: 'REIT',
      costBasis: 120000,
      currentValue: 138500,
      yieldRate: 7.25,
      gain: 18500,
      gainPercent: 15.42,
      lastPayout: '₹1,620 (30-Jun-2026)'
    },
    {
      id: 'asset-reit-2',
      name: 'Mindspace Business Parks REIT',
      ticker: 'MINDSPACE.REIT',
      type: 'REIT',
      costBasis: 80000,
      currentValue: 86400,
      yieldRate: 6.85,
      gain: 6400,
      gainPercent: 8.00,
      lastPayout: '₹1,090 (30-Jun-2026)'
    },
    {
      id: 'asset-invit-1',
      name: 'India Grid Trust (IndiGrid)',
      ticker: 'INDIGRID.INVIT',
      type: 'InvIT',
      costBasis: 150000,
      currentValue: 165000,
      yieldRate: 8.60,
      gain: 15000,
      gainPercent: 10.00,
      lastPayout: '₹3,220 (01-Jul-2026)'
    },
    {
      id: 'asset-income-1',
      name: 'Pune Grade A IT Park',
      ticker: 'WE-HINJE-SPV',
      type: 'Income_SPV',
      costBasis: 1000000,
      currentValue: 1120000,
      yieldRate: 9.40,
      gain: 120000,
      gainPercent: 12.00,
      lastPayout: '₹23,500 (01-Jul-2026)'
    },
    {
      id: 'asset-growth-2',
      name: 'KRC Commercial Tower Expansion',
      ticker: 'WE-HYD-TOWR-SPV',
      type: 'Growth_SPV',
      costBasis: 2000000,
      currentValue: 2335100,
      yieldRate: 16.80, // Target IRR
      gain: 335100,
      gainPercent: 16.75,
      lastPayout: 'Compounding at Exit'
    }
  ];

  // Simulated statement export triggers
  const handleSimulateDownload = (reportType: string) => {
    setDownloadingReport(reportType);
    setDownloadSuccess(null);
    
    setTimeout(() => {
      setDownloadingReport(null);
      setDownloadSuccess(reportType);
      
      setTimeout(() => {
        setDownloadSuccess(null);
      }, 4000);
    }, 2000);
  };

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 bg-[#050505] text-white">
      {/* 1. Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-medium text-white">Holdings & Ledger</h1>
          <p className="text-zinc-500 text-xs mt-1">Review net value positions, cost bases, unrealized compounding growth and distribution income.</p>
        </div>
        <button 
          onClick={() => handleSimulateDownload('FULL_LEDGER')}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#111111] hover:bg-[#1a1a1a] border border-[#222222] text-xs font-mono text-zinc-300 rounded tracking-wide transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Print Annual Statement</span>
        </button>
      </div>

      {/* 2. Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
          <div className="text-zinc-500 text-[11px] font-mono uppercase tracking-wider">Total Position Valuation</div>
          <div className="text-3xl font-mono font-bold mt-2 text-white">{formatCurrency(portfolio.totalValue)}</div>
          <div className="text-xs text-zinc-600 mt-2">
            Cost Basis: <span className="text-zinc-400 font-mono font-semibold">{formatCurrency(portfolio.costBasis)}</span>
          </div>
        </div>

        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
          <div className="text-zinc-500 text-[11px] font-mono uppercase tracking-wider">Unrealized Capital Gain</div>
          <div className="text-3xl font-mono font-bold mt-2 text-emerald-400">+{formatCurrency(portfolio.totalGain)}</div>
          <div className="text-xs text-emerald-400/80 mt-2 font-mono font-semibold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+{portfolio.totalGainPercent}% Capital Growth</span>
          </div>
        </div>

        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
          <div className="text-zinc-500 text-[11px] font-mono uppercase tracking-wider">Distributions Received</div>
          <div className="text-3xl font-mono font-bold mt-2 text-[#D4AF37]">{formatCurrency(portfolio.totalDistributionsReceived)}</div>
          <div className="text-xs text-zinc-600 mt-2">
            Post-Tax Yield: <span className="text-[#D4AF37] font-mono font-semibold">{portfolio.annualizedYield}%</span>
          </div>
        </div>
      </div>

      {/* 3. Holdings Table */}
      <div className="border border-[#1A1A1A] rounded overflow-hidden bg-[#0A0A0A]">
        <div className="p-5 border-b border-[#1A1A1A] flex justify-between items-center bg-[#050505]">
          <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400 tracking-wider">Asset Fractions Table</h3>
          <span className="text-[10px] bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 rounded font-mono">
            {holdings.length} Assets Active
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="border-b border-[#1A1A1A] text-zinc-500 font-mono text-[10px] uppercase bg-[#050505]">
                <th className="py-4 px-5">Asset / Ticker</th>
                <th className="py-4 px-5">Class</th>
                <th className="py-4 px-5 text-right">Cost Basis</th>
                <th className="py-4 px-5 text-right">Current Value</th>
                <th className="py-4 px-5 text-right">Yield/IRR</th>
                <th className="py-4 px-5 text-right">Gain / Loss</th>
                <th className="py-4 px-5 text-right">Last Distribution</th>
                <th className="py-4 px-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A] font-mono">
              {holdings.map((hold, idx) => (
                <tr key={idx} className="hover:bg-zinc-900/20 transition-colors">
                  <td className="py-4 px-5">
                    <div>
                      <span className="text-white font-medium font-sans text-sm block">{hold.name}</span>
                      <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">{hold.ticker}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <span className="px-2 py-0.5 bg-[#111111] border border-[#222222] text-zinc-400 text-[10px] rounded">
                      {hold.type}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right font-semibold text-zinc-300">
                    {formatCurrency(hold.costBasis)}
                  </td>
                  <td className="py-4 px-5 text-right font-bold text-white">
                    {formatCurrency(hold.currentValue)}
                  </td>
                  <td className="py-4 px-5 text-right text-emerald-400 font-bold">
                    {hold.yieldRate.toFixed(2)}%
                  </td>
                  <td className="py-4 px-5 text-right text-emerald-400 font-semibold">
                    <div className="flex flex-col items-end">
                      <span>+{formatCurrency(hold.gain)}</span>
                      <span className="text-[10px] text-emerald-500">+{hold.gainPercent}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-right text-zinc-400 text-xs">
                    {hold.lastPayout}
                  </td>
                  <td className="py-4 px-5">
                    <button 
                      onClick={() => onNavigateToAsset(hold.id)}
                      className="px-2.5 py-1.5 bg-[#111111] border border-[#222222] hover:bg-[#D4AF37] hover:text-black hover:border-transparent text-zinc-300 text-[10px] font-sans font-medium rounded transition-all cursor-pointer"
                    >
                      Diligence
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Lower Reports Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Compliance Reports Generator */}
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded space-y-6">
          <div>
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-2 border-b border-[#1A1A1A]">
              Tax & Compliance Certifications
            </h3>
            <p className="text-zinc-500 text-xs mt-1.5 font-light">Generate and download official regulatory audits, due diligence binders, and tax statements.</p>
          </div>

          <div className="space-y-3">
            {/* Report 1 */}
            <div className="p-4 bg-black/40 border border-[#1A1A1A] rounded flex justify-between items-center">
              <div>
                <h4 className="text-xs text-white font-medium">SEBI Form-16B Tax Exemption Cert</h4>
                <p className="text-[10px] text-zinc-500 font-mono mt-0.5">FY26 • Approved by Price Waterhouse Coopers</p>
              </div>
              <button
                disabled={downloadingReport !== null}
                onClick={() => handleSimulateDownload('Form16B')}
                className="px-3 py-2 bg-[#111111] hover:bg-[#1a1a1a] text-zinc-300 hover:text-[#D4AF37] border border-[#222222] text-xs font-mono rounded flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>

            {/* Report 2 */}
            <div className="p-4 bg-black/40 border border-[#1A1A1A] rounded flex justify-between items-center">
              <div>
                <h4 className="text-xs text-white font-medium">Forensic Legal Clearance Binder</h4>
                <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Hinjet Tech Park SPV • Cyril Amarchand Mangaldas</p>
              </div>
              <button
                disabled={downloadingReport !== null}
                onClick={() => handleSimulateDownload('CAM_Binder')}
                className="px-3 py-2 bg-[#111111] hover:bg-[#1a1a1a] text-zinc-300 hover:text-[#D4AF37] border border-[#222222] text-xs font-mono rounded flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>

            {/* Report 3 */}
            <div className="p-4 bg-black/40 border border-[#1A1A1A] rounded flex justify-between items-center">
              <div>
                <h4 className="text-xs text-white font-medium">Distributions Ledger Certificate</h4>
                <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Combined REIT/InvIT Yield History (CSV Ledger)</p>
              </div>
              <button
                disabled={downloadingReport !== null}
                onClick={() => handleSimulateDownload('LedgerCSV')}
                className="px-3 py-2 bg-[#111111] hover:bg-[#1a1a1a] text-zinc-300 hover:text-[#D4AF37] border border-[#222222] text-xs font-mono rounded flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Local Loading States */}
          {downloadingReport && (
            <div className="p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] rounded text-xs font-mono flex items-center gap-2 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
              <span>Generating and signing ledger binder {downloadingReport}...</span>
            </div>
          )}

          {downloadSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-xs font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{downloadSuccess} successfully compiled and downloaded to your workstation.</span>
            </div>
          )}
        </div>

        {/* Wealth Advisory Support Box */}
        <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-2 border-b border-[#1A1A1A]">
              Assigned wealth desk
            </h3>
            
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B5962F] flex items-center justify-center text-black font-semibold text-lg">
                KM
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">Kartik Mehta</h4>
                <p className="text-zinc-500 text-xs mt-0.5">Senior Wealth Director • Family Office Desk</p>
                <p className="text-[10px] text-zinc-600 font-mono mt-1">REGISTRATION: AMFI-1940124</p>
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed font-light">
              As an accredited co-investor on WeWealth, your family office has access to priority single-asset allocations, bespoke exit structures, and tax-optimization consultation.
            </p>
          </div>

          <div className="pt-4 border-t border-[#1A1A1A] mt-4 flex justify-between items-center text-xs">
            <span className="text-zinc-500">Response time: &lt; 15 Mins</span>
            <button 
              onClick={() => alert("Connecting with your dedicated advisor, Kartik Mehta. A direct SECURE secure email and WhatsApp link is dispatched to badgujarpratham5559@gmail.com")}
              className="px-4 py-2 bg-[#111111] hover:bg-[#1a1a1a] border border-[#222222] text-[#D4AF37] font-mono text-[10px] rounded cursor-pointer"
            >
              Direct Chat Wire
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
