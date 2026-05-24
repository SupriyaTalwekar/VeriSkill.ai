import React from 'react';
import { useApp } from '../components/ThemeContext';
import { 
  Globe, 
  Database, 
  Activity, 
  Cpu, 
  Clock, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Explorer: React.FC = () => {
  const { explorerBlocks } = useApp();

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-lg font-display font-extrabold text-white flex items-center">
          SkillChain Ledger Explorer <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">PUBLIC MONITOR</span>
        </h2>
        <p className="text-[10px] text-slate-400">Trace transaction logs, block hashes, gas rates, and mining nodes validating certificates in real-time.</p>
      </div>

      {/* QUICK NETWORK STATS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Network status */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5 flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Activity size={16} className="animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Network Status</span>
            <span className="text-xs font-bold text-white mt-0.5 block flex items-center">
              ACTIVE <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full ml-1.5 animate-ping"></span>
            </span>
          </div>
        </div>

        {/* Mined block height */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5 flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <Database size={16} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Block Height</span>
            <span className="text-xs font-bold text-white mt-0.5 block">#{explorerBlocks[0]?.number || 0}</span>
          </div>
        </div>

        {/* Avg gas rate */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5 flex items-center space-x-3">
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg">
            <Cpu size={16} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Avg Gas Rate</span>
            <span className="text-xs font-bold text-white mt-0.5 block">32.4 Gwei</span>
          </div>
        </div>

        {/* Verified signers count */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5 flex items-center space-x-3">
          <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg">
            <ShieldCheck size={16} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Validators Count</span>
            <span className="text-xs font-bold text-white mt-0.5 block">14 active pools</span>
          </div>
        </div>

      </div>

      {/* BLOCKS HEIGHT LIST */}
      <div className="p-6 rounded-2xl glass-panel shadow-glass">
        <div className="mb-4">
          <h3 className="font-display font-bold text-sm text-white">Recent Mined Blocks</h3>
          <p className="text-[10px] text-slate-400">Validator logs hashing developer credentials onto the block ledger.</p>
        </div>

        <div className="space-y-4">
          {explorerBlocks.map((block, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-xl bg-slate-950/40 border border-white/5 hover:border-indigo-500/20 transition-all duration-150 space-y-3"
            >
              
              {/* Block number header row */}
              <div className="flex justify-between items-start md:items-center text-xs flex-col md:flex-row gap-2">
                <div className="flex items-center space-x-2.5">
                  <span className="font-bold text-indigo-400">Block #{block.number}</span>
                  <span className="text-[9px] text-slate-500 font-mono flex items-center"><Clock size={10} className="mr-1" /> {block.timestamp}</span>
                </div>
                <div className="flex space-x-2.5 text-[10px]">
                  <span className="text-slate-400">Miner: <span className="text-slate-300 font-semibold">{block.miner}</span></span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">Txns: <span className="text-indigo-300 font-bold">{block.transactions} txn</span></span>
                </div>
              </div>

              {/* Block detail hash values */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 border-t border-white/5 pt-3 text-[10px] font-mono">
                <div>
                  <span className="text-slate-500 block">Block Hash</span>
                  <span className="text-slate-300 truncate block mt-0.5">{block.hash}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Gas Consumption</span>
                  <span className="text-slate-300 block mt-0.5">{block.gasUsed}</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
