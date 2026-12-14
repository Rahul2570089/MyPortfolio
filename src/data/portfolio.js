export const profile = {
  name: 'Rahul Shinde',
  initials: 'RS',
  role: 'Backend & DevOps Engineer',
  currentRole: 'Software Engineer at Crest Data',
  location: 'Ahmedabad, Gujarat, India',
  email: 'rahulshinde5285@gmail.com',
  summary:
    'I build backend services and cloud-native systems that are reliable, observable, and easy to operate. My work spans Python and Go APIs, distributed workflows, containerized deployments, AWS infrastructure, and applied AI systems.',
  heroSummary:
    'Backend systems, cloud infrastructure, and automation for teams that need software to stay up and scale predictably.',
  links: {
    github: 'https://github.com/Rahul2570089',
    linkedin: 'https://www.linkedin.com/in/rahul-shinde-b8b7351b9/',
    leetcode: 'https://leetcode.com/u/rs2570089/',
    hackerrank: 'https://www.hackerrank.com/rahul_226',
  },
};

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Crest Data',
    period: 'Nov 2023 - Present',
    location: 'Ahmedabad, India',
    bullets: [
      'Built Python automation for health checks across 100+ Tomcat VMs, Redis, MySQL, and RabbitMQ, reducing QA validation time from three weeks to 45 minutes.',
      'Developed high-performance REST APIs in Go with Gin, layered routes/handlers/services/repositories, GORM, PostgreSQL, and middleware for auth, logging, and validation.',
      'Contributed to an AI-native monitoring platform using Python, FastAPI, PostgreSQL, and Temporal workflows for scheduled jobs and event processing at scale.',
      'Designed alert normalization logic that extracts metric, threshold, and severity fields for automated LLM-assisted root cause analysis.',
    ],
    skills: ['Python', 'Go', 'FastAPI', 'PostgreSQL', 'Temporal', 'Redis', 'RabbitMQ', 'AWS'],
  },
  {
    role: 'Software Developer',
    company: 'Cosyugma Info',
    period: 'May 2023 - Aug 2023',
    location: 'Remote',
    bullets: [
      'Developed Flutter/Dart user interfaces and integrated REST APIs into production client workflows.',
      'Implemented video and audio calling experiences with VideoSDK.live.',
      'Participated in CI/CD testing, quality assurance, and bug-fix cycles.',
    ],
    skills: ['Flutter', 'Dart', 'REST APIs', 'VideoSDK', 'CI/CD'],
  },
];

export const projects = [
  {
    title: 'AutoScaler',
    subtitle: 'Cloud-aware auto-scaling control plane',
    description:
      'A Go service that reconciles desired and actual capacity using step and scheduled scaling policies, AWS EC2/ELB/CloudWatch signals, and persistent scaling activity logs.',
    stack: ['Go', 'Gin', 'AWS EC2', 'ELB', 'CloudWatch', 'BadgerDB'],
    highlights: [
      'Reconciliation loop for launch and termination decisions across availability zones',
      'Step-adjustment policy engine with min/max capacity safeguards',
      'Scheduled scaling actions and auditable activity records',
    ],
    repo: 'https://github.com/Rahul2570089/AutoScaler',
    accent: 'cyan',
  },
  {
    title: 'Multimodal Product Search',
    subtitle: 'RAG-powered commerce search',
    description:
      'An AI search backend that combines text and image queries with semantic retrieval, vector search, and product metadata stored in PostgreSQL.',
    stack: ['Python', 'FastAPI', 'LangChain', 'OpenCLIP', 'ChromaDB', 'PostgreSQL', 'Docker'],
    highlights: [
      'Cross-modal retrieval for text and image product search',
      'RAG pipeline with sentence transformers and vector indexing',
      'Containerized API, database, and ChromaDB services',
    ],
    repo: 'https://github.com/Rahul2570089/Multimodal-search',
    accent: 'violet',
  },
  {
    title: 'Object Storage',
    subtitle: 'Self-hosted S3-style storage server',
    description:
      'A Go storage service for cold data with automatic compression, lifecycle expiry, SHA-256 integrity checks, and an aws s3-style CLI.',
    stack: ['Go', 'CLI', 'Compression', 'Lifecycle Rules', 'SHA-256'],
    highlights: [
      'Single-binary server with no external database dependency',
      'Crash-safe uploads and verified downloads',
      'Per-bucket lifecycle policies for automatic expiry',
    ],
    repo: 'https://github.com/Rahul2570089/Object-Storage',
    accent: 'green',
  },
  {
    title: 'API Gateway',
    subtitle: 'FastAPI to gRPC microservices gateway',
    description:
      'A distributed microservices demo where a FastAPI gateway authenticates requests and routes traffic to gRPC users, jobs, and pipeline services on Kubernetes.',
    stack: ['Python', 'FastAPI', 'gRPC', 'Protocol Buffers', 'Docker', 'Kubernetes', 'GitHub Actions'],
    highlights: [
      'JWT-secured HTTP entrypoint for internal gRPC services',
      'Service discovery and deployment manifests for Kubernetes',
      'CI/CD workflow for containerized microservices',
    ],
    repo: 'https://github.com/Rahul2570089/API-Gateway',
    accent: 'amber',
  },
  {
    title: 'GoLambda',
    subtitle: 'Dynamic Go serverless runtime',
    description:
      'A lightweight platform for registering Go functions, compiling them at runtime, and exposing them through HTTP endpoints or cron schedules.',
    stack: ['Go', 'REST API', 'Cron', 'Dynamic Compilation', 'Structured Logging'],
    highlights: [
      'Runtime function registration and metadata registry',
      'Automatic compilation into executable binaries',
      'HTTP and scheduled invocation paths',
    ],
    repo: 'https://github.com/Rahul2570089/Golambda',
    accent: 'blue',
  },
  {
    title: 'TCP Load Balancer',
    subtitle: 'Async Rust TCP proxy',
    description:
      'A Tokio-based TCP load balancer that accepts client connections, distributes them across backends, and forwards bidirectional traffic streams.',
    stack: ['Rust', 'Tokio', 'TCP', 'Async I/O'],
    highlights: [
      'Round-robin backend selection with atomic counters',
      'Concurrent client-to-backend and backend-to-client forwarding',
      'Minimal async runtime for low-overhead proxying',
    ],
    repo: 'https://github.com/Rahul2570089/tcp-loadbalancer',
    accent: 'rose',
  },
];

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'Go', 'Rust', 'JavaScript', 'TypeScript', 'SQL', 'Dart'],
  },
  {
    title: 'Backend & Data',
    items: ['FastAPI', 'Gin', 'gRPC', 'REST APIs', 'PostgreSQL', 'MySQL', 'Redis', 'RabbitMQ', 'Temporal'],
  },
  {
    title: 'Cloud & Platform',
    items: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'GitHub Actions', 'Observability', 'Automation'],
  },
  {
    title: 'AI & Search',
    items: ['LangChain', 'RAG', 'ChromaDB', 'OpenCLIP', 'Vector Search', 'LLM Workflows'],
  },
];

export const highlights = [
  'Software Engineer at Crest Data, working on backend services, automation, and AI-native monitoring systems.',
  'Institute-level winner of the Solving for India Hackathon by GeeksforGeeks x Google Cloud & AMD.',
  'Advanced to the regional rounds of the GeeksforGeeks x Google Cloud & AMD Hackathon.',
  'HackerRank Problem Solving (Basic) certified.',
  'B.Tech in Information Technology from Dharmsinh Desai University, 2020-2024.',
];

export const education = [
  {
    degree: 'Bachelor of Technology - Information Technology',
    school: 'Dharmsinh Desai University',
    period: '2020 - 2024',
    location: 'Nadiad, Gujarat, India',
    note: 'Focused on software development, cloud technologies, and practical engineering projects.',
  },
];

export const codingProfiles = [
  {
    name: 'GitHub',
    username: '@Rahul2570089',
    description: 'Public repositories, backend systems, cloud projects, and experiments.',
    url: profile.links.github,
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    username: 'rahul-shinde-b8b7351b9',
    description: 'Experience, projects, certifications, and professional updates.',
    url: profile.links.linkedin,
    icon: 'linkedin',
  },
  {
    name: 'LeetCode',
    username: 'rs2570089',
    description: 'Data structures, algorithms, and problem-solving practice.',
    url: profile.links.leetcode,
    icon: 'leetcode',
  },
  {
    name: 'HackerRank',
    username: 'rahul_226',
    description: 'Coding challenges and problem-solving certifications.',
    url: profile.links.hackerrank,
    icon: 'hackerrank',
  },
];
