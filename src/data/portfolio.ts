export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'edge' | 'app' | 'ai' | 'data' | 'cloud';
}

export interface ProjectItem {
  id: 'claimai' | 'travelmind' | 'careerpilot';
  name: string;
  subtitle: string;
  category: string;
  summary: string;
  fullDescription: string;
  githubUrl: string;
  liveUrl: string;
  liveNote: string;
  swaggerUrl?: string;
  statusLabel: string;
  accentColor: string;
  metrics: ProjectMetric[];
  features: string[];
  challenges: ProjectChallenge[];
  deployment: {
    hosting: string;
    cicd: string;
    database: string;
    security: string;
  };
  techStack: string[];
  topStack: string[];
  architectureCaption: string;
}

export const PERSONAL_INFO = {
  name: 'Ayush Raj',
  initials: 'AR',
  role: 'Gen AI Engineer',
  headlineTag: 'Gen AI Engineer · Noida, India',
  tagline: 'Building reliable, production-ready AI applications with LLMs, RAG, and Agentic AI.',
  summary:
    'Gen AI Engineer experienced in building production LLM applications, Hybrid RAG pipelines, and agentic workflows using Python, FastAPI, LangChain, LangGraph, and MCP. Skilled in PostgreSQL, pgvector, OCR / Document AI, Docker, and AWS deployments with GitHub Actions OIDC CI/CD.',
  location: 'Noida, India',
  country: 'India',
  email: 'ayushrajar1610@gmail.com',
  githubUrl: 'https://github.com/Ayush1016',
  githubHandle: 'github.com/Ayush1016',
  linkedinUrl: 'https://www.linkedin.com/in/ayushraj1610',
  linkedinHandle: 'linkedin.com/in/ayushraj1610',
  resumePath: '/Ayush_Raj_GenAI_Engineer_Resume.pdf?v=20261226-2',
  resumeFileName: 'Ayush_Raj_GenAI_Engineer_Resume.pdf',
};

export const HERO_SNAPSHOT_METRICS = [
  { label: 'ClaimAI RAG Recall@1', value: '96.15%', sub: '100% Recall@3/5 (32 cases)' },
  { label: 'Live QA Latency Cut', value: '−80.8%', sub: '44.3s → 8.5s via ONNX + caching' },
  { label: 'Deployed GenAI Systems', value: '3 Apps', sub: 'AWS EC2, Lambda, ECR, S3, OIDC' },
  { label: 'External APIs & Feeds', value: '10+', sub: 'Maps, Weather, Flights, Job APIs' },
];

export const ABOUT_PARAGRAPHS = [
  'I am a Gen AI Engineer based in Noida, India, focused on taking LLM applications from concept to reliable, cloud-deployed production systems. Currently working at Tata Consultancy Services (TCS) on the UnitedHealth Group (UHG) project, I build grounded RAG pipelines and FastAPI backend services for insurance claim workflows.',
  'My engineering work spans end-to-end AI system design — from document intelligence, OCR, and hybrid vector retrieval with PostgreSQL/pgvector to stateful agentic orchestration using LangGraph and MCP. I care deeply about measurable accuracy, low latency, deterministic business logic, security hardening, and zero-secret GitHub Actions OIDC deployments on AWS.',
];

export const EDUCATION = {
  degree: 'B.E. in Computer Science & Engineering',
  institution: 'Chandigarh University',
  location: 'Punjab, India',
  period: '2021 – 2025',
};

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Generative AI & LLMs',
    description: 'Production language model integration, structured outputs, and document intelligence',
    skills: ['LLMs', 'Prompt Engineering', 'NLP', 'OpenRouter API', 'ONNX Runtime', 'OCR / Document AI', 'RapidOCR'],
  },
  {
    title: 'RAG & Agentic AI',
    description: 'Grounded retrieval pipelines, stateful multi-node orchestration, and tool servers',
    skills: ['Hybrid RAG', 'LangChain', 'LangGraph', 'MCP', 'Embeddings', 'RRF Reranking', 'Semantic Search'],
  },
  {
    title: 'Programming',
    description: 'Core languages powering AI services, SQL workflows, and typed web interfaces',
    skills: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Java'],
  },
  {
    title: 'Backend Engineering',
    description: 'Schema-validated async APIs, ORM migrations, and automated test suites',
    skills: ['FastAPI', 'Spring Boot', 'REST APIs', 'Pydantic v2', 'SQLAlchemy 2', 'Alembic', 'Pytest', 'Playwright'],
  },
  {
    title: 'Cloud & DevOps',
    description: 'Containerized AWS hosting, serverless compute, and keyless OIDC automation',
    skills: ['AWS EC2', 'AWS Lambda', 'API Gateway v2', 'ECR', 'S3', 'IAM', 'SSM', 'Docker', 'GitHub Actions', 'CI/CD (OIDC)'],
  },
  {
    title: 'Databases & Infrastructure',
    description: 'Vector-enabled relational storage, reverse proxies, and operational hardening',
    skills: ['PostgreSQL 16/18', 'pgvector', 'Neon PostgreSQL', 'Caddy', 'Nginx', 'CloudWatch Logs', 'Git / GitHub'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'claimai',
    name: 'ClaimAI',
    subtitle: 'Health Insurance Claim Assistant',
    category: 'Hybrid RAG · Document AI · LangGraph',
    summary:
      'AI-powered health insurance claim processing platform combining multimodal OCR, 384-d pgvector Hybrid RAG, a 7-node LangGraph workflow, and deterministic INR reimbursement validation.',
    fullDescription:
      'ClaimAI helps policyholders, claim reviewers, and administrators parse multi-page health insurance policies, extract hospital bills and lab reports using local ONNX RapidOCR, compute deterministic INR reimbursement estimates, detect billing anomalies, and ask policy-grounded questions with page-level citations.',
    githubUrl: 'https://github.com/Ayush1016/Claim-AI',
    liveUrl: 'http://98.84.40.45',
    swaggerUrl: 'http://98.84.40.45/docs',
    liveNote:
      'Hosted on AWS EC2 (us-east-1) behind Caddy. Public IP may be offline when the instance is stopped.',
    statusLabel: 'AWS EC2 · Docker',
    accentColor: 'sky',
    topStack: ['Python', 'FastAPI', 'LangGraph', 'pgvector', 'RapidOCR', 'AWS EC2'],
    techStack: [
      'Python 3.11',
      'FastAPI',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'LangGraph',
      'LangChain Core',
      'PostgreSQL 16',
      'pgvector',
      'ONNX Runtime',
      'RapidOCR',
      'PyMuPDF',
      'pdfplumber',
      'OpenCV',
      'scikit-learn',
      'OpenRouter API',
      'Docker',
      'Caddy',
      'AWS EC2',
      'ECR',
      'S3',
      'IAM',
      'SSM',
      'GitHub Actions (OIDC)',
    ],
    metrics: [
      { label: 'RAG Recall@1', value: '96.15%', detail: '100% Recall@3/5 · 0.9808 MRR' },
      { label: 'Policy Extraction', value: '100%', detail: '39/39 terms · 12/12 doc types' },
      { label: 'Field Accuracy', value: '98.65%', detail: '73/74 exact ground-truth fields' },
      { label: 'QA Latency Cut', value: '−80.8%', detail: '44.3s → 8.5s live OpenRouter' },
      { label: 'Docker Image Size', value: '−62.2%', detail: '3.62 GB → 1.37 GB' },
      { label: 'Idle Stack RAM', value: '−74.9%', detail: '1,736 MiB → 435 MiB (7→2 ctr)' },
    ],
    features: [
      '7-node stateful LangGraph workflow covering policy ingestion, bill parsing, claim validation, anomaly detection, and appeal PDF generation.',
      'Hybrid RAG combining 384-d pgvector semantic search and PostgreSQL full-text search via Reciprocal Rank Fusion (RRF) with page-level citations.',
      'Multimodal Document AI & local ONNX RapidOCR pipeline for native PDFs, itemized table invoices, discharge summaries, and scanned receipts.',
      'Deterministic pure-Python Decimal INR reimbursement calculator plus IsolationForest billing anomaly detection.',
      'Pre-LLM PII redaction (Aadhaar, PAN, phone, email, DOB), role-based access (Policyholder, Reviewer, Admin), and IDOR isolation.',
      'Locust load-tested up to 20 concurrent users (1,721 requests in 20s, 87.37 RPS, 0.0% error rate, P50 98 ms using mocked LLM).',
    ],
    challenges: [
      {
        challenge: 'Heavy ML container footprint and slow cold starts',
        solution:
          'Replaced PyTorch/sentence-transformers, Redis, Celery, and Nginx with ONNX Runtime (all-MiniLM-L6-v2), in-process background workers, and direct FastAPI SPA serving — cutting containers from 7 to 2, image size by 62.2%, and RAM by 74.9% with 1.0000 cosine parity.',
      },
      {
        challenge: 'High latency and intermittent errors on live LLM Q&A',
        solution:
          'Implemented singleton model-cooldown caching and structured grounding prompts, reducing live OpenRouter end-to-end QA latency by 80.8% (44.3s → 8.5s) with explicit abstention on unsupported queries.',
      },
      {
        challenge: 'Sensitive health/identity documents leaving the backend',
        solution:
          'Added pre-LLM PII redaction, strict SQL/document user isolation (11/11 IDOR checks passed), prompt-injection blocking (4/4), and private encrypted EBS + S3 daily backups.',
      },
    ],
    deployment: {
      hosting: 'AWS EC2 (us-east-1) · 2-container Docker Compose behind Caddy',
      cicd: 'GitHub Actions (deploy.yml) via AWS IAM OIDC → ECR → SSM deploy',
      database: 'PostgreSQL 16 + pgvector (vector(384)) with encrypted daily S3 backups',
      security: 'PII redaction, JWT auth, isolated DB/API ports, HTTPS & security hardening',
    },
    architectureCaption:
      'Single-EC2 hardened two-container stack serving FastAPI + React SPA alongside PostgreSQL 16 (pgvector), ONNX embeddings, RapidOCR, and OpenRouter.',
  },
  {
    id: 'travelmind',
    name: 'TravelMind AI',
    subtitle: 'AI Intelligent Travel Management Agent',
    category: 'Agentic AI · LangGraph · MCP',
    summary:
      'Conversational AI travel planning agent using LangGraph and MCP tool servers to generate grounded itineraries, optimize budgets, compare flights/routes, and replan dynamically.',
    fullDescription:
      'TravelMind AI is a full-stack GenAI travel management platform combining a single LangGraph workflow, Model Context Protocol (MCP) tool servers, and 6 real-world APIs for verifiable venues, 16-day weather forecasts, road routing, group expense splitting, human-in-the-loop booking approval, and PDF itinerary export.',
    githubUrl: 'https://github.com/Ayush1016/TravelMindAI',
    liveUrl: 'https://dive-easier-critics-burst.trycloudflare.com',
    liveNote:
      'Hosted on AWS EC2 (ap-south-1) via Cloudflare Quick Tunnel. Ephemeral hostname may rotate on tunnel restart.',
    statusLabel: 'AWS EC2 · MCP Agent',
    accentColor: 'cyan',
    topStack: ['Python', 'LangGraph', 'MCP', 'FastAPI', 'PostgreSQL', 'AWS EC2'],
    techStack: [
      'Python 3.11+',
      'FastAPI',
      'React 18',
      'TypeScript',
      'Tailwind CSS 4',
      'Leaflet',
      'LangChain',
      'LangGraph',
      'MCP',
      'PostgreSQL 16',
      'SQLAlchemy 2.x',
      'Alembic',
      'Open-Meteo API',
      'OpenStreetMap Nominatim',
      'Overpass API',
      'OSRM Routing',
      'Google Maps',
      'Duffel Sandbox API',
      'PyMuPDF',
      'Docker',
      'Nginx',
      'AWS EC2 (ARM64)',
      'ECR',
      'S3',
      'SSM',
      'GitHub Actions (OIDC)',
      'Playwright',
      'Pytest',
    ],
    metrics: [
      { label: 'Live External APIs', value: '6 APIs', detail: 'Weather, Maps, Places, Flights' },
      { label: 'CI/CD Workflows', value: '3 OIDC', detail: 'Backend, Frontend & Rollback' },
      { label: 'Inbound EC2 Ports', value: '0 Open', detail: 'SSM + Cloudflare Tunnel mode' },
      { label: 'Automated Tests', value: '10 Suites', detail: 'Pytest modules + Playwright E2E' },
    ],
    features: [
      'Conversational AI travel copilot built with LangChain, LangGraph, and MCP tool servers for itinerary generation and one-click dynamic replanning.',
      'Integrated 6 external APIs: Open-Meteo 16-day forecasts, OpenStreetMap Nominatim, Overpass API, OSRM road routing, Google Maps, and Duffel Sandbox flights.',
      'Budget-aware itinerary optimization with planned vs. confirmed vs. actual expense tracking and group split-settlement calculations.',
      'Human-in-the-loop booking approval workflow, weather-aware packing checklists, and downloadable PDF itinerary export.',
      'Interactive Leaflet/Google Maps UI with numbered visit-order markers, nearby essentials lookup, and Street View / panorama fallback.',
      'Confirmation PDF metadata extraction for flights/hotels and expiring token-based group trip invitations.',
    ],
    challenges: [
      {
        challenge: 'Preventing LLM hallucination of fake venues, coordinates, or prices',
        solution:
          'Grounded the LangGraph agent with Pydantic-validated structured outputs and MCP tools backed by OpenStreetMap (Nominatim/Overpass), OSRM routing, and Duffel Sandbox, with honest fallback labels when keys are unset.',
      },
      {
        challenge: 'Exposing an EC2 host safely without managing open SSH or DB ports',
        solution:
          'Configured EC2 (ap-south-1, ARM64 t4g.small) with 0 inbound Security Group rules, loopback Nginx + Cloudflare Quick Tunnel, AWS SSM administration, X-Origin-Verify shared-secret middleware (hmac.compare_digest), and IMDSv2 enforcement.',
      },
      {
        challenge: 'Safe deployments and fast recovery across frontend and backend',
        solution:
          'Split CI/CD into 3 GitHub Actions OIDC workflows (deploy-backend.yml, deploy-frontend.yml, rollback-backend.yml) backed by private S3 SPA sync and daily systemd pg_dump backups to encrypted S3.',
      },
    ],
    deployment: {
      hosting: 'AWS EC2 t4g.small ARM64 (ap-south-1) · Loopback Nginx + Cloudflare Quick Tunnel',
      cicd: '3 GitHub Actions OIDC workflows (backend, frontend, rollback)',
      database: 'PostgreSQL 16 (SQLAlchemy 2 + Alembic) · Daily encrypted S3 backups',
      security: '0 inbound ports, SSM-only admin, X-Origin-Verify HMAC, JWT entropy check, non-root Docker',
    },
    architectureCaption:
      'Zero-inbound-port EC2 ARM64 deployment routing HTTPS through Cloudflare Tunnel → loopback Nginx → FastAPI/LangGraph/MCP + internal PostgreSQL 16.',
  },
  {
    id: 'careerpilot',
    name: 'CareerPilot AI',
    subtitle: 'AI-Powered Resume & Job Intelligence Platform',
    category: 'Serverless GenAI · AWS Lambda · RAG',
    summary:
      'Full-stack AI career platform combining resume parsing, deterministic ATS & JD matching, India/global authorized job discovery, live FX conversion, and interview prep on serverless AWS.',
    fullDescription:
      'CareerPilot AI unifies resume auditing, multi-source job discovery, missing-keyword gap analysis, factual resume tailoring (PDF/DOCX export), AI interview coaching, local TF-IDF RAG career chat, and an 8-stage application tracker — deployed live on a single-origin HTTPS AWS Lambda + API Gateway HTTP API v2 stack.',
    githubUrl: 'https://github.com/Ayush1016/CareerPilot-AI',
    liveUrl: 'https://maokw0po6h.execute-api.us-east-1.amazonaws.com',
    swaggerUrl: 'https://maokw0po6h.execute-api.us-east-1.amazonaws.com/api/health',
    liveNote:
      'Live single-origin HTTPS production deployment on AWS Lambda + API Gateway HTTP API v2 + Neon PostgreSQL 18.',
    statusLabel: 'Live · AWS Lambda',
    accentColor: 'blue',
    topStack: ['Python', 'React', 'TypeScript', 'OpenRouter', 'Neon PG', 'AWS Lambda'],
    techStack: [
      'Python 3.13',
      'FastAPI',
      'Mangum',
      'React 18',
      'TypeScript',
      'Vite',
      'Lucide Icons',
      'OpenRouter API',
      'LangChain',
      'Pydantic v2',
      'SQLAlchemy 2.0',
      'Neon PostgreSQL 18',
      'PyMuPDF',
      'python-docx',
      'AWS Lambda',
      'API Gateway HTTP v2',
      'ECR',
      'S3',
      'CloudWatch Logs',
      'EventBridge',
      'AWS SAM',
      'GitHub Actions (OIDC)',
      'Pytest',
      'Vitest',
    ],
    metrics: [
      { label: 'Active Job Feeds', value: '4 + 6', detail: '4 active + 6 configurable adapters' },
      { label: 'Database Schema', value: '21 Tables', detail: 'Neon PostgreSQL 18 (SSL)' },
      { label: 'Automated Tests', value: '39 Pass', detail: '36 Pytest + 3 Vitest' },
      { label: 'Hosting Architecture', value: 'Serverless', detail: 'Single-origin HTTPS · AWS Lambda' },
    ],
    features: [
      'PDF/DOCX resume upload & parsing (PyMuPDF, python-docx) with date-verified experience calculation (overlap deduplication) and deterministic 8-category quality scoring.',
      'India & global job discovery across 4 active authorized feeds (Greenhouse, The Muse, Remotive, Arbeitnow) plus 6 configurable/partner adapters (Lever, Ashby, Jooble, Adzuna, Naukri, LinkedIn) and manual URL import.',
      'Multi-source deduplication via canonical URL + SHA-256 hash, content-change detection, freshness/expiry tracking, and per-source health monitoring.',
      'INR/LPA and international salary normalization with live FX currency conversion (open.er-api.com / Frankfurter) and missing-keyword gap analysis.',
      'OpenRouter + LangChain structured rewriting, tailored PDF/DOCX export, role-specific AI Interview Coach, and local TF-IDF RAG career assistant.',
      '8-stage Smart Application Tracker, persistent scheduler state with concurrency lock, in-app notifications, and audit logs.',
    ],
    challenges: [
      {
        challenge: 'Preventing fabricated experience years, fake jobs, or CORS errors',
        solution:
          'Built a deterministic overlap-deduplicating experience engine, strict zero-scraping authorized feed adapters with honest status reporting, and single-origin HTTPS serving of both React SPA and FastAPI from API Gateway HTTP API v2.',
      },
      {
        challenge: 'Reliable serverless deployment on AWS',
        solution:
          'Packaged FastAPI + bundled SPA into an AWS Lambda x86_64 container via Mangum (with cold-start DB init), Neon PostgreSQL 18 (SSL), 14-day CloudWatch Logs, private AES-256 S3 backup, and AWS SAM deployed via GitHub Actions OIDC.',
      },
      {
        challenge: 'Handling flaky third-party job APIs and rate limits cleanly',
        solution:
          'Engineered a shared HTTP helper with timeouts, exponential-backoff retries, 401/403 access_denied and 429 Retry-After handling, malformed JSON rejection, and persistent per-source health tracking.',
      },
    ],
    deployment: {
      hosting: 'AWS Lambda (x86_64 container) + API Gateway HTTP API v2 (single-origin HTTPS)',
      cicd: 'GitHub Actions OIDC (deploy.yml) running Pytest/Vitest → AWS SAM deploy → S3 sync',
      database: 'Neon PostgreSQL 18 (us-east-1, SSL) · 21 normalized tables',
      security: 'Zero-long-lived-keys OIDC, AES-256 S3 bucket, explicit error handling, 14-day CloudWatch',
    },
    architectureCaption:
      'Serverless single-origin HTTPS architecture uniting React SPA, FastAPI on AWS Lambda (Mangum), Neon PostgreSQL 18, OpenRouter, and authorized job/FX feeds.',
  },
];

export interface ExperienceItem {
  company: string;
  role: string;
  project: string;
  location: string;
  period: string;
  current: boolean;
  bullets: string[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Tata Consultancy Services (TCS)',
    role: 'Gen AI Engineer',
    project: 'UnitedHealth Group (UHG) Project',
    location: 'Noida, India',
    period: 'Feb 2026 – Present',
    current: true,
    bullets: [
      'Build agentic AI workflows for insurance claim processing—analyzing claim information, retrieving relevant policy knowledge, and recommending decisions with grounded, citation-backed reasons.',
      'Develop LLM, RAG, LangChain, and LangGraph workflows and integrate them into Python and FastAPI backend services with structured, schema-validated outputs.',
      'Investigate production issues through Java logs, SQL data, and backend behavior to diagnose root causes and support reliable claim-workflow execution.',
      'Work with Java, Spring Boot, REST APIs, and SQL to build and maintain backend services alongside development and business teams.',
      'Collaborate with cross-functional engineering and business stakeholders to gather requirements and deliver GenAI and backend features on schedule.',
      'Completed TCS initial backend training in Java, Spring Boot, JDBC, Maven, and SQL, building relational database-backed backend applications.',
    ],
    tags: ['Agentic AI', 'RAG', 'LLMs', 'LangChain', 'LangGraph', 'Python', 'FastAPI', 'Java', 'Spring Boot', 'REST APIs', 'SQL', 'JDBC', 'Maven'],
  },
];

export interface CertificationItem {
  code: string;
  title: string;
  issuer: string;
  focus: string[];
  description: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'AI-103',
    title: 'Developing AI Apps and Agents on Azure',
    issuer: 'Microsoft Azure',
    focus: ['Azure AI', 'AI Agents', 'LLM Apps', 'RAG'],
    description:
      'Designing, building, and integrating generative AI applications, intelligent agents, and cognitive workflows on Microsoft Azure.',
  },
  {
    code: 'AZ-305',
    title: 'Designing Microsoft Azure Infrastructure Solutions',
    issuer: 'Microsoft Azure',
    focus: ['Cloud Architecture', 'Security', 'Reliability', 'Scalability'],
    description:
      'Architecting secure, resilient, and scalable cloud infrastructure solutions spanning compute, storage, networking, identity, and governance.',
  },
];

export interface HighlightItem {
  title: string;
  description: string;
  icon:
    | 'sparkles'
    | 'database'
    | 'workflow'
    | 'fileSearch'
    | 'server'
    | 'container'
    | 'cloud'
    | 'gitBranch'
    | 'shieldCheck';
}

export const ENGINEERING_HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'End-to-End GenAI Development',
    description: 'From problem framing and prompt engineering to full-stack React + FastAPI production apps.',
    icon: 'sparkles',
  },
  {
    title: 'Advanced RAG Pipelines',
    description: 'Hybrid pgvector + full-text search with RRF reranking, page-level citations, and abstention.',
    icon: 'database',
  },
  {
    title: 'Agentic AI Architecture',
    description: 'Stateful multi-node LangGraph workflows, MCP tool servers, and human-in-the-loop approvals.',
    icon: 'workflow',
  },
  {
    title: 'Document Intelligence & OCR',
    description: 'PyMuPDF, pdfplumber, OpenCV, and local ONNX RapidOCR pipelines for complex PDFs and scans.',
    icon: 'fileSearch',
  },
  {
    title: 'Backend & API Engineering',
    description: 'Async FastAPI services, Pydantic schema validation, SQLAlchemy 2, Alembic, and PostgreSQL.',
    icon: 'server',
  },
  {
    title: 'Docker Optimization',
    description: 'Lean multi-stage containers, non-root runtime hardening, and ONNX footprint reductions.',
    icon: 'container',
  },
  {
    title: 'AWS Cloud Infrastructure',
    description: 'Hands-on deployments across EC2, Lambda, API Gateway HTTP v2, ECR, S3, IAM, and SSM.',
    icon: 'cloud',
  },
  {
    title: 'CI/CD Automation',
    description: 'Keyless GitHub Actions OIDC pipelines with automated tests, builds, rollbacks, and smoke checks.',
    icon: 'gitBranch',
  },
  {
    title: 'Production Reliability',
    description: 'PII redaction, IDOR isolation, encrypted S3 backups, load testing, and CloudWatch monitoring.',
    icon: 'shieldCheck',
  },
];
