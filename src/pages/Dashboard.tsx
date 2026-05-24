import React from 'react';
import { useApp, TabType } from '../components/ThemeContext';
import { 
  Award, 
  ShieldCheck, 
  Milestone, 
  ExternalLink, 
  Zap, 
  CheckCircle2, 
  Lock,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import { motion } from 'framer-motion';

export const Dashboard: React.FC = () => {
  const { trustScore, skills, certificates, setActiveTab } = useApp();

  const verifiedSkillsCount = skills.filter(s => s.verified).length;

  // Formatting skills data for Radar Chart
  const radarData = skills.map(s => ({
    subject: s.name,
    A: s.level,
    fullMark: 100,
  }));

  // Simple statistics chart data
  const statChartData = [
    { name: 'ATS Resume', score: 84 },
    { name: 'Mentor AI', score: 78 },
    { name: 'Tests Score', score: 82 },
    { name: 'Trust Rating', score: trustScore },
  ];

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Dynamic Jumbotron Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-display font-extrabold text-white flex items-center">
            Welcome Back, Alex <span className="inline-block animate-bounce ml-1.5">👋</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Here is your verified cryptoproof standing and skills analyzer feed.</p>
        </div>
        <div className="flex space-x-2.5">
          <button 
            onClick={() => setActiveTab('skills')}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-glow-purple transition-all"
          >
            <Zap size={14} className="animate-pulse" />
            <span>Verify New Skill</span>
          </button>
        </div>
      </div>

      {/* METRIC CARD GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Trust Score */}
        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group shadow-glass">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-indigo-400 group-hover:scale-110 transition-transform">
            <ShieldCheck size={70} />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">AI Trust Rating</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-display font-extrabold text-white">{trustScore}%</span>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center"><TrendingUp size={10} className="mr-0.5" /> +4.2%</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Backed by 2 registered smart contracts logs.</p>
        </div>

        {/* Verified Skills */}
        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group shadow-glass">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-emerald-400 group-hover:scale-110 transition-transform">
            <Award size={70} />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">On-Chain Verified Skills</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-display font-extrabold text-white">{verifiedSkillsCount}</span>
            <span className="text-xs text-slate-400">/ {skills.length} total</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Verifications stored in Polygon registry hashes.</p>
        </div>

        {/* Certificates registered */}
        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group shadow-glass">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-purple-400 group-hover:scale-110 transition-transform">
            <Lock size={70} />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Immutable Certificates</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-display font-extrabold text-white">{certificates.length}</span>
            <span className="text-[10px] text-indigo-400 font-bold block">100% VALIDATED</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Zero-knowledge proof checks passed.</p>
        </div>

        {/* Active roadmaps */}
        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group shadow-glass">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-400 group-hover:scale-110 transition-transform">
            <Milestone size={70} />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Roadmap Achievements</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-display font-extrabold text-white">45%</span>
            <span className="text-[10px] text-amber-400 font-bold block">IN PROGRESS</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Milestone: Full Stack DevOps setup.</p>
        </div>

      </div>

      {/* CHART LAYOUT SECTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Skill Radar analysis (left 7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl glass-panel shadow-glass flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-white">Competency Matrix</h3>
            <p className="text-[11px] text-slate-400">VeriSkill AI dynamic skill index mapping.</p>
          </div>
          
          <div className="h-64 my-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={9} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.1)" fontSize={8} />
                <Radar 
                  name="Alex Rivera" 
                  dataKey="A" 
                  stroke="#6366F1" 
                  fill="#6366F1" 
                  fillOpacity={0.25} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-[10px] border-t border-white/5 pt-3">
            <div>
              <span className="block text-slate-500">Core Strength</span>
              <span className="text-indigo-400 font-bold">React/Next.js (85%)</span>
            </div>
            <div>
              <span className="block text-slate-500">Primary Gap</span>
              <span className="text-amber-400 font-bold">Smart Contracts (40%)</span>
            </div>
            <div>
              <span className="block text-slate-500">Target Focus</span>
              <span className="text-emerald-400 font-bold">Node.js Verification</span>
            </div>
          </div>
        </div>

        {/* ATS & Quiz Performance Metrics (right 5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl glass-panel shadow-glass flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-white">AI Index Metrics</h3>
            <p className="text-[11px] text-slate-400">Comparing ATS, chatbot, test scores.</p>
          </div>

          <div className="h-56 my-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statChartData}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={8} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#161F30', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} 
                  labelStyle={{ color: '#fff', fontSize: '10px' }}
                  itemStyle={{ color: '#818cf8', fontSize: '10px' }}
                />
                <Bar dataKey="score" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <button 
            onClick={() => setActiveTab('resume')}
            className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-xs font-semibold hover:bg-white/5 transition-all"
          >
            <span>Analyze Resume ATS</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>

      {/* BLOCKCHAIN CERTIFICATE LIST GRID */}
      <div className="p-6 rounded-2xl glass-panel shadow-glass">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-display font-bold text-base text-white">Recent SkillChain Certifications</h3>
            <p className="text-[11px] text-slate-400">Verifiably secured certificates linked to transaction block logs.</p>
          </div>
          <button 
            onClick={() => setActiveTab('cert-verify')}
            className="text-xs text-indigo-400 hover:underline flex items-center space-x-1"
          >
            <span>Verification Desk</span>
            <ExternalLink size={12} />
          </button>
        </div>

        <div className="space-y-3">
          {certificates.map((cert) => (
            <div 
              key={cert.id} 
              className="p-4 rounded-xl bg-slate-900/40 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0 hover:border-indigo-500/20 transition-all duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">{cert.name}</h4>
                  <span className="text-[10px] text-slate-400 mt-1 block">Issuer: <span className="text-slate-300">{cert.issuer}</span> • {cert.issueDate}</span>
                </div>
              </div>
              
              <div className="flex flex-col md:items-end text-[10px]">
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded">Tx: {cert.txHash.slice(0, 8)}...{cert.txHash.slice(-8)}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/25">Block #{cert.blockNumber}</span>
                </div>
                <span className="text-slate-400 mt-1.5 font-mono text-[9px] truncate max-w-xs">Hash: {cert.hash}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
