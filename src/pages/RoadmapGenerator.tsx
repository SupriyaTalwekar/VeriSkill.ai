import React, { useState } from 'react';
import { useApp } from '../components/ThemeContext';
import { 
  Milestone, 
  ChevronRight, 
  CheckCircle2, 
  HelpCircle, 
  Briefcase, 
  BookOpen, 
  Clock, 
  Target, 
  RefreshCw,
  Award,
  CircleDot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface RoadmapNode {
  id: string;
  title: string;
  duration: string;
  description: string;
  courses: { name: string; duration: string; completed: boolean }[];
  projects: { name: string; completed: boolean }[];
  interviewPrep: string[];
  completed: boolean;
}

export const RoadmapGenerator: React.FC = () => {
  const { activeRoadmap, setActiveRoadmap } = useApp();
  const [careerGoal, setCareerGoal] = useState('Full Stack Web3 Developer');
  const [currentSkills, setCurrentSkills] = useState('React, JavaScript, CSS');
  const [targetCompany, setTargetCompany] = useState('Stripe');
  const [duration, setDuration] = useState('3 Months');
  const [isGenerating, setIsGenerating] = useState(false);

  const mockGeneratedRoadmaps: { [key: string]: RoadmapNode[] } = {
    web3: [
      {
        id: 'node-1',
        title: 'Block 1: Solidity Smart Contracts',
        duration: 'Month 1',
        description: 'Establish foundational blockchain logic variables, functions, and gas-conscious execution paths.',
        courses: [
          { name: 'Solidity Programming 101 (CryptoZombies Academy)', duration: '12 hours', completed: true },
          { name: 'Ethereum EVM & Client Architectures (ConsenSys)', duration: '8 hours', completed: false }
        ],
        projects: [
          { name: 'Deploy a verified Multi-Signature Wallet on Sepolia testnet', completed: true },
          { name: 'ERC-20 Token Balance distribution ledger contract', completed: false }
        ],
        interviewPrep: [
          'What is the difference between transfer, send, and call?',
          'Detail reentrancy and how to secure contract logic balances.'
        ],
        completed: false
      },
      {
        id: 'node-2',
        title: 'Block 2: Web3 Client Integration',
        duration: 'Month 2',
        description: 'Connect standard React layouts to blockchain APIs using Web3 providers.',
        courses: [
          { name: 'Mastering Ethers.js & Web3 Providers (Meta Academy)', duration: '10 hours', completed: false },
          { name: 'MetaMask Authentication Flow Integration', duration: '6 hours', completed: false }
        ],
        projects: [
          { name: 'Build a glassmorphic Web3 Minting Dashboard widget', completed: false }
        ],
        interviewPrep: [
          'How do you handle wallet state changes (address change, disconnect)?',
          'Describe how MetaMask signs transactions before broadcast.'
        ],
        completed: false
      },
      {
        id: 'node-3',
        title: 'Block 3: Scalability & Auditing',
        duration: 'Month 3',
        description: 'Prepare production-level deployments with L2 chains and basic security validation checks.',
        courses: [
          { name: 'L2 Scaling Solutions: Arbitrum & Polygon (Optimism docs)', duration: '8 hours', completed: false },
          { name: 'Smart Contract Auditing Principles', duration: '15 hours', completed: false }
        ],
        projects: [
          { name: 'Audit and patch an vulnerable governance contract scenario', completed: false }
        ],
        interviewPrep: [
          'What is a Flash Loan attack and how can you mitigate price oracle manipulation?',
          'Compare optimistic rollups vs ZK-rollups.'
        ],
        completed: false
      }
    ]
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      // Save generating roadmap
      setActiveRoadmap({
        goal: careerGoal,
        company: targetCompany,
        duration: duration,
        nodes: mockGeneratedRoadmaps.web3
      });
    }, 2000);
  };

  const toggleCourse = (nodeId: string, courseIdx: number) => {
    if (!activeRoadmap) return;
    
    const updatedNodes = activeRoadmap.nodes.map((node: RoadmapNode) => {
      if (node.id === nodeId) {
        const updatedCourses = node.courses.map((course, idx) => {
          if (idx === courseIdx) {
            return { ...course, completed: !course.completed };
          }
          return course;
        });
        
        // Re-evaluate if entire node is completed
        const allCoursesDone = updatedCourses.every(c => c.completed);
        const allProjectsDone = node.projects.every(p => p.completed);
        
        return { 
          ...node, 
          courses: updatedCourses,
          completed: allCoursesDone && allProjectsDone
        };
      }
      return node;
    });

    setActiveRoadmap({
      ...activeRoadmap,
      nodes: updatedNodes
    });
  };

  const toggleProject = (nodeId: string, projectIdx: number) => {
    if (!activeRoadmap) return;

    const updatedNodes = activeRoadmap.nodes.map((node: RoadmapNode) => {
      if (node.id === nodeId) {
        const updatedProjects = node.projects.map((project, idx) => {
          if (idx === projectIdx) {
            return { ...project, completed: !project.completed };
          }
          return project;
        });

        const allCoursesDone = node.courses.every(c => c.completed);
        const allProjectsDone = updatedProjects.every(p => p.completed);

        return {
          ...node,
          projects: updatedProjects,
          completed: allCoursesDone && allProjectsDone
        };
      }
      return node;
    });

    setActiveRoadmap({
      ...activeRoadmap,
      nodes: updatedNodes
    });
  };

  // Compute overall roadmap progress
  const getProgress = () => {
    if (!activeRoadmap) return 0;
    let totalItems = 0;
    let completedItems = 0;

    activeRoadmap.nodes.forEach((node: RoadmapNode) => {
      node.courses.forEach(c => {
        totalItems++;
        if (c.completed) completedItems++;
      });
      node.projects.forEach(p => {
        totalItems++;
        if (p.completed) completedItems++;
      });
    });

    return totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);
  };

  const progressPercentage = getProgress();

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-lg font-display font-extrabold text-white flex items-center">
          AI Learning Roadmap Generator <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">ADAPTIVE</span>
        </h2>
        <p className="text-[10px] text-slate-400">Map custom learning modules fitted for target company test criteria. Check milestones to trace progress indexes in real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Input form parameter parameters */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl glass-panel shadow-glass relative overflow-hidden">
            <h3 className="font-display font-bold text-sm text-white mb-4 flex items-center">
              <Target size={16} className="text-indigo-400 mr-1.5" /> Generation Parameters
            </h3>

            <form onSubmit={handleGenerate} className="space-y-4 text-xs">
              
              {/* Career Goal */}
              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">Career Target Goal</label>
                <input 
                  type="text" 
                  value={careerGoal} 
                  onChange={(e) => setCareerGoal(e.target.value)}
                  placeholder="e.g. ML Developer, Frontend Engineer"
                  className="w-full bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Current skills */}
              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">Current Skills Stack</label>
                <input 
                  type="text" 
                  value={currentSkills} 
                  onChange={(e) => setCurrentSkills(e.target.value)}
                  placeholder="e.g. React, Python"
                  className="w-full bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Target Company */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-slate-400 font-medium">Target Company</label>
                  <input 
                    type="text" 
                    value={targetCompany} 
                    onChange={(e) => setTargetCompany(e.target.value)}
                    placeholder="e.g. Google"
                    className="w-full bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                
                {/* Duration */}
                <div className="space-y-1.5">
                  <label className="text-slate-400 font-medium">Duration Goal</label>
                  <select 
                    value={duration} 
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="1 Month">1 Month</option>
                    <option value="3 Months">3 Months</option>
                    <option value="6 Months">6 Months</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isGenerating}
                className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Analyzing Target Rubrics...</span>
                  </>
                ) : (
                  <>
                    <Milestone size={14} />
                    <span>Generate AI Roadmap</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* ACTIVE PROGRESS CARD */}
          {activeRoadmap && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-5 rounded-2xl glass-panel shadow-glass text-left space-y-3.5"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Roadmap Status</span>
                <span className="text-xs font-bold text-emerald-400">{progressPercentage}% Done</span>
              </div>
              
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>

              <div className="text-[10px] text-slate-400 space-y-1.5 border-t border-white/5 pt-3">
                <div className="flex justify-between">
                  <span>Target Company:</span>
                  <span className="text-white font-semibold">{activeRoadmap.company}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mentoring Period:</span>
                  <span className="text-white font-semibold">{activeRoadmap.duration}</span>
                </div>
              </div>
            </motion.div>
          )}

        </div>

        {/* RIGHT COLUMN: RENDER ROADMAP TIMELINE */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!activeRoadmap && !isGenerating ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[300px] rounded-2xl glass-panel shadow-glass flex flex-col items-center justify-center text-center p-6 border border-white/5"
              >
                <Milestone size={40} className="text-slate-500 mb-3" />
                <h3 className="font-display font-bold text-sm text-slate-300">No active roadmap.</h3>
                <p className="text-[10px] text-slate-500 mt-1 max-w-xs">Define career targets on the left panel. The generator computes optimized skill modules, projects, and interview questions.</p>
              </motion.div>
            ) : isGenerating ? (
              <motion.div 
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[300px] rounded-2xl glass-panel shadow-glass flex flex-col items-center justify-center text-center p-6 space-y-4"
              >
                <RefreshCw size={24} className="animate-spin text-indigo-400" />
                <div>
                  <h4 className="text-xs font-semibold text-white">Synthesizing Course Rubrics...</h4>
                  <p className="text-[9px] text-slate-500 mt-1">Cross-referencing target role parameters with verified on-chain indexes.</p>
                </div>
              </motion.div>
            ) : activeRoadmap ? (
              <motion.div 
                key="roadmap"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="space-y-6"
              >
                {/* Nodes timeline list */}
                {activeRoadmap.nodes.map((node: RoadmapNode) => (
                  <div 
                    key={node.id} 
                    className={`p-6 rounded-2xl glass-panel border shadow-glass relative flex flex-col justify-between transition-all duration-300 ${
                      node.completed ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-white/5'
                    }`}
                  >
                    {/* Circle timeline Indicator */}
                    <div className="absolute -left-3 top-6 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center text-indigo-300">
                      {node.completed ? (
                        <CheckCircle2 size={12} className="text-emerald-400" />
                      ) : (
                        <CircleDot size={12} className="animate-pulse" />
                      )}
                    </div>

                    <div className="ml-2 space-y-4">
                      {/* Node Header */}
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 uppercase tracking-wider">{node.duration}</span>
                          <h3 className="font-display font-extrabold text-base text-white mt-1.5">{node.title}</h3>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{node.description}</p>
                        </div>
                      </div>

                      {/* Course items checklist */}
                      <div className="space-y-2 border-t border-white/5 pt-3">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center"><BookOpen size={12} className="mr-1" /> Recommended Learning Modules</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {node.courses.map((course, idx) => (
                            <button
                              key={idx}
                              onClick={() => toggleCourse(node.id, idx)}
                              className={`p-2.5 rounded-xl border text-left flex items-start space-x-2 text-[11px] transition-all duration-150 ${
                                course.completed 
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                  : 'bg-slate-950/40 border-white/5 text-slate-300 hover:bg-slate-900'
                              }`}
                            >
                              <span className="mt-0.5">{course.completed ? '☑' : '☐'}</span>
                              <div>
                                <span className="font-semibold block">{course.name}</span>
                                <span className="text-[9px] opacity-75 mt-0.5 block flex items-center"><Clock size={8} className="mr-1" /> {course.duration}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Project items checklist */}
                      <div className="space-y-2 border-t border-white/5 pt-3">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center"><Award size={12} className="mr-1" /> Targeted Skill Proof Projects</span>
                        <div className="space-y-2">
                          {node.projects.map((project, idx) => (
                            <button
                              key={idx}
                              onClick={() => toggleProject(node.id, idx)}
                              className={`w-full p-2.5 rounded-xl border text-left flex items-start space-x-2.5 text-[11px] transition-all duration-150 ${
                                project.completed 
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                  : 'bg-slate-950/40 border-white/5 text-slate-300 hover:bg-slate-900'
                              }`}
                            >
                              <span className="mt-0.5">{project.completed ? '☑' : '☐'}</span>
                              <span className="font-semibold">{project.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Technical Interview QA teaser */}
                      <div className="space-y-2 border-t border-white/5 pt-3 text-[10px] text-slate-400">
                        <span className="font-bold text-slate-500 uppercase tracking-widest flex items-center"><Briefcase size={12} className="mr-1" /> Company Focus Interview QA</span>
                        <ul className="list-disc ml-4 space-y-1">
                          {node.interviewPrep.map((qa, idx) => (
                            <li key={idx} className="leading-relaxed"><span className="text-slate-300 font-semibold">{qa}</span></li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};
