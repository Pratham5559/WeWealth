import React, { useState } from 'react';
import { 
  Building2, 
  Upload, 
  FileCheck, 
  Users, 
  Coins, 
  CheckCircle, 
  ArrowRight, 
  Bell, 
  Check, 
  Info,
  Calendar
} from 'lucide-react';

export default function DeveloperPortal() {
  const [activeTab, setActiveTab] = useState<'PROJECT_LIST' | 'UPLOAD_PROJECT' | 'UPDATES'>('PROJECT_LIST');
  
  // Local project list state
  const [projects, setProjects] = useState([
    {
      id: 'p-1',
      name: 'Pune Grade A IT Park',
      sector: 'Commercial Office',
      size: 120, // Cr
      raised: 102.50, // Cr
      interestCount: 142,
      progress: 85.4,
      status: 'FUNDING_ACTIVE'
    },
    {
      id: 'p-2',
      name: 'Mumbai Retail Plaza',
      sector: 'Retail Commerce',
      size: 180,
      raised: 180.00,
      interestCount: 385,
      progress: 100,
      status: 'FULLY_FUNDED'
    }
  ]);

  // Form states
  const [projName, setProjName] = useState('');
  const [projSector, setProjSector] = useState('Commercial IT Park');
  const [projCity, setProjCity] = useState('Bangalore');
  const [projSize, setProjSize] = useState<number>(100);
  const [projYield, setProjYield] = useState<number>(9.5);
  const [description, setDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Announcement state
  const [updates, setUpdates] = useState([
    {
      id: 'up-1',
      project: 'Pune Grade A IT Park',
      date: '2026-07-10',
      title: 'Occupancy Hits 100% with Capgemini Lease Expansion',
      body: 'Capgemini has fully signed for an additional 15,000 Sq.Ft., ensuring 100% tenant occupancy and solidifying Q3 distribution forecasts.'
    },
    {
      id: 'up-2',
      project: 'Mumbai Retail Plaza',
      date: '2026-06-25',
      title: 'Monthly Rent Ledger Dispatched to Custody Trustee',
      body: 'All retail base rents plus revenue shares for the Zara anchor floor have been audited and routed into our registered ICICI Escrow Account.'
    }
  ]);

  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annProject, setAnnProject] = useState('Pune Grade A IT Park');

  const handleFileUploadSim = () => {
    const mockDocNames = [
      'RERA_CERTIFICATE_SIGNED.pdf',
      'FORENSIC_TITLE_DEED_KHAITAN.pdf',
      'MUNICIPAL_BPMC_APPROVAL.pdf',
      'APF_SBI_APPROVAL_CODE.pdf'
    ];
    const chosen = mockDocNames[uploadedFiles.length % mockDocNames.length];
    setUploadedFiles(prev => [...prev, chosen]);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName) return;

    const newProj = {
      id: 'p-' + Math.floor(Math.random() * 1000),
      name: projName,
      sector: projSector,
      size: projSize,
      raised: 0,
      interestCount: 0,
      progress: 0,
      status: 'UNDER_REVIEW'
    };

    setProjects(prev => [newProj, ...prev]);
    setShowSuccess(true);
    
    // reset form
    setProjName('');
    setDescription('');
    setUploadedFiles([]);

    setTimeout(() => {
      setShowSuccess(false);
      setActiveTab('PROJECT_LIST');
    }, 2500);
  };

  const handlePostUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annBody) return;

    const newUp = {
      id: 'up-' + Math.floor(Math.random() * 1000),
      project: annProject,
      date: new Date().toISOString().split('T')[0],
      title: annTitle,
      body: annBody
    };

    setUpdates(prev => [newUp, ...prev]);
    setAnnTitle('');
    setAnnBody('');
    alert("Announcement successfully dispatched to active co-investors under trustee review.");
  };

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString('en-IN')} Cr`;
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8 bg-[#050505] text-white">
      {/* Header */}
      <div className="border-b border-[#1A1A1A] pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">Sponsor Desk</div>
          <h1 className="text-2xl md:text-3xl font-display font-medium mt-1">Developer Portal</h1>
          <p className="text-zinc-500 text-xs">Manage listed properties, submit new portfolios, upload title reports, and post compliance audits to co-investors.</p>
        </div>

        {/* Local portal tabs */}
        <div className="flex gap-1.5 p-1 bg-[#0A0A0A] border border-[#1A1A1A] rounded font-mono text-xs">
          <button
            onClick={() => setActiveTab('PROJECT_LIST')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'PROJECT_LIST' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            My Projects
          </button>
          <button
            onClick={() => setActiveTab('UPLOAD_PROJECT')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'UPLOAD_PROJECT' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Onboard Project
          </button>
          <button
            onClick={() => setActiveTab('UPDATES')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${activeTab === 'UPDATES' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Investor Updates
          </button>
        </div>
      </div>

      {/* TAB 1: PROJECT LIST */}
      {activeTab === 'PROJECT_LIST' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div key={p.id} className="p-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-white font-semibold text-base">{p.name}</h3>
                    <p className="text-zinc-500 font-mono text-[10px] mt-0.5">{p.sector} • ID: {p.id.toUpperCase()}</p>
                  </div>
                  <span className={`px-2 py-0.5 font-mono text-[9px] font-bold rounded ${
                    p.status === 'FULLY_FUNDED' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : (p.status === 'FUNDING_ACTIVE' ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20' : 'bg-[#111111] text-zinc-400 border border-[#222222]')
                  }`}>
                    {p.status}
                  </span>
                </div>

                {/* Raised Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-500">Capital Raised Progress:</span>
                    <span className="text-white font-bold">{p.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#050505] border border-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B5962F]" style={{ width: `${p.progress}%` }} />
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-zinc-400 pt-1">
                    <span>Target Size: {formatCurrency(p.size)}</span>
                    <span className="text-emerald-400">Secured: {formatCurrency(p.raised)}</span>
                  </div>
                </div>

                {/* Bottom counts */}
                <div className="grid grid-cols-2 gap-4 border-t border-[#1A1A1A] pt-4 font-mono text-[11px]">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Users className="w-4 h-4 text-[#D4AF37]" />
                    <span>Interest: <strong className="text-white">{p.interestCount} HNIs</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Coins className="w-4 h-4 text-[#D4AF37]" />
                    <span>Lien Custodian: <strong className="text-white">Active</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: UPLOAD/ONBOARD PROJECT FORM */}
      {activeTab === 'UPLOAD_PROJECT' && (
        <div className="max-w-2xl mx-auto bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-6">
          <div className="pb-3 border-b border-[#1A1A1A]">
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
              Asset Onboarding Form
            </h3>
            <p className="text-zinc-500 text-[11px] font-light">Supply property details and attach forensic files to trigger our Audit Diligence review desk.</p>
          </div>

          {showSuccess ? (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center rounded space-y-3">
              <CheckCircle className="w-10 h-10 mx-auto" />
              <h4 className="font-semibold text-base">Project Submitted for Verification!</h4>
              <p className="text-xs text-zinc-400 font-light max-w-sm mx-auto leading-relaxed">
                WeWealth Audit Desk has initiated legacy title record forensic review. You will be notified of APF status reports at your developer dashboard.
              </p>
            </div>
          ) : (
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Project Name */}
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] text-zinc-500 font-mono uppercase block">Project Name</label>
                  <input
                    type="text"
                    required
                    value={projName}
                    onChange={(e) => setProjName(e.target.value)}
                    placeholder="e.g. Prestige Tech Park Expansion"
                    className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs px-3 py-2.5 text-white rounded focus:outline-none"
                  />
                </div>

                {/* Sector */}
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-mono uppercase block">Asset Sector</label>
                  <select
                    value={projSector}
                    onChange={(e) => setProjSector(e.target.value)}
                    className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-2.5 focus:outline-none focus:border-[#D4AF37]/50"
                  >
                    <option value="Commercial Office">Commercial Office</option>
                    <option value="Logistics & Warehousing">Logistics & Warehousing</option>
                    <option value="Retail Plaza">Retail Plaza</option>
                    <option value="Power Transmission">Power Transmission</option>
                  </select>
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-mono uppercase block">City Location</label>
                  <select
                    value={projCity}
                    onChange={(e) => setProjCity(e.target.value)}
                    className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-2.5 focus:outline-none focus:border-[#D4AF37]/50"
                  >
                    <option value="Bangalore">Bangalore</option>
                    <option value="Pune">Pune</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                </div>

                {/* Size */}
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-mono uppercase block">Target Size (Cr INR)</label>
                  <input
                    type="number"
                    value={projSize || ''}
                    onChange={(e) => setProjSize(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs px-3 py-2.5 text-white rounded focus:outline-none"
                  />
                </div>

                {/* Yield */}
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-mono uppercase block">Target Annual Yield (%)</label>
                  <input
                    type="number"
                    step="0.05"
                    value={projYield || ''}
                    onChange={(e) => setProjYield(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs px-3 py-2.5 text-white rounded focus:outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-mono uppercase block">Property Overview & Covenants</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe tenant profile, lock-in terms, and structural details..."
                  className="w-full bg-[#050505] border border-[#1A1A1A] text-xs px-3 py-2 text-white rounded focus:outline-none focus:border-[#D4AF37]/50"
                />
              </div>

              {/* Document attachment */}
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-mono uppercase block">Attach Compliance Files (Drag & Drop Mock)</label>
                
                <div className="border border-dashed border-[#1A1A1A] hover:border-[#D4AF37]/40 p-5 rounded text-center bg-black/40 space-y-3">
                  <Upload className="w-8 h-8 text-zinc-500 mx-auto" />
                  <p className="text-[10px] text-zinc-400 font-sans">Submit land clearance deeds, RERA certs, or banking APF codes.</p>
                  <button
                    type="button"
                    onClick={handleFileUploadSim}
                    className="px-3.5 py-1.5 bg-[#111111] border border-[#222222] hover:border-[#333333] text-[10px] font-mono rounded cursor-pointer text-white"
                  >
                    Upload File
                  </button>
                </div>

                {/* File list */}
                {uploadedFiles.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    {uploadedFiles.map((f, i) => (
                      <div key={i} className="p-2 bg-[#050505] border border-[#1A1A1A] text-[10px] font-mono text-zinc-400 rounded flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                          {f}
                        </span>
                        <span className="text-[9px] text-emerald-400 font-bold uppercase">SIGNED</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-xs tracking-wide uppercase rounded flex items-center justify-center gap-1 cursor-pointer transition-all"
              >
                <span>Onboard SPV Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB 3: INVESTOR UPDATES */}
      {activeTab === 'UPDATES' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Post Update Form */}
          <div className="md:col-span-5 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-4">
            <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-2 border-b border-[#1A1A1A]">
              Post Compliance Update
            </h3>

            <form onSubmit={handlePostUpdate} className="space-y-4 font-sans text-xs">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-mono uppercase block">Select Project</label>
                <select
                  value={annProject}
                  onChange={(e) => setAnnProject(e.target.value)}
                  className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-2 focus:outline-none focus:border-[#D4AF37]/50"
                >
                  <option value="Pune Grade A IT Park">Pune Grade A IT Park</option>
                  <option value="Mumbai Retail Plaza">Mumbai Retail Plaza</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-mono uppercase block">Announcement Title</label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Q3 Lease Yield Disbursed"
                  className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs px-3 py-2 text-white rounded focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-mono uppercase block">Announcement Body</label>
                <textarea
                  required
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                  rows={4}
                  placeholder="Enter detailed update details for subscribing HNIs..."
                  className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs px-3 py-2 text-white rounded focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#B5962F] hover:from-[#FFE082] hover:to-[#B5962F] text-black font-semibold text-xs tracking-wide uppercase rounded cursor-pointer transition-all"
              >
                Post Update
              </button>
            </form>
          </div>

          {/* Historic updates list */}
          <div className="md:col-span-7 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-4">
            <h3 className="text-xs font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-2 border-b border-[#1A1A1A]">
              Active Updates Dispatched
            </h3>

            <div className="space-y-4">
              {updates.map((up) => (
                <div key={up.id} className="p-4 bg-black/40 border border-[#1A1A1A] rounded space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-zinc-500">
                    <span className="text-[#D4AF37] font-bold uppercase">{up.project}</span>
                    <span>{up.date}</span>
                  </div>
                  <h4 className="text-white font-semibold text-sm">{up.title}</h4>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">{up.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
