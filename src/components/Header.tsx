import React, { useState } from 'react';
import { useApp } from './ThemeContext';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ShieldCheck, 
  Award,
  CircleDot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const { isDarkMode, setIsDarkMode, trustScore } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, text: 'New Smart Contract block mined (#14781932).', type: 'system', date: 'Just now' },
    { id: 2, text: 'Your React/Next.js skill was verified on-chain.', type: 'verify', date: '3 hours ago' },
    { id: 3, text: 'Recruiter Microsoft Corp. queried your Trust Score.', type: 'recruiter', date: '1 day ago' },
  ]);

  return (
    <header className="h-16 border-b border-white/5 bg-[#0B0F19]/50 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between">
      {/* Search Input bar */}
      <div className="hidden md:flex items-center space-x-2 bg-slate-900/50 border border-white/5 rounded-xl px-3.5 py-1.5 w-80">
        <Search size={16} className="text-slate-400" />
        <input 
          type="text" 
          placeholder="Search skills, certs, tx hashes..." 
          className="bg-transparent border-none text-xs w-full text-slate-300 focus:outline-none placeholder-slate-500" 
        />
      </div>
      <div className="md:hidden"></div> {/* Spacer for mobile */}

      {/* Action items */}
      <div className="flex items-center space-x-4">
        {/* Verification Status Pill */}
        <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold">
          <ShieldCheck size={14} />
          <span>VeriSafe Connected</span>
        </div>

        {/* Theme Switcher */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-xl bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          title="Toggle Light/Dark Theme"
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications Icon dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors relative"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 shadow-glow-purple"></span>
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                {/* Backdrop Clicker */}
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-3 w-80 glass-panel border border-white/10 rounded-2xl p-4 shadow-glass z-50"
                >
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                    <h3 className="font-display font-semibold text-sm text-white flex items-center">
                      <CircleDot size={14} className="text-indigo-400 mr-1.5 animate-pulse" /> Notification Feed
                    </h3>
                    <button className="text-[10px] text-indigo-400 hover:underline">Mark all read</button>
                  </div>
                  
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                        <p className="text-xs text-slate-300 leading-relaxed">{notif.text}</p>
                        <span className="text-[9px] text-slate-500 block mt-1.5">{notif.date}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User profile dropdown snippet */}
        <div className="flex items-center space-x-2.5 pl-2 border-l border-white/10">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
              alt="Avatar" 
              className="w-8 h-8 rounded-full border border-indigo-500/50 shadow-glow-purple"
            />
            <div className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-[#0B0F19]">
              <Award size={10} className="text-amber-400" />
            </div>
          </div>
          <div className="hidden lg:block text-left">
            <span className="text-xs font-semibold text-white block">Alex Rivera</span>
            <span className="text-[9px] text-slate-400 block tracking-tight">Full Stack Developer</span>
          </div>
        </div>
      </div>
    </header>
  );
};
