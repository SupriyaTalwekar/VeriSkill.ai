-- ====================================================
-- VERISKILL AI / SKILLCHAIN DATABASE ARCHITECTURE SCHEMAS
-- Suitable for PostgreSQL (Relational) and MongoDB (NoSQL)
-- ====================================================

-- ----------------------------------------------------
-- POSTGRESQL (RELATIONAL DB SCHEMA)
-- ----------------------------------------------------

-- Users Table (Core account credential details)
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    trust_score INT DEFAULT 50 CHECK (trust_score BETWEEN 0 AND 100),
    meta_mask_address VARCHAR(42),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Verified Skills Table (Dynamic competency scores matching user progress)
CREATE TABLE user_skills (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    skill_name VARCHAR(100) NOT NULL,
    competency_level INT CHECK (competency_level BETWEEN 0 AND 100),
    is_verified BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, skill_name)
);

-- Certificates Register (Matches hashes submitted to the blockchain smart contract)
CREATE TABLE certificates (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE SET NULL,
    certificate_name VARCHAR(255) NOT NULL,
    issuer_academy VARCHAR(255) NOT NULL,
    recipient_name VARCHAR(255) NOT NULL,
    issue_date DATE NOT NULL,
    file_sha256 VARCHAR(64) UNIQUE NOT NULL,
    blockchain_txn_hash VARCHAR(66) UNIQUE NOT NULL,
    block_number BIGINT NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Roadmaps Table (Active milestones paths generated for users)
CREATE TABLE roadmaps (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    target_role VARCHAR(100) NOT NULL,
    target_company VARCHAR(100) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    overall_progress INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Roadmap Nodes / Milestones Table
CREATE TABLE roadmap_nodes (
    id VARCHAR(50) PRIMARY KEY,
    roadmap_id VARCHAR(50) REFERENCES roadmaps(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    sort_order INT NOT NULL
);

-- Checklist tasks under each roadmap node (courses, projects)
CREATE TABLE roadmap_tasks (
    id VARCHAR(50) PRIMARY KEY,
    node_id VARCHAR(50) REFERENCES roadmap_nodes(id) ON DELETE CASCADE,
    task_type VARCHAR(20) CHECK (task_type IN ('course', 'project')),
    name VARCHAR(255) NOT NULL,
    duration VARCHAR(50), -- for courses
    is_completed BOOLEAN DEFAULT FALSE
);


-- ----------------------------------------------------
-- MONGODB (NOSQL COLLECTION STRUCTURE LAYOUTS)
-- ----------------------------------------------------

/*
1. Users & Profiles Collection: 'users'
{
  "_id": ObjectId("6e4c73bb9d300445d4a13bfd"),
  "username": "alex",
  "email": "alex@veriskill.ai",
  "passwordHash": "$2b$10$xyz...",
  "trustScore": 72,
  "metaMaskAddress": "0x6c4c3e8e2e6c4c3e8e2e",
  "skills": [
    { "name": "React/Next.js", "level": 85, "verified": true },
    { "name": "TypeScript", "level": 75, "verified": true },
    { "name": "Solidity", "level": 40, "verified": false }
  ],
  "createdAt": ISODate("2026-05-24T20:32:55Z")
}

2. Certificates Collection: 'certificates'
{
  "_id": ObjectId("6e4c73bb9d300445d4a13bfe"),
  "userId": "usr-1",
  "certName": "Advanced React Development Specialization",
  "issuer": "Meta Academy",
  "recipientName": "Alex Rivera",
  "issueDate": "2026-02-14",
  "hash": "6e4c73bb9d300445d4a13bfd68c92a2a0ebbb6d58129df40ea67df56c3fa1853",
  "smartContractDetails": {
    "contractAddress": "0x6c4c3e8e2e6c4c3e8e2ef8e74567ac8b56f8f745778a82",
    "transactionHash": "0x9d304f32a76db2c219d3ee50bcff6192a821e25e367cf6a528ad68565a0b73cb",
    "blockNumber": 14592031,
    "gasUsed": 78452
  },
  "isRevoked": false,
  "registeredAt": ISODate("2026-05-24T20:34:00Z")
}

3. Roadmaps Collection: 'roadmaps'
{
  "_id": ObjectId("6e4c73bb9d300445d4a13bff"),
  "userId": "usr-1",
  "targetRole": "Full Stack Web3 Developer",
  "targetCompany": "Stripe",
  "duration": "3 Months",
  "nodes": [
    {
      "nodeId": "node-1",
      "title": "Block 1: Solidity Smart Contracts",
      "duration": "Month 1",
      "description": "Establish foundational blockchain logic variables, functions, and gas-conscious execution paths.",
      "courses": [
        { "name": "Solidity Programming 101 (CryptoZombies Academy)", "duration": "12 hours", "completed": true },
        { "name": "Ethereum EVM & Client Architectures (ConsenSys)", "duration": "8 hours", "completed": false }
      ],
      "projects": [
        { "name": "Deploy a verified Multi-Signature Wallet on Sepolia testnet", "completed": true }
      ],
      "interviewPrep": [
        "What is the difference between transfer, send, and call?",
        "Detail reentrancy and how to secure contract logic balances."
      ]
    }
  ]
}
*/
