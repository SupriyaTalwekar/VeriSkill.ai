import React, { useState } from 'react';
import { useApp, Certificate } from '../components/ThemeContext';
import { 
  ShieldCheck, 
  ShieldAlert, 
  FileUp, 
  RefreshCw, 
  Link as LinkIcon,
  Search,
  Wallet,
  CheckCircle2,
  FileSignature
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CertificateVerifier: React.FC = () => {
  const { certificates, addCertificate } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [isHashing, setIsHashing] = useState(false);
  const [computedHash, setComputedHash] = useState('');
  const [verifyResult, setVerifyResult] = useState<Certificate | null>(null);
  const [searchHash, setSearchHash] = useState('');
  const [showError, setShowError] = useState(false);
  
  // Registering mock variables
  const [regName, setRegName] = useState('');
  const [regIssuer, setRegIssuer] = useState('');
  const [showRegisterPanel, setShowRegisterPanel] = useState(false);

  // Deterministic Mock SHA256 calculator based on inputs
  const calculateMockHash = (name: string, size: number): string => {
    let str = name + size.toString() + 'veriskillkey';
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return `${hex}f3bb9d300445d4a13bfd68c92a2a0ebbb6d58129df40ea67df56c3fa${hex}`;
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (selectedFile: File) => {
    setFile(selectedFile);
    setIsHashing(true);
    setVerifyResult(null);
    setShowError(false);

    // Simulate scanning/hashing wait
    setTimeout(() => {
      setIsHashing(false);
      const hash = calculateMockHash(selectedFile.name, selectedFile.size);
      setComputedHash(hash);

      // Check if hash matches registered certificates
      const match = certificates.find(c => c.hash === hash || selectedFile.name.toLowerCase().includes(c.name.toLowerCase().split(' ')[0]));
      
      if (match) {
        setVerifyResult({
          ...match,
          isVerified: true
        });
      } else {
        setShowError(true);
      }
    }, 2000);
  };

  const handleSearchHash = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchHash.trim()) return;

    const match = certificates.find(c => c.hash.toLowerCase() === searchHash.toLowerCase() || c.txHash.toLowerCase() === searchHash.toLowerCase());
    
    if (match) {
      setVerifyResult(match);
      setShowError(false);
    } else {
      setVerifyResult(null);
      setShowError(true);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regIssuer.trim()) return;

    const randSize = Math.floor(Math.random() * 50000) + 1000;
    const generatedHash = calculateMockHash(regName, randSize);

    addCertificate({
      id: 'cert-' + Date.now(),
      name: regName,
      issuer: regIssuer,
      recipient: 'Alex Rivera (You)',
      issueDate: new Date().toISOString().substring(0, 10),
      hash: generatedHash,
      isVerified: true,
      status: 'valid'
    });

    setRegName('');
    setRegIssuer('');
    setShowRegisterPanel(false);
  };

  return (
    <div className="p-6 space-y-6 text-slate-200">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-lg font-display font-extrabold text-white flex items-center">
          Decentralized Credential Verify <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">Polygon Contract Linked</span>
        </h2>
        <p className="text-[10px] text-slate-400">Cryptographically audit educational credentials. Drag a certificate PDF to generate its local SHA-256 block hash check.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: UPLOAD & VERIFY ACTION BOXES */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* DRAG DROP ZONE */}
          <div 
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="p-8 rounded-2xl glass-panel shadow-glass text-center border-dashed border-2 border-white/10 hover:border-indigo-500/30 transition-all relative group"
          >
            <input 
              type="file" 
              accept=".pdf,.png,.jpg" 
              onChange={handleFileSelect} 
              className="absolute inset-0 opacity-0 cursor-pointer z-20" 
            />
            
            <div className="relative z-10 space-y-4">
              <div className="p-4 bg-indigo-500/10 text-indigo-400 rounded-2xl inline-flex border border-indigo-500/20 group-hover:scale-105 transition-all">
                <FileUp size={28} />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white">Upload Certificate to Audit</h3>
                <p className="text-[10px] text-slate-400 mt-1">Files remain private. Hashing is performed locally in-browser.</p>
              </div>
              <span className="inline-block text-[10px] px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-slate-300">
                Browse PDF / Image
              </span>
            </div>
          </div>

          {/* QUERY BY HASH / TX ID SEARCH */}
          <div className="p-5 rounded-2xl glass-panel shadow-glass">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Query by Registry Identifier</span>
            <form onSubmit={handleSearchHash} className="flex space-x-2 text-xs">
              <div className="flex-1 flex items-center space-x-2 bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2.5">
                <Search size={14} className="text-slate-500" />
                <input 
                  type="text" 
                  value={searchHash}
                  onChange={(e) => setSearchHash(e.target.value)}
                  placeholder="Paste SHA-256 certificate hash or tx hash..." 
                  className="bg-transparent border-none w-full text-slate-300 focus:outline-none placeholder-slate-600 font-mono text-[10px]" 
                />
              </div>
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 rounded-xl text-xs transition-colors"
              >
                Query
              </button>
            </form>
          </div>

          {/* VERIFY PROGRESS STATE LOADER */}
          {isHashing && (
            <div className="p-6 rounded-2xl glass-panel text-center shadow-glass space-y-4">
              <RefreshCw size={24} className="animate-spin text-indigo-400 mx-auto" />
              <div>
                <h4 className="text-xs font-semibold text-white">Mining Cryptographic Hash...</h4>
                <p className="text-[9px] text-slate-500 mt-1 font-mono">&gt; SHA256 (File Contents) = Processing</p>
              </div>
            </div>
          )}

          {/* REGISTER CERTIFICATE PANEL MOCK */}
          {!showRegisterPanel ? (
            <button 
              onClick={() => setShowRegisterPanel(true)}
              className="w-full py-3 rounded-xl border border-dashed border-white/10 hover:border-indigo-500/20 text-slate-400 hover:text-white transition-all text-xs font-semibold"
            >
              + Self-Register Certificate (Simulate Smart Contract Issuance)
            </button>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl glass-panel shadow-glass space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-xs text-white">Register Certificate Contract</h3>
                <button onClick={() => setShowRegisterPanel(false)} className="text-[10px] text-slate-500 hover:underline">Cancel</button>
              </div>

              <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-400">Certificate Name</label>
                  <input 
                    type="text" 
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. AWS Cloud Practitioner Cert" 
                    className="w-full bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2 text-slate-300 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400">Issuer Academy</label>
                  <input 
                    type="text" 
                    value={regIssuer}
                    onChange={(e) => setRegIssuer(e.target.value)}
                    placeholder="e.g. Amazon Web Services Inc." 
                    className="w-full bg-slate-900 border border-white/5 rounded-xl px-3.5 py-2 text-slate-300 focus:outline-none"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-violet-500 text-white font-semibold rounded-xl text-xs shadow-glow-purple"
                >
                  Write to Smart Contract Log (Polygon Testnet)
                </button>
              </form>
            </motion.div>
          )}

        </div>

        {/* RIGHT COLUMN: DETAILED VERIFICATION FEEDBACK */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {verifyResult ? (
              /* GREEN SUCCESS PANEL */
              <motion.div 
                key="success"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="p-6 rounded-2xl glass-panel border-emerald-500/20 bg-emerald-500/5 shadow-glass space-y-6"
              >
                <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
                  <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-sm text-emerald-400">Authenticity Validated</h3>
                    <p className="text-[9px] text-slate-400 font-mono mt-0.5">Checked at Block #{verifyResult.blockNumber}</p>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <span className="text-slate-500 block">Certificate Name</span>
                    <span className="text-white font-semibold text-sm">{verifyResult.name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-slate-500 block">Issuer Academy</span>
                      <span className="text-slate-300 font-semibold">{verifyResult.issuer}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Issued To</span>
                      <span className="text-slate-300 font-semibold">{verifyResult.recipient}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-slate-500 block">Registry Smart Contract</span>
                      <span className="text-slate-400 font-mono text-[9px]">0x6c4c3e8e2e...f8e7</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Gas Used to Register</span>
                      <span className="text-slate-400 font-mono text-[10px]">78,452 Gwei</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Certificate SHA-256 Cryptohash</span>
                    <span className="text-indigo-300 font-mono text-[9px] break-all block p-2 bg-slate-950 rounded border border-white/5 mt-1">{verifyResult.hash}</span>
                  </div>
                </div>
              </motion.div>
            ) : showError ? (
              /* ORANGE/RED WARNING PANEL */
              <motion.div 
                key="error"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="p-6 rounded-2xl glass-panel border-rose-500/20 bg-rose-500/5 shadow-glass space-y-4 text-center"
              >
                <div className="p-3 bg-rose-500/10 text-rose-400 rounded-full inline-flex border border-rose-500/20 animate-pulse">
                  <ShieldAlert size={32} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm text-rose-400">Authenticity Verification Failure</h3>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto">The certificate hash could not be retrieved from the current ledger records. The file may have been altered or has not yet been registered.</p>
                </div>
                {computedHash && (
                  <div className="text-left bg-slate-950/60 p-3.5 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Computed Hash</span>
                    <span className="text-rose-400 font-mono text-[9px] break-all block">{computedHash}</span>
                  </div>
                )}
              </motion.div>
            ) : (
              /* DEFAULT INSTRUCTIONS PANEL */
              <div className="h-full min-h-[350px] rounded-2xl glass-panel shadow-glass flex flex-col items-center justify-center text-center p-6 border border-white/5">
                <FileSignature size={40} className="text-slate-500 mb-3" />
                <h3 className="font-display font-bold text-sm text-slate-300">Awaiting Certificate Audit</h3>
                <p className="text-[10px] text-slate-500 mt-1 max-w-xs">Drop a document on the drag-zone or query a hash manually. Results retrieve immutable registry state signatures immediately.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};
