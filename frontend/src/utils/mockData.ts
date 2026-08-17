import type { Project, Skill, Experience } from '@/types/api';

export const MOCK_PROJECTS: Project[] = [
  {
    _id: 'proj-1',
    title: 'MessPro: Digital Mess Management System',
    slug: 'messpro-digital-mess-management',
    summary: 'Enterprise-grade digital mess management system built with C#, ASP.NET MVC, and SQL Server featuring real-time automated meal billing and member tracking.',
    description_markdown: `
### MessPro Digital System Overview
MessPro is an enterprise-grade digital mess management system designed to streamline daily meal operations, attendance, inventory forecasting, and financial billing for large-scale university and hostel messes.

#### Core Technical Capabilities
- **Automated Billing Engine**: Calculates daily per-head meal costs using dynamic SQL stored procedures and automated batch jobs.
- **Role-Based Access Control (RBAC)**: Secure multi-tier authentication for Administrators, Hostel Wardens, Mess Managers, and Residents.
- **Inventory & Supply Chain**: Tracks raw material consumption and generates automated low-stock alerts.
`,
    problem_statement: 'Manual paper-based hostel mess logs resulted in billing discrepancies, untracked food waste, delayed monthly invoicing, and zero visibility into inventory consumption trends.',
    architecture_breakdown: 'Layered MVC Architecture leveraging ASP.NET Core / MVC, C# backend services, Repository pattern for data access, and Microsoft SQL Server with indexed stored procedures for high-performance transaction queries.',
    impact_metrics: [
      'Reduced monthly billing calculation time by 95% (from 3 days to under 10 minutes)',
      'Eliminated 100% of manual ledger auditing errors across 500+ active mess members',
      'Lowered food waste by 18% through automated weekly meal forecasting algorithms'
    ],
    tech_stack: ['C#', 'ASP.NET MVC', '.NET Core', 'SQL Server', 'Entity Framework', 'Bootstrap'],
    github_url: 'https://github.com/Asif-Hussain',
    live_url: null,
    category: 'dotnet',
    is_featured: true,
    display_order: 1,
    created_at: '2026-01-15T00:00:00Z',
  },
  {
    _id: 'proj-2',
    title: 'Full-Stack E-Commerce Platform',
    slug: 'full-stack-ecommerce-platform',
    summary: 'Modern full-stack online retail platform built using React, Node.js, Express, and MongoDB Atlas with dynamic cart state, JWT auth, and payment gateway integration.',
    description_markdown: `
### Full-Stack Retail Platform Architecture
A scalable, high-concurrency e-commerce ecosystem built from the ground up to deliver sub-second page loads and seamless transactional checkouts.

#### Key Architectural Highlights
- **Single Page Application (SPA)**: Built with React and TypeScript, leveraging optimized client-side routes and state hydration.
- **RESTful Node Backend**: Express API layer implementing JWT authorization, rate limiting, and MongoDB aggregation pipelines.
- **Stripe & PayPal Payment Integration**: Secure payment intent processing and real-time webhook order fulfillment.
`,
    problem_statement: 'Traditional e-commerce templates lack customizable checkout flows, real-time inventory updates across concurrent user sessions, and low-latency product catalog filtering.',
    architecture_breakdown: 'MERN Stack architecture (MongoDB, Express, React, Node.js) with Zustand global state management, Axios request interceptors, and MongoDB Atlas indexing for high-speed full-text search.',
    impact_metrics: [
      'Achieved sub-200ms API response times across product search and filter endpoints',
      'Supported 1,000+ simultaneous shopping sessions with zero cart state synchronization drops',
      'Integrated end-to-end automated unit & API integration testing with 85%+ code coverage'
    ],
    tech_stack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Tailwind CSS', 'Zustand', 'JWT'],
    github_url: 'https://github.com/Asif-Hussain',
    live_url: 'https://github.com/Asif-Hussain',
    category: 'full-stack',
    is_featured: true,
    display_order: 2,
    created_at: '2026-02-10T00:00:00Z',
  },
  {
    _id: 'proj-3',
    title: 'AI / RAG Systems & ML Showcase',
    slug: 'ai-rag-systems-ml-showcase',
    summary: 'Production-grade Retrieval-Augmented Generation (RAG) pipeline & machine learning suite utilizing LangChain, Vector Embeddings, Scikit-learn, and Pandas for enterprise data intelligence.',
    description_markdown: `
### AI & Intelligence Engine Architecture
A modular machine learning and document intelligence ecosystem leveraging state-of-the-art Large Language Models (LLMs) and vector retrieval for accurate domain-specific query synthesis.

#### Core System Components
- **Vector Retrieval Pipeline**: Chunks domain documents and index embeddings into vector databases for context retrieval.
- **LangChain Orchestration**: Dynamic prompt templates, contextual memory buffers, and output parsers.
- **Predictive ML Suite**: Custom regression and classification models built with Scikit-learn and Pandas for data pattern analysis.
`,
    problem_statement: 'Standard LLM queries hallucinate on proprietary data and lack grounding in up-to-date internal organizational knowledge repositories.',
    architecture_breakdown: 'Python RAG stack utilizing LangChain framework, OpenAI/HuggingFace embeddings, Vector database indexing, Flask API wrapper, and Scikit-learn data transformation pipelines.',
    impact_metrics: [
      'Achieved 94%+ answer relevance accuracy score on custom domain knowledge benchmarks',
      'Reduced query retrieval latency to under 350ms using optimized semantic vector search',
      'Automated semantic document ingestion pipeline processing 100+ multi-page PDFs per minute'
    ],
    tech_stack: ['Python', 'LangChain', 'RAG Systems', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask'],
    github_url: 'https://github.com/Asif-Hussain',
    live_url: 'https://github.com/Asif-Hussain',
    category: 'ai-ml',
    is_featured: true,
    display_order: 3,
    created_at: '2026-03-01T00:00:00Z',
  },
];

export const MOCK_SKILLS: Skill[] = [
  // Languages
  { _id: 's-1', name: 'Python', category: 'languages', proficiency_level: 5, icon_name: 'terminal', display_order: 1 },
  { _id: 's-2', name: 'C++', category: 'languages', proficiency_level: 4, icon_name: 'code-2', display_order: 2 },
  { _id: 's-3', name: 'C', category: 'languages', proficiency_level: 4, icon_name: 'file-code', display_order: 3 },
  { _id: 's-4', name: 'JavaScript', category: 'languages', proficiency_level: 5, icon_name: 'code', display_order: 4 },
  { _id: 's-5', name: 'SQL', category: 'languages', proficiency_level: 4, icon_name: 'database', display_order: 5 },
  { _id: 's-6', name: 'Dart', category: 'languages', proficiency_level: 3, icon_name: 'smartphone', display_order: 6 },

  // Frameworks & Web
  { _id: 's-7', name: 'React', category: 'frameworks', proficiency_level: 5, icon_name: 'atom', display_order: 1 },
  { _id: 's-8', name: 'Node.js', category: 'frameworks', proficiency_level: 5, icon_name: 'server', display_order: 2 },
  { _id: 's-9', name: 'ASP.NET MVC', category: 'frameworks', proficiency_level: 4, icon_name: 'layout-grid', display_order: 3 },
  { _id: 's-10', name: '.NET Core', category: 'frameworks', proficiency_level: 4, icon_name: 'boxes', display_order: 4 },
  { _id: 's-11', name: 'Flask', category: 'frameworks', proficiency_level: 4, icon_name: 'flask-conical', display_order: 5 },
  { _id: 's-12', name: 'Flutter', category: 'frameworks', proficiency_level: 3, icon_name: 'tablet-smartphone', display_order: 6 },

  // AI & Data Engineering
  { _id: 's-13', name: 'LangChain', category: 'ai-ml', proficiency_level: 5, icon_name: 'link', display_order: 1 },
  { _id: 's-14', name: 'RAG Systems', category: 'ai-ml', proficiency_level: 5, icon_name: 'brain', display_order: 2 },
  { _id: 's-15', name: 'Scikit-learn', category: 'ai-ml', proficiency_level: 4, icon_name: 'bar-chart-3', display_order: 3 },
  { _id: 's-16', name: 'Pandas', category: 'ai-ml', proficiency_level: 4, icon_name: 'table', display_order: 4 },
  { _id: 's-17', name: 'NumPy', category: 'ai-ml', proficiency_level: 4, icon_name: 'calculator', display_order: 5 },

  // Databases & Tooling
  { _id: 's-18', name: 'MongoDB', category: 'databases', proficiency_level: 5, icon_name: 'database', display_order: 1 },
  { _id: 's-19', name: 'SQL Server', category: 'databases', proficiency_level: 4, icon_name: 'hard-drive', display_order: 2 },
  { _id: 's-20', name: 'Git', category: 'tools', proficiency_level: 5, icon_name: 'git-branch', display_order: 3 },
  { _id: 's-21', name: 'GitHub', category: 'tools', proficiency_level: 5, icon_name: 'github', display_order: 4 },
  { _id: 's-22', name: 'VS Code', category: 'tools', proficiency_level: 5, icon_name: 'monitor', display_order: 5 },
];

export const MOCK_EXPERIENCES: Experience[] = [
  {
    _id: 'exp-1',
    role: 'Bachelor of Science in Computer Science',
    organization: 'University of Engineering and Technology (UET), Lahore',
    period: 'Academic Degree • CGPA: 3.12 / 4.00',
    entry_type: 'education',
    descriptions: [
      'Graduated with strong foundations in Data Structures, Algorithms, Software Engineering, Object-Oriented Programming, and Database Systems.',
      'Developed end-to-end desktop and web software systems as part of rigorous coursework and senior projects.',
      'Achieved a CGPA of 3.12/4.00 while specializing in Full-Stack Web Development, .NET Architecture, and AI/Machine Learning.'
    ],
    skills_used: ['Computer Science', 'Data Structures', 'OOP', 'Software Engineering', 'DBMS', 'Algorithms'],
    additional_info: 'UET Lahore Graduate',
    display_order: 1,
  },
  {
    _id: 'exp-2',
    role: 'Full-Stack & AI Systems Engineer',
    organization: 'Academic & Production Software Projects',
    period: '2023 - Present',
    entry_type: 'work',
    descriptions: [
      'Architected digital software platforms including MessPro (C#, ASP.NET MVC, SQL Server) and full-stack MERN retail systems.',
      'Engineered RAG (Retrieval-Augmented Generation) applications utilizing LangChain, Scikit-learn, and Python for domain data processing.',
      'Designed high-performance React user interfaces with Framer Motion animations and state management using Zustand and React Query.'
    ],
    skills_used: ['React', 'Node.js', 'Django', 'MongoDB', 'Python', 'LangChain', 'C#', '.NET Core'],
    additional_info: 'Full-Stack & AI Expertise',
    display_order: 2,
  },
];
