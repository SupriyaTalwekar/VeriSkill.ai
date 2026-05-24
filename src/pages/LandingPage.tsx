import React from 'react';
import { useApp } from '../components/ThemeContext';
import { 
  ArrowRight, 
  BrainCircuit, 
  ShieldCheck, 
  Award, 
  Users, 
  Sparkles,
  ChevronRight,
  ShieldAlert,
  Terminal,
  BadgeAlert
} from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage: React.FC = () => {
  const { setActiveTab } = useApp();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden cyber-grid text-slate-200">
      {/* Absolute floating gradient spots */}
      <div className="glow-spot bg-indigo-600 top-1/4 -left-36 animate-pulse-slow"></div>
      <div className="glow-spot bg-purple-600 bottom-10 -right-36 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 relative z-10">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-indigo-300 text-xs font-semibold mb-6 shadow-glow-purple"
          >
            <Sparkles size={14} className="animate-spin-slow" />
            <span>Next-Gen Credential Protocol & AI Mentor</span>
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Decentralize Career Trust with <span className="text-gradient">VeriSkill AI</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-base md:text-lg text-slate-400 leading-relaxed mb-8"
          >
            Eliminate resume fraud, certify skills on-chain, and elevate your professional path using an AI-guided career mentor backed by an immutable ledger.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-600 to-violet-500 text-white px-7 py-3.5 rounded-xl font-semibold shadow-glow-purple hover:scale-105 transition-all group"
            >
              <span>Launch Dashboard Console</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => setActiveTab('cert-verify')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 px-7 py-3.5 rounded-xl font-semibold transition-all"
            >
              <span>Instant Credential Verify</span>
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* CORE STATS GRID */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20"
        >
          {[
            { value: '99.9%', label: 'Hash Authenticity', desc: 'SHA-256 cryptoproof' },
            { value: '$12.4B', label: 'Recruitment Fraud Saved', desc: 'Startup estimation' },
            { value: '45k+', label: 'Verified Developers', desc: 'Active wallets linked' },
            { value: '< 2.4s', label: 'AI Roadmap Generation', desc: 'Optimized LangChain' }
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="p-5 rounded-2xl glass-panel text-center hover:border-indigo-500/30 transition-colors shadow-glass-inset"
            >
              <div className="font-display font-extrabold text-2xl md:text-3xl text-indigo-400 mb-1">{stat.value}</div>
              <div className="text-xs font-semibold text-white mb-0.5">{stat.label}</div>
              <div className="text-[10px] text-slate-500">{stat.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* PROBLEM VS SOLUTION COMPONENT */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-24">
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold tracking-widest uppercase mb-2">
              <BadgeAlert size={14} />
              <span>The Industry Crisis</span>
            </div>
            <h2 className="text-3xl font-display font-extrabold text-white mb-6">The Broken Hiring Paradigm</h2>
            <div className="space-y-4">
              {[
                { title: 'Resume Inflations & Fakes', desc: 'Over 55% of resumes contain exaggerated or forged work credentials.' },
                { title: 'Fake Certifications', desc: 'PDF certificates are easily altered, rendering traditional credentials untrustworthy.' },
                { title: 'Outdated Career Guidances', desc: 'Generic roadmap builders do not adapt dynamically to realtime tech stacks or company targets.' },
                { title: 'High Recruiter Overhead', desc: 'Screening fake profiles eats up hours of technical validation resource.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-3 bg-rose-500/5 border border-rose-500/10 rounded-xl p-4">
                  <ShieldAlert size={18} className="text-rose-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-rose-300">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="gradient-border-card"
          >
            <div className="p-6 relative z-10">
              <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-2">
                <ShieldCheck size={14} className="animate-pulse" />
                <span>The SkillChain Answer</span>
              </div>
              <h2 className="text-3xl font-display font-extrabold text-white mb-6">Autonomous Credential Proof</h2>
              <div className="space-y-4">
                {[
                  { title: 'On-Chain Hashing Protocols', desc: 'Certificates are stored as tamper-proof cryptographic hashes in decentralised registers.' },
                  { title: 'AI Proctored Assessments', desc: 'Verifiable timed code runs generate an objective, biometric AI Trust Score.' },
                  { title: 'Dynamic Roadmaps & Mentor', desc: 'Adaptive mentoring agent structures pathways target-fitted for FAANG/MNC roles.' },
                  { title: 'Recruiter Radar Engine', desc: 'Heatmaps and direct ledger explorers make verification immediate and zero-knowledge.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4">
                    <ShieldCheck size={18} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-emerald-300">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* WORKFLOW ROADMAP TEASER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-extrabold text-white mb-4">Complete Smart Workflow</h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">Explore how VeriSkill AI integrates AI Mentorship and blockchain verification at every step of your professional journey.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {[
            {
              icon: BrainCircuit,
              title: '1. AI Path Mentoring',
              desc: 'Engage with our LangChain career chatbot to parse interests, assess gaps, and dynamically spin customized roadmap targets.',
              color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
            },
            {
              icon: Award,
              title: '2. Verified Assessments',
              desc: 'Take timed tests or write code in our sandbox. Passing marks hash skill milestones onto the SkillChain blockchain.',
              color: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
            },
            {
              icon: Users,
              title: '3. Recruiting Validation',
              desc: 'Recruiters inspect candidates using genuine trust metric analytics, bypassing the need for endless vetting rounds.',
              color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
            }
          ].map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="p-6 rounded-2xl glass-panel relative group hover:border-indigo-500/40 transition-all duration-300 shadow-glass"
              >
                <div className={`p-3 rounded-xl inline-flex items-center justify-center border mb-4 ${feat.color}`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-indigo-400 transition-colors">{feat.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BOTTOM CTA JUMBOTRON */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 md:p-12 rounded-3xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-indigo-900 border border-indigo-500/20 text-center relative overflow-hidden shadow-glass"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent"></div>
          <div className="relative z-10 max-w-xl mx-auto">
            <Terminal size={32} className="mx-auto text-indigo-400 mb-4 animate-bounce" />
            <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">Ready to Verify Your Skills?</h3>
            <p className="text-xs md:text-sm text-slate-400 mb-6 leading-relaxed">
              Join thousands of developers logging verifiable, smart contract backed credentials. Start with an AI career assessment now.
            </p>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="bg-indigo-500 text-white font-semibold px-8 py-3.5 rounded-xl shadow-glow-purple hover:bg-indigo-600 transition-all hover:scale-105"
            >
              Get Started Free
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
