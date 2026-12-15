export const PROFILE = {
  name: 'Rahul Shinde',
  initials: 'RS',
  role: 'Software Engineer',
  company: 'Crest Data',
  location: 'Ahmedabad, India',
  email: 'rahulshinde5285@gmail.com',
  headline: 'Building resilient distributed systems, cloud infrastructure, and backend services.',
  bio: 'Software Engineer at Crest Data with a B.Tech in Information Technology from Dharmsinh Desai University. I build reliable, scalable software that solves real-world problems, with a focus on backend development, distributed systems, and cloud technologies.',
  highlights: [
    { label: 'Experience', value: '2.5+ Years', detail: 'Software Engineer @ Crest Data' },
    { label: 'GitHub', value: '32 Repos', detail: 'Go · Python · Rust · Dart' },
    { label: 'LeetCode', value: '283 Solved', detail: '104E · 155M · 24H' },
    { label: 'HackerRank', value: '5★ Gold', detail: 'Problem Solving' },
  ],
};

// Strictly limited to LinkedIn, GitHub, LeetCode, and HackerRank
export const PLATFORM_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Rahul2570089',
    url: 'https://github.com/Rahul2570089',
    stat: '32 Public Repositories',
    detail: 'Systems programming, distributed storage, Go/Rust infrastructure, and AI microservices.',
    badges: ['Pull Shark', 'YOLO', 'Go · Python · Rust'],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'rahul-shinde-b8b7351b9',
    url: 'https://www.linkedin.com/in/rahul-shinde-b8b7351b9/',
    stat: 'Software Engineer @ Crest Data',
    detail: 'Professional background, engineering experience, and career milestones.',
    badges: ['Crest Data', 'DDU IT ’24', 'Ahmedabad'],
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@rs2570089',
    url: 'https://leetcode.com/u/rs2570089/',
    stat: '283 Problems Solved',
    detail: '104 Easy · 155 Medium · 24 Hard across 18 rated contests.',
    badges: ['100 Days Badge', '50 Days Badge', '18 Contests'],
    breakdown: {
      total: 283,
      easy: 104,
      medium: 155,
      hard: 24,
    },
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    handle: '@rahul_226',
    url: 'https://www.hackerrank.com/profile/rahul_226',
    stat: '5★ Problem Solving',
    detail: 'Certified in Problem Solving (Basic).',
    badges: ['5★ Problem Solving', 'Verified Cert'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'Crest Data',
    location: 'Ahmedabad, India',
    period: 'May 2024 — Present',
    current: true,
    summary:
      'Working as a full-time Software Engineer building scalable backend systems, cloud integrations, and production software solutions.',
    tags: ['Python', 'Go', 'Distributed Systems', 'Cloud & DevOps'],
  },
  {
    role: 'Software Developer',
    company: 'Cosyugma Info LLP',
    location: 'India',
    period: 'May 2023 — Aug 2023',
    current: false,
    summary:
      'Developed cross-platform mobile application features in Flutter with REST API integrations and responsive UI architecture.',
    tags: ['Flutter', 'Dart', 'Mobile Development'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'Dharmsinh Desai University (DDIT)',
    location: 'Nadiad, Gujarat',
    period: 'Oct 2020 — May 2024',
    highlights: [
      'Graduated in Information Technology with strong coursework in Data Structures, Algorithms, Operating Systems, DBMS, and Computer Networks.',
      'Mobile Dev Team Member at Google Developer Student Clubs (GDSC) DDU; won the CSI × GDSC Flutter UI Challenge.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['Go', 'Python', 'Rust', 'C++', 'SQL', 'Dart', 'JavaScript'],
  },
  {
    title: 'Backend & Systems',
    items: ['FastAPI', 'gRPC & Protobuf', 'Gin', 'Tokio', 'RabbitMQ', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Cloud & Infra',
    items: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Helm'],
  },
  {
    title: 'AI',
    items: ['LangChain', 'VectorDB', 'RAG'],
  },
  {
    title: 'Observability',
    items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Coralogix', 'OpenSearch', 'ELK Stack'],
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'systems', label: 'Systems & Cloud' },
  { id: 'backend-ai', label: 'Backend & AI' },
  { id: 'fullstack', label: 'Full-Stack & Mobile' },
];

export const PROJECTS = [
  {
    id: 'object-storage',
    title: 'Object-Storage',
    category: 'systems',
    year: '2026',
    language: 'Go',
    featured: true,
    description:
      'Self-hosted S3-compatible object storage server and CLI built in Go with zero external DB dependencies. Features automatic Zstd compression, crash-safe atomic uploads, SHA-256 byte verification, prefix lifecycle expiry rules, and Prometheus metrics.',
    stack: ['Go', 'Zstd', 'Prometheus', 'HTTP Range', 'CLI'],
    repoUrl: 'https://github.com/Rahul2570089/Object-Storage',
  },
  {
    id: 'autoscaler',
    title: 'AutoScaler',
    category: 'systems',
    year: '2026',
    language: 'Go',
    featured: true,
    description:
      'Cloud auto-scaling control plane built with Go, Gin, and AWS SDK v2 (EC2, ELBv2, CloudWatch). Implements policy evaluation, instance health monitoring, reconciliation loops, and OpenTelemetry instrumentation.',
    stack: ['Go', 'AWS SDK v2', 'Gin', 'OpenTelemetry'],
    repoUrl: 'https://github.com/Rahul2570089/AutoScaler',
  },
  {
    id: 'multimodal-search',
    title: 'Multimodal Product Search (RAG)',
    category: 'backend-ai',
    year: '2026',
    language: 'Python',
    featured: true,
    description:
      'AI-powered e-commerce search engine supporting text, visual, and cross-modal retrieval. Combines FastAPI, LangChain, OpenCLIP, Sentence-Transformers, ChromaDB, PostgreSQL, and adaptive fusion ranking behind Nginx.',
    stack: ['Python', 'FastAPI', 'LangChain', 'OpenCLIP', 'ChromaDB', 'PostgreSQL'],
    repoUrl: 'https://github.com/Rahul2570089/Multimodal-search',
  },
  {
    id: 'tcp-loadbalancer',
    title: 'TCP Load Balancer',
    category: 'systems',
    year: '2026',
    language: 'Rust',
    featured: true,
    description:
      'Asynchronous Layer-4 TCP reverse proxy and load balancer written in Rust with Tokio, featuring lock-free atomic round-robin scheduling and full-duplex bidirectional stream forwarding.',
    stack: ['Rust', 'Tokio', 'TCP/IP', 'Async I/O'],
    repoUrl: 'https://github.com/Rahul2570089/tcp-loadbalancer',
  },
  {
    id: 'golambda',
    title: 'GoLambda (Serverless FaaS)',
    category: 'systems',
    year: '2025',
    language: 'Go',
    featured: false,
    description:
      'Lightweight serverless function runtime in Go that accepts dynamically submitted code, compiles executables on the fly, and invokes functions via HTTP triggers or second-precision cron schedules.',
    stack: ['Go', 'Cron', 'REST API', 'Logrus'],
    repoUrl: 'https://github.com/Rahul2570089/Golambda',
  },
  {
    id: 'api-gateway',
    title: 'API Gateway & gRPC Microservices',
    category: 'backend-ai',
    year: '2025',
    language: 'Python',
    featured: false,
    description:
      'Distributed microservices platform with a FastAPI gateway handling JWT auth and routing HTTP requests to gRPC Users, Jobs, and Pipeline services, packaged with Kubernetes manifests.',
    stack: ['Python', 'FastAPI', 'gRPC', 'Protobuf', 'Kubernetes'],
    repoUrl: 'https://github.com/Rahul2570089/API-Gateway',
  },
  {
    id: 'opay',
    title: 'oPay Payment App',
    category: 'fullstack',
    year: '2023',
    language: 'Dart',
    featured: false,
    description:
      'Full-stack UPI payment prototype built with Flutter, a Dart Serverpod backend, and Dockerized PostgreSQL supporting end-to-end CRUD workflows.',
    stack: ['Flutter', 'Dart', 'Serverpod', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/Rahul2570089/Online-payment-app-dummy-',
  },
  {
    id: 'stockops',
    title: 'StockOps App & Service',
    category: 'fullstack',
    year: '2023',
    language: 'Dart',
    featured: false,
    description:
      'Cross-platform equity tracking and market news application backed by a containerized Spring Boot REST API and PostgreSQL database.',
    stack: ['Flutter', 'Spring Boot', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/Rahul2570089/StockOps-flutter-springboot',
  },
];

export const CONTACT_FORM_ACTION = 'https://formsubmit.co/24a23ab16ac8c359b7c3409196acc054';
