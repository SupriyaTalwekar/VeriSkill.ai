import React, { createContext, useContext, useState, useEffect } from 'react';

export type TabType = 'landing' | 'dashboard' | 'mentor' | 'resume' | 'skills' | 'roadmap' | 'cert-verify' | 'recruiter' | 'explorer';

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  isCode?: boolean;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  recipient: string;
  issueDate: string;
  hash: string;
  txHash: string;
  blockNumber: number;
  isVerified: boolean;
  status: 'valid' | 'revoked' | 'not_found';
}

export interface SkillProgress {
  name: string;
  level: number; // 0 to 100
  verified: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  skills: { [key: string]: number };
  trustScore: number;
  verifiedCertsCount: number;
  avatarUrl: string;
  resumeScore: number;
  githubMatch: number;
  fraudAlerts: string[];
}

interface AppContextType {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  trustScore: number;
  setTrustScore: (score: number) => void;
  skills: SkillProgress[];
  updateSkill: (name: string, level: number, verified: boolean) => void;
  certificates: Certificate[];
  addCertificate: (cert: Omit<Certificate, 'txHash' | 'blockNumber'>) => void;
  explorerBlocks: any[];
  addExplorerBlock: (block: any) => void;
  chatMessages: Message[];
  setChatMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  activeRoadmap: any;
  setActiveRoadmap: (roadmap: any) => void;
  candidates: Candidate[];
  updateUserCandidate: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<TabType>('landing');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [trustScore, setTrustScore] = useState<number>(72); // out of 100, increases with verifications
  const [skills, setSkills] = useState<SkillProgress[]>([
    { name: 'React/Next.js', level: 85, verified: true },
    { name: 'TypeScript', level: 75, verified: true },
    { name: 'Node.js Express', level: 70, verified: false },
    { name: 'Solidity Smart Contracts', level: 40, verified: false },
    { name: 'Machine Learning', level: 50, verified: false },
    { name: 'Data Structures & Algorithms', level: 65, verified: false },
  ]);

  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: 'cert-1',
      name: 'Advanced React Development Specialization',
      issuer: 'Meta Academy & SkillChain Org',
      recipient: 'Alex Rivera (You)',
      issueDate: '2026-02-14',
      hash: '6e4c73bb9d300445d4a13bfd68c92a2a0ebbb6d58129df40ea67df56c3fa1853',
      txHash: '0x9d304f32a76db2c219d3ee50bcff6192a821e25e367cf6a528ad68565a0b73cb',
      blockNumber: 14592031,
      isVerified: true,
      status: 'valid'
    },
    {
      id: 'cert-2',
      name: 'Certified Ethereum Smart Contract Engineer',
      issuer: 'ConsenSys Academy',
      recipient: 'Alex Rivera (You)',
      issueDate: '2026-04-05',
      hash: '2fa8a16dbd783d5a2d7f8d689b251ce7ab748ad72c86bfa75239a0ea6a827e82',
      txHash: '0xe25ea6857cfb721865a0dbff619cb6f3a76db5028ad50a14592031fa1a76d8b9',
      blockNumber: 14781932,
      isVerified: true,
      status: 'valid'
    }
  ]);

  const [explorerBlocks, setExplorerBlocks] = useState<any[]>([
    {
      number: 14781932,
      timestamp: '2026-05-24 18:32:00',
      transactions: 1,
      hash: '0x00000000000000005a3b90a6e355c3c0ef8e2ef8e74567ac8b56f8f745778a82',
      miner: 'VeriSkill Node Pool B',
      gasUsed: '82,145 Gwei'
    },
    {
      number: 14592031,
      timestamp: '2026-05-24 15:45:12',
      transactions: 2,
      hash: '0x0000000000000000de51ca8372671cf2a3b0dbff282367ff129dca34b726cb73',
      miner: 'VeriSkill Node Pool A',
      gasUsed: '143,281 Gwei'
    }
  ]);

  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Hello! I am your **VeriSkill AI Career Mentor**. I'm here to analyze your profile, guide your career development roadmap, answer technical queries, and suggest target goals. \n\nWhat is your primary career target right now (e.g. *Full Stack Web Developer*, *AI/ML Research Engineer*, *Web3 Developer*)?",
      timestamp: new Date()
    }
  ]);

  const [activeRoadmap, setActiveRoadmap] = useState<any>(null);

  // Recruiter list of candidates
  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: 'cand-user',
      name: 'Alex Rivera (You)',
      role: 'Full Stack Engineer',
      skills: { 'React/Next.js': 85, 'TypeScript': 75, 'Node.js Express': 70, 'Solidity': 40, 'Machine Learning': 50, 'DSA': 65 },
      trustScore: 72,
      verifiedCertsCount: 2,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      resumeScore: 84,
      githubMatch: 92,
      fraudAlerts: []
    },
    {
      id: 'cand-2',
      name: 'Jane Doe',
      role: 'AI/ML Specialist',
      skills: { 'React/Next.js': 30, 'TypeScript': 45, 'Node.js Express': 60, 'Solidity': 10, 'Machine Learning': 92, 'DSA': 88 },
      trustScore: 94,
      verifiedCertsCount: 4,
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      resumeScore: 91,
      githubMatch: 88,
      fraudAlerts: []
    },
    {
      id: 'cand-3',
      name: 'Sylvester Miller',
      role: 'Blockchain Developer',
      skills: { 'React/Next.js': 70, 'TypeScript': 80, 'Node.js Express': 75, 'Solidity': 90, 'Machine Learning': 20, 'DSA': 70 },
      trustScore: 54,
      verifiedCertsCount: 1,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      resumeScore: 78,
      githubMatch: 45,
      fraudAlerts: ['MetaMask Address mismatch', 'Unverified Work Experience claim']
    },
    {
      id: 'cand-4',
      name: 'Tanya Chen',
      role: 'Frontend Engineer',
      skills: { 'React/Next.js': 95, 'TypeScript': 90, 'Node.js Express': 55, 'Solidity': 15, 'Machine Learning': 30, 'DSA': 75 },
      trustScore: 88,
      verifiedCertsCount: 3,
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
      resumeScore: 89,
      githubMatch: 95,
      fraudAlerts: []
    }
  ]);

  // Synchronize user candidate profile statistics when trustScore or skills change
  const updateUserCandidate = () => {
    setCandidates(prev => prev.map(cand => {
      if (cand.id === 'cand-user') {
        return {
          ...cand,
          trustScore: trustScore,
          verifiedCertsCount: certificates.length,
          skills: skills.reduce((acc, curr) => {
            acc[curr.name] = curr.level;
            return acc;
          }, {} as { [key: string]: number })
        };
      }
      return cand;
    }));
  };

  useEffect(() => {
    updateUserCandidate();
  }, [trustScore, skills, certificates]);

  const updateSkill = (name: string, level: number, verified: boolean) => {
    setSkills(prev => prev.map(s => {
      if (s.name.toLowerCase() === name.toLowerCase()) {
        const newLevel = Math.max(s.level, level);
        return { ...s, level: newLevel, verified: verified || s.verified };
      }
      return s;
    }));
    if (verified) {
      setTrustScore(t => Math.min(100, t + 4));
    }
  };

  const addCertificate = (cert: Omit<Certificate, 'txHash' | 'blockNumber'>) => {
    const blockNumber = explorerBlocks[0].number + 1;
    const txHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const newCert: Certificate = {
      ...cert,
      txHash,
      blockNumber,
      isVerified: true,
      status: 'valid'
    };

    setCertificates(prev => [newCert, ...prev]);
    setTrustScore(t => Math.min(100, t + 8));

    // Mine a new block
    const newBlock = {
      number: blockNumber,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      transactions: 1,
      hash: '0x0000000000000000' + Array.from({length: 48}, () => Math.floor(Math.random()*16).toString(16)).join(''),
      miner: 'VeriSkill Node Pool C',
      gasUsed: '65,810 Gwei'
    };
    setExplorerBlocks(prev => [newBlock, ...prev]);
  };

  const addExplorerBlock = (block: any) => {
    setExplorerBlocks(prev => [block, ...prev]);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.backgroundColor = '#0B0F19';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#F9FAFB';
    }
  }, [isDarkMode]);

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      isDarkMode,
      setIsDarkMode,
      trustScore,
      setTrustScore,
      skills,
      updateSkill,
      certificates,
      addCertificate,
      explorerBlocks,
      addExplorerBlock,
      chatMessages,
      setChatMessages,
      activeRoadmap,
      setActiveRoadmap,
      candidates,
      updateUserCandidate
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
