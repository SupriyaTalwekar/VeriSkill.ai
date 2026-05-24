import React, { useState, useEffect } from 'react';
import { useApp } from '../components/ThemeContext';
import { 
  Trophy, 
  Video, 
  Clock, 
  CheckCircle2, 
  ShieldAlert, 
  Play, 
  BookOpen, 
  Zap, 
  UserCheck, 
  Award,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export const SkillVerification: React.FC = () => {
  const { updateSkill } = useApp();
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [quizFinished, setQuizFinished] = useState(false);
  const [proctorLogs, setProctorLogs] = useState<string[]>([
    'Webcam stream connection verified.',
    'Biometric alignment matching 99.1%.',
    'Secondary tab detection protocol: ACTIVE.'
  ]);

  const quizzes: { [key: string]: QuizQuestion[] } = {
    react: [
      {
        question: 'What is the purpose of React reconciliation?',
        options: [
          'To generate static index HTML configurations.',
          'To update the browser DOM selectively by mapping changes on the virtual DOM tree.',
          'To download node module package sizes in compression.',
          'To encrypt state variables inside localStorage sessions.'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which Hook should you use to memoize an expensive computing function?',
        options: [
          'useCallback',
          'useRef',
          'useMemo',
          'useContext'
        ],
        correctAnswer: 2
      },
      {
        question: 'What does React Concurrent Mode enable?',
        options: [
          'Running database queries directly in CSS configurations.',
          'Pausing and resuming render cycles dynamically to prevent browser UI freezing.',
          'Connecting to Web3 nodes concurrently without providers.',
          'Running multiple node server scripts simultaneously.'
        ],
        correctAnswer: 1
      }
    ],
    solidity: [
      {
        question: 'Which keyword in Solidity permits writing to variables on persistent contract storage?',
        options: [
          'memory',
          'calldata',
          'storage',
          'pure'
        ],
        correctAnswer: 2
      },
      {
        question: 'What security vulnerability is mitigated by implementing the Checks-Effects-Interactions pattern?',
        options: [
          'Gas overflow limits',
          'Reentrancy attacks',
          'SHA-256 collision failures',
          'MetaMask authentication bypasses'
        ],
        correctAnswer: 1
      }
    ]
  };

  useEffect(() => {
    let timer: any;
    if (activeQuiz && timeLeft > 0 && !quizFinished) {
      timer = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && !quizFinished) {
      finishQuiz();
    }
    return () => clearInterval(timer);
  }, [activeQuiz, timeLeft, quizFinished]);

  // Simulated randomized proctor warning logs
  useEffect(() => {
    let logTimer: any;
    if (activeQuiz && !quizFinished) {
      logTimer = setInterval(() => {
        const warnings = [
          'Eye tracking audit: Candidate aligned correctly.',
          'Ambient audio level: Safe <12dB.',
          'Input events audit: Keypress velocities normal.',
          'Tab focus confirmed: Active browser panel only.'
        ];
        const randomWarning = warnings[Math.floor(Math.random() * warnings.length)];
        setProctorLogs(prev => [randomWarning, ...prev.slice(0, 4)]);
      }, 8000);
    }
    return () => clearInterval(logTimer);
  }, [activeQuiz, quizFinished]);

  const startQuiz = (quizKey: string) => {
    setActiveQuiz(quizKey);
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setScore(0);
    setTimeLeft(60);
    setQuizFinished(false);
    setProctorLogs([
      'Proctor initialized: Webcam stream running.',
      'Face alignment confirmation: MATCHED.',
      'Window lock active. Focus monitoring started.'
    ]);
  };

  const handleNext = () => {
    if (selectedOption === null || !activeQuiz) return;

    const currentQuiz = quizzes[activeQuiz];
    const isCorrect = selectedOption === currentQuiz[currentQuestionIdx].correctAnswer;
    
    if (isCorrect) setScore(s => s + 1);

    if (currentQuestionIdx + 1 < currentQuiz.length) {
      setCurrentQuestionIdx(idx => idx + 1);
      setSelectedOption(null);
    } else {
      finishQuiz(isCorrect ? score + 1 : score);
    }
  };

  const finishQuiz = (finalScore = score) => {
    setQuizFinished(true);
    if (!activeQuiz) return;
    
    const percentage = (finalScore / quizzes[activeQuiz].length) * 100;
    
    if (percentage >= 70) {
      // Trigger confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
      // Update global skill status
      const skillLabel = activeQuiz === 'react' ? 'React/Next.js' : 'Solidity Smart Contracts';
      updateSkill(skillLabel, 90, true);
    }
  };

  const resetQuiz = () => {
    setActiveQuiz(null);
    setQuizFinished(false);
    setSelectedOption(null);
  };

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-lg font-display font-extrabold text-white flex items-center">
          AI Skill Assessment Center <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">PROCTORED</span>
        </h2>
        <p className="text-[10px] text-slate-400">Validate developer competencies in timed sandboxes. Successful assessments generate cryptographic tags registered on SkillChain.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: ACTIVE ASSESSMENTS / MENU */}
        <div className="lg:col-span-8 space-y-6">
          
          <AnimatePresence mode="wait">
            {!activeQuiz ? (
              <motion.div 
                key="menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {/* React MCQ quiz card */}
                <div className="p-6 rounded-2xl glass-panel hover:border-indigo-500/30 transition-all flex flex-col justify-between shadow-glass group">
                  <div className="space-y-3">
                    <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl inline-flex border border-indigo-500/20">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-white group-hover:text-indigo-400 transition-colors">React Advanced Competency</h3>
                      <p className="text-[10px] text-slate-400 mt-1">Reconciliation, Virtual DOM optimization hooks, and concurrent hydration states.</p>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between items-center text-[10px] text-slate-500 border-t border-white/5 pt-4">
                    <span>3 Questions • 60s Limit</span>
                    <button 
                      onClick={() => startQuiz('react')}
                      className="flex items-center space-x-1 text-indigo-400 font-bold hover:underline"
                    >
                      <span>Begin Timed Test</span>
                      <Play size={10} />
                    </button>
                  </div>
                </div>

                {/* Solidity MCQ quiz card */}
                <div className="p-6 rounded-2xl glass-panel hover:border-indigo-500/30 transition-all flex flex-col justify-between shadow-glass group">
                  <div className="space-y-3">
                    <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl inline-flex border border-purple-500/20">
                      <Award size={20} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-white group-hover:text-purple-400 transition-colors">Solidity & Ethereum Smart Contracts</h3>
                      <p className="text-[10px] text-slate-400 mt-1">Check-Effects-Interactions reentrancy audit, storage pointers, and gas costs.</p>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between items-center text-[10px] text-slate-500 border-t border-white/5 pt-4">
                    <span>2 Questions • 60s Limit</span>
                    <button 
                      onClick={() => startQuiz('solidity')}
                      className="flex items-center space-x-1 text-purple-400 font-bold hover:underline"
                    >
                      <span>Begin Timed Test</span>
                      <Play size={10} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : !quizFinished ? (
              /* ACTIVE QUIZ VIEW */
              <motion.div 
                key="quiz"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="p-6 rounded-2xl glass-panel shadow-glass space-y-6"
              >
                {/* Question Info Header */}
                <div className="flex justify-between items-center text-[11px] pb-4 border-b border-white/5">
                  <span className="font-semibold text-indigo-400">Question {currentQuestionIdx + 1} of {quizzes[activeQuiz].length}</span>
                  <span className="flex items-center text-slate-400"><Clock size={12} className="mr-1" /> {timeLeft}s remaining</span>
                </div>

                {/* Question Text */}
                <h3 className="font-display font-extrabold text-base text-white leading-relaxed">
                  {quizzes[activeQuiz][currentQuestionIdx].question}
                </h3>

                {/* Options List */}
                <div className="space-y-2">
                  {quizzes[activeQuiz][currentQuestionIdx].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs md:text-sm font-medium transition-all ${
                        selectedOption === idx 
                          ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200' 
                          : 'bg-slate-900/30 border-white/5 text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {/* Next button */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleNext}
                    disabled={selectedOption === null}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white disabled:bg-slate-800 disabled:text-slate-500 font-semibold px-6 py-2.5 rounded-xl text-xs transition-colors"
                  >
                    {currentQuestionIdx + 1 === quizzes[activeQuiz].length ? 'Submit Quiz' : 'Next Question'}
                  </button>
                </div>
              </motion.div>
            ) : (
              /* QUIZ RESULT VIEW */
              <motion.div 
                key="result"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-8 rounded-2xl glass-panel shadow-glass text-center space-y-6 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent"></div>
                <div className="relative z-10 space-y-4">
                  {/* Icon depending on success */}
                  {score / quizzes[activeQuiz].length >= 0.7 ? (
                    <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-full inline-flex border border-emerald-500/20 animate-pulse">
                      <CheckCircle2 size={36} />
                    </div>
                  ) : (
                    <div className="p-4 bg-rose-500/10 text-rose-400 rounded-full inline-flex border border-rose-500/20 animate-pulse">
                      <ShieldAlert size={36} />
                    </div>
                  )}

                  <div>
                    <h3 className="font-display font-extrabold text-lg text-white">
                      {score / quizzes[activeQuiz].length >= 0.7 ? 'Assessment Succeeded!' : 'Competency Check Failed'}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1">You correctly answered {score} out of {quizzes[activeQuiz].length} questions.</p>
                  </div>

                  <div className="max-w-xs mx-auto p-4 rounded-xl bg-slate-900/50 border border-white/5 space-y-2 text-left text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Skill Target:</span>
                      <span className="text-white font-semibold capitalize">{activeQuiz}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Trust Score Increment:</span>
                      <span className="text-emerald-400 font-bold">{score / quizzes[activeQuiz].length >= 0.7 ? '+4% Index' : '+0%'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Credential Status:</span>
                      <span className={`font-semibold ${score / quizzes[activeQuiz].length >= 0.7 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {score / quizzes[activeQuiz].length >= 0.7 ? 'ON-CHAIN REGISTERED' : 'UNVERIFIED'}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-center space-x-3 pt-3">
                    <button 
                      onClick={() => startQuiz(activeQuiz)}
                      className="bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 text-xs px-4 py-2.5 rounded-xl font-semibold transition-all"
                    >
                      Retry Assessment
                    </button>
                    <button 
                      onClick={resetQuiz}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-5 py-2.5 rounded-xl font-semibold shadow-glow-purple transition-all"
                    >
                      Back to Assessments
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* LEADERBOARD SCROLL LIST */}
          <div className="p-5 rounded-2xl glass-panel shadow-glass space-y-4">
            <div>
              <h3 className="font-display font-bold text-sm text-white">Global Domain Leaderboard</h3>
              <p className="text-[10px] text-slate-400">VeriSkill Trust Rating rankings compared globally.</p>
            </div>

            <div className="space-y-2.5 max-h-56 overflow-y-auto">
              {[
                { name: 'Sarah Vance', score: 98, role: 'Data Architect', certs: 5, rank: 1, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
                { name: 'Jane Doe', score: 94, role: 'AI Specialist', certs: 4, rank: 2, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
                { name: 'Marcus Sterling', score: 91, role: 'Systems Engineer', certs: 4, rank: 3, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
                { name: 'Alex Rivera (You)', score: 72, role: 'Full Stack Developer', certs: 2, rank: 4, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' }
              ].map((user, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-slate-900/30 border border-white/5 hover:border-indigo-500/10 transition-colors">
                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-bold w-4 text-center ${user.rank === 1 ? 'text-amber-400' : user.rank === 2 ? 'text-slate-300' : 'text-slate-500'}`}>#{user.rank}</span>
                    <img src={user.avatar} alt={user.name} className="w-7.5 h-7.5 rounded-full border border-white/10" />
                    <div>
                      <h4 className="text-xs font-semibold text-white">{user.name}</h4>
                      <span className="text-[9px] text-slate-400">{user.role} • {user.certs} verified certs</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-indigo-400">{user.score}% Index</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: TIMED PROCTOR MONITOR FEED */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* WEBCAM CAMERA PREVIEW */}
          <div className="p-5 rounded-2xl glass-panel shadow-glass text-center relative overflow-hidden flex flex-col items-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Anti-Cheat Proctor Camera</span>
            
            {/* Visual Webcam container */}
            <div className="relative w-full aspect-video rounded-xl bg-slate-950 border border-white/10 overflow-hidden flex items-center justify-center">
              {/* Scanline line overlay */}
              {activeQuiz && !quizFinished && (
                <div className="absolute inset-x-0 top-0 h-0.5 bg-indigo-500/60 shadow-glow-purple animate-pulse" style={{ animation: 'float 2s infinite ease-in-out' }}></div>
              )}
              
              <div className="relative z-10 flex flex-col items-center justify-center text-slate-500 space-y-2 p-4">
                <Video size={32} className={activeQuiz && !quizFinished ? 'text-indigo-400 animate-pulse' : 'text-slate-600'} />
                <span className="text-[10px] text-slate-400 font-medium">
                  {activeQuiz && !quizFinished ? 'CAMERA SECURE STREAM ACTIVE' : 'STREAM STANDBY'}
                </span>
                {activeQuiz && !quizFinished && (
                  <span className="flex items-center text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono">
                    <UserCheck size={10} className="mr-1" /> face aligned
                  </span>
                )}
              </div>
            </div>

            {/* Verification metrics logs box */}
            <div className="w-full mt-4 text-left space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Proctor Logs</span>
              <div className="bg-slate-950/80 p-3 rounded-lg border border-white/5 font-mono text-[9px] text-slate-400 space-y-1.5 h-28 overflow-y-auto">
                {proctorLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start space-x-1">
                    <span className="text-indigo-400">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
