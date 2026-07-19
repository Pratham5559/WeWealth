import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  LogOut, 
  Building2, 
  User, 
  Menu, 
  X, 
  Unlock,
  Key,
  Flame,
  Check,
  ArrowRight
} from 'lucide-react';
import { Asset, PortfolioSummary, Transaction } from './types';
import { defaultInvestor, defaultPortfolio, mockTransactions } from './data';

// Import subcomponents
import LandingPage from './components/LandingPage';
import InvestorDashboard from './components/InvestorDashboard';
import DiscoverPage from './components/DiscoverPage';
import PortfolioPage from './components/PortfolioPage';
import LoanAgainstSecurities from './components/LoanAgainstSecurities';
import SecondaryMarket from './components/SecondaryMarket';
import DeveloperPortal from './components/DeveloperPortal';
import AdminDashboard from './components/AdminDashboard';

type ActiveTab = 'LANDING' | 'DASHBOARD' | 'DISCOVER' | 'PORTFOLIO' | 'LAS' | 'SECONDARY' | 'DEVELOPER' | 'ADMIN';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ActiveTab>('LANDING');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [emailInput, setEmailInput] = useState('badgujarpratham5559@gmail.com');
  
  // Mobile menu toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Deep-link asset selection
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  // Reactive investment states
  const [portfolio, setPortfolio] = useState<PortfolioSummary>(defaultPortfolio);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);

  // Mock OTP dispatcher
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
    setOtpCode('723-912'); // Fixed premium mock code for frictionless testing
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === '723912' || otpInput === '723-912') {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      setOtpSent(false);
      setOtpInput('');
      setCurrentTab('DASHBOARD');
    } else {
      alert("Invalid verification code. Please input: 723-912");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentTab('LANDING');
  };

  // Invest transaction registration
  const handleRegisterInvestment = (asset: Asset, amount: number) => {
    const isGrowth = asset.type === 'Growth_SPV';
    
    // Add new buy transaction
    const newTx: Transaction = {
      id: 'tx-' + Math.floor(Math.random() * 100000),
      assetId: asset.id,
      assetName: asset.name,
      assetType: asset.type,
      type: 'BUY',
      amount,
      date: new Date().toISOString().split('T')[0],
      status: 'COMPLETED',
      referenceId: 'N' + Math.floor(Math.random() * 1000000000)
    };

    setTransactions(prev => [newTx, ...prev]);

    // Re-calculate Portfolio summaries
    setPortfolio(prev => {
      const newCostBasis = prev.costBasis + amount;
      const newValue = prev.totalValue + amount * 1.05; // Simulate 5% premium gain
      const gain = newValue - newCostBasis;
      
      return {
        ...prev,
        costBasis: newCostBasis,
        totalValue: newValue,
        totalGain: gain,
        totalGainPercent: parseFloat(((gain / newCostBasis) * 100).toFixed(2)),
        // increase SPV segment allocations
        assetAllocation: {
          reits: Math.max(10, prev.assetAllocation.reits - (isGrowth ? 1 : 2)),
          invits: Math.max(10, prev.assetAllocation.invits - (isGrowth ? 1 : 2)),
          incomeSpvs: isGrowth ? prev.assetAllocation.incomeSpvs : prev.assetAllocation.incomeSpvs + 3,
          growthSpvs: isGrowth ? prev.assetAllocation.growthSpvs + 3 : prev.assetAllocation.growthSpvs
        }
      };
    });
  };

  // Secondary trades matcher transactions
  const handleSecondaryTradeTransaction = (assetName: string, type: 'BUY' | 'SELL', amount: number) => {
    const newTx: Transaction = {
      id: 'tx-' + Math.floor(Math.random() * 100000),
      assetId: 'sec-asset',
      assetName,
      assetType: 'REIT',
      type,
      amount,
      date: new Date().toISOString().split('T')[0],
      status: 'COMPLETED',
      referenceId: 'SEC' + Math.floor(Math.random() * 1000000000)
    };

    setTransactions(prev => [newTx, ...prev]);

    // adjust portfolio AUM balances
    setPortfolio(prev => {
      const valDelta = type === 'BUY' ? amount : -amount;
      const costDelta = type === 'BUY' ? amount : -amount;
      const newCostBasis = prev.costBasis + costDelta;
      const newValue = prev.totalValue + valDelta;
      const gain = newValue - newCostBasis;
      
      return {
        ...prev,
        costBasis: newCostBasis,
        totalValue: newValue,
        totalGain: gain,
        totalGainPercent: parseFloat(((gain / newCostBasis) * 100).toFixed(2))
      };
    });
  };

  // Direct drill down link handler
  const handleSelectAssetDrillDown = (assetId: string) => {
    setSelectedAssetId(assetId);
    setCurrentTab('DISCOVER');
  };

  const handleCloseAssetDetail = () => {
    setSelectedAssetId(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 flex flex-col justify-between selection:bg-[#D4AF37]/25 selection:text-[#D4AF37]">
      
      {/* GLOBAL TOP HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#1A1A1A] px-4 py-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo & Platform mode */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setCurrentTab('LANDING')}
              className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
            >
              <span className="w-8 h-8 rounded bg-gradient-to-br from-[#D4AF37] to-[#B5962F] flex items-center justify-center text-black font-semibold shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                W
              </span>
              <div>
                <span className="font-display text-lg font-bold tracking-wider gold-gradient-text">WeWealth</span>
                <span className="block text-[8px] text-zinc-500 font-mono tracking-widest uppercase">REAL ASSET TERMINAL</span>
              </div>
            </button>

            {/* Public/Console indicator line */}
            <div className="hidden md:flex h-5 w-[1px] bg-[#1A1A1A]" />
            <div className="hidden md:flex items-center gap-2 font-mono text-[9px] text-zinc-500">
              <span className={`w-1.5 h-1.5 rounded-full ${isAuthenticated ? 'bg-emerald-500' : 'bg-[#D4AF37]'}`} />
              <span>{isAuthenticated ? 'CONSOLE ACTIVE' : 'MARKETING PORTAL'}</span>
            </div>
          </div>

          {/* Desktop Tab Navigation Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => setCurrentTab('DASHBOARD')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'DASHBOARD' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setCurrentTab('DISCOVER')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'DISCOVER' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  Discover SPVs
                </button>
                <button
                  onClick={() => setCurrentTab('PORTFOLIO')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'PORTFOLIO' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  My Portfolio
                </button>
                <button
                  onClick={() => setCurrentTab('LAS')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'LAS' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  Leverage (LAS)
                </button>
                <button
                  onClick={() => setCurrentTab('SECONDARY')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'SECONDARY' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  Secondary Market
                </button>
                <button
                  onClick={() => setCurrentTab('DEVELOPER')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'DEVELOPER' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  Sponsor Portal
                </button>
                <button
                  onClick={() => setCurrentTab('ADMIN')}
                  className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer border ${currentTab === 'ADMIN' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/30' : 'text-zinc-400 border-transparent hover:text-white'}`}
                >
                  Admin Desk
                </button>
              </>
            ) : (
              <a
                href="#assets"
                onClick={() => setCurrentTab('LANDING')}
                className="px-4 py-2 text-xs text-zinc-400 hover:text-white font-medium"
              >
                Supported Assets Classes
              </a>
            )}
          </nav>

          {/* User Profile / OTP Login trigger */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-semibold text-white">{defaultInvestor.name}</span>
                  <span className="text-[9px] text-zinc-500 font-mono uppercase">{defaultInvestor.category}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400">
                  <User className="w-4 h-4" />
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-4.5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-amber-400 font-semibold text-xs rounded transition-all tracking-wide cursor-pointer"
              >
                Sign In to Terminal
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded text-zinc-400 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE SIZED MENU COVER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-[#1A1A1A] px-6 py-4 space-y-3 z-35 relative">
          {isAuthenticated ? (
            <div className="flex flex-col gap-2 font-mono text-xs">
              <button
                onClick={() => { setCurrentTab('DASHBOARD'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'DASHBOARD' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                Investor Dashboard
              </button>
              <button
                onClick={() => { setCurrentTab('DISCOVER'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'DISCOVER' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                Discover Real Assets
              </button>
              <button
                onClick={() => { setCurrentTab('PORTFOLIO'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'PORTFOLIO' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                My Portfolio Value
              </button>
              <button
                onClick={() => { setCurrentTab('LAS'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'LAS' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                Securities Loans (LAS)
              </button>
              <button
                onClick={() => { setCurrentTab('SECONDARY'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'SECONDARY' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                Secondary Trades
              </button>
              <button
                onClick={() => { setCurrentTab('DEVELOPER'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'DEVELOPER' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                Sponsor Desk
              </button>
              <button
                onClick={() => { setCurrentTab('ADMIN'); setMobileMenuOpen(false); }}
                className={`py-2 text-left px-3 rounded border ${currentTab === 'ADMIN' ? 'bg-[#111111] text-[#D4AF37] border-[#D4AF37]/20' : 'text-zinc-400 border-transparent'}`}
              >
                Admin Deck
              </button>
              <button
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="py-2 text-left px-3 text-red-400 border-t border-[#1A1A1A] mt-2"
              >
                Disconnect Session
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 pt-2">
              <p className="text-xs text-zinc-500">Sign in to initialize the investor terminal.</p>
              <button
                onClick={() => { setShowLoginModal(true); setMobileMenuOpen(false); }}
                className="w-full py-2 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] text-black font-semibold text-xs rounded text-center"
              >
                Access Terminal Console
              </button>
            </div>
          )}
        </div>
      )}

      {/* CORE PAGE VIEWS GATE */}
      <main className="flex-grow">
        {currentTab === 'LANDING' && (
          <LandingPage 
            onEnterTerminal={() => {
              if (isAuthenticated) {
                setCurrentTab('DASHBOARD');
              } else {
                setShowLoginModal(true);
              }
            }}
            onSelectAsset={handleSelectAssetDrillDown}
          />
        )}

        {currentTab === 'DASHBOARD' && isAuthenticated && (
          <InvestorDashboard 
            portfolio={portfolio}
            transactions={transactions}
            onNavigateToTab={(tabId) => setCurrentTab(tabId as ActiveTab)}
            onNavigateToAsset={handleSelectAssetDrillDown}
          />
        )}

        {currentTab === 'DISCOVER' && isAuthenticated && (
          <DiscoverPage 
            onInvest={handleRegisterInvestment}
            selectedAssetId={selectedAssetId}
            onCloseAssetDetail={handleCloseAssetDetail}
          />
        )}

        {currentTab === 'PORTFOLIO' && isAuthenticated && (
          <PortfolioPage 
            portfolio={portfolio}
            transactions={transactions}
            onNavigateToTab={(tabId) => setCurrentTab(tabId as ActiveTab)}
            onNavigateToAsset={handleSelectAssetDrillDown}
          />
        )}

        {currentTab === 'LAS' && isAuthenticated && (
          <LoanAgainstSecurities />
        )}

        {currentTab === 'SECONDARY' && isAuthenticated && (
          <SecondaryMarket 
            onRegisterTransaction={handleSecondaryTradeTransaction}
          />
        )}

        {currentTab === 'DEVELOPER' && isAuthenticated && (
          <DeveloperPortal />
        )}

        {currentTab === 'ADMIN' && isAuthenticated && (
          <AdminDashboard />
        )}
      </main>

      {/* MOCK SECURE OTP LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0A0A0A] border border-[#1A1A1A] rounded-lg p-6 md:p-8 space-y-6 relative shadow-[0_4px_30px_rgba(212,175,55,0.05)]">
            
            <button 
              onClick={() => { setShowLoginModal(false); setOtpSent(false); }}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white p-1 rounded bg-[#050505] border border-[#1A1A1A] cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Title */}
            <div className="space-y-1 text-center">
              <span className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] rounded-lg flex items-center justify-center mx-auto mb-3">
                <Terminal className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-semibold font-display text-white tracking-wide">WeWealth Terminal Entry</h3>
              <p className="text-zinc-500 text-xs">Verify credentials via safe simulated OTP token authentication</p>
            </div>

            {/* Email stage */}
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-mono uppercase block">Authorized Email</label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter HNI email address..."
                    className="w-full bg-black border border-[#1A1A1A] text-xs px-3 py-3 text-white rounded focus:outline-none focus:border-[#D4AF37]/50 font-mono transition-colors"
                  />
                </div>

                <div className="p-3 bg-[#111111] border border-[#1A1A1A] rounded text-[10px] text-zinc-400 flex gap-2 font-mono">
                  <Key className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Click send to generate an instant OTP token of <strong>723-912</strong> to connect simulated workstation.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] text-black font-semibold text-xs tracking-wider uppercase rounded flex items-center justify-center gap-1 cursor-pointer hover:opacity-90 transition-opacity shadow-[0_2px_15px_rgba(212,175,55,0.15)]"
                >
                  <span>Dispatch Secure OTP</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              // OTP enter stage
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-zinc-500 uppercase">Input OTP Verification Token</span>
                    <span className="text-[#D4AF37] font-bold">DISPATCHED TO badgujar...</span>
                  </div>
                  <input
                    type="text"
                    required
                    autoFocus
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    placeholder="e.g. 723-912"
                    className="w-full bg-black border border-[#1A1A1A] text-center tracking-widest text-lg px-3 py-3 text-white rounded focus:outline-none focus:border-[#D4AF37]/50 font-mono transition-colors"
                  />
                </div>

                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded text-xs font-mono flex items-center gap-2">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>Simulated OTP Code: <strong>723-912</strong></span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-black font-semibold text-xs tracking-wider uppercase rounded flex items-center justify-center gap-1 cursor-pointer hover:opacity-90 transition-opacity shadow-[0_2px_15px_rgba(16,185,129,0.15)]"
                >
                  <span>Verify and Connect Console</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Simple footer for desktop terminal pages */}
      {currentTab !== 'LANDING' && (
        <footer className="border-t border-[#1A1A1A] bg-black/60 py-4 px-8 text-center text-[10px] text-zinc-600 font-mono tracking-widest">
          WEWEALTH OS TERMINAL • ACCREDITED INVESTOR MODE • CUSTODIAN PARTNER: VISTRA ITCL TRUSTEE
        </footer>
      )}

    </div>
  );
}
