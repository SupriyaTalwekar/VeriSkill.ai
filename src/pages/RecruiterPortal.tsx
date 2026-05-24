import React, { useState } from 'react';
import { useApp, Candidate } from '../components/ThemeContext';
import { 
  Search, 
  Filter, 
  ShieldAlert, 
  CheckCircle2, 
  Star,
  Users,
  Compass,
  ArrowRightLeft,
  Radar
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const RecruiterPortal: React.FC = () => {
  const { candidates } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filteredCandidates = candidates.filter(cand => {
    const matchesSearch = cand.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cand.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || cand.role.includes(roleFilter);
    return matchesSearch && matchesRole;
  });

  const toggleShortlist = (id: string) => {
    setShortlistedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      }
      if (prev.length >= 2) {
        // Keep max 2 candidates for comparison
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const getCompareCandidates = () => {
    return candidates.filter(c => compareIds.includes(c.id));
  };

  const compareList = getCompareCandidates();

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-lg font-display font-extrabold text-white flex items-center">
          Recruiter Verification Hub <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">SECURE SHELL</span>
        </h2>
        <p className="text-[10px] text-slate-400">Search and audit developer credibility profiles. Flag resumes showing MetaMask identity inconsistencies or unverified credentials.</p>
      </div>

      {/* FILTER SEARCH HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 p-4 rounded-2xl border border-white/5">
        <div className="flex-1 flex items-center space-x-2.5 bg-slate-950/80 px-3.5 py-2.5 rounded-xl border border-white/5">
          <Search size={14} className="text-slate-500" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search candidates by name, tech stack keywords..." 
            className="bg-transparent border-none text-xs w-full text-slate-300 focus:outline-none placeholder-slate-600" 
          />
        </div>

        <div className="flex items-center space-x-2.5">
          <Filter size={14} className="text-slate-400" />
          <select 
            value={roleFilter} 
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-950 border border-white/5 text-xs text-slate-300 rounded-xl px-3 py-2.5 focus:outline-none"
          >
            <option value="All">All Roles</option>
            <option value="Full Stack">Full Stack Engineers</option>
            <option value="AI/ML">AI/ML Specialists</option>
            <option value="Blockchain">Blockchain Developers</option>
            <option value="Frontend">Frontend Engineers</option>
          </select>
        </div>
      </div>

      {/* CANDIDATE LIST GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCandidates.map((cand) => {
          const isShortlisted = shortlistedIds.includes(cand.id);
          const isComparing = compareIds.includes(cand.id);
          const hasAlerts = cand.fraudAlerts.length > 0;

          return (
            <div 
              key={cand.id} 
              className={`p-6 rounded-2xl glass-panel border shadow-glass flex flex-col justify-between transition-all duration-300 ${
                hasAlerts ? 'border-rose-500/20 bg-rose-500/5' : 'border-white/5 hover:border-indigo-500/20'
              }`}
            >
              
              {/* Profile Card Header */}
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <img src={cand.avatarUrl} alt={cand.name} className="w-12 h-12 rounded-full border-2 border-indigo-500/40" />
                  <div>
                    <h3 className="font-display font-extrabold text-sm text-white flex items-center">
                      {cand.name}
                      {cand.id === 'cand-user' && <span className="text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 px-1.5 py-0.5 rounded ml-1.5">YOU</span>}
                    </h3>
                    <span className="text-[10px] text-slate-400 block mt-1">{cand.role}</span>
                  </div>
                </div>
                
                {/* Score rating badges */}
                <div className="text-right">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    cand.trustScore >= 80 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : cand.trustScore >= 70
                      ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    {cand.trustScore}% Trust
                  </span>
                  <span className="text-[9px] text-slate-500 block mt-1">{cand.verifiedCertsCount} Verified Certs</span>
                </div>
              </div>

              {/* Skill matrix gauges heatmap */}
              <div className="my-4 pt-3.5 border-t border-white/5 space-y-2">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Competency Indices</span>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(cand.skills).slice(0, 3).map(([skill, val]) => (
                    <div key={skill} className="bg-slate-950/60 p-2 rounded-xl text-center border border-white/5">
                      <span className="text-[9px] text-slate-400 block truncate">{skill}</span>
                      <span className="text-xs font-bold text-white mt-0.5 block">{val}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fraud audit messages list */}
              {hasAlerts && (
                <div className="mb-4 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 space-y-1.5">
                  <span className="text-[9px] font-bold text-rose-400 uppercase tracking-widest flex items-center">
                    <ShieldAlert size={12} className="mr-1" /> Credential Fraud Alert
                  </span>
                  <ul className="list-disc ml-4 text-[9px] text-rose-300 space-y-1">
                    {cand.fraudAlerts.map((alert, idx) => (
                      <li key={idx}>{alert}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions row */}
              <div className="flex justify-between items-center text-[10px] border-t border-white/5 pt-4">
                <div className="flex space-x-2">
                  <button 
                    onClick={() => toggleCompare(cand.id)}
                    className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border transition-all ${
                      isComparing 
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <ArrowRightLeft size={10} />
                    <span>{isComparing ? 'Comparing' : 'Compare'}</span>
                  </button>

                  <button 
                    onClick={() => toggleShortlist(cand.id)}
                    className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border transition-all ${
                      isShortlisted 
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Star size={10} fill={isShortlisted ? '#34D399' : 'transparent'} />
                    <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
                  </button>
                </div>

                <div className="text-slate-500">
                  <span>ATS Match: <span className="text-white font-semibold">{cand.resumeScore}%</span></span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* COMPARISON DRAWER IF CANDIDATES SELECTED */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="p-5 rounded-2xl glass-panel shadow-glass border-indigo-500/20 bg-indigo-950/20"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-bold text-xs text-white flex items-center">
                <ArrowRightLeft size={14} className="text-indigo-400 mr-1.5 animate-pulse" /> Profile Side-by-Side Comparison
              </h3>
              <button onClick={() => setCompareIds([])} className="text-[10px] text-slate-500 hover:underline">Clear comparison</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {compareList.map((cand) => (
                <div key={cand.id} className="p-4 rounded-xl bg-slate-900/50 border border-white/5 space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <img src={cand.avatarUrl} alt={cand.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <h4 className="font-bold text-white">{cand.name}</h4>
                      <span className="text-[9px] text-slate-400 block">{cand.role}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] border-t border-white/5 pt-2">
                    <div>
                      <span className="text-slate-500 block">Trust Rating</span>
                      <span className="text-indigo-400 font-bold">{cand.trustScore}%</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">ATS Score</span>
                      <span className="text-white font-bold">{cand.resumeScore}%</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">GitHub Sync</span>
                      <span className="text-emerald-400 font-bold">{cand.githubMatch}%</span>
                    </div>
                  </div>

                  {/* Skills ratings comparison values */}
                  <div className="space-y-1 text-[9px] text-slate-400">
                    <span className="font-bold text-slate-500 uppercase tracking-widest block">Main Tech Scores</span>
                    <div className="flex justify-between">
                      <span>React/Next.js:</span>
                      <span className="text-white font-semibold">{cand.skills['React/Next.js'] || cand.skills['React'] || 0}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Solidity Contracts:</span>
                      <span className="text-white font-semibold">{cand.skills['Solidity'] || 0}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
