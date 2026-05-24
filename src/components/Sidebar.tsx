import React from 'react';
import { useApp, TabType } from './ThemeContext';
import { 
  Compass, 
  LayoutDashboard, 
  MessageSquareCode, 
  FileSearch, 
  GraduationCap, 
  Milestone, 
  ShieldCheck, 
  Briefcase, 
  Globe,
  Wallet,
  Menu,
  X,
  ShieldAlert,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, trustScore } = useApp();
  const [isOpen, setIsOpen] = React.useState(true);

  const menuItems = [
    { id: 'landing', label: 'Welcome Portal', icon: Compass },
    { id: 'dashboard', label: 'Console Dashboard', icon: LayoutDashboard },
    { id: 'mentor', label: 'AI Career Mentor', icon: MessageSquareCode },
    { id: 'resume', label: 'AI Resume Analyzer', icon: FileSearch },
    { id: 'skills', label: 'Skill Assessment', icon: GraduationCap },
    { id: 'roadmap', label: 'Learning Roadmap', icon: Milestone },
    { id: 'cert-verify', label: 'Cred Verify Portal', icon: ShieldCheck },
    { id: 'recruiter', label: 'Recruiter Hub', icon: Briefcase },
    { id: 'explorer', label: 'SkillChain Explorer', icon: Globe },
  ] as const;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-200 backdrop-blur-md"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar shell */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -260, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -260, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 z-40 w-64 glass-panel border-r border-white/5 flex flex-col justify-between py-6 px-4"
          >
            <div>
              {/* Brand Header */}
              <div className="flex items-center space-x-3 px-2 mb-8 mt-2">
                <div className="relative p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-glow-purple flex items-center justify-center">
                  <Cpu size={22} className="animate-pulse" />
                  <div className="absolute inset-0 rounded-xl bg-white/20 blur opacity-40 animate-pulse-slow"></div>
                </div>
                <div>
                  <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center">
                    VeriSkill<span className="text-indigo-400 ml-0.5">AI</span>
                  </span>
                  <div className="text-[10px] text-indigo-300 font-semibold tracking-widest uppercase">Decentralized</div>
                </div>
              </div>

              {/* Navigation Menu */}
              <nav className="space-y-1.5">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id as TabType);
                        if (window.innerWidth < 1024) setIsOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-500/20 to-violet-500/10 text-indigo-200 border-l-2 border-indigo-500 shadow-glass-inset'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border-l-2 border-transparent'
                      }`}
                    >
                      <Icon size={18} className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                      <span>{item.label}</span>
                      {isActive && (
                        <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-glow-purple"></div>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Wallet Status & Trust Info */}
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex flex-col space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">AI Trust Index</span>
                  <span className="text-emerald-400 font-bold">{trustScore}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${trustScore}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span className="flex items-center"><ShieldAlert size={10} className="mr-1 text-slate-400" /> SECURE MODE</span>
                  <span>v1.0.0</span>
                </div>
              </div>

              {/* Wallet connection banner mock */}
              <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                <Wallet size={16} />
                <div className="text-xs truncate">
                  <span className="font-semibold block text-[10px] text-indigo-400 uppercase tracking-wider">Metamask Active</span>
                  <span className="font-mono text-[11px]">0x6c4c...1853</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
