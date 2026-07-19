import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Building2, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  ChevronDown, 
  Award, 
  Briefcase, 
  Users, 
  Layers 
} from 'lucide-react';
import { mockAssets, mockDevelopers, faqs } from '../data';

interface LandingPageProps {
  onEnterTerminal: () => void;
  onSelectAsset: (assetId: string) => void;
}

export default function LandingPage({ onEnterTerminal, onSelectAsset }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#050505] text-zinc-200 min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 overflow-hidden border-b border-[#1A1A1A]">
        {/* Ambient golden background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[150px] bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8 px-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/90 border border-[#D4AF37]/20 text-xs text-[#D4AF37] font-mono"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Accredited Indian Institutional Wealth Portal</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tight text-white leading-[1.1]"
          >
            Invest Beyond <br />
            <span className="gold-gradient-text italic font-normal font-display">Stocks.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-sans font-light leading-relaxed"
          >
            Access REITs, InvITs and institutional-grade private real estate opportunities from a single platform. Built for HNIs, Family Offices, and elite retail investors.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <button 
              onClick={onEnterTerminal}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#B5962F] to-[#8A6D3B] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-sm rounded tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(212,175,55,0.2)] cursor-pointer"
            >
              <span>Access Terminal Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a 
              href="#assets"
              className="w-full sm:w-auto px-8 py-4 bg-[#0A0A0A] hover:bg-[#111111] border border-[#1A1A1A] hover:border-[#222222] text-zinc-300 font-medium text-sm rounded tracking-wide transition-all duration-200 text-center"
            >
              Explore Assets
            </a>
          </motion.div>

          {/* Quick Metrics display */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-16 max-w-3xl mx-auto text-left"
          >
            <div className="border-l border-[#D4AF37]/30 pl-4 py-2">
              <div className="text-2xl md:text-3xl font-mono font-bold text-white">₹1,250 Cr+</div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-mono">Platform Transactions</div>
            </div>
            <div className="border-l border-[#D4AF37]/30 pl-4 py-2">
              <div className="text-2xl md:text-3xl font-mono font-bold text-white">12.80%</div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-mono">Target Platform XIRR</div>
            </div>
            <div className="border-l border-[#D4AF37]/30 pl-4 py-2">
              <div className="text-2xl md:text-3xl font-mono font-bold text-white">100%</div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-mono">APF Bank Approved</div>
            </div>
            <div className="border-l border-[#D4AF37]/30 pl-4 py-2">
              <div className="text-2xl md:text-3xl font-mono font-bold text-white">Zero</div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-mono">Defaults Since Inception</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. MARKET OPPORTUNITY */}
      <section className="py-24 px-4 bg-[#050505] border-b border-[#1A1A1A] relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">The India Growth Thesis</div>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
              India's Real Assets are Ready for Primetime.
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed">
              While traditional equities are volatile and residential units suffer from poor yields (&lt;3%), India's Grade A commercial real estate, logistics hubs, and infrastructure corridors are experiencing historic demand.
            </p>
            <p className="text-zinc-400 font-light leading-relaxed">
              WeWealth bridges this gap. We assemble regulated Listed REITs/InvITs with exclusive co-investment private structures, creating an institutional-grade yield-optimized operating system.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/20 transition-all rounded-lg space-y-4">
              <Building2 className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-lg font-semibold text-white">Commercial Renaissance</h3>
              <p className="text-zinc-400 text-xs leading-relaxed font-light">
                Global capability centers (GCCs) are anchoring deep roots in India. Grade A commercial parks enjoy 90%+ occupancy and long WALE profiles with Fortune 500 covenants.
              </p>
            </div>
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/20 transition-all rounded-lg space-y-4">
              <TrendingUp className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-lg font-semibold text-white">High Rental Yields</h3>
              <p className="text-zinc-400 text-xs leading-relaxed font-light">
                Private office developments and modern warehousing hubs deliver net yields of 8-11%, coupled with 15% contractual rent escalations every 3 years.
              </p>
            </div>
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/20 transition-all rounded-lg space-y-4">
              <Layers className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-lg font-semibold text-white">Sovereign Concessions</h3>
              <p className="text-zinc-400 text-xs leading-relaxed font-light">
                National highway corridors and power grids managed via InvITs provide predictable cash flows protected by government concession terms and long-term utility payouts.
              </p>
            </div>
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/20 transition-all rounded-lg space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-lg font-semibold text-white">Collateral Debt Safety</h3>
              <p className="text-zinc-400 text-xs leading-relaxed font-light">
                Every private SPV fractional asset is pre-screened by banks and secured by physical real estate titles held securely under public SEBI-regulated trustees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASSET CLASSES SECTION */}
      <section id="assets" className="py-24 px-4 bg-[#050505] border-b border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">Asset Allocation Matrix</span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white">Four Core Portals. Zero Compromise.</h2>
            <p className="text-zinc-400 font-light text-sm">
              Explore our four core institutional-grade asset classes mapped for either predictable cash flows or deep capital compounding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* REIT card */}
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/30 rounded transition-all duration-300 space-y-6 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-[10px] font-mono rounded font-medium">LISTED PUBLIC</span>
                  <span className="text-zinc-600 font-mono text-xs font-medium">01</span>
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-[#D4AF37] transition-colors">Listed REITs</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Liquid, high-occupancy corporate office real estate parks. Instant stock exchange trading with stable quarterly dividends.
                </p>
                <div className="pt-2 space-y-2 border-t border-[#1A1A1A]">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Yield Range</span>
                    <span className="text-[#D4AF37] font-semibold">6.8% - 7.9%</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Liquidity</span>
                    <span className="text-zinc-300">T+1 (Daily)</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onEnterTerminal}
                className="w-full py-2.5 bg-[#111111] border border-[#222222] text-zinc-300 hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B5962F] hover:text-black transition-all text-xs font-medium rounded flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View REITs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* InvIT card */}
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/30 rounded transition-all duration-300 space-y-6 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-[10px] font-mono rounded font-medium">LISTED PUBLIC</span>
                  <span className="text-zinc-600 font-mono text-xs font-medium">02</span>
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-[#D4AF37] transition-colors">Listed InvITs</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  National infrastructure power transmission grids and highway toll arteries. Backed by sovereign sponsors and utility agreements.
                </p>
                <div className="pt-2 space-y-2 border-t border-[#1A1A1A]">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Yield Range</span>
                    <span className="text-[#D4AF37] font-semibold">8.2% - 9.1%</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Liquidity</span>
                    <span className="text-zinc-300">T+1 (Daily)</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onEnterTerminal}
                className="w-full py-2.5 bg-[#111111] border border-[#222222] text-zinc-300 hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B5962F] hover:text-black transition-all text-xs font-medium rounded flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View InvITs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Income SPV card */}
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/30 rounded transition-all duration-300 space-y-6 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-[10px] font-mono rounded font-medium">PRIVATE PLACEMENT</span>
                  <span className="text-zinc-600 font-mono text-xs font-medium">03</span>
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-[#D4AF37] transition-colors">Income SPVs</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Fractionalized physical commercial offices and fulfillment warehouse centers with blue-chip global tenants. Monthly distributions.
                </p>
                <div className="pt-2 space-y-2 border-t border-[#1A1A1A]">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Yield Range</span>
                    <span className="text-[#D4AF37] font-semibold">8.9% - 10.2%</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Min Ticket</span>
                    <span className="text-zinc-300">₹10 Lakhs</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onEnterTerminal}
                className="w-full py-2.5 bg-[#111111] border border-[#222222] text-zinc-300 hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B5962F] hover:text-black transition-all text-xs font-medium rounded flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View Private SPVs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Growth SPV card */}
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#D4AF37]/30 rounded transition-all duration-300 space-y-6 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-[10px] font-mono rounded font-medium">PRIVATE PLACEMENT</span>
                  <span className="text-zinc-600 font-mono text-xs font-medium">04</span>
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-[#D4AF37] transition-colors">Growth SPVs</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Ground-up expansion or greenfield construction led by Tier-1 developers. Compounding target IRR with high capital gains on exits.
                </p>
                <div className="pt-2 space-y-2 border-t border-[#1A1A1A]">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Target IRR</span>
                    <span className="text-[#D4AF37] font-semibold">16% - 19%</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Hold Period</span>
                    <span className="text-zinc-300">3 - 5 Years</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onEnterTerminal}
                className="w-full py-2.5 bg-[#111111] border border-[#222222] text-zinc-300 hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B5962F] hover:text-black transition-all text-xs font-medium rounded flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View Growth SPVs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY WEWEALTH */}
      <section className="py-24 px-4 bg-[#050505] border-b border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">Unrivalled Quality Assurance</span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
              We Don't Just list Assets. We Stress-Test Them.
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed">
              Every private investment undergoes our proprietary forensic due diligence algorithm, inspecting 150+ legal, technical, and development risk matrices. If a project does not meet an overall score of 85, it is rejected.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex gap-3">
                <div className="p-1 rounded-full bg-[#D4AF37]/10 h-fit text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">Forensic Land Title Clearance</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">30-year legacy land record verification backed by premier Tier-1 Indian law firms.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="p-1 rounded-full bg-[#D4AF37]/10 h-fit text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">Strict RERA & APF Approvals</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Approved APF numbers from India's largest public and private banking giants.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="p-1 rounded-full bg-[#D4AF37]/10 h-fit text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">Co-investment Alignment</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Sponsor developers are mandated to co-invest 15-20% of their own equity capital.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0A0A0A] border border-[#1A1A1A] p-8 rounded space-y-6">
            <h3 className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">Active Security Engine Model</h3>
            <div className="border border-[#1A1A1A] p-5 rounded bg-[#050505]/60 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium text-sm">Asset Due Diligence Score</span>
                <span className="px-2.5 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] font-mono text-sm rounded font-bold">88/100</span>
              </div>
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span>Legal Title Clearance</span>
                    <span className="text-white font-mono font-medium">95/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B5962F]" style={{ width: '95%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span>Developer Track Record</span>
                    <span className="text-white font-mono font-medium">92/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B5962F]" style={{ width: '92%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span>Exit Liquidation Visibility</span>
                    <span className="text-white font-mono font-medium">85/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B5962F]" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider">APF Approved Lending Trustees:</div>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1.5 bg-[#050505] border border-[#1A1A1A] text-xs font-mono text-zinc-300 rounded font-semibold">SBI APPROVED</span>
                <span className="px-3 py-1.5 bg-[#050505] border border-[#1A1A1A] text-xs font-mono text-zinc-300 rounded font-semibold">HDFC PRE-APF</span>
                <span className="px-3 py-1.5 bg-[#050505] border border-[#1A1A1A] text-xs font-mono text-zinc-300 rounded font-semibold">ICICI APPROVED</span>
                <span className="px-3 py-1.5 bg-[#050505] border border-[#1A1A1A] text-xs font-mono text-zinc-300 rounded font-semibold">AXIS BANK CO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-24 px-4 bg-[#050505] border-b border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">Frictionless Onboarding</span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white">How WeWealth Works</h2>
            <p className="text-zinc-400 font-light text-sm">
              We streamline highly complex regulatory and banking processes into a single, cohesive investor dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded bg-gradient-to-br from-[#D4AF37] to-[#B5962F] text-black font-mono font-bold flex items-center justify-center text-sm shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                1
              </div>
              <div className="space-y-4 pt-2">
                <h3 className="text-lg font-semibold text-white mt-2">Accreditation & OTP Setup</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Log in safely via our secure mock OTP interface, answer short accredited questions, and complete a simplified instant KYC verification using standard pan codes.
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded bg-gradient-to-br from-[#D4AF37] to-[#B5962F] text-black font-mono font-bold flex items-center justify-center text-sm shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                2
              </div>
              <div className="space-y-4 pt-2">
                <h3 className="text-lg font-semibold text-white mt-2">Select & Subscribe Assets</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Filter prime listed options or private SPVs. Use our dynamic, responsive investment calculator to model yield histories, check due diligence records, and execute orders.
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded bg-gradient-to-br from-[#D4AF37] to-[#B5962F] text-black font-mono font-bold flex items-center justify-center text-sm shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                3
              </div>
              <div className="space-y-4 pt-2">
                <h3 className="text-lg font-semibold text-white mt-2">Receive Direct Yields</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Track recurring rental distributions, trade listed items on our mock order books, and leverage holdings instantly using our elegant Loan Against Securities (LAS) modules.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUST & COMPLIANCE */}
      <section className="py-20 px-4 bg-[#050505] border-b border-[#1A1A1A] relative">
        <div className="max-w-5xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A0A0A]/90 border border-[#D4AF37]/20 text-xs text-[#D4AF37] font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>SEBI & RERA Compliant Structural Layout</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-medium text-white tracking-tight">
            Institutional Custody. Uncompromising Governance.
          </h2>

          <p className="text-zinc-400 font-light text-sm max-w-3xl mx-auto leading-relaxed">
            WeWealth partners with India's most respected financial institutions, public trustees, and escrow partners to guarantee absolute separation of client funds and robust custody arrangements. This is traditional finance operating at supreme institutional standards.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6">
            <div className="p-4 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
              <div className="text-white font-semibold text-sm">SEBI Trustees</div>
              <div className="text-[10px] text-zinc-500 mt-1 font-mono">Vistra ITCL Custody</div>
            </div>
            <div className="p-4 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
              <div className="text-white font-semibold text-sm">Escrow Bank</div>
              <div className="text-[10px] text-zinc-500 mt-1 font-mono">ICICI Escrow Account</div>
            </div>
            <div className="p-4 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
              <div className="text-white font-semibold text-sm">Auditors</div>
              <div className="text-[10px] text-zinc-500 mt-1 font-mono">Big 4 Audited SPVs</div>
            </div>
            <div className="p-4 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
              <div className="text-white font-semibold text-sm">Legal Counsel</div>
              <div className="text-[10px] text-zinc-500 mt-1 font-mono">Khaitan & Co / Cyril Amarchand</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DEVELOPER PARTNERSHIPS */}
      <section className="py-24 px-4 bg-[#050505] border-b border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">Tier-1 Developer ecosystem</span>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-white">Sponsored by Industry Titans</h2>
            </div>
            <p className="text-zinc-400 text-sm font-light max-w-md">
              We exclusively onboard commercial real asset developers with proven track records spanning decades and millions of square feet delivered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {mockDevelopers.map((dev) => (
              <div key={dev.id} className="p-5 bg-[#0A0A0A] border border-[#1A1A1A] rounded flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all duration-200">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="w-10 h-10 rounded bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 flex items-center justify-center font-mono font-extrabold text-sm">
                      {dev.logo}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">{dev.rating}</span>
                  </div>
                  <h4 className="text-white font-semibold text-sm">{dev.name}</h4>
                  <p className="text-zinc-500 text-[11px] font-light line-clamp-3">{dev.bio}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#1A1A1A] space-y-1 text-left font-mono">
                  <div className="text-[10px] text-zinc-500">Delivered SqFt</div>
                  <div className="text-white text-xs font-medium">{dev.deliveredSqFt}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs SECTION */}
      <section className="py-24 px-4 bg-[#050505] border-b border-[#1A1A1A]">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">Platform FAQ</span>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="border border-[#1A1A1A] rounded bg-[#0A0A0A] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-5 flex justify-between items-center text-left text-white font-medium text-sm md:text-base hover:bg-[#111111] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                
                {activeFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-zinc-400 font-light leading-relaxed border-t border-[#1A1A1A] bg-[#050505]/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="py-28 px-4 bg-[#050505] text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">ACCREDITED EXCELLENCE</span>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-white tracking-tight">
            Acquire Your First <br />Real Asset Fraction.
          </h2>
          <p className="text-zinc-400 font-light text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Begin with a customized mock terminal session. Explore our high yield assets, execute matching trades, and simulate leveraging options instantly.
          </p>
          <div className="pt-4">
            <button 
              onClick={onEnterTerminal}
              className="px-10 py-5 bg-gradient-to-r from-[#D4AF37] via-[#B5962F] to-[#8A6D3B] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-sm rounded tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center gap-2 shadow-[0_5px_25px_rgba(212,175,55,0.3)] cursor-pointer"
            >
              <span>Initialize Investor Terminal Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1A1A1A] bg-[#0A0A0A] py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-lg font-bold font-display gold-gradient-text tracking-wide">WeWealth</span>
            <p className="text-zinc-600 text-[10px] font-mono mt-1">THE OPERATING SYSTEM FOR REAL ASSETS IN INDIA</p>
          </div>
          <div className="text-zinc-500 text-[11px] font-mono text-center md:text-right space-y-1">
            <div>© 2026 WeWealth Technologies Private Limited. All rights reserved.</div>
            <div className="text-zinc-600 text-[10px]">Mock MVP Prototype for Pitch and Presentation Purposes.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
