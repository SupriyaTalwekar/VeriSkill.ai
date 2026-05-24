import React, { useState, useRef, useEffect } from 'react';
import { useApp, Message } from '../components/ThemeContext';
import { 
  Send, 
  Mic, 
  MicOff, 
  Cpu, 
  Sparkles,
  Terminal,
  RefreshCw,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CareerMentor: React.FC = () => {
  const { chatMessages, setChatMessages, skills } = useApp();
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    'Recommend learning path for Blockchain',
    'Prepare me for React senior interview questions',
    'Suggest ML project ideas for FAANG',
    'Explain how RAG and vector DBs work',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isTyping]);

  // Simulated AI response generator
  const getAIResponse = (userQuery: string): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const query = userQuery.toLowerCase();
        
        if (query.includes('blockchain') || query.includes('smart contract') || query.includes('solidity')) {
          resolve(`Here is a structured **Blockchain & Smart Contract Developer** learning path:

### Phase 1: Core Fundamentals (Weeks 1-3)
- Understand **Cryptography basics**: hashing (SHA-256), public/private key pairs, and digital signatures.
- Learn standard consensus models (Proof of Work vs. Proof of Stake).

### Phase 2: Solidity Mastery (Weeks 4-8)
- Write contract code. Here is a simple ERC-20 proof balance tracker:
\`\`\`solidity
pragma solidity ^0.8.20;

contract TokenBalance {
    mapping(address => uint256) public balances;

    function setBalance(address _user, uint256 _amount) public {
        balances[_user] = _amount;
    }
}
\`\`\`
- Learn security best practices (Reentrancy, SafeMath, gas optimization variables).

### Phase 3: Web3 Integration (Weeks 9-12)
- Configure **Ethers.js** or **Web3.js** script pipelines.
- Build React interface widgets that query contract states using **MetaMask Provider** connectors.`);
        } 
        
        else if (query.includes('react') || query.includes('senior') || query.includes('interview')) {
          resolve(`To prepare for senior **React & Frontend Engineering** interviews, focus on these critical areas:

### 1. State Management & Render Cycles
- **Q**: How does React reconcile virtual DOM trees?
  * **Answer**: It uses the Fiber algorithm, performing dry reconciliation walks and batching update operations.
- **Q**: When should you use \`useMemo\` and \`useCallback\`?
  * **Answer**: Use them to prevent expensive recalculations and block child component rerenders, but avoid wrapping everything since memoization carries initial heap overhead.

### 2. Rendering Architectures
- Understand hydration mismatches in **Next.js** SSR / SSG.
- Outline Server Components (RSC) vs Client Components.

Here is a typical Custom Hook implementation for fetching data securely:
\`\`\`typescript
import { useState, useEffect } from 'react';

export function useFetchData<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return { data, loading };
}
\`\`\`
`);
        } 
        
        else if (query.includes('ml') || query.includes('ai') || query.includes('project')) {
          resolve(`Here are 3 premium portfolio projects for **AI/ML/Data Science** roles:

1. **Multimodal RAG Pipeline with VectorDBs**
   - **Tech**: LangChain, Pinecone/Chroma, LlamaIndex, OpenAI API.
   - **Core**: Upload documents, extract embeddings, perform similarity searches, and prompt LLM response structures. Shows solid production understanding.

2. **Decentralized Reputation Engine**
   - **Tech**: Node.js, PyTorch, Solidity.
   - **Core**: Analyze developer commit logs and wallet signatures using simple linear regressors to flag bad profiles.

3. **Fine-Tuning Local Transformers**
   - **Tech**: HuggingFace, LoRA, PyTorch.
   - **Core**: Build a text classifier fine-tuned on custom support datasets.`);
        } 
        
        else if (query.includes('rag') || query.includes('vector db')) {
          resolve(`**Retrieval-Augmented Generation (RAG)** is a design pattern that fetches external source information before querying the LLM.

### Architecture Workflow:
1. **Ingest Phase**: Files are split into text chunks.
2. **Embedding Phase**: Chunks are processed by models (e.g., \`text-embedding-ada-002\`) into numeric vector representations.
3. **Storage**: Vectors are cataloged in index nodes (Pinecone, PGVector, Chroma).
4. **Retrieval**: User prompt is hashed into a vector. Similarity search retrieves nearest source chunks.
5. **Generation**: Prompt + Source Chunks are bundled and submitted to OpenAI/Gemini to write a highly contextual response.`);
        } 
        
        else {
          resolve(`Based on your career profile (AI Trust Score: **${skills.length} verified metrics**), I suggest establishing a **Next.js / Web3 development target**. 

Would you like me to:
1. Recommend **learning resources**?
2. Help prepare a **mock interview scenario**?
3. Review specific code block errors?`);
        }
      }, 1500);
    });
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: 'um-' + Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const reply = await getAIResponse(text);

    const aiMsg: Message = {
      id: 'am-' + Date.now(),
      sender: 'ai',
      text: reply,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputText('Suggest ML project ideas for FAANG');
      }, 3000);
    }
  };

  // Basic Markdown-like text formatter
  const renderMessageContent = (text: string) => {
    const parts = text.split(/(\`\`\`[a-z]*[\s\S]*?\`\`\`)/g);
    
    return parts.map((part, i) => {
      // Code Block detection
      if (part.startsWith('```')) {
        const lines = part.split('\n');
        const lang = lines[0].replace('```', '') || 'code';
        const code = lines.slice(1, -1).join('\n');
        return (
          <div key={i} className="my-3 rounded-xl border border-white/5 overflow-hidden shadow-glass">
            <div className="bg-slate-900 px-4 py-2 border-b border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center"><Terminal size={12} className="mr-1 text-indigo-400" /> {lang.toUpperCase()}</span>
              <button 
                onClick={() => navigator.clipboard.writeText(code)}
                className="hover:text-white transition-colors"
              >
                Copy Code
              </button>
            </div>
            <pre className="bg-[#0D1117] p-4 text-xs font-mono text-indigo-200 overflow-x-auto leading-relaxed">
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      // Format simple bold text, bullet points
      const lines = part.split('\n');
      return (
        <div key={i} className="space-y-1.5 text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
          {lines.map((line, li) => {
            let renderedLine = line;
            
            // Check for list bullet
            const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
            if (isBullet) {
              renderedLine = line.replace(/^[\-\*]\s+/, '');
            }

            // Bold styling matcher
            const boldParts = renderedLine.split(/(\*\*.*?\*\*)/g);
            const lineContent = boldParts.map((bp, bpi) => {
              if (bp.startsWith('**') && bp.endsWith('**')) {
                return <strong key={bpi} className="text-white font-semibold">{bp.slice(2, -2)}</strong>;
              }
              // Inline code matchers
              const inlineCodeParts = bp.split(/(\`.*?\`)/g);
              return inlineCodeParts.map((icp, icpi) => {
                if (icp.startsWith('`') && icp.endsWith('`')) {
                  return <code key={icpi} className="bg-slate-800 text-indigo-300 font-mono text-xs px-1 py-0.5 rounded border border-white/5">{icp.slice(1, -1)}</code>;
                }
                return icp;
              });
            });

            return isBullet ? (
              <li key={li} className="list-disc ml-5 pl-1 text-slate-300 mt-1">{lineContent}</li>
            ) : (
              <p key={li} className={line.trim() === '' ? 'h-2' : ''}>{lineContent}</p>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div className="p-6 h-[calc(100vh-6rem)] flex flex-col justify-between text-slate-200 space-y-4">
      {/* Top Title Section */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
            <Cpu size={20} className="animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-lg font-display font-extrabold text-white flex items-center">
              AI Career Mentor <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">RAG READY</span>
            </h2>
            <p className="text-[10px] text-slate-400">Consult, debug, plan learning path sequences, and run interview checks.</p>
          </div>
        </div>
        <button 
          onClick={() => setChatMessages([chatMessages[0]])}
          className="p-2 bg-white/5 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-all"
          title="Reset chat"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* CHAT LOGS WINDOW */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 max-h-[calc(100vh-20rem)] min-h-[300px]">
        {chatMessages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex space-x-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto justify-end flex-row-reverse space-x-reverse' : ''}`}
          >
            <div className={`p-2 w-8 h-8 rounded-lg flex items-center justify-center border flex-shrink-0 ${
              msg.sender === 'user' 
                ? 'bg-indigo-600 border-indigo-500 text-white' 
                : 'bg-slate-900 border-white/5 text-indigo-400 shadow-glass-inset'
            }`}>
              {msg.sender === 'user' ? 'U' : <Sparkles size={14} className="animate-pulse" />}
            </div>
            
            <div className={`p-4 rounded-2xl ${
              msg.sender === 'user' 
                ? 'bg-gradient-to-tr from-indigo-600/80 to-indigo-700/80 border border-indigo-500/20 text-white' 
                : 'glass-panel text-slate-300 shadow-glass-inset'
            }`}>
              {renderMessageContent(msg.text)}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex space-x-3 max-w-sm">
            <div className="p-2 w-8 h-8 rounded-lg bg-slate-900 border border-white/5 text-indigo-400 flex items-center justify-center flex-shrink-0">
              <Sparkles size={14} className="animate-spin-slow" />
            </div>
            <div className="p-4 rounded-2xl glass-panel text-slate-400 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT AREA SHELL */}
      <div className="space-y-3">
        {/* Suggestion Prompt pills */}
        {chatMessages.length === 1 && (
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 max-w-full">
            {suggestedPrompts.map((prompt, i) => (
              <button 
                key={i}
                onClick={() => handleSendMessage(prompt)}
                className="text-[10px] font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all flex items-center space-x-1 flex-shrink-0"
              >
                <BookOpen size={10} />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        )}

        {/* Text Input Row */}
        <div className="flex items-center space-x-2.5">
          {/* Voice Input Button */}
          <button 
            onClick={handleVoiceInput}
            className={`p-3 rounded-xl border transition-all ${
              isRecording 
                ? 'bg-rose-500/20 border-rose-500 text-rose-400 shadow-glow-emerald animate-pulse'
                : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            title="Speech Voice Input Placeholder"
          >
            {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
          </button>

          {/* Input text box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }} 
            className="flex-1 flex items-center space-x-2 bg-slate-900/60 border border-white/5 rounded-xl px-4 py-2.5"
          >
            {isRecording && (
              <div className="flex items-center space-x-1 mr-3">
                <span className="w-1 bg-rose-400 rounded h-4 voice-bar-anim" style={{ animationDelay: '0.1s' }}></span>
                <span className="w-1 bg-rose-400 rounded h-4 voice-bar-anim" style={{ animationDelay: '0.3s' }}></span>
                <span className="w-1 bg-rose-400 rounded h-4 voice-bar-anim" style={{ animationDelay: '0.5s' }}></span>
              </div>
            )}
            
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isRecording ? 'Listening...' : 'Ask your AI Career Mentor anything...'}
              disabled={isRecording}
              className="bg-transparent border-none text-xs md:text-sm w-full text-slate-200 focus:outline-none placeholder-slate-500" 
            />
            
            <button 
              type="submit"
              disabled={!inputText.trim()}
              className="p-1 text-indigo-400 hover:text-indigo-300 disabled:text-slate-600 transition-colors"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
