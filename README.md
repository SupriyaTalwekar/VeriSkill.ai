# VeriSkill AI | Decentralized Career Mentor & Verification Platform

VeriSkill AI (also known as **SkillChain AI**) is a production-level, startup-style full-stack platform designed to solve real-world hiring issues: forged credentials, resume inflation, generic static career roads, and high recruiting validation overheads.

By merging **Generative AI** (via adaptive mentoring & resume parsing) and **Blockchain Ledger Audits** (via SHA-256 certificate hashing on-chain), VeriSkill AI establishes a zero-knowledge trust standard for candidates and hiring managers alike.

---

## 🚀 Key Modules & Features

1. **AI Career Mentor Chatbot**: An interactive chatbot integrated into the workspace console. Features mock voice input visualizers, prompt suggestions, and markdown/code syntax rendering.
2. **AI Resume Analyzer**: Mock-upload PDF resumes to generate compatibility indices, identify missing core keywords, flag formatting errors, and produce a step-by-step action plan.
3. **Blockchain Certificate Verifier**: Drag-and-drop credentials to calculate SHA-256 cryptohashes locally. The system validates the hash against registered smart contract records.
4. **AI Skill Assessment Center**: Timed coding and MCQ assessments. Integrates proctored webcam face alignment mock feeds, keystroke auditee logs, and global leaderboards.
5. **Learning Roadmap Generator**: Takes user goals, current skills, target timelines, and company targets (e.g., Stripe, Google) to map out interactive trees of milestones.
6. **Recruiter Verification Hub**: A recruiter console to search candidate catalogs, compare profile heatmaps, shortlist applicants, and verify ledger logs.
7. **SkillChain Ledger Explorer**: A public block explorer displaying block height records, gas rates, validator nodes, and mined transaction hashes.

---

## 🛠️ Technology Stack

* **Frontend**: React.js, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide Icons, Canvas-Confetti.
* **Backend**: Node.js, Express, JWT Auth, Multer.
* **Smart Contracts**: Solidity contract examples (`SkillChainCertificate.sol`).
* **Database**: PostgreSQL (relational schemas) and MongoDB (NoSQL schema formats) blueprints.

---

## 📂 Project Structure

```text
veriskill-ai/
├── backend/
│   └── server.js                 # Express API server, JWT auth & NLP parser mocks
├── contracts/
│   └── SkillChainCertificate.sol # Solidity smart contract registry code
├── database/
│   └── schema.sql                # SQL (Postgres) & NoSQL (MongoDB) collections
├── src/
│   ├── components/
│   │   ├── Header.tsx            # Theme switcher, wallet notifications
│   │   ├── Sidebar.tsx           # Futuristic glassmorphic navigation
│   │   └── ThemeContext.tsx      # Core context (global state, wallet connection, mock DB)
│   ├── pages/
│   │   ├── CareerMentor.tsx      # RAG-ready chatbot view with voice visualizer
│   │   ├── CertificateVerifier.tsx # Hashing validator & MetaMask connections
│   │   ├── Dashboard.tsx         # User metrics console (Recharts radar matrix)
│   │   ├── Explorer.tsx          # Real-time ledger block miner observer
│   │   ├── LandingPage.tsx       # Silicon Valley hero & feature showcases
│   │   ├── RoadmapGenerator.tsx  # Dynamic interactive milestones tree
│   │   ├── RecruiterPortal.tsx   # Candidate heatmaps, shortlist & fraud audit
│   │   └── SkillVerification.tsx # MCQ tests, proctor logs & webcam stream
│   ├── App.tsx                   # Panel router
│   ├── index.css                 # Custom glassmorphic styles & floating gradients
│   └── main.tsx                  # Vite DOM mounting
├── package.json                  # Scripts and dependencies declarations
├── tsconfig.json                 # TypeScript compiler parameters
├── tailwind.config.js            # Design system config (custom animations & shadows)
└── README.md                     # Documentation
```

---

## 🔮 Branding & Logo Concept

* **Name**: VeriSkill AI / SkillChain AI
* **Visual Identity**: Cyberpunk clean. High contrast Dark Mode using Deep Slate backgrounds (`#0B0F19`) overlaid with glassmorphic cards, glowing radial gradients, and neon accent highlights (Indigo, Emerald, Violet, and Amber).
* **Logo Emblem**: A shield encasing a glowing central CPU core (represented by the `Cpu` icon in the sidebar). It signifies security, cryptographic immutability, and cognitive AI mentorship.

---

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server (Frontend + API Backend)
```bash
npm start
```
This runs:
* The Frontend Console on: `http://localhost:3000`
* The Mock API Server on: `http://localhost:5000`

---

## 📜 Smart Contract & API Specification

### Contract Deployment
The solidity file `contracts/SkillChainCertificate.sol` can be compiled using Hardhat/Truffle and deployed to Polygon Amoy or Ethereum Sepolia testnets.
* `registerCertificate(bytes32 _certHash, string _name, string _issuer, string _recipient, uint256 _issueDate)`: Logs document hash to immutable storage.
* `verifyHash(bytes32 _certHash)`: View function returning validity boolean.

### Rest API Endpoints
* `POST /api/auth/login` - Authenticate profile and issue JWT.
* `POST /api/mentor/chat` - Query RAG chatbot for career suggestions.
* `POST /api/resume/analyze` - NLP resume parser auditing keywords & formatting.
* `POST /api/blockchain/register` - Mock transaction mining to write hash.
* `GET /api/blockchain/verify/:hash` - Return validator block details.
