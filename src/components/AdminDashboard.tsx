import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  Building2, 
  Check, 
  X, 
  Activity, 
  Database,
  BarChart,
  UserCheck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'KYC_QUE' | 'ASSET_APPROVALS' | 'ANALYTICS' | 'AUDIT_LOGS'>('KYC_QUE');

  // Seed user lists
  const [pendingKyc, setPendingKyc] = useState([
    { id: 'usr-101', name: 'Vikram Malhotra', email: 'vikram@malhotrafamily.com', category: 'Family Office', pan: 'BPMV1049A', worth: '₹50 Cr+' },
    { id: 'usr-102', name: 'Ananya Sharma', email: 'ananya.s@techventures.co', category: 'HNI', pan: 'AKSM4021F', worth: '₹12 Cr' },
    { id: 'usr-103', name: 'Kabir Singhal', email: 'kabir@singhalcapital.com', category: 'NRI', pan: 'SNGK9024B', worth: '₹22 Cr' }
  ]);

  // Seed developer asset approval queue
  const [assetApprovals, setAssetApprovals] = useState([
    { id: 'app-901', name: 'Lodha Business Tower Phase 3', developer: 'Lodha Group', sector: 'Commercial Office', size: 140, yieldRate: 9.15 },
    { id: 'app-902', name: 'IndoSpace Chakan Cold Terminal', developer: 'IndoSpace Logistics', sector: 'Logistics', size: 85, yieldRate: 10.10 }
  ]);

  // Action logs
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-01', time: '14:15:22', action: 'KYC_VERIFY', user: 'SYSTEM', details: 'KYC PAN check passed for user badgujarpratham5559@gmail.com' },
    { id: 'log-02', time: '13:50:12', action: 'LIEN_CREATE', user: 'TRUSTEE_API', details: 'Lien created over 1000 EMBASSY.REIT units' },
    { id: 'log-03', time: '11:02:45', action: 'REIT_PAYOUT', user: 'DIST_CRON', details: 'Distribution dispatch of ₹23,500 completed for Hinjet SPV' },
    { id: 'log-04', time: '09:30:00', action: 'ADMIN_LOGIN', user: 'ADMIN_DEMO', details: 'Secure admin workspace unlocked with OTP 723-912' }
  ]);

  const handleApproveKyc = (userId: string, userName: string) => {
    setPendingKyc(prev => prev.filter(u => u.id !== userId));
    
    // Add audit log
    const newLog = {
      id: 'log-' + Math.floor(Math.random() * 100),
      time: new Date().toLocaleTimeString('en-GB'),
      action: 'KYC_APPROVE',
      user: 'ADMIN_DEMO',
      details: `KYC cleared and investor profile activated for ${userName}`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    alert(`KYC approved for ${userName}. Welcome kit dispatched.`);
  };

  const handleApproveAsset = (assetId: string, assetName: string) => {
    setAssetApprovals(prev => prev.filter(a => a.id !== assetId));
    
    const newLog = {
      id: 'log-' + Math.floor(Math.random() * 100),
      time: new Date().toLocaleTimeString('en-GB'),
      action: 'SPV_APPROVE',
      user: 'ADMIN_DEMO',
      details: `Asset approved and listed on public board: ${assetName}`
    };
    setAuditLogs(prev => [newLog, ...prev]);
    alert(`Asset successfully authorized and published to discover registry: ${assetName}`);
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8 bg-[#050505] text-white">
      {/* Header */}
      <div className="border-b border-[#1A1A1A] pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">Platform Authority</div>
          <h1 className="text-2xl md:text-3xl font-display font-medium mt-1">Admin Operations Desk</h1>
          <p className="text-zinc-500 text-xs">Verify investor credentials, approve developer assets, study total AUM metrics, and audit system-wide event logs.</p>
        </div>

        {/* Local Admin Tabs */}
        <div className="flex gap-1.5 p-1 bg-[#0A0A0A] border border-[#1A1A1A] rounded font-mono text-xs">
          <button
            onClick={() => setActiveTab('KYC_QUE')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'KYC_QUE' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            KYC Queue ({pendingKyc.length})
          </button>
          <button
            onClick={() => setActiveTab('ASSET_APPROVALS')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'ASSET_APPROVALS' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400'}`}
          >
            Asset Approvals ({assetApprovals.length})
          </button>
          <button
            onClick={() => setActiveTab('ANALYTICS')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'ANALYTICS' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400'}`}
          >
            AUM Analytics
          </button>
          <button
            onClick={() => setActiveTab('AUDIT_LOGS')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'AUDIT_LOGS' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400'}`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {/* TAB 1: KYC QUEUE */}
      {activeTab === 'KYC_QUE' && (
        <div className="border border-[#1A1A1A] rounded overflow-hidden bg-[#0A0A0A]">
          <div className="p-5 border-b border-[#1A1A1A] flex justify-between items-center bg-[#050505]">
            <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400 tracking-wider">Pending Accreditation Reviews</h3>
            <span className="text-[10px] text-zinc-500 font-mono">SEBI KYC guidelines compliance checks</span>
          </div>

          {pendingKyc.length === 0 ? (
            <div className="text-center py-16 text-zinc-600 text-xs font-mono">
              KYC queue cleared. No outstanding accreditations pending review.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#1A1A1A] text-zinc-500 font-mono text-[10px] uppercase bg-[#050505]">
                    <th className="py-3 px-5">Investor Profile</th>
                    <th className="py-3 px-5">Category</th>
                    <th className="py-3 px-5">PAN Code</th>
                    <th className="py-3 px-5 text-right">Self-Declared Net Worth</th>
                    <th className="py-3 px-5 text-center">Decisions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A] font-mono text-zinc-300">
                  {pendingKyc.map((usr) => (
                    <tr key={usr.id} className="hover:bg-zinc-900/20">
                      <td className="py-4 px-5">
                        <div>
                          <span className="text-white font-sans text-sm block font-medium">{usr.name}</span>
                          <span className="text-[10px] text-zinc-500 block mt-0.5">{usr.email}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">{usr.category}</td>
                      <td className="py-4 px-5 uppercase">{usr.pan}</td>
                      <td className="py-4 px-5 text-right font-semibold text-emerald-400">{usr.worth}</td>
                      <td className="py-4 px-5">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleApproveKyc(usr.id, usr.name)}
                            className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/20 text-xs rounded transition-all cursor-pointer"
                          >
                            <Check className="w-4.5 h-4.5" />
                          </button>
                          <button
                            onClick={() => {
                              setPendingKyc(prev => prev.filter(u => u.id !== usr.id));
                              alert(`KYC declined for ${usr.name}. Form returned to applicant.`);
                            }}
                            className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-black border border-red-500/20 text-xs rounded transition-all cursor-pointer"
                          >
                            <X className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ASSET APPROVALS */}
      {activeTab === 'ASSET_APPROVALS' && (
        <div className="border border-[#1A1A1A] rounded overflow-hidden bg-[#0A0A0A]">
          <div className="p-5 border-b border-[#1A1A1A] flex justify-between items-center bg-[#050505]">
            <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400 tracking-wider">Developer Listings Pending Authorization</h3>
            <span className="text-[10px] text-zinc-500 font-mono">Forensic title clearances audit triggers</span>
          </div>

          {assetApprovals.length === 0 ? (
            <div className="text-center py-16 text-zinc-600 text-xs font-mono">
              Asset approvals queue is clear. All properties verified.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#1A1A1A] text-zinc-500 font-mono text-[10px] uppercase bg-[#050505]">
                    <th className="py-3 px-5">Property / Sponsor</th>
                    <th className="py-3 px-5">Sector</th>
                    <th className="py-3 px-5 text-right">Target Fund Size</th>
                    <th className="py-3 px-5 text-right">Target Yield</th>
                    <th className="py-3 px-5 text-center">Decisions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A] font-mono text-zinc-300">
                  {assetApprovals.map((asset) => (
                    <tr key={asset.id} className="hover:bg-zinc-900/20">
                      <td className="py-4 px-5">
                        <div>
                          <span className="text-white font-sans text-sm block font-medium">{asset.name}</span>
                          <span className="text-[10px] text-zinc-500 block mt-0.5">{asset.developer}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">{asset.sector}</td>
                      <td className="py-4 px-5 text-right font-semibold">₹{asset.size} Cr</td>
                      <td className="py-4 px-5 text-right font-semibold text-emerald-400">{asset.yieldRate.toFixed(2)}%</td>
                      <td className="py-4 px-5">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleApproveAsset(asset.id, asset.name)}
                            className="px-3 py-1.5 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold font-sans text-[11px] rounded transition-all cursor-pointer"
                          >
                            Approve & Publish
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ANALYTICS BOARD */}
      {activeTab === 'ANALYTICS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
            <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider">Cumulative Platform AUM</div>
            <div className="text-3xl font-mono font-bold mt-2 text-white">₹1,240 Cr+</div>
            <div className="text-xs text-zinc-600 mt-2 font-mono">12 SPVs total volume</div>
          </div>
          <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
            <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider">Registered Active HNIs</div>
            <div className="text-3xl font-mono font-bold mt-2 text-white">1,840+</div>
            <div className="text-xs text-zinc-600 mt-2 font-mono">82% Family Office band</div>
          </div>
          <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
            <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider">Average Platform Yield</div>
            <div className="text-3xl font-mono font-bold mt-2 text-emerald-400">9.42%</div>
            <div className="text-xs text-zinc-600 mt-2 font-mono">Contractual rent indexed</div>
          </div>
          <div className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded">
            <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider">Lien Leverage Booked</div>
            <div className="text-3xl font-mono font-bold mt-2 text-[#D4AF37]">₹82.40 Cr</div>
            <div className="text-xs text-zinc-600 mt-2 font-mono">0% Default rate logs</div>
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {activeTab === 'AUDIT_LOGS' && (
        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded p-6 space-y-4">
          <div className="pb-3 border-b border-[#1A1A1A] flex justify-between items-center">
            <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400 tracking-wider">Active Event Telemetry</h3>
            <span className="text-[10px] text-zinc-600 font-mono">DB POOL STATUS: BALANCED</span>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 bg-black/40 border border-[#1A1A1A] rounded flex flex-col md:flex-row justify-between gap-2 hover:border-zinc-800 transition-colors">
                <div className="flex items-start md:items-center gap-3">
                  <span className="text-zinc-600 text-[10px] shrink-0">{log.time}</span>
                  <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-[9px] font-bold rounded">
                    {log.action}
                  </span>
                  <span className="text-zinc-300 font-sans text-xs">{log.details}</span>
                </div>
                <div className="text-[10px] text-zinc-500 md:text-right">
                  OPERATOR: {log.user}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
