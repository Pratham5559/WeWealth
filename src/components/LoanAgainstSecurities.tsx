import React, { useState, useMemo } from 'react';
import { 
  CreditCard, 
  Percent, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight, 
  Building2, 
  Coins, 
  ShieldCheck, 
  Info,
  Calendar,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { mockAssets } from '../data';

export default function LoanAgainstSecurities() {
  const [selectedAssetId, setSelectedAssetId] = useState('asset-reit-1'); // Embassy REIT default
  const [holdingsCount, setHoldingsCount] = useState<number>(1000); // 1000 units default
  
  // Workflow Steps: 'ELIGIBILITY' | 'APPLY' | 'APPROVED' | 'DISBURSED'
  const [loanStep, setLoanStep] = useState<'ELIGIBILITY' | 'APPLY' | 'APPROVED' | 'DISBURSED'>('ELIGIBILITY');
  
  // Mock form states
  const [bankAccount, setBankAccount] = useState('ICICI Bank - *******8492');
  const [pledgeChecked, setPledgeChecked] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [loanAmountApplied, setLoanAmountApplied] = useState(0);

  // Filter listed assets only (REIT / InvIT)
  const eligibleListedAssets = useMemo(() => {
    return mockAssets.filter(a => a.type === 'REIT' || a.type === 'InvIT');
  }, []);

  const selectedAsset = useMemo(() => {
    return mockAssets.find(a => a.id === selectedAssetId) || mockAssets[0];
  }, [selectedAssetId]);

  // Compute LTV & Rates
  const assetUnitPrice = selectedAsset.nav || 100;
  const portfolioValuation = holdingsCount * assetUnitPrice;
  
  const ltvRatio = useMemo(() => {
    return selectedAsset.type === 'REIT' ? 0.60 : 0.55; // 60% LTV for REITs, 55% for InvITs
  }, [selectedAsset]);

  const interestRate = useMemo(() => {
    return selectedAsset.type === 'REIT' ? 9.25 : 9.85; // competitive rates
  }, [selectedAsset]);

  const maxEligibleLoan = useMemo(() => {
    return portfolioValuation * ltvRatio;
  }, [portfolioValuation, ltvRatio]);

  const handleApplyNext = () => {
    setLoanAmountApplied(Math.floor(maxEligibleLoan));
    setLoanStep('APPLY');
  };

  const handleSubmitPledge = () => {
    if (!pledgeChecked) {
      alert("Please agree to the security pledge and custodian terms to proceed.");
      return;
    }
    
    setLoadingAction(true);
    setTimeout(() => {
      setLoadingAction(false);
      setLoanStep('APPROVED');
    }, 1500);
  };

  const handleDisburseTrigger = () => {
    setLoadingAction(true);
    setTimeout(() => {
      setLoadingAction(false);
      setLoanStep('DISBURSED');
    }, 2000);
  };

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 bg-[#050505] text-white">
      {/* Header */}
      <div className="border-b border-[#1A1A1A] pb-6 space-y-2">
        <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">LEVERAGE DESK</div>
        <h1 className="text-2xl md:text-3xl font-display font-medium">Loan Against Listed Securities (LAS)</h1>
        <p className="text-zinc-500 text-xs">Unlock instant low-cost credit liquidity using your yielding REIT and InvIT portfolios without triggering capital gains taxes.</p>
      </div>

      {/* Progress Multi-step rail */}
      <div className="grid grid-cols-4 gap-2 text-center font-mono text-[9px] md:text-[10px] border-b border-[#1A1A1A] pb-6">
        <div className={`pb-2 border-b-2 ${loanStep === 'ELIGIBILITY' ? 'border-[#D4AF37] text-[#D4AF37] font-bold' : 'border-[#1A1A1A] text-zinc-500'}`}>
          1. ELIGIBILITY
        </div>
        <div className={`pb-2 border-b-2 ${loanStep === 'APPLY' ? 'border-[#D4AF37] text-[#D4AF37] font-bold' : 'border-[#1A1A1A] text-zinc-500'}`}>
          2. CUSTODY PLEDGE
        </div>
        <div className={`pb-2 border-b-2 ${loanStep === 'APPROVED' ? 'border-[#D4AF37] text-[#D4AF37] font-bold' : 'border-[#1A1A1A] text-zinc-500'}`}>
          3. LOAN AGREEMENT
        </div>
        <div className={`pb-2 border-b-2 ${loanStep === 'DISBURSED' ? 'border-[#D4AF37] text-[#D4AF37] font-bold' : 'border-[#1A1A1A] text-zinc-500'}`}>
          4. DISBURSED
        </div>
      </div>

      {/* STEP 1: CHECK ELIGIBILITY */}
      {loanStep === 'ELIGIBILITY' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-6">
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
              1. Input Listed Units Portfolio
            </h3>

            {/* Select Asset */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Select Pledged Security</label>
              <select
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-3 font-mono focus:outline-none focus:border-[#D4AF37]/50"
              >
                {eligibleListedAssets.map(a => (
                  <option key={a.id} value={a.id}>{a.name} ({a.ticker})</option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-zinc-500 uppercase tracking-wider">Number of Units Held</span>
                <span className="text-zinc-500">NAV Price: ₹{assetUnitPrice.toFixed(2)} / Unit</span>
              </div>
              <input
                type="number"
                min="100"
                step="100"
                value={holdingsCount || ''}
                onChange={(e) => setHoldingsCount(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-sm font-mono text-white px-4 py-3 focus:outline-none rounded"
              />
            </div>

            {/* Stats display */}
            <div className="p-4 bg-black/40 border border-[#1A1A1A] rounded space-y-3 font-mono text-[11px]">
              <div className="flex justify-between text-zinc-400">
                <span>Pledge Valuation Value:</span>
                <span className="text-white font-bold">{formatCurrency(portfolioValuation)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Assigned Loan-to-Value (LTV):</span>
                <span className="text-[#D4AF37] font-bold">{(ltvRatio * 100)}%</span>
              </div>
              <div className="flex justify-between text-zinc-400 border-t border-[#1A1A1A] pt-2 text-xs">
                <span>Eligible Borrowing Power:</span>
                <span className="text-emerald-400 font-bold">{formatCurrency(maxEligibleLoan)}</span>
              </div>
            </div>

            <button
              onClick={handleApplyNext}
              className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-xs tracking-wide uppercase rounded flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Unlock Borrowing Power</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right helper info */}
          <div className="md:col-span-5 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-6">
            <h4 className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">Leverage Desk Parameters</h4>
            
            <div className="space-y-4 text-xs font-light text-zinc-400">
              <div className="flex gap-2.5 items-start">
                <Percent className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <div>
                  <h5 className="text-white font-medium">Interest Rate: {interestRate}% p.a.</h5>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Accrues daily, only on the drawn amount. Repay anytime with zero penalty.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <Coins className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <div>
                  <h5 className="text-white font-medium">Yield Collection Remains Intact</h5>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Your monthly and quarterly cash dividends continue flowing straight into your bank account as usual.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <div>
                  <h5 className="text-white font-medium">Tax Neutral Liquidity</h5>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Leveraging physical or listed securities avoids triggering capital gains tax, making it highly capital-efficient.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: APPLY / CUSTODY PLEDGE */}
      {loanStep === 'APPLY' && (
        <div className="max-w-xl mx-auto bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-6">
          <div className="text-center space-y-2">
            <UserCheck className="w-10 h-10 text-[#D4AF37] mx-auto" />
            <h3 className="text-sm font-semibold uppercase font-mono text-white">Execute Custody Pledge</h3>
            <p className="text-zinc-500 text-xs">Verify your credit account and confirm digital pledge instructions.</p>
          </div>

          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 bg-black/60 rounded border border-[#1A1A1A] space-y-2.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">Borrower Pan Code:</span>
                <span className="text-white">ABCDE1234F</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Security Asset:</span>
                <span className="text-white">{selectedAsset.ticker}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Pledge Quantity:</span>
                <span className="text-white">{holdingsCount.toLocaleString('en-IN')} Units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Applied Loan Limit:</span>
                <span className="text-white">{formatCurrency(loanAmountApplied)}</span>
              </div>
            </div>

            {/* Bank account */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-wider block">Disbursement Destination Bank Account</label>
              <input
                type="text"
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-white px-3 py-2.5 rounded focus:outline-none focus:border-[#D4AF37]/50"
              />
            </div>

            {/* Pledge acceptance */}
            <div className="flex gap-2.5 items-start pt-2">
              <input
                type="checkbox"
                id="pledge"
                checked={pledgeChecked}
                onChange={(e) => setPledgeChecked(e.target.checked)}
                className="mt-0.5 accent-[#D4AF37] rounded"
              />
              <label htmlFor="pledge" className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                I hereby authorize WeWealth Custodian Services (SEBI Trustee: Vistra ITCL) to create a pledge lien over my holding units in {selectedAsset.name}. I agree to the loan agreement and lien execution covenants.
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setLoanStep('ELIGIBILITY')}
              className="w-1/2 py-3 bg-[#111111] hover:bg-[#1C1C1C] border border-[#222222] text-zinc-400 font-semibold text-xs tracking-wide uppercase rounded cursor-pointer"
            >
              Back
            </button>
            <button
              disabled={loadingAction}
              onClick={handleSubmitPledge}
              className="w-1/2 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-xs tracking-wide uppercase rounded flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
            >
              {loadingAction ? 'Securing pledge...' : 'Confirm Pledge'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: APPROVED */}
      {loanStep === 'APPROVED' && (
        <div className="max-w-xl mx-auto bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-6 text-center">
          <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-semibold uppercase font-mono text-white">Custody Pledge Approved!</h3>
            <p className="text-zinc-500 text-xs max-w-sm mx-auto">Custodial lien created successfully under SEBI Registration. Your borrowing credit line of {formatCurrency(loanAmountApplied)} is fully active and ready for wire transfer.</p>
          </div>

          <div className="p-4 bg-black/60 rounded border border-[#1A1A1A] font-mono text-xs text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-zinc-500">Security Pledge ID:</span>
              <span className="text-zinc-200">PLG-94012481</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Interest Rate:</span>
              <span className="text-zinc-200">{interestRate}% p.a. (Fixed)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Custodian Trustee:</span>
              <span className="text-zinc-200">Vistra ITCL</span>
            </div>
            <div className="flex justify-between text-emerald-400 border-t border-[#1A1A1A] pt-2 font-bold">
              <span>Ready for Cash Disbursement:</span>
              <span>{formatCurrency(loanAmountApplied)}</span>
            </div>
          </div>

          <button
            disabled={loadingAction}
            onClick={handleDisburseTrigger}
            className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-xs tracking-wide uppercase rounded flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {loadingAction ? 'Wiring funds to your account...' : 'Disburse Cash Wire Instantly'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STEP 4: DISBURSED SUCCESS */}
      {loanStep === 'DISBURSED' && (
        <div className="max-w-xl mx-auto bg-[#0A0A0A] border border-emerald-500/30 p-6 rounded space-y-6 text-center">
          <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-6 h-6 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-semibold uppercase font-mono text-emerald-400">Cash Disbursed Successfully!</h3>
            <p className="text-zinc-400 text-xs">RTGS Wire dispatched to your bank account: <span className="text-white font-mono">{bankAccount}</span></p>
          </div>

          <div className="p-4 bg-black/60 rounded border border-[#1A1A1A] font-mono text-xs text-left space-y-2.5 text-zinc-400">
            <div className="flex justify-between">
              <span>Transaction Reference:</span>
              <span className="text-white">RTGS-WE-4019241</span>
            </div>
            <div className="flex justify-between">
              <span>Disbursed Amount:</span>
              <span className="text-emerald-400 font-bold">{formatCurrency(loanAmountApplied)}</span>
            </div>
            <div className="flex justify-between">
              <span>Custodian Lien:</span>
              <span className="text-zinc-300">Active</span>
            </div>
            <div className="flex justify-between">
              <span>Wire Destination:</span>
              <span className="text-zinc-300">{bankAccount}</span>
            </div>
          </div>

          <div className="p-3 bg-[#111111] border border-[#222222] rounded text-[10px] text-zinc-500 text-left flex gap-2">
            <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>A digital loan certificate, security pledge deed, and wire statement receipt have been forwarded to badgujarpratham5559@gmail.com. Your monthly dividends continue as usual.</span>
          </div>

          <button
            onClick={() => setLoanStep('ELIGIBILITY')}
            className="w-full py-3 bg-[#111111] hover:bg-[#1A1A1A] border border-[#222222] text-zinc-300 font-semibold text-xs tracking-wide uppercase rounded cursor-pointer"
          >
            Leverage Another Position
          </button>
        </div>
      )}
    </div>
  );
}
