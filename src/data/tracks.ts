import { InternshipTrack, TrackCategory, WeekSyllabus } from '../types';

export const CATEGORY_META: Record<
  TrackCategory,
  { label: string; dotColor: string; description: string }
> = {
  'web-design': {
    label: 'Web & design',
    dotColor: '#dc2626',
    description: 'Ship responsive web apps, APIs, and product interfaces people can click right away.',
  },
  'ai-data-python': {
    label: 'AI, data & Python',
    dotColor: '#ea580c',
    description: 'Build LLM agents, RAG systems, ML pipelines, and Python backends with measurable evals.',
  },
  'systems-core': {
    label: 'Systems & core',
    dotColor: '#2563eb',
    description: 'Master backend services, algorithms, databases, security, QA, and forward-deployed delivery.',
  },
  'mobile-cloud': {
    label: 'Mobile & cloud',
    dotColor: '#16a34a',
    description: 'Launch cross-platform mobile apps and cloud-native infrastructure on AWS.',
  },
};

function makeWeeks(
  w1: { title: string; summary: string; learn: string[]; submit: string[]; stretch: string },
  w2: { title: string; summary: string; learn: string[]; submit: string[]; stretch: string },
  w3: { title: string; summary: string; learn: string[]; submit: string[]; stretch: string },
  w4: { title: string; summary: string; learn: string[]; submit: string[]; stretch: string }
): WeekSyllabus[] {
  return [
    {
      week: 1,
      title: w1.title,
      level: 'Beginner',
      hours: '2–3 hours',
      summary: w1.summary,
      learn: w1.learn,
      submit: w1.submit,
      reviewNotes:
        'Reviewers check clean repository structure, clear README setup steps, working core flow without crashes, and honest write-up of trade-offs in your weekly post.',
      stretchGoal: w1.stretch,
    },
    {
      week: 2,
      title: w2.title,
      level: 'Beginner+',
      hours: '2–3 hours',
      summary: w2.summary,
      learn: w2.learn,
      submit: w2.submit,
      reviewNotes:
        'Reviewers verify modular code decomposition, edge-case handling, meaningful commit messages, and a short demo GIF or screen recording.',
      stretchGoal: w2.stretch,
    },
    {
      week: 3,
      title: w3.title,
      level: 'Intermediate',
      hours: '2–3 hours',
      summary: w3.summary,
      learn: w3.learn,
      submit: w3.submit,
      reviewNotes:
        'Reviewers test end-to-end integration, data validation, error states, and how clearly you document architecture decisions.',
      stretchGoal: w3.stretch,
    },
    {
      week: 4,
      title: w4.title,
      level: 'Intermediate+',
      hours: '3 hours',
      summary: w4.summary,
      learn: w4.learn,
      submit: w4.submit,
      reviewNotes:
        'Final capstone review checks deployment readiness, automated checks/evals, security hygiene, documentation polish, and LinkedIn showcase clarity.',
      stretchGoal: w4.stretch,
    },
  ];
}

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  // 1. Web & design (4)
  {
    id: 'webdev',
    slug: 'full-stack-web-development',
    shortName: 'Full Stack',
    name: 'Full Stack Web Development',
    category: 'web-design',
    categoryLabel: 'Web & design',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    tagline: 'Build, ship, and deploy a full-stack SaaS workspace end to end.',
    description:
      'Design a complete web application with authentication, REST APIs, database schemas, and a responsive React frontend deployed live on the web.',
    projectName: 'PulseBoard — Team Sprint & Issue Tracker',
    projectSummary:
      'A full-stack collaborative workspace where teams create projects, assign tasks, track sprint velocity, and share live status links.',
    bestIf: 'You want to ship complete web products from UI components to database queries.',
    fitBullets: [
      'You know basic HTML, CSS, and JavaScript and want one portfolio-grade full-stack app.',
      'You want structured weekly feedback on both frontend UX and backend API design.',
      'You are targeting frontend, backend, or full-stack software engineering internships.',
    ],
    resumeBullets: [
      'Architected PulseBoard, a full-stack sprint tracker using React, Node.js, and PostgreSQL.',
      'Implemented JWT-based authentication, role-aware API endpoints, and optimistic UI updates.',
      'Modeled relational schemas with indexed queries for fast board filtering and search.',
      'Built responsive Kanban and list views with keyboard-friendly controls and dark mode.',
      'Shipped structured input validation, centralized error handling, and rate-limited routes.',
      'Deployed production frontend and backend services with automated health checks.',
    ],
    popular: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'App Shell, Routing & Responsive UI',
        summary: 'Scaffold the workspace layout, navigation, and interactive board cards with realistic seed data.',
        learn: ['Component hierarchy and reusable design tokens', 'Client-side routing and active states', 'Responsive CSS grid layouts', 'Accessible dialogs and empty states'],
        submit: ['GitHub repo with clean README & screenshots', 'Deployed preview link (Vercel/Netlify)', 'Working project switcher and board view', 'Short LinkedIn update showing your UI'],
        stretch: 'Add keyboard shortcuts for creating a task and switching themes.',
      },
      {
        title: 'REST API & Relational Database Schema',
        summary: 'Build persistent CRUD endpoints backed by PostgreSQL or SQLite with validation.',
        learn: ['Normalized relational schema design', 'REST conventions and HTTP status codes', 'Schema validation with Zod', 'Environment variable hygiene'],
        submit: ['Documented API endpoints (OpenAPI/README)', 'Database migration & seed script', 'Frontend connected to real backend state', 'Weekly progress post on LinkedIn'],
        stretch: 'Add server-side pagination and compound filtering by status and assignee.',
      },
      {
        title: 'Authentication, Roles & Error Resilience',
        summary: 'Secure user sessions, protect private routes, and handle loading and failure states cleanly.',
        learn: ['Password hashing and session tokens', 'Protected route middleware', 'Optimistic updates with rollback', 'Toast feedback and retry flows'],
        submit: ['Working signup/login/logout flow', 'Role checks for workspace owners vs members', 'Clean error boundaries and loading skeletons', 'Demo video or GIF in your post'],
        stretch: 'Add passwordless magic-link demo flow or audit activity log.',
      },
      {
        title: 'Testing, Performance & Production Polish',
        summary: 'Add core automated tests, tighten bundle performance, and publish your capstone case study.',
        learn: ['Integration tests for key API routes', 'Lighthouse accessibility & perf tuning', 'Structured logging & CORS hardening', 'Writing recruiter-friendly case studies'],
        submit: ['Live production URL + public GitHub repo', 'Automated test suite passing in CI', 'Complete architecture diagram in README', 'Final LinkedIn capstone showcase post'],
        stretch: 'Add CSV export for sprint reports and real-time polling/SSE updates.',
      }
    ),
  },
  {
    id: 'react',
    slug: 'react-frontend',
    shortName: 'React',
    name: 'React Frontend',
    category: 'web-design',
    categoryLabel: 'Web & design',
    tags: ['React', 'TypeScript', 'Tailwind'],
    tagline: 'Master modern React architecture, state management, and fluid UI craft.',
    description:
      'Build a snappy, accessible client-side web application using TypeScript, custom hooks, smart state flows, and polished component systems.',
    projectName: 'ShelfFlow — Developer Bookmark & Reading Hub',
    projectSummary:
      'A keyboard-first React app to save, tag, filter, search, and annotate technical articles with instant filtering and offline persistence.',
    bestIf: 'You love crafting crisp interfaces, animations, and responsive user experiences.',
    fitBullets: [
      'You want to go beyond basic tutorials and write clean, typed React code.',
      'You care about visual polish, accessibility, and fast perceived performance.',
      'You want frontend engineering work that stands out visually to recruiters.',
    ],
    resumeBullets: [
      'Developed ShelfFlow using React 18, TypeScript, and Tailwind CSS with modular hooks.',
      'Engineered instant multi-facet filtering, debounced search, and tag management.',
      'Implemented accessible modal, command-palette, and keyboard navigation patterns.',
      'Optimized rendering performance via memoization and URL-synchronized filter state.',
      'Persisted user libraries with versioned localStorage migrations and JSON import/export.',
      'Wrote component unit tests covering critical user interactions and edge states.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Design System & Typed Components',
        summary: 'Build reusable primitives (buttons, badges, cards, inputs) with strict TypeScript props.',
        learn: ['Strict TypeScript prop modeling', 'Composable component APIs', 'Light/dark CSS variable theming', 'Semantic HTML & focus rings'],
        submit: ['GitHub repo + live preview link', 'Core layout with grid and list toggle', 'Reusable UI primitive folder', 'Week 1 LinkedIn showcase post'],
        stretch: 'Add a Storybook-style `/ui` specimen route displaying every state.',
      },
      {
        title: 'State Architecture & Instant Filtering',
        summary: 'Implement multi-tag filtering, search highlighting, sorting, and URL query sync.',
        learn: ['Custom hooks for state separation', 'Derived state without redundant effects', 'URL search params as source of truth', 'Debouncing and empty-result UX'],
        submit: ['Working search + tag + sort pipeline', 'Persistent bookmarks in localStorage', 'Quick-add modal with validation', 'Short demo clip on LinkedIn'],
        stretch: 'Add a `Cmd/Ctrl + K` command palette for instant navigation.',
      },
      {
        title: 'Async Data, Caching & Micro-interactions',
        summary: 'Add remote API preview fetching, optimistic saves, and subtle layout animations.',
        learn: ['Abortable fetch hooks & stale guards', 'Skeleton loaders and retry UX', 'Accessible toast notifications', 'Reduced-motion safe transitions'],
        submit: ['Async metadata preview integration', 'Smooth tab/card state transitions', 'Error and offline handling states', 'Week 3 LinkedIn breakdown'],
        stretch: 'Add JSON export/import with schema validation and undo toast.',
      },
      {
        title: 'Testing, Accessibility & Launch',
        summary: 'Audit WCAG contrast, keyboard navigation, and ship automated component tests.',
        learn: ['Testing Library interaction tests', 'ARIA roles and roving tabindex', 'Bundle size inspection', 'Performance profiling in React DevTools'],
        submit: ['Deployed final app + repo link', 'Passing unit & accessibility checks', 'README with engineering trade-offs', 'Final LinkedIn capstone post'],
        stretch: 'Add installable PWA manifest for mobile home screens.',
      }
    ),
  },
  {
    id: 'nodejs',
    slug: 'nodejs-backend',
    shortName: 'Node.js',
    name: 'Node.js Backend',
    category: 'web-design',
    categoryLabel: 'Web & design',
    tags: ['Node.js', 'Express', 'Redis'],
    tagline: 'Design reliable REST APIs, queues, caching, and auth services in Node.js.',
    description:
      'Build a production-minded backend API service with clean architecture, database transactions, caching, rate limiting, and structured observability.',
    projectName: 'LinkLedger — Analytics-Ready URL Shortener API',
    projectSummary:
      'A high-throughput link shortening and click-analytics backend supporting custom aliases, TTL expiration, rate limits, and real-time stats.',
    bestIf: 'You enjoy API design, databases, caching, and reliable server-side engineering.',
    fitBullets: [
      'You prefer backend logic, data flow, and system reliability over CSS styling.',
      'You want to practice real concepts like rate limiting, idempotency, and indexing.',
      'You are aiming for backend or Node.js developer roles.',
    ],
    resumeBullets: [
      'Built LinkLedger, a TypeScript Node.js API for short-link generation and click analytics.',
      'Designed indexed database tables and atomic click-counter updates with zero race conditions.',
      'Implemented Redis-style caching and sliding-window rate limiting on write endpoints.',
      'Added JWT authentication, API-key scoping, and strict Zod request validation.',
      'Instrumented structured JSON logging, request IDs, and health/readiness probes.',
      'Verified API reliability with automated integration tests covering edge and failure cases.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Clean Express/Fastify Architecture',
        summary: 'Set up layered TypeScript service with config validation, routing, and error middleware.',
        learn: ['Controller/service/repository pattern', 'Zod env & request validation', 'Consistent JSON error envelopes', 'Request correlation IDs'],
        submit: ['GitHub repo + setup instructions', 'Health check and CRUD short-link endpoints', 'Postman/curl collection', 'Week 1 LinkedIn learning summary'],
        stretch: 'Add OpenAPI/Swagger interactive docs at `/docs`.',
      },
      {
        title: 'Persistence, Indexing & Analytics',
        summary: 'Connect a persistent database, index hot lookups, and log click metadata safely.',
        learn: ['Unique slug collision retries', 'Database indexes & explain plans', 'UTC timestamp aggregation queries', 'Safe redirect validation'],
        submit: ['Database schema + migration script', 'Click event tracking endpoint', 'Daily stats summary endpoint', 'Week 2 post with benchmark numbers'],
        stretch: 'Add soft-delete and link expiration TTL sweeps.',
      },
      {
        title: 'Auth, Rate Limiting & Caching',
        summary: 'Add user workspaces, API keys, hot-redirect caching, and abuse protection.',
        learn: ['Bearer tokens and hashed API keys', 'Sliding-window rate limits', 'Cache-aside lookup and invalidation', 'Security headers & CORS policy'],
        submit: ['Auth-protected management endpoints', 'Rate-limit headers (429 responses)', 'Cache hit/miss logging', 'Week 3 LinkedIn post'],
        stretch: 'Support signed webhook notifications when a link hits a click milestone.',
      },
      {
        title: 'Integration Tests & Deployment',
        summary: 'Write automated endpoint tests, Dockerize the app, and deploy publicly.',
        learn: ['Supertest/Vitest API testing', 'Multi-stage Dockerfile hygiene', 'Graceful SIGTERM shutdown', 'Load testing with autocannon/k6'],
        submit: ['Deployed public API base URL', 'CI workflow running tests & lint', 'Load-test summary in README', 'Final LinkedIn capstone post'],
        stretch: 'Add Prometheus-style `/metrics` endpoint.',
      }
    ),
  },
  {
    id: 'uiux',
    slug: 'ui-ux-design',
    shortName: 'UI/UX',
    name: 'UI/UX Design',
    category: 'web-design',
    categoryLabel: 'Web & design',
    tags: ['Figma', 'Systems', 'Prototyping'],
    tagline: 'Research, wireframe, and prototype a polished multi-screen product case study.',
    description:
      'Solve a real student productivity problem from discovery interviews to a responsive Figma design system, clickable prototype, and usability findings.',
    projectName: 'StudyMate — Guided Exam & Revision Planner',
    projectSummary:
      'End-to-end UX research, IA flows, design tokens, and interactive mobile + desktop prototype for focused exam preparation.',
    bestIf: 'You want a strong portfolio case study grounded in real user research and craft.',
    fitBullets: [
      'You want to showcase UX thinking, not just isolated Dribbble shots.',
      'You want weekly critiques on hierarchy, spacing, accessibility, and flows.',
      'You are targeting product design or UI/UX internship roles.',
    ],
    resumeBullets: [
      'Led end-to-end UX design for StudyMate, from user interviews to hi-fi clickable prototype.',
      'Synthesized insights from peer interviews into personas, journey maps, and core flows.',
      'Created a scalable Figma component library with semantic tokens and light/dark variants.',
      'Validated key onboarding and study-session flows through moderated usability testing.',
      'Documented WCAG AA contrast compliance, responsive breakpoints, and developer handoff specs.',
      'Published an executive-ready case study articulating decisions, iterations, and outcomes.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Discovery Research & Problem Framing',
        summary: 'Run 3–5 quick user interviews, map pain points, and define success metrics.',
        learn: ['Structuring unbiased interview scripts', 'Affinity mapping & problem statements', 'Competitive UX teardown', 'Defining MVP scope'],
        submit: ['Notion/PDF research summary', 'User flow & task diagram', '3 prioritized opportunity statements', 'Week 1 LinkedIn process post'],
        stretch: 'Include a concise quantitative survey with 15+ student responses.',
      },
      {
        title: 'Information Architecture & Wireframes',
        summary: 'Explore multiple layout directions with low-fi wireframes and core task flows.',
        learn: ['Sitemap & navigation hierarchy', 'Rapid sketching & wireframing', 'Edge cases: empty, loading, error', 'Critique-ready annotations'],
        submit: ['Figma link with lo-fi flows', 'Before/after iteration notes', 'Core onboarding + planner screens', 'Week 2 LinkedIn update'],
        stretch: 'Design both mobile-first and desktop dashboard wireframes.',
      },
      {
        title: 'Design System & High-Fidelity UI',
        summary: 'Define typography, color tokens, spacing scale, and reusable Figma components.',
        learn: ['Auto-layout and responsive constraints', 'Semantic color & elevation tokens', 'WCAG contrast & readable type scale', 'Component variants & states'],
        submit: ['Token & component library page', 'Hi-fi screens for 6+ key views', 'Dark-mode screen pairing', 'Week 3 LinkedIn carousel'],
        stretch: 'Document motion specs and interactive micro-states for dev handoff.',
      },
      {
        title: 'Prototype, Usability Test & Case Study',
        summary: 'Wire an interactive prototype, test with 3 users, refine, and publish the story.',
        learn: ['Smart interactive prototyping', 'Running lightweight usability tests', 'Prioritizing design revisions', 'Case study storytelling for recruiters'],
        submit: ['Clickable Figma prototype link', 'Usability findings & v2 changes', 'Public portfolio case study URL', 'Final LinkedIn capstone post'],
        stretch: 'Record a 90-second Figma walkthrough narration.',
      }
    ),
  },

  // 2. AI, data & Python (6)
  {
    id: 'ai-engineer',
    slug: 'ai-engineer',
    shortName: 'AI Engineer',
    name: 'AI Engineer',
    category: 'ai-data-python',
    categoryLabel: 'AI, data & Python',
    tags: ['LLM APIs', 'RAG', 'Agents'],
    tagline: 'Build TicketPilot: a grounded tool-calling support triage agent with evals.',
    description:
      'Go beyond toy chat wrappers. Architect a reliable LLM agent featuring structured tool calling, policy-grounded RAG retrieval, safety guardrails, and automated evals.',
    projectName: 'TicketPilot — Support Ticket Triage Agent',
    projectSummary:
      'An end-to-end AI engineering system that classifies incoming tickets, runs safe tool calls, cites company policy via RAG, and scores accuracy with automated evals.',
    bestIf: 'You want to build production LLM applications, tool-calling agents, and RAG APIs.',
    fitBullets: [
      'You know basic Python or TypeScript and want hands-on applied AI engineering work.',
      'You want to learn structured outputs, RAG chunking, guardrails, and eval harnesses.',
      'You are aiming for AI Engineer, GenAI Developer, or Applied LLM roles.',
    ],
    resumeBullets: [
      'Engineered TicketPilot, a multi-tool LLM support triage agent with grounded RAG citations.',
      'Implemented strict JSON-schema structured outputs with retry and fallback handling.',
      'Built a policy retrieval pipeline using chunking, embeddings, and hybrid similarity scoring.',
      'Designed an evaluation harness measuring classification accuracy, citation faithfulness, and latency.',
      'Added prompt-injection guardrails, PII redaction, and cost-tracking middleware.',
      'Exposed the agent behind a typed REST API with streaming status updates and trace logs.',
    ],
    isAI: true,
    popular: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Your First Tool-Calling LLM Call',
        summary: 'Call a model with strict structured JSON schemas and one deterministic lookup tool.',
        learn: ['Structured outputs & schema validation', 'Tool-calling request/response loops', 'Temperature & deterministic prompt design', 'Token usage and latency logging'],
        submit: ['GitHub repo with runnable CLI script', 'Typed schema for ticket classification', 'Sample trace output on 5 tickets', 'Week 1 LinkedIn post explaining tool calls'],
        stretch: 'Compare two models on latency, JSON reliability, and cost.',
      },
      {
        title: 'Multi-Tool Triage Agent',
        summary: 'Chain classification, priority scoring, customer lookup, and escalation tools with state.',
        learn: ['Multi-step agent loops & stop limits', 'Idempotent mock tool adapters', 'Handling malformed tool arguments', 'Human-in-the-loop escalation triggers'],
        submit: ['Agent handling 3+ distinct tools', 'Unit tests for tool error handling', 'Execution trace logs (JSONL)', 'Demo GIF in your Week 2 post'],
        stretch: 'Add confidence thresholds that auto-route low-certainty tickets to humans.',
      },
      {
        title: 'RAG for Policy-Grounded Replies',
        summary: 'Index refund/SLA policy docs, retrieve top chunks, and draft replies with inline citations.',
        learn: ['Chunking strategies and overlap trade-offs', 'Embedding generation & vector search', 'Citation grounding & refusal rules', 'Evaluating retrieval recall@k'],
        submit: ['Ingestion + retrieval pipeline script', 'Grounded draft replies citing policy IDs', 'Comparison of answer with vs without RAG', 'Week 3 LinkedIn post'],
        stretch: 'Add keyword + semantic hybrid reranking for policy edge cases.',
      },
      {
        title: 'API, Evals and Guardrails',
        summary: 'Wrap TicketPilot in an API, block prompt injections, and run a 25-case eval suite.',
        learn: ['FastAPI/Express streaming wrapper', 'Automated golden-dataset evals', 'Prompt-injection & PII guardrails', 'Cost/latency budget monitoring'],
        submit: ['Live API or interactive demo UI', '25-case eval scorecard in README', 'Guardrail test results (pass/fail)', 'Final LinkedIn capstone showcase'],
        stretch: 'Add a lightweight web dashboard inspecting traces and eval regressions.',
      }
    ),
  },
  {
    id: 'genai',
    slug: 'generative-ai',
    shortName: 'Generative AI',
    name: 'Generative AI',
    category: 'ai-data-python',
    categoryLabel: 'AI, data & Python',
    tags: ['RAG', 'Prompting', 'Multimodal'],
    tagline: 'Ship a multimodal knowledge copilot with grounded search and citations.',
    description:
      'Create a real Generative AI workspace that ingests PDFs and notes, performs semantic search, summarizes insights, and generates verifiable answers.',
    projectName: 'CiteLens — Research & Docs Copilot',
    projectSummary:
      'A document Q&A and synthesis copilot with source highlighting, summarization modes, and hallucination checks.',
    bestIf: 'You want to ship user-facing GenAI products, copilots, and multimodal workflows.',
    fitBullets: [
      'You are excited about applied RAG, semantic search, and multimodal UX.',
      'You want a live interactive demo recruiters can test in 30 seconds.',
      'You are targeting Generative AI Engineer or Full-Stack AI roles.',
    ],
    resumeBullets: [
      'Built CiteLens, a GenAI document copilot supporting PDF ingestion and semantic Q&A.',
      'Implemented semantic chunking with source-page metadata for verifiable inline citations.',
      'Designed adaptive prompt templates for summaries, flashcards, and structured extraction.',
      'Added answer-grounding checks to abstain cleanly when source context is insufficient.',
      'Tracked token spend, chunk hit rates, and response latency across test queries.',
      'Shipped a responsive web interface with streaming answers and side-by-side citations.',
    ],
    isAI: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Document Ingestion & Chunking',
        summary: 'Parse markdown/PDF text cleanly and split into overlapping metadata-tagged chunks.',
        learn: ['Document parsing & cleanup', 'Token-aware chunk sizing', 'Preserving page/section metadata', 'Embedding pipelines'],
        submit: ['Ingestion script + sample corpus', 'Inspectable chunk JSON output', 'README explaining chunk size choice', 'Week 1 LinkedIn post'],
        stretch: 'Support table-preserving extraction for structured PDFs.',
      },
      {
        title: 'Semantic Retrieval & Grounded Answers',
        summary: 'Query your vector index, cite exact source snippets, and refuse off-topic questions.',
        learn: ['Cosine similarity & metadata filters', 'Citation prompt formatting', 'Abstention rules for low scores', 'Query rewriting for follow-ups'],
        submit: ['Q&A CLI/notebook with inline citations', 'Test set of 10 in-scope & 5 out-of-scope Qs', 'Retrieval score logging', 'Week 2 LinkedIn update'],
        stretch: 'Add multi-document comparison mode.',
      },
      {
        title: 'Interactive Streaming Copilot UI',
        summary: 'Connect your RAG backend to a clean frontend showing streaming answers and sources.',
        learn: ['Streaming SSE token rendering', 'Side-by-side citation cards', 'Document upload & status UI', 'Rate limiting & key safety'],
        submit: ['Deployed or recorded interactive UI', 'Live citation click-to-highlight flow', 'Clear loading and error states', 'Week 3 demo video post'],
        stretch: 'Add one-click study flashcards or executive brief export.',
      },
      {
        title: 'Quality Evals & Demo Launch',
        summary: 'Score faithfulness and relevance automatically, polish UX, and publish the demo.',
        learn: ['LLM-as-judge rubric design', 'Latency & token optimization', 'Caching repeated queries', 'User-facing safety disclaimers'],
        submit: ['Eval table in GitHub README', 'Final deployed demo URL', 'Architecture overview diagram', 'Final LinkedIn capstone showcase'],
        stretch: 'Add audio/image input note extraction.',
      }
    ),
  },
  {
    id: 'ml',
    slug: 'machine-learning',
    shortName: 'Machine Learning',
    name: 'Machine Learning',
    category: 'ai-data-python',
    categoryLabel: 'AI, data & Python',
    tags: ['scikit-learn', 'XGBoost', 'MLflow'],
    tagline: 'Train, validate, explain, and serve a tabular ML model end to end.',
    description:
      'Move past notebook-only tutorials. Build a reproducible machine learning pipeline with leak-free validation, error analysis, SHAP explainability, and a live inference API.',
    projectName: 'ChurnGuard — Customer Churn Prediction Pipeline',
    projectSummary:
      'An end-to-end ML system covering EDA, feature pipelines, model comparison, threshold tuning, SHAP explanations, and a FastAPI prediction endpoint.',
    bestIf: 'You want to train, evaluate, and deploy classical ML models with engineering rigor.',
    fitBullets: [
      'You know Python and pandas basics and want real production ML habits.',
      'You want to learn cross-validation, class imbalance handling, and model serving.',
      'You are targeting ML Engineer or Data Science internships.',
    ],
    resumeBullets: [
      'Trained ChurnGuard, an end-to-end churn classifier comparing Logistic Regression, RF, and XGBoost.',
      'Eliminated data leakage using scikit-learn Pipelines and stratified k-fold cross-validation.',
      'Optimized decision thresholds for precision-recall trade-offs against simulated business cost.',
      'Integrated SHAP feature attribution to surface top churn drivers per prediction.',
      'Tracked experiments, hyperparameters, and confusion matrices reproducibly across runs.',
      'Served the serialized model via a validated FastAPI microservice with batch scoring support.',
    ],
    isAI: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'EDA & Leak-Free Baseline',
        summary: 'Audit missing values, distributions, leakage risks, and ship a simple baseline model.',
        learn: ['Exploratory analysis & target imbalance', 'Train/val/test split hygiene', 'Baseline F1/ROC-AUC/PR-AUC metrics', 'Reproducible seed management'],
        submit: ['Clean notebook + Python data loader', 'Baseline metrics table', 'Key EDA findings markdown', 'Week 1 LinkedIn post'],
        stretch: 'Build an automated data-quality check report.',
      },
      {
        title: 'Feature Engineering & Model Comparison',
        summary: 'Build preprocessing pipelines and benchmark multiple algorithms fairly.',
        learn: ['ColumnTransformer & Pipelines', 'Domain feature creation', 'Stratified cross-validation', 'Hyperparameter tuning'],
        submit: ['Modular `train.py` script', 'Model comparison table (3+ models)', 'Saved confusion & PR curves', 'Week 2 LinkedIn breakdown'],
        stretch: 'Log metrics and artifacts with MLflow.',
      },
      {
        title: 'Explainability & Threshold Tuning',
        summary: 'Explain predictions with SHAP and align decision thresholds to business impact.',
        learn: ['Global & local SHAP plots', 'Slice-based error analysis', 'Cost-sensitive threshold selection', 'Calibration curves'],
        submit: ['SHAP summary & waterfall plots', 'Error analysis write-up', 'Threshold recommendation table', 'Week 3 LinkedIn post'],
        stretch: 'Draft a crisp 1-page Model Card documenting limitations.',
      },
      {
        title: 'Model Serving API & Reproducibility',
        summary: 'Serialize the pipeline, expose a typed FastAPI endpoint, and add smoke tests.',
        learn: ['FastAPI + Pydantic inference schema', 'Model versioning & checksums', 'Input drift/range validation', 'Dockerizing Python services'],
        submit: ['Working `/predict` API + docs', 'Inference smoke test suite', 'Complete GitHub README', 'Final LinkedIn capstone showcase'],
        stretch: 'Build a lightweight Streamlit tester UI.',
      }
    ),
  },
  {
    id: 'datascience',
    slug: 'data-science',
    shortName: 'Data Science',
    name: 'Data Science',
    category: 'ai-data-python',
    categoryLabel: 'AI, data & Python',
    tags: ['Python', 'SQL', 'Analytics'],
    tagline: 'Turn messy business datasets into crisp analysis, experiments, and dashboards.',
    description:
      'Practice the real job of a data scientist: cleaning noisy tables, writing analytical SQL, running statistical hypothesis tests, and communicating decisions visually.',
    projectName: 'MetricPulse — SaaS Funnel & Retention Study',
    projectSummary:
      'An analytical deep dive into onboarding funnels, cohort retention, A/B test significance, and executive KPI storytelling.',
    bestIf: 'You enjoy uncovering insights from data, statistics, SQL, and clear storytelling.',
    fitBullets: [
      'You want to prove you can answer real business questions, not just plot histograms.',
      'You want a portfolio case study pairing SQL, Python, and an interactive dashboard.',
      'You are aiming for Data Scientist, Product Analyst, or Data Analyst roles.',
    ],
    resumeBullets: [
      'Analyzed 50K+ user event records in SQL and Python to diagnose onboarding drop-offs.',
      'Built cohort retention matrices and funnel conversion trackers revealing key churn windows.',
      'Evaluated an onboarding A/B experiment using power analysis, confidence intervals, and p-values.',
      'Automated weekly KPI extraction queries with CTEs and window functions.',
      'Published an interactive executive dashboard summarizing actionable growth recommendations.',
      'Quantified potential retention lift through clear sensitivity modeling and assumptions.',
    ],
    isAI: true,
    popular: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Data Cleaning & Analytical SQL',
        summary: 'Clean raw tables, document anomalies, and answer 8 business questions in SQL.',
        learn: ['Handling nulls, duplicates & outliers', 'SQL CTEs & window functions', 'Metric definitions & grain checks', 'Data dictionary documentation'],
        submit: ['SQL scripts + cleaned dataset', 'Data quality log', '8 answered business questions', 'Week 1 LinkedIn post'],
        stretch: 'Compare execution speed of two query patterns.',
      },
      {
        title: 'Funnel & Cohort Retention Analysis',
        summary: 'Visualize drop-offs across user journeys and build monthly retention heatmaps.',
        learn: ['Event-sequence funnel logic', 'Cohort table construction', 'Segment slicing (channel, plan, device)', 'Clear executive chart design'],
        submit: ['Retention heatmap & funnel charts', 'Top 3 actionable insights note', 'Clean reproducible notebook', 'Week 2 LinkedIn carousel'],
        stretch: 'Calculate LTV/CAC proxy scenarios by cohort.',
      },
      {
        title: 'Statistical Testing & Experiment Readout',
        summary: 'Design and analyze a simulated A/B test with guardrails and sample-size math.',
        learn: ['Two-proportion z-tests & bootstrap CI', 'Minimum detectable effect (MDE)', 'Peeking & multiple-testing traps', 'Guardrail metric tracking'],
        submit: ['Experiment readout memo', 'Statistical test code + visuals', 'Ship / iterate / stop recommendation', 'Week 3 LinkedIn summary'],
        stretch: 'Run a segmented heterogeneity check across user tiers.',
      },
      {
        title: 'Interactive Dashboard & Case Study',
        summary: 'Publish an interactive KPI dashboard and a concise stakeholder presentation.',
        learn: ['Streamlit/Plotly/BI dashboard UX', 'Narrative structuring (insight → action)', 'Highlighting caveats & assumptions', 'Portfolio presentation polish'],
        submit: ['Live dashboard link or video demo', 'Executive slide/README deck', 'Full GitHub repository', 'Final LinkedIn capstone showcase'],
        stretch: 'Add an automated markdown KPI brief generator.',
      }
    ),
  },
  {
    id: 'python',
    slug: 'python-development',
    shortName: 'Python',
    name: 'Python Development',
    category: 'ai-data-python',
    categoryLabel: 'AI, data & Python',
    tags: ['Python', 'FastAPI', 'Pytest'],
    tagline: 'Write clean, typed, tested Python services and automation CLIs.',
    description:
      'Build real-world Python software using type hints, packaging best practices, FastAPI microservices, background jobs, and automated pytest suites.',
    projectName: 'WatchTower — Async Uptime & Alert Monitor',
    projectSummary:
      'A typed Python CLI and FastAPI service that checks endpoint health concurrently, tracks SLA history, and dispatches alerts on downtime.',
    bestIf: 'You want rock-solid Python engineering fundamentals for backend or AI roles.',
    fitBullets: [
      'You know Python syntax and want to level up to professional software structure.',
      'You want hands-on async I/O, typing, CLI design, and pytest experience.',
      'You are preparing for Python Developer, Backend, or Automation internships.',
    ],
    resumeBullets: [
      'Engineered WatchTower, an async Python uptime monitor checking targets via httpx and asyncio.',
      'Built a typed FastAPI REST interface exposing SLA summaries, incidents, and target CRUD.',
      'Implemented SQLite/PostgreSQL persistence with retry backoff and incident deduplication.',
      'Designed a rich CLI tool for importing target manifests and inspecting live status.',
      'Achieved reliable test coverage using pytest, fixtures, and mocked HTTP responses.',
      'Configured ruff linting, mypy type checking, and GitHub Actions CI pipelines.',
    ],
    popular: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Clean Package & CLI Checker',
        summary: 'Structure a proper `src/` Python package with typed dataclasses and a CLI runner.',
        learn: ['Virtualenvs, pyproject.toml & src layout', 'Type hints & dataclasses', 'CLI design with argparse/Typer', 'Graceful HTTP timeout handling'],
        submit: ['GitHub repo with clean package', 'Runnable CLI checking 5+ URLs', 'Sample JSON status report', 'Week 1 LinkedIn post'],
        stretch: 'Add colored summary tables using `rich`.',
      },
      {
        title: 'Async Concurrency & Persistence',
        summary: 'Check endpoints concurrently with bounded semaphores and store incident history.',
        learn: ['`asyncio` & `httpx.AsyncClient`', 'Semaphore concurrency control', 'SQLite schema & incident state transitions', 'Exponential backoff retries'],
        submit: ['Async checker benchmark vs sync', 'Database history recording', 'Incident open/resolved detection', 'Week 2 LinkedIn update'],
        stretch: 'Compute rolling 24h uptime % and p95 latency.',
      },
      {
        title: 'FastAPI Service & Alert Webhooks',
        summary: 'Expose REST endpoints to manage targets and trigger alerts when checks fail.',
        learn: ['FastAPI routers & Pydantic v2', 'Background scheduler loop', 'Signed webhook / email alert adapter', 'Structured logging'],
        submit: ['Running FastAPI app + `/docs`', 'CRUD target endpoints', 'Alert simulation log/screenshot', 'Week 3 demo post'],
        stretch: 'Add alert cooldown windows to prevent flapping noise.',
      },
      {
        title: 'Pytest, Typing & CI Hardening',
        summary: 'Add mocked tests, static typing, linting, and continuous integration.',
        learn: ['pytest fixtures & async mocks', 'ruff formatting & mypy strict checks', 'GitHub Actions workflow', 'Dockerfile packaging'],
        submit: ['Passing CI badge in README', 'Test suite report', 'Architecture docs & demo link', 'Final LinkedIn capstone showcase'],
        stretch: 'Deploy a live read-only status page.',
      }
    ),
  },
  {
    id: 'ai-pm',
    slug: 'ai-product-management',
    shortName: 'AI Product Mgmt',
    name: 'AI Product Management',
    category: 'ai-data-python',
    categoryLabel: 'AI, data & Python',
    tags: ['PRDs', 'Evals', 'Strategy'],
    tagline: 'Scope, prototype, measure, and launch an AI feature with real product rigor.',
    description:
      'Think like an AI PM. Write crisp PRDs, define evaluation rubrics for non-deterministic outputs, calculate unit economics, and build a clickable prototype.',
    projectName: 'DraftPilot — AI Feature Spec & Launch Pack',
    projectSummary:
      'A complete AI product launch portfolio: discovery memo, PRD, prompt/eval rubric, pricing & unit-economics sheet, and launch GTM plan.',
    bestIf: 'You want to define, prioritize, and evaluate AI products without needing heavy infra code.',
    fitBullets: [
      'You sit at the intersection of user empathy, business strategy, and AI capabilities.',
      'You want to master AI-specific PM skills: eval rubrics, failure modes, and token cost.',
      'You are targeting Associate PM or AI Product Management internships.',
    ],
    resumeBullets: [
      'Authored a complete PRD and launch plan for DraftPilot, an AI workflow assistant.',
      'Conducted user discovery research identifying top automation jobs-to-be-done.',
      'Defined qualitative and quantitative eval rubrics measuring accuracy, helpfulness, and safety.',
      'Modeled per-user token unit economics, latency budgets, and freemium pricing tiers.',
      'Designed human-in-the-loop UX fallbacks addressing hallucination and trust risks.',
      'Shipped a clickable prototype and executive GTM memo ready for stakeholder review.',
    ],
    isAI: true,
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'User Discovery & AI Opportunity Memo',
        summary: 'Pick a painful workflow and validate whether AI is actually the right solution.',
        learn: ['JTBD framing & user interviews', 'Deterministic vs AI-fit checklist', 'Competitive teardown matrix', 'Defining the North Star metric'],
        submit: ['2-page discovery memo', 'Interview synthesis highlights', 'AI vs non-AI trade-off note', 'Week 1 LinkedIn post'],
        stretch: 'Interview 5 target users and include verbatim quotes.',
      },
      {
        title: 'AI PRD & Failure-Mode Design',
        summary: 'Write the product spec covering prompts, UX trust cues, and graceful fallbacks.',
        learn: ['Writing crisp PRDs & non-goals', 'Latency & streaming UX design', 'Hallucination mitigation & citations', 'Privacy & data retention policy'],
        submit: ['Full PRD link (Notion/GitHub/PDF)', 'Failure-mode mitigation table', 'Lo-fi wireframes of AI flow', 'Week 2 LinkedIn breakdown'],
        stretch: 'Include a stakeholder decision log listing rejected options.',
      },
      {
        title: 'Evaluation Rubric & Unit Economics',
        summary: 'Build a 20-case golden eval sheet and model API cost per active user.',
        learn: ['Golden dataset curation', 'Scoring rubrics & pass bars', 'Token cost & margin modeling', 'Build vs buy vs fine-tune matrix'],
        submit: ['Eval rubric + 20 test cases', 'Cost/margin spreadsheet model', 'Prompt quality comparison note', 'Week 3 LinkedIn post'],
        stretch: 'Test the rubric against real prompts in any LLM playground.',
      },
      {
        title: 'Clickable Prototype & GTM Launch',
        summary: 'Assemble a clickable demo, beta rollout plan, and portfolio-ready launch deck.',
        learn: ['Rapid Figma/no-code prototyping', 'Staged beta rollout & feedback loops', 'Launch messaging & adoption KPIs', 'Executive storytelling'],
        submit: ['Clickable prototype or live demo', 'GTM launch deck + roadmap', 'Public portfolio case study', 'Final LinkedIn capstone showcase'],
        stretch: 'Record a 2-minute investor/VP product pitch.',
      }
    ),
  },

  // 3. Systems & core (8)
  {
    id: 'sde',
    slug: 'software-engineering-sde',
    shortName: 'SDE',
    name: 'Software Engineering (SDE)',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['APIs', 'System Design', 'Testing'],
    tagline: 'Ship a clean, well-tested software system with real design docs and CI.',
    description:
      'Practice core software engineering habits: writing RFC design docs, modeling domains cleanly, implementing concurrent workflows, and automating tests.',
    projectName: 'QueueCraft — Task Scheduler & Worker Engine',
    projectSummary:
      'A reliable background job queue supporting delayed jobs, exponential retries, dead-letter queues, and an observability API.',
    bestIf: 'You want versatile core engineering skills valued in every SDE interview.',
    fitBullets: [
      'You want to talk fluently about retries, idempotency, trade-offs, and testing in interviews.',
      'You can build in TypeScript, Python, Java, or Go—reviewers focus on engineering quality.',
      'You are targeting general Software Development Engineer internships.',
    ],
    resumeBullets: [
      'Designed QueueCraft, a resilient job-scheduling engine with retries and dead-letter handling.',
      'Authored a concise RFC covering architecture, state transitions, and failure recovery.',
      'Implemented atomic job leasing to prevent duplicate execution across concurrent workers.',
      'Added exponential backoff with jitter and idempotency keys for safe task re-runs.',
      'Built comprehensive unit and concurrency tests validated on every push via CI.',
      'Created a live queue-inspection API exposing throughput, failure rates, and worker health.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'RFC Design Doc & Core State Machine',
        summary: 'Specify job lifecycle states, failure modes, and build the in-memory queue core.',
        learn: ['Writing crisp engineering RFCs', 'Finite state machines', 'Clean interfaces & dependency injection', 'Unit testing state transitions'],
        submit: ['1-page RFC markdown in repo', 'Core queue implementation', 'Passing unit test suite', 'Week 1 LinkedIn post'],
        stretch: 'Add priority queues with weighted fairness.',
      },
      {
        title: 'Persistent Storage & Atomic Leasing',
        summary: 'Move jobs to durable storage with safe worker locking and visibility timeouts.',
        learn: ['ACID transactions & row locking', 'Lease expiration recovery', 'Idempotency key enforcement', 'Schema migrations'],
        submit: ['Persistent worker demo', 'Concurrency test proving no double-runs', 'State transition diagram', 'Week 2 LinkedIn update'],
        stretch: 'Benchmark enqueue/dequeue throughput locally.',
      },
      {
        title: 'Retries, Backoff & Dead-Letter Queue',
        summary: 'Handle flaky jobs gracefully with capped retries, jitter, and DLQ inspection.',
        learn: ['Exponential backoff with jitter', 'Poison-pill isolation (DLQ)', 'Graceful worker shutdown', 'Structured tracing logs'],
        submit: ['Simulated failing job recovery run', 'DLQ replay command/endpoint', 'Detailed test results', 'Week 3 LinkedIn post'],
        stretch: 'Support cron-style recurring job definitions.',
      },
      {
        title: 'Observability API & Final Hardening',
        summary: 'Expose queue metrics, harden config, ship Docker setup, and summarize learnings.',
        learn: ['Health & metrics endpoint design', 'CI matrix automation', 'Failure-injection testing', 'Clear technical documentation'],
        submit: ['GitHub repo + live/recorded demo', 'Passing CI pipeline', 'Complete README with trade-offs', 'Final LinkedIn capstone showcase'],
        stretch: 'Add a minimalist React/HTML live queue status board.',
      }
    ),
  },
  {
    id: 'java',
    slug: 'java-spring-boot',
    shortName: 'Java Spring Boot',
    name: 'Java Spring Boot',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['Java', 'Spring Boot', 'JPA'],
    tagline: 'Build enterprise-grade REST microservices with Java, Spring Boot, and SQL.',
    description:
      'Construct a clean layered Spring Boot service with JPA repositories, DTO validation, Spring Security basics, exception handling, and JUnit tests.',
    projectName: 'CampusPay — Event Pass & Ledger API',
    projectSummary:
      'A transactional Java Spring Boot service managing college event registrations, seat inventory, pass validation, and audit logs.',
    bestIf: 'You are preparing for enterprise backend and Java/Spring Boot developer roles.',
    fitBullets: [
      'You know core Java OOP and want real-world Spring Boot project experience.',
      'You want to practice clean DTO mapping, transactions, and Spring testing.',
      'You are targeting Java Backend or Enterprise SDE roles.',
    ],
    resumeBullets: [
      'Developed CampusPay using Java 21, Spring Boot 3, Spring Data JPA, and PostgreSQL.',
      'Modeled transactional seat reservations using optimistic locking to prevent overbooking.',
      'Implemented layered Controller–Service–Repository architecture with DTO validation.',
      'Added global exception handling via `@RestControllerAdvice` and consistent error payloads.',
      'Secured organizer endpoints with stateless Spring Security role authorization.',
      'Authored JUnit 5 and MockMvc integration tests integrated into Maven CI builds.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Spring Boot Layered Skeleton',
        summary: 'Bootstrap a clean Maven/Gradle Spring Boot service with DTOs and validation.',
        learn: ['Dependency injection & profiles', 'Jakarta Bean Validation', 'Global exception handling', 'Clean REST URI design'],
        submit: ['GitHub repo + Swagger UI screenshot', 'Event CRUD endpoints', 'Consistent validation error responses', 'Week 1 LinkedIn post'],
        stretch: 'Add MapStruct or manual mapper unit tests.',
      },
      {
        title: 'JPA Entities & Transactional Booking',
        summary: 'Persist events and registrations safely with optimistic locking and pagination.',
        learn: ['Entity relationships & lazy loading', 'Avoiding N+1 query issues', '`@Transactional` boundaries', 'Spring Data pagination/sorting'],
        submit: ['Flyway/SQL migration scripts', 'Race-safe seat booking endpoint', 'Query logs proving clean SQL', 'Week 2 LinkedIn update'],
        stretch: 'Add unique QR pass code generation and check-in endpoint.',
      },
      {
        title: 'Spring Security & Audit Logging',
        summary: 'Protect admin actions with role-based JWT auth and immutable booking logs.',
        learn: ['SecurityFilterChain configuration', 'JWT issuance & validation', 'Method-level role checks', 'Audit trail modeling'],
        submit: ['Auth + protected organizer routes', 'Audit log query endpoint', 'Security test cases', 'Week 3 LinkedIn post'],
        stretch: 'Add rate limiting or idempotent booking headers.',
      },
      {
        title: 'JUnit/MockMvc Tests & Docker Release',
        summary: 'Write automated service/web tests, containerize, and publish documentation.',
        learn: ['JUnit 5 + Mockito best practices', 'MockMvc endpoint tests', 'Actuator health probes', 'Dockerfile for JVM apps'],
        submit: ['Passing Maven/Gradle test report', 'Dockerfile + Compose setup', 'README with ER diagram', 'Final LinkedIn capstone showcase'],
        stretch: 'Run integration tests with Testcontainers.',
      }
    ),
  },
  {
    id: 'cpp-dsa',
    slug: 'cpp-and-dsa',
    shortName: 'C++ & DSA',
    name: 'C++ and DSA',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['C++20', 'Algorithms', 'CMake'],
    tagline: 'Apply data structures & algorithms inside a fast, benchmarked C++ project.',
    description:
      'Go beyond isolated LeetCode snippets. Engineer a high-speed C++20 command-line engine powered by tries, priority queues, graph algorithms, and LRU caching.',
    projectName: 'RouteIndex — Fast Autocomplete & Graph Engine',
    projectSummary:
      'A C++20 toolkit combining a prefix Trie autocomplete index, Dijkstra shortest-path router, and custom LRU query cache with microbenchmarks.',
    bestIf: 'You want both strong DSA mastery and an impressive C++ systems artifact on your resume.',
    fitBullets: [
      'You enjoy performance, memory efficiency, pointers, and classic algorithms.',
      'You want to prove you can build and benchmark real C++ code with CMake & tests.',
      'You are targeting C++, systems, or core algorithmic SDE internships.',
    ],
    resumeBullets: [
      'Engineered RouteIndex in modern C++20 using smart pointers, RAII, and CMake.',
      'Implemented a compressed prefix Trie supporting sub-millisecond ranked autocomplete.',
      'Built Dijkstra and A* shortest-path routing over weighted adjacency-list graphs.',
      'Designed an O(1) LRU cache reducing repeated query latency across benchmark traces.',
      'Verified correctness across edge cases with automated GoogleTest/Catch2 unit suites.',
      'Benchmarked memory usage and runtime scaling across datasets up to 100K entries.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Modern C++ Setup & Prefix Trie',
        summary: 'Set up CMake, tests, and build a memory-safe Trie for fast prefix autocomplete.',
        learn: ['CMake project layout & C++20 flags', 'Smart pointers & RAII ownership', 'Trie insertion, lookup & top-k DFS', 'Unit testing edge cases'],
        submit: ['GitHub repo + CMake build instructions', 'Interactive autocomplete CLI', 'Sanitizer-clean test run (ASan/UBSan)', 'Week 1 LinkedIn post'],
        stretch: 'Compare prefix search latency against linear vector scan.',
      },
      {
        title: 'O(1) LRU Cache & Complexity Analysis',
        summary: 'Build a templated LRU cache combining a doubly linked list and hash map.',
        learn: ['Template design & iterator invalidation', 'Big-O amortized reasoning', 'Cache hit/miss telemetry', 'Generic container testing'],
        submit: ['Reusable `LRUCache<K, V>` header', 'Stress test verifying eviction order', 'Hit-rate report on sample trace', 'Week 2 LinkedIn update'],
        stretch: 'Add TTL expiration support or thread-safe mutex option.',
      },
      {
        title: 'Weighted Graph & Shortest-Path Router',
        summary: 'Parse a city-node graph file and compute fastest routes via Dijkstra & BFS.',
        learn: ['Adjacency lists & min-heaps', 'Path reconstruction logic', 'Handling disconnected graphs', 'File parsing & validation'],
        submit: ['Route query CLI outputting path & cost', 'Unit tests on cyclic & sparse graphs', 'Benchmark table across graph sizes', 'Week 3 LinkedIn post'],
        stretch: 'Implement A* heuristic and compare expanded nodes vs Dijkstra.',
      },
      {
        title: 'Benchmarks, Profiling & Polish',
        summary: 'Unify modules, run performance benchmarks, audit memory safety, and document clearly.',
        learn: ['Microbenchmarking with `std::chrono`', 'Compiler optimization (`-O2/-O3`)', 'Memory leak checking', 'Technical README writing'],
        submit: ['Unified RouteIndex CLI demo', 'Scaling benchmark chart/table', 'CI running build + tests', 'Final LinkedIn capstone showcase'],
        stretch: 'Add CSV/JSON export for route visualization.',
      }
    ),
  },
  {
    id: 'devops',
    slug: 'devops-ci-cd',
    shortName: 'DevOps',
    name: 'DevOps / CI-CD',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['Docker', 'GitHub Actions', 'Linux'],
    tagline: 'Containerize, automate, monitor, and ship a real CI/CD delivery pipeline.',
    description:
      'Turn a raw web app into a production-ready delivery pipeline using multi-stage Docker builds, GitHub Actions CI/CD, reverse proxies, and observability dashboards.',
    projectName: 'ShipPipe — Production CI/CD & Monitoring Stack',
    projectSummary:
      'A repeatable DevOps blueprint featuring hardened containers, automated lint/test/scan pipelines, Compose orchestration, and Prometheus/Grafana monitoring.',
    bestIf: 'You enjoy automation, containers, Linux servers, reliability, and shipping fast.',
    fitBullets: [
      'You want hands-on Docker, GitHub Actions, Nginx, and monitoring experience.',
      'You want to learn DevSecOps basics like image scanning and secrets hygiene.',
      'You are targeting DevOps, SRE, or Platform Engineering internships.',
    ],
    resumeBullets: [
      'Built ShipPipe, an automated CI/CD pipeline using GitHub Actions, Docker, and Nginx.',
      'Authored multi-stage non-root Dockerfiles reducing container image size significantly.',
      'Integrated automated linting, testing, and Trivy vulnerability scanning on every pull request.',
      'Configured Docker Compose orchestration with health checks, volumes, and isolated networks.',
      'Instrumented Prometheus metrics and Grafana dashboards for latency, errors, and CPU usage.',
      'Documented rollback runbooks, backup scripts, and zero-downtime deployment steps.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Multi-Stage Docker Hardening',
        summary: 'Containerize a sample app cleanly with slim base images, non-root users, and health checks.',
        learn: ['Multi-stage Docker builds', 'Layer caching optimization', 'Non-root user security', '`.dockerignore` & secret hygiene'],
        submit: ['Hardened Dockerfile + Compose file', 'Before/after image size table', 'Container health check output', 'Week 1 LinkedIn post'],
        stretch: 'Add a `hadolint` check for Dockerfile best practices.',
      },
      {
        title: 'GitHub Actions CI & Security Scans',
        summary: 'Automate lint, unit tests, image builds, and Trivy vulnerability scanning on PRs.',
        learn: ['YAML workflow matrices & caching', 'Publishing images to GHCR', 'Container CVE scanning (Trivy)', 'Branch protection checks'],
        submit: ['Working `.github/workflows` files', 'Screenshot of green CI & scan run', 'Badge in repository README', 'Week 2 LinkedIn update'],
        stretch: 'Add automated changelog/tag release workflow.',
      },
      {
        title: 'Reverse Proxy, TLS & Observability',
        summary: 'Wire Nginx reverse routing alongside Prometheus scraping and Grafana dashboards.',
        learn: ['Nginx proxy & rate-limit configs', 'Prometheus metric scraping', 'Grafana dashboard provisioning', 'Structured container logs'],
        submit: ['Unified Compose observability stack', 'Screenshot of live Grafana panels', 'Endpoint alert rule config', 'Week 3 LinkedIn post'],
        stretch: 'Add simulated load test to showcase live graph spikes.',
      },
      {
        title: 'Runbooks, Backups & Automated CD',
        summary: 'Write deployment/rollback automation, backup scripts, and incident runbooks.',
        learn: ['Blue/green or rolling strategy notes', 'Automated volume backup scripts', 'Incident response runbooks', 'Postmortem template practice'],
        submit: ['Complete ShipPipe blueprint repo', 'Rollback & backup walkthrough', 'Architecture diagram', 'Final LinkedIn capstone showcase'],
        stretch: 'Add basic Terraform or Kubernetes manifest translation.',
      }
    ),
  },
  {
    id: 'cybersecurity',
    slug: 'cybersecurity',
    shortName: 'Cybersecurity',
    name: 'Cybersecurity',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['OWASP', 'AppSec', 'Python'],
    tagline: 'Audit web vulnerabilities safely, write security scanners, and patch real flaws.',
    description:
      'Learn defensive application security hands-on: inspect OWASP Top 10 flaws in an isolated local lab, automate header/secret checks, and deliver crisp remediation reports.',
    projectName: 'SecAudit — Web App Security & Remediation Toolkit',
    projectSummary:
      'A defensive security toolkit that checks HTTP headers, TLS hygiene, exposed secrets, and OWASP risks in authorized local test apps.',
    bestIf: 'You want practical defensive AppSec skills, audit scripts, and clean vulnerability reporting.',
    fitBullets: [
      'You are interested in ethical, defensive cybersecurity and secure coding.',
      'You want to learn how to find, explain, and fix real OWASP Top 10 bugs.',
      'You are targeting AppSec, SOC Analyst, or Security Engineering internships.',
    ],
    resumeBullets: [
      'Created SecAudit, a Python defensive scanner inspecting HTTP headers, CORS, and cookie flags.',
      'Evaluated an intentionally vulnerable local lab app against OWASP Top 10 categories.',
      'Implemented regex/entropy secret detection to catch leaked API keys in sample git repos.',
      'Patched SQL injection, XSS, and weak-session flaws with regression security tests.',
      'Authored a CVSS-prioritized remediation report with clear developer fix snippets.',
      'Documented secure-by-default checklists and threat-modeling diagrams (STRIDE).',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Threat Modeling & Header Auditor',
        summary: 'Map trust boundaries on a sample app and build a safe HTTP security-header checker.',
        learn: ['STRIDE threat modeling basics', 'CSP, HSTS, X-Frame-Options headers', 'Secure cookie flags (HttpOnly/SameSite)', 'Ethical scope rules'],
        submit: ['Threat model diagram (markdown/image)', 'Python header auditor CLI', 'Sample JSON audit output', 'Week 1 LinkedIn post'],
        stretch: 'Add CORS misconfiguration checks for local test targets.',
      },
      {
        title: 'OWASP Lab Assessment (Authorized)',
        summary: 'Reproduce and document 4 common flaws (SQLi, XSS, IDOR, auth bypass) in a local lab.',
        learn: ['Parameterized queries vs SQLi', 'Output encoding vs XSS', 'Access control verification (IDOR)', 'Writing reproducible PoCs safely'],
        submit: ['Lab findings document (no live targets)', 'Root-cause breakdown for each bug', 'Before/after exploit prevention proof', 'Week 2 LinkedIn update'],
        stretch: 'Map findings to OWASP ASVS checklist items.',
      },
      {
        title: 'Secret Scanner & Secure Patching',
        summary: 'Build a pre-commit secret scanner and apply clean defensive code patches.',
        learn: ['Detecting high-entropy secrets', 'Password hashing (Argon2/bcrypt)', 'Safe session rotation', 'Git history leak remediation'],
        submit: ['Secret scanner script + test fixtures', 'Patched code diff + explanations', 'Security regression unit tests', 'Week 3 LinkedIn post'],
        stretch: 'Package scanner as a GitHub Actions PR check.',
      },
      {
        title: 'Executive Audit Report & Defense Pack',
        summary: 'Compile risk-scored findings, remediation steps, and a reusable security playbook.',
        learn: ['Severity rating (CVSS basics)', 'Developer-friendly remediation notes', 'Executive vs technical summaries', 'Continuous monitoring basics'],
        submit: ['Complete SecAudit toolkit repo', 'Professional PDF/MD audit report', 'Final summary presentation', 'Final LinkedIn capstone showcase'],
        stretch: 'Include a basic dependency vulnerability report using pip-audit/npm audit.',
      }
    ),
  },
  {
    id: 'sql',
    slug: 'sql-databases',
    shortName: 'SQL / Databases',
    name: 'SQL / Databases',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['PostgreSQL', 'Indexing', 'Modeling'],
    tagline: 'Design normalized schemas, master window functions, and tune slow SQL queries.',
    description:
      'Go way past `SELECT *`. Model a realistic multi-table database in PostgreSQL, write advanced analytical CTEs and window functions, and benchmark index optimizations.',
    projectName: 'LedgerDB — E-Commerce Schema & Query Tuning Lab',
    projectSummary:
      'A complete PostgreSQL data platform with normalized DDL, constraints, synthetic seed generator, analytical query pack, and EXPLAIN ANALYZE tuning report.',
    bestIf: 'You want rock-solid database design and SQL mastery for backend or data roles.',
    fitBullets: [
      'You want to crush SQL technical interviews and design schemas with confidence.',
      'You want real EXPLAIN ANALYZE before/after tuning numbers on your resume.',
      'You are aiming for Data Engineer, Backend, or Database/BI roles.',
    ],
    resumeBullets: [
      'Designed LedgerDB, a normalized PostgreSQL schema modeling orders, inventory, and refunds.',
      'Enforced data integrity using foreign keys, check constraints, and composite indexes.',
      'Seeded 100K+ synthetic rows to benchmark realistic join and aggregation workloads.',
      'Wrote 15+ analytical queries leveraging CTEs, window functions, and rolling metrics.',
      'Reduced p95 query runtime dramatically using B-tree/partial indexes verified via EXPLAIN ANALYZE.',
      'Built transactional stored routines preventing negative stock under concurrent writes.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'ER Modeling & Normalized DDL',
        summary: 'Design tables, keys, constraints, and document relationships cleanly in PostgreSQL.',
        learn: ['3NF normalization & trade-offs', 'PK/FK/UNIQUE/CHECK constraints', 'Appropriate data types (`NUMERIC`, `TIMESTAMPTZ`)', 'ER diagramming'],
        submit: ['ER diagram image', 'Versioned DDL schema SQL file', 'Constraint test cases (invalid inserts rejected)', 'Week 1 LinkedIn post'],
        stretch: 'Compare normalized vs JSONB storage for product attributes.',
      },
      {
        title: 'Synthetic Seeding & Core Joins',
        summary: 'Generate realistic multi-table volume and answer core operational queries.',
        learn: ['Seeding via `generate_series` or Python', 'INNER/LEFT/ANTI joins', 'Grouping & HAVING logic', 'Avoiding fan-out double counting'],
        submit: ['Reproducible seed script (50K–100K rows)', '10 verified operational queries', 'Row-count sanity checks', 'Week 2 LinkedIn update'],
        stretch: 'Add realistic skew distributions to mimic hot products.',
      },
      {
        title: 'CTEs, Window Functions & Views',
        summary: 'Write executive reporting queries using ranking, lag/lead, and rolling windows.',
        learn: ['`ROW_NUMBER`, `RANK`, `LAG`, `LEAD`', 'Moving averages & cumulative revenue', 'Cohort retention SQL', 'Materialized views & refresh logic'],
        submit: ['Analytical SQL pack + sample outputs', 'Reusable reporting views', 'Cohort & top-N query walkthrough', 'Week 3 LinkedIn post'],
        stretch: 'Build a recursive CTE for nested product categories.',
      },
      {
        title: 'Indexing, Transactions & Query Tuning',
        summary: 'Profile slow queries with EXPLAIN ANALYZE, add targeted indexes, and prove speedups.',
        learn: ['Reading query plans (Seq Scan vs Index)', 'Composite & partial indexes', 'Transaction isolation levels', 'Deadlock avoidance patterns'],
        submit: ['Before/after EXPLAIN ANALYZE report', 'Speedup comparison table', 'Final polished GitHub repo', 'Final LinkedIn capstone showcase'],
        stretch: 'Demonstrate concurrency-safe inventory decrement using `SELECT FOR UPDATE`.',
      }
    ),
  },
  {
    id: 'qa',
    slug: 'software-testing-qa',
    shortName: 'QA / Testing',
    name: 'Software Testing / QA',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['Playwright', 'API Tests', 'CI'],
    tagline: 'Automate E2E browser suites, API contracts, and bug reports in CI.',
    description:
      'Build a reliable automated QA framework using Playwright and API contract tests, structured test plans, flaky-test prevention, and clear bug-triage reports.',
    projectName: 'GuardSuite — Automated E2E & API QA Framework',
    projectSummary:
      'A maintainable Page-Object Playwright suite paired with REST API contract checks, HTML reporting, and GitHub Actions automation.',
    bestIf: 'You love catching subtle edge cases, improving quality, and writing test automation.',
    fitBullets: [
      'You want hands-on Playwright, API testing, and CI automation experience.',
      'You want a portfolio showing real quality-engineering judgment and test architecture.',
      'You are targeting QA Engineer, SDET, or Test Automation internships.',
    ],
    resumeBullets: [
      'Architected GuardSuite, an E2E Playwright automation framework using the Page Object Model.',
      'Automated critical user journeys covering auth, filtering, form validation, and error states.',
      'Added REST API contract and negative-path tests validating schemas and status codes.',
      'Integrated headless test runs into GitHub Actions with trace/screenshot artifacts on failure.',
      'Eliminated flaky assertions via resilient role-based locators and explicit auto-waits.',
      'Authored a structured test plan, bug severity matrix, and release readiness checklist.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Test Plan & Exploratory Bug Log',
        summary: 'Define scope, risk matrix, test cases, and log reproducible bug reports on a demo app.',
        learn: ['Risk-based test planning', 'Equivalence partitioning & edge cases', 'Writing high-signal bug reports', 'Severity vs priority triage'],
        submit: ['Test plan markdown document', '20+ structured test cases', '5 sample bug reports with repro steps', 'Week 1 LinkedIn post'],
        stretch: 'Include a cross-viewport responsive testing matrix.',
      },
      {
        title: 'Playwright Setup & Page Object Model',
        summary: 'Automate core happy-path user flows with clean selectors and reusable page objects.',
        learn: ['Accessible role/label locators', 'Page Object Model structure', 'Auto-waiting vs hard sleeps', 'HTML report generation'],
        submit: ['GitHub repo with Playwright suite', '5+ passing E2E specs', 'Screenshot of HTML test report', 'Week 2 LinkedIn update'],
        stretch: 'Run tests across Chromium, Firefox, and mobile viewports.',
      },
      {
        title: 'API Tests & Negative Scenarios',
        summary: 'Test backend contracts, auth boundaries, invalid payloads, and network error UI.',
        learn: ['Playwright `request` API context', 'Response schema validation', 'Mocking network failures cleanly', 'Test data isolation'],
        submit: ['API test suite covering CRUD & errors', 'Network-mock UI error spec', 'Coverage traceability matrix', 'Week 3 LinkedIn post'],
        stretch: 'Add basic accessibility checks with axe-core.',
      },
      {
        title: 'CI Integration & Quality Gate Report',
        summary: 'Run the full suite in GitHub Actions with trace uploads and release sign-off docs.',
        learn: ['GitHub Actions Playwright setup', 'Uploading failure traces & videos', 'Flaky test retry strategy', 'Release sign-off summaries'],
        submit: ['Green CI workflow link', 'Failure artifact walkthrough', 'Executive QA summary README', 'Final LinkedIn capstone showcase'],
        stretch: 'Add visual regression snapshot assertions.',
      }
    ),
  },
  {
    id: 'fde',
    slug: 'forward-deployed-engineer',
    shortName: 'Forward Deployed',
    name: 'Forward Deployed Engineer',
    category: 'systems-core',
    categoryLabel: 'Systems & core',
    tags: ['Integrations', 'AI', 'Solutions'],
    tagline: 'Bridge customers and code: ship fast integrations, scripts, and rollout playbooks.',
    description:
      'Practice the high-ownership Forward Deployed Engineer loop: translate messy customer requirements into working API integrations, data connectors, live demos, and handoff docs.',
    projectName: 'OpsBridge — Customer Workflow Integration Kit',
    projectSummary:
      'A rapid-deployment connector transforming raw client CSV/webhook data into structured alerts, AI triage summaries, and an interactive ops view.',
    bestIf: 'You thrive solving ambiguous real-world problems fast across code, data, and stakeholders.',
    fitBullets: [
      'You enjoy both building software and communicating clearly with non-technical users.',
      'You want to demonstrate speed, pragmatism, and end-to-end ownership.',
      'You are targeting Forward Deployed Engineer, Solutions Engineer, or Applied AI roles.',
    ],
    resumeBullets: [
      'Delivered OpsBridge, an end-to-end customer workflow integration bridging CSV/webhooks to ops.',
      'Scoped ambiguous operational bottlenecks into a phased 4-week rollout plan and architecture.',
      'Built resilient ingestion adapters with schema validation, deduplication, and error queues.',
      'Added automated LLM-assisted classification to route incoming client requests rapidly.',
      'Shipped a lightweight stakeholder dashboard and recorded executive walkthrough demos.',
      'Authored deployment playbooks, SLA assumptions, and clean customer handoff docs.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Scoping Brief & Integration Blueprint',
        summary: 'Turn a messy client brief into clear milestones, data mapping, and acceptance criteria.',
        learn: ['Discovery & constraint mapping', 'Scope vs non-goals negotiation', 'Data contract documentation', 'Risk & rollback identification'],
        submit: ['1-page customer scoping memo', 'Data flow architecture diagram', 'Mock raw client sample dataset', 'Week 1 LinkedIn post'],
        stretch: 'Draft a customer-facing timeline estimating effort and assumptions.',
      },
      {
        title: 'Resilient Ingestion & Validation Adapter',
        summary: 'Parse messy real-world CSV/JSON/webhooks, validate records, and quarantine bad rows.',
        learn: ['Defensive parsing & normalization', 'Idempotent deduplication keys', 'Dead-letter row error reports', 'Config-driven mapping'],
        submit: ['Working ingestion CLI/script', 'Clean vs quarantined row report', 'Unit tests on malformed inputs', 'Week 2 LinkedIn update'],
        stretch: 'Support webhook signature verification.',
      },
      {
        title: 'Automation Layer & Stakeholder View',
        summary: 'Connect clean data to automated triage logic and a crisp dashboard operators love.',
        learn: ['Rule + LLM hybrid routing', 'Operator-friendly exception views', 'One-click replay/resolution flows', 'Fast iteration from feedback'],
        submit: ['Live/recorded ops dashboard demo', 'Automated summary/routing output', 'Changelog of UX refinements', 'Week 3 LinkedIn post'],
        stretch: 'Integrate Slack/Discord-style mock webhook alerts.',
      },
      {
        title: 'Pilot Handoff & Deployment Playbook',
        summary: 'Package everything so a customer team can run, monitor, and extend it confidently.',
        learn: ['Runbooks & troubleshooting guides', 'KPI impact measurement plan', 'Environment & secrets checklist', 'Crisp executive demo delivery'],
        submit: ['Complete OpsBridge repo', 'Customer handoff playbook', '2-minute recorded rollout demo', 'Final LinkedIn capstone showcase'],
        stretch: 'Estimate ROI / hours saved per week with explicit assumptions.',
      }
    ),
  },

  // 4. Mobile & cloud (2)
  {
    id: 'flutter',
    slug: 'flutter-app-development',
    shortName: 'Flutter',
    name: 'Flutter App Development',
    category: 'mobile-cloud',
    categoryLabel: 'Mobile & cloud',
    tags: ['Flutter', 'Dart', 'Firebase'],
    tagline: 'Ship a smooth cross-platform mobile app for Android, iOS, and Web.',
    description:
      'Build a polished Flutter application with clean state management, offline-first persistence, responsive Material 3 UI, and automated widget tests.',
    projectName: 'HabitGrid — Streak & Focus Mobile App',
    projectSummary:
      'A tactile habit tracking and Pomodoro focus app built with Flutter, Material 3, local persistence, calendar heatmaps, and cloud sync option.',
    bestIf: 'You want to build and demo real cross-platform mobile apps from one codebase.',
    fitBullets: [
      'You want to learn clean Flutter architecture beyond single-file demo apps.',
      'You care about crisp mobile ergonomics, smooth state updates, and dark mode.',
      'You are targeting Flutter, Mobile App, or Cross-Platform Developer internships.',
    ],
    resumeBullets: [
      'Built HabitGrid, a cross-platform Flutter app featuring Material 3 UI and dark-mode theming.',
      'Architected state management cleanly using Riverpod/Provider with immutable data models.',
      'Implemented offline-first local storage for streaks, daily check-ins, and focus sessions.',
      'Designed custom heatmap calendar widgets and smooth completion animations.',
      'Integrated optional cloud sync architecture with clean repository abstractions.',
      'Verified critical UI flows using Flutter widget tests and static analysis rules.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Material 3 Shell & Navigation',
        summary: 'Scaffold clean feature folders, light/dark themes, and bottom-nav screen structure.',
        learn: ['Feature-first Flutter folder layout', 'Material 3 color schemes & typography', 'Responsive layout widgets', 'Custom reusable cards & chips'],
        submit: ['GitHub repo + screen captures', 'Home, Today & Settings screens', 'Light & dark mode screenshots', 'Week 1 LinkedIn post'],
        stretch: 'Build a Flutter Web live preview build.',
      },
      {
        title: 'State Management & Local Persistence',
        summary: 'Wire CRUD habits, streak math, and offline persistence across app restarts.',
        learn: ['Riverpod/Provider state patterns', 'Immutable model serialization', 'Local storage (Hive/SQLite/SharedPrefs)', 'Form validation & empty states'],
        submit: ['Working add/edit/check-in flow', 'Streak calculation unit tests', 'Persistence verification GIF', 'Week 2 LinkedIn update'],
        stretch: 'Add undo snackbar when toggling or deleting a habit.',
      },
      {
        title: 'Focus Timer, Analytics & Charts',
        summary: 'Add a clean Pomodoro focus mode and visual weekly consistency charts.',
        learn: ['Lifecycle-safe timers', 'CustomPainter / heatmap grids', 'Haptic & subtle micro-animations', 'Accessible contrast & font scaling'],
        submit: ['Working focus timer + logs', 'Heatmap consistency screen', 'Short screen recording on LinkedIn', 'Week 3 demo post'],
        stretch: 'Add reminder time preferences with local notification stub.',
      },
      {
        title: 'Widget Tests, Polishing & Release Build',
        summary: 'Write widget tests, resolve analyzer warnings, and package an installable release build.',
        learn: ['Widget & controller testing', '`flutter analyze` strict rules', 'App icons & splash screen', 'APK / Web release packaging'],
        submit: ['Passing test + analyzer output', 'Release APK or Web preview link', 'Polished README with screenshots', 'Final LinkedIn capstone showcase'],
        stretch: 'Add JSON backup export/import for user data.',
      }
    ),
  },
  {
    id: 'aws',
    slug: 'aws-cloud',
    shortName: 'AWS Cloud',
    name: 'AWS Cloud',
    category: 'mobile-cloud',
    categoryLabel: 'Mobile & cloud',
    tags: ['AWS', 'Terraform', 'Serverless'],
    tagline: 'Architect secure, cost-aware serverless cloud apps with Infrastructure as Code.',
    description:
      'Learn real cloud engineering without runaway bills. Design a serverless API architecture using Lambda, API Gateway, DynamoDB/S3, IAM least privilege, and Terraform IaC.',
    projectName: 'SnapVault — Serverless File & Link Vault',
    projectSummary:
      'An event-driven AWS architecture using presigned S3 uploads, Lambda handlers, DynamoDB metadata, CloudWatch alarms, and Terraform templates.',
    bestIf: 'You want real AWS architecture, IAM security, serverless, and IaC experience.',
    fitBullets: [
      'You want to move from reading cloud certs to actually designing & writing IaC.',
      'You care about least-privilege IAM, cost guardrails, and observability.',
      'You are targeting Cloud Engineer, AWS, or DevOps/SRE internships.',
    ],
    resumeBullets: [
      'Architected SnapVault, a serverless file-sharing pipeline on AWS (S3, Lambda, API Gateway, DynamoDB).',
      'Automated infrastructure provisioning declaratively using modular Terraform templates.',
      'Implemented presigned S3 URLs enabling direct client uploads without exposing private buckets.',
      'Enforced least-privilege IAM policies, S3 encryption at rest, and lifecycle expiration rules.',
      'Configured CloudWatch structured logs, error metrics, and billing budget alert thresholds.',
      'Validated workflows cleanly with LocalStack/AWS Free Tier and documented cost trade-offs.',
    ],
    openingsLabel: 'Open now',
    weeks: makeWeeks(
      {
        title: 'Architecture Diagram & Cost Guardrails',
        summary: 'Design the serverless architecture, trust boundaries, IAM plan, and billing alerts.',
        learn: ['AWS Free Tier & budget alerts', 'Serverless vs EC2 trade-offs', 'Architecture diagramming', 'Region & encryption defaults'],
        submit: ['Architecture diagram in README', 'Terraform starter + state setup notes', 'Estimated monthly cost sheet', 'Week 1 LinkedIn post'],
        stretch: 'Configure LocalStack via Docker Compose for zero-cost local testing.',
      },
      {
        title: 'S3 Presigned Uploads & IAM Least Privilege',
        summary: 'Provision a private S3 bucket with lifecycle rules and secure presigned upload APIs.',
        learn: ['Blocking public S3 access', 'Short-lived presigned URLs', 'Scoped IAM execution roles', 'Lifecycle TTL cleanup rules'],
        submit: ['Terraform S3 + IAM modules', 'Handler generating presigned URLs', 'IAM policy review notes', 'Week 2 LinkedIn update'],
        stretch: 'Add content-type and max-size upload conditions.',
      },
      {
        title: 'DynamoDB Metadata & Event Triggers',
        summary: 'Store file metadata, access counts, and trigger async processing on S3 upload events.',
        learn: ['DynamoDB partition/sort keys', 'On-demand capacity pricing', 'S3 → Lambda event notifications', 'Idempotent event handlers'],
        submit: ['Metadata API endpoints', 'Upload event processing demo/logs', 'Unit tests mocking AWS SDK', 'Week 3 LinkedIn post'],
        stretch: 'Add TTL expiration synced with S3 object deletion.',
      },
      {
        title: 'Observability, Security & Teardown',
        summary: 'Add CloudWatch dashboards/alarms, run IaC validation, and document clean teardown.',
        learn: ['Structured JSON Lambda logging', 'CloudWatch error alarms', '`terraform validate` & checkov scan', 'Safe `terraform destroy` hygiene'],
        submit: ['Complete IaC repo + CI checks', 'Monitoring & alarm configs', 'Comprehensive architecture README', 'Final LinkedIn capstone showcase'],
        stretch: 'Front a static demo page via CloudFront OAC configuration.',
      }
    ),
  },
];

export const AI_TRACK_SLUGS = [
  'ai-engineer',
  'generative-ai',
  'machine-learning',
  'data-science',
  'ai-product-management',
];

export function getTrackBySlug(slug: string): InternshipTrack | undefined {
  return INTERNSHIP_TRACKS.find((t) => t.slug === slug || t.id === slug);
}

export function getTracksByCategory(category: TrackCategory): InternshipTrack[] {
  return INTERNSHIP_TRACKS.filter((t) => t.category === category);
}
