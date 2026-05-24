/**
 * VeriSkill AI / SkillChain AI API server mockup
 * Suitable for startup demos, portfolios, and deployment.
 */
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import multer from 'multer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'skillchain-hyper-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// Setup Multer for simulated resume uploads
const upload = multer({ dest: 'uploads/' });

// In-memory mock database
const db = {
  users: [
    { id: 'usr-1', username: 'alex', password: 'password123', email: 'alex@veriskill.ai', trustScore: 72 }
  ],
  verifiedCredentials: [
    {
      id: 'cred-101',
      recipient: '0x6c4c3e8e2e6c4c3e8e2e',
      certName: 'Advanced React Development Specialization',
      hash: '6e4c73bb9d300445d4a13bfd68c92a2a0ebbb6d58129df40ea67df56c3fa1853',
      issuer: 'Meta Academy',
      block: 14592031,
      txn: '0x9d304f32a76db2c219d3ee50bcff6192a821e25e367cf6a528ad68565a0b73cb'
    }
  ]
};

// ----------------------------------------------------
// AUTHENTICATION ENDPOINTS
// ----------------------------------------------------

// User Login (returns JWT)
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credential signatures.' });
  }

  const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ message: 'Authorization granted', token, user: { username: user.username, email: user.email, trustScore: user.trustScore } });
});

// User Registration
app.post('/api/auth/register', (req, res) => {
  const { username, password, email } = req.body;
  if (db.users.find(u => u.username === username)) {
    return res.status(400).json({ error: 'Username already registered.' });
  }

  const newUser = { id: 'usr-' + Date.now(), username, password, email, trustScore: 50 };
  db.users.push(newUser);
  res.status(201).json({ message: 'User profile created', userId: newUser.id });
});

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Token missing.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Forbidden. Invalid signatures.' });
    req.user = user;
    next();
  });
};

// ----------------------------------------------------
// CAREER MENTOR CHAT & ROADMAPS (RAG SIMULATOR)
// ----------------------------------------------------

app.post('/api/mentor/chat', (req, res) => {
  const { message, history } = req.body;
  
  // Here we would run vector database checks (LangChain similarity search)
  // e.g. const docs = await vectorStore.similaritySearch(message);
  // and pass source files to a Gemini / OpenAI pipeline
  
  // Fallback mock prompt responses
  let reply = "I've analyzed your query. To target top-tier software roles, focus on writing modular React layouts, mastering data structures, and proving skills via on-chain certification hashes.";
  
  if (message.toLowerCase().includes('react')) {
    reply = "React proficiency is highly sought after. Master hooks optimization (useMemo, useCallback), concurrent hydration layers, and routing schemas like Next.js App directory structures.";
  } else if (message.toLowerCase().includes('solidity') || message.toLowerCase().includes('blockchain')) {
    reply = "Solidity smart contracts require strict safety boundaries. Master checks-effects-interactions coding styles to block reentrancy loops. I recommend deploying basic contracts on the Polygon testnet.";
  }

  res.json({
    reply,
    ragSourceDocs: [
      { docId: 'rag-01', title: 'React Performance Auditing Guide.pdf', matchRating: 0.94 },
      { docId: 'rag-04', title: 'Solidity Reentrancy Safeguards.md', matchRating: 0.81 }
    ]
  });
});

// ----------------------------------------------------
// RESUME ATS PARSING LOGIC
// ----------------------------------------------------
app.post('/api/resume/analyze', upload.single('resume'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded.' });
  }

  // Simulate parsing and NLP analysis
  const mockAtsScore = 84;
  res.json({
    filename: req.file.originalname,
    atsScore: mockAtsScore,
    roleCompatibilities: [
      { role: 'Full Stack Engineer', compatibility: 90 },
      { role: 'AI/ML Engineer', compatibility: 68 }
    ],
    missingKeywords: ['Docker', 'Solidity', 'PyTorch', 'Kubernetes'],
    formattingReport: {
      warnings: ['Two-column resume grids can cause index mismatches in legacy scanners.'],
      recommendations: ['Utilize standard round bullet points for readability.']
    }
  });
});

// ----------------------------------------------------
// BLOCKCHAIN IMMUTABLE LOGS ENDPOINTS
// ----------------------------------------------------

// Verify certificate hash against registry
app.get('/api/blockchain/verify/:hash', (req, res) => {
  const { hash } = req.params;
  const match = db.verifiedCredentials.find(c => c.hash.toLowerCase() === hash.toLowerCase());

  if (match) {
    return res.json({ status: 'VALIDATED', message: 'Authenticity proof confirmed in smart contract ledger.', record: match });
  }

  res.status(404).json({ status: 'INVALID', message: 'No registered ledger entry matches the computed hash.' });
});

// Register certificate hash
app.post('/api/blockchain/register', (req, res) => {
  const { certName, recipient, issuer, hash } = req.body;
  
  if (db.verifiedCredentials.find(c => c.hash === hash)) {
    return res.status(400).json({ error: 'Hash already cataloged in ledger logs.' });
  }

  const block = 14780000 + Math.floor(Math.random() * 50000);
  const txn = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
  
  const record = {
    id: 'cred-' + Date.now(),
    recipient,
    certName,
    hash,
    issuer,
    block,
    txn
  };

  db.verifiedCredentials.push(record);
  res.status(201).json({ message: 'On-chain log registry generated', block, transactionHash: txn });
});

app.listen(PORT, () => {
  console.log(`VeriSkill AI API server listening on port ${PORT}`);
});
