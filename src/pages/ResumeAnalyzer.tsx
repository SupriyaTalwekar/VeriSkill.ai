import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  FileUp, 
  CornerDownRight,
  TrendingDown
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ResumeAnalyzer: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      triggerScan(selectedFile.name);
    }
  };

  const triggerScan = (filename: string) => {
    setIsScanning(true);
    setScanResult(null);

    // Simulate scanning pipeline
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        filename,
        atsScore: 84,
        metrics: {
          formatting: 90,
          keywords: 78,
          experience: 86,
          education: 82
        },
        roleCompatibility: [
          { name: 'Software Engineer', score: 90, trend: 'up' },
          { name: 'Data Scientist', score: 72, trend: 'stable' },
          { name: 'AI/ML Engineer', score: 68, trend: 'down' },
        ],
        missingKeywords: [
          { keyword: 'Docker / Kubernetes', impact: 'High' },
          { keyword: 'Solidity / Web3', impact: 'Medium' },
          { keyword: 'TensorFlow / PyTorch', impact: 'Medium' },
          { keyword: 'CI/CD Pipelines', impact: 'Low' }
        ],
        formattingIssues: [
          { issue: 'Two-column layout used', severity: 'Warning', fix: 'Change to single-column format for older parser compatibility.' },
          { issue: 'Non-standard bullet point symbols', severity: 'Info', fix: 'Use standard round dots for bullets.' }
        ],
        actionTimeline: [
          { step: 1, title: 'Restructure to Single Column', desc: 'Optimize the grid structure so standard recruiters scanners parse experience sequentially.' },
          { step: 2, title: 'Integrate Web3/Solidity Certificates', desc: 'Detail ERC-20 smart contract builds and append your verified SkillChain txn hash.' },
          { step: 3, title: 'Expand ML Pipeline keywords', desc: 'Include references to vector databases, LangChain schemas, and dataset preprocessing.' }
        ]
      });
    }, 2500);
  };

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-lg font-display font-extrabold text-white flex items-center">
          AI Resume ATS Analyzer <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">98.4% ACCURACY</span>
        </h2>
        <p className="text-[10px] text-slate-400">Upload your curriculum vitae PDF/DOCX. Our parser evaluates ATS keyword densities, design compatibility, and missing gaps.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Upload & Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* DRAG DROP BOX */}
          <div className="p-6 rounded-2xl glass-panel shadow-glass text-center border-dashed border-2 border-white/10 hover:border-indigo-500/30 transition-all relative group">
            <input 
              type="file" 
              accept=".pdf,.docx" 
              onChange={handleFileChange} 
              className="absolute inset-0 opacity-0 cursor-pointer z-20" 
            />
            
            <div className="relative z-10 space-y-3">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl inline-flex border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <FileUp size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white">Drag & Drop Resume</h3>
                <p className="text-[10px] text-slate-400 mt-1">Accepts PDF or DOCX up to 10MB</p>
              </div>
              <button className="bg-white/5 border border-white/10 text-slate-300 text-xs px-4 py-2 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                Browse Files
              </button>
            </div>
          </div>

          {/* SIMULATION LOADER */}
          {isScanning && (
            <div className="p-6 rounded-2xl glass-panel text-center shadow-glass space-y-4">
              <RefreshCw size={24} className="animate-spin text-indigo-400 mx-auto" />
              <div>
                <h4 className="text-xs font-semibold text-white">Parsing PDF Data...</h4>
                <p className="text-[9px] text-slate-500 mt-1">Running NLP segment tokenizer, auditing formatting layers.</p>
              </div>
            </div>
          )}

          {/* MOCK ATS SCORE PREVIEW */}
          {scanResult && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-6 rounded-2xl glass-panel shadow-glass text-center relative overflow-hidden"
            >
              {/* Radial gradient background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent"></div>
              
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global ATS Score</span>
                
                {/* Visual Circular Meter */}
                <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="56" cy="56" r="48" stroke="rgba(255,255,255,0.04)" strokeWidth="6" fill="transparent" />
                    <circle 
                      cx="56" 
                      cy="56" 
                      r="48" 
                      stroke="#6366F1" 
                      strokeWidth="6" 
                      fill="transparent" 
                      strokeDasharray={301.6} 
                      strokeDashoffset={301.6 - (301.6 * scanResult.atsScore) / 100} 
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-3xl font-display font-extrabold text-white">{scanResult.atsScore}</span>
                    <span className="text-[10px] text-indigo-300 font-bold block">/ 100</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4 text-left text-[11px]">
                  <div>
                    <span className="text-slate-500 block">Keywords Match</span>
                    <span className="text-indigo-300 font-semibold">{scanResult.metrics.keywords}%</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Layout Grade</span>
                    <span className="text-emerald-400 font-semibold">{scanResult.metrics.formatting}%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>

        {/* RIGHT COLUMN: Scanned diagnostics */}
        <div className="lg:col-span-7">
          {!scanResult && !isScanning ? (
            <div className="h-full min-h-[300px] rounded-2xl glass-panel shadow-glass flex flex-col items-center justify-center text-center p-6 border border-white/5">
              <FileText size={40} className="text-slate-500 mb-3" />
              <h3 className="font-display font-bold text-sm text-slate-300">No active scan file.</h3>
              <p className="text-[10px] text-slate-500 mt-1 max-w-xs">Drop your CV or resume PDF to inspect competency matches, missing skills, and detailed formatting corrections.</p>
            </div>
          ) : scanResult ? (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-6"
            >
              
              {/* Role Compatibility metrics */}
              <div className="p-5 rounded-2xl glass-panel shadow-glass">
                <h3 className="font-display font-bold text-sm text-white mb-4">Target Role Compatibility</h3>
                <div className="space-y-3">
                  {scanResult.roleCompatibility.map((role: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-900/30 border border-white/5 p-3 rounded-xl">
                      <div className="flex items-center space-x-2">
                        <CornerDownRight size={14} className="text-indigo-400" />
                        <span className="text-xs font-semibold text-slate-200">{role.name}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-24 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${role.score}%` }}></div>
                        </div>
                        <span className="text-xs font-bold text-white w-8 text-right">{role.score}%</span>
                        {role.trend === 'up' ? (
                          <TrendingUp size={14} className="text-emerald-400" />
                        ) : role.trend === 'down' ? (
                          <TrendingDown size={14} className="text-rose-400" />
                        ) : (
                          <span className="text-[10px] text-slate-400 font-semibold">STABLE</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing keywords list */}
              <div className="p-5 rounded-2xl glass-panel shadow-glass">
                <h3 className="font-display font-bold text-sm text-white mb-3 flex items-center">
                  <AlertCircle size={16} className="text-amber-400 mr-1.5" /> Missing Keyword Recommendations
                </h3>
                <p className="text-[10px] text-slate-400 mb-4">Add these terms directly in your project summary sections to boost scanner matching rankings:</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {scanResult.missingKeywords.map((kw: any, idx: number) => (
                    <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center">
                      <span className="text-xs font-mono text-slate-200">{kw.keyword}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        kw.impact === 'High' 
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {kw.impact} Impact
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formatting errors feedback list */}
              <div className="p-5 rounded-2xl glass-panel shadow-glass">
                <h3 className="font-display font-bold text-sm text-white mb-3">Formatting & Layout Audit</h3>
                <div className="space-y-3">
                  {scanResult.formattingIssues.map((issue: any, idx: number) => (
                    <div key={idx} className="p-3 bg-slate-950/40 border border-white/5 rounded-xl text-left space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                          issue.severity === 'Warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-indigo-500/20 text-indigo-400'
                        }`}>{issue.severity}</span>
                        <h4 className="text-xs font-semibold text-slate-200">{issue.issue}</h4>
                      </div>
                      <p className="text-[10px] text-slate-400 ml-0.5">{issue.fix}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Plan Improvements timeline */}
              <div className="p-5 rounded-2xl glass-panel shadow-glass">
                <h3 className="font-display font-bold text-sm text-white mb-4">Step-by-Step Improvement Plan</h3>
                <div className="relative border-l border-white/5 pl-4 ml-2 space-y-5">
                  {scanResult.actionTimeline.map((step: any) => (
                    <div key={step.step} className="relative">
                      {/* Step Circle bullet */}
                      <span className="absolute -left-[25px] top-0.5 w-4.5 h-4.5 rounded-full bg-slate-900 border border-indigo-500 flex items-center justify-center text-[9px] font-bold text-indigo-300">
                        {step.step}
                      </span>
                      <h4 className="text-xs font-semibold text-white">{step.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ) : null}
        </div>

      </div>

    </div>
  );
};
