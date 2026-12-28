export type ProjectCategory =
  | "All"
  | "Agentic AI"
  | "LLM & RAG"
  | "Computer Vision"
  | "Machine Learning"
  | "AI Products";

export type ProficiencyTier =
  | "Core Engineering"
  | "Applied in Systems"
  | "Working Proficiency";

export interface ArchitectureStage {
  id: string;
  label: string;
  component: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectCaseStudy {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, "All">[];
  primaryCategory: Exclude<ProjectCategory, "All">;
  implementationStatus: string;
  repoVisibility: "Public Repository" | "Private Repository";
  repoUrl?: string;
  repoLabel: string;
  liveDemoUrl?: string;
  summary: string;
  problemStatement: string;
  solutionSummary: string;
  personalContribution: string;
  techStack: string[];
  engineeringChallenges: string[];
  pipeline: ArchitectureStage[];
  verifiedMetrics: ProjectMetric[];
  caseStudy: {
    overview: string;
    problemAndMotivation: string;
    businessOrResearchContext: string;
    proposedSolution: string;
    systemArchitecture: string;
    dataFlow: string[];
    modelAndOrchestrationDesign: string;
    backendAndInfrastructure: string;
    technicalChallenges: string[];
    evaluationAndTesting: string[];
    resultsAndLimitations: string[];
    futureImprovements: string[];
  };
}

export interface HeroBlueprintPillar {
  id: string;
  label: string;
  tag: string;
  summary: string;
  nodes: { step: string; title: string; detail: string }[];
}

export interface EngineeringHighlight {
  code: string;
  value: string;
  label: string;
  evidence: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  description: string;
  skills: { name: string; tier: ProficiencyTier }[];
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  employmentType: string;
  location: string;
  summary: string;
  contributions: string[];
  stack: string[];
}

export interface EducationAndResearch {
  degree: string;
  institution: string;
  period: string;
  location: string;
  cgpa: string;
  fypTitle: string;
  fypSupervisor: string;
  fypDistinction: string;
  fypSummary: string;
  coursework: string[];
  researchPapers: {
    title: string;
    status: string;
    summary: string;
  }[];
  additionalVerificationNote: string;
}

export interface EngineeringNote {
  id: string;
  code: string;
  title: string;
  sourceContext: string;
  statusLabel: string;
  summary: string;
  keyTakeaways: string[];
}

/**
 * Production origin used for canonical URLs, Open Graph, sitemap and JSON-LD.
 * The default is the verified live deployment. After the Vercel project is
 * renamed and the new domain is confirmed, set NEXT_PUBLIC_SITE_URL to the new
 * origin (for example https://kkfaraz.vercel.app) and redeploy.
 */
const FALLBACK_SITE_URL = "https://portfolio-psi-lovat-65.vercel.app";

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL).replace(
    /\/+$/,
    ""
  ),
  legacyPortfolioUrl: "https://kkfaraz.github.io/Portfolio",
};

export const developerProfile = {
  /** Primary professional display name used across the entire visible site. */
  shortName: "Muhammad Faraz",
  displayName: "Muhammad Faraz",
  /** Formal identity — retained for metadata and professional documents. */
  fullName: "Muhammad Faraz Liaqat Ali",
  /** Former portfolio display name, kept as an alternate name in structured data only. */
  formerDisplayName: "Faraz Khokhar",
  positioning: "AI Engineer | Agentic AI | Machine Learning & Computer Vision",
  headline:
    "Building intelligent systems, autonomous workflows, and computer vision pipelines.",
  heroTagline: "Engineering Intelligence.",
  heroSecondary:
    "Building Intelligent Systems, Autonomous AI Workflows & Computer Vision Solutions.",
  heroDescription:
    "I am an AI Engineer focused on designing and building intelligent software systems, agentic AI workflows, LLM-powered applications, machine learning pipelines and computer vision solutions.",
  aboutParagraphs: [
    "I am an AI Engineer focused on designing and building intelligent software systems, agentic AI workflows, LLM-powered applications, machine learning pipelines and computer vision solutions.",
    "My work combines applied AI research, system architecture, backend engineering and modern software development to transform complex technical challenges into practical intelligent products.",
  ],
  summary:
    "I am an AI Engineer focused on building intelligent software systems, agentic AI workflows, computer vision pipelines, LLM-powered applications, and scalable AI-enabled products. My work combines machine learning, applied research, AI orchestration, backend engineering, and modern software architecture to transform complex problems into practical engineering solutions.",
  availabilityText: "Open to AI Engineering Roles",
  location: "Lahore / Gujranwala, Pakistan · Remote Worldwide",
  contactEmail: "khokharfaraz54@gmail.com",
  github: "https://github.com/kkfaraz",
  linkedin: "https://www.linkedin.com/in/kkfaraz/",
  resumePath: "/resume",
  /** Original, untouched source asset. Rendered at its intrinsic aspect ratio. */
  profileImage: "/images/profile.png",
  profileImageWidth: 1672,
  profileImageHeight: 941,
  focusPillars: [
    "Agentic AI",
    "LLMs & RAG",
    "MCP",
    "Computer Vision",
    "AI Systems",
  ],
};

/** Slugs promoted to the large editorial showcase on the home page. */
export const featuredProjectSlugs = [
  "x-intel",
  "corithm",
  "open-vocabulary-object-detection",
];

export const heroBlueprintPillars: HeroBlueprintPillar[] = [
  {
    id: "agentic",
    label: "Agentic Orchestration",
    tag: "LangGraph · MCP · Human-in-the-Loop",
    summary:
      "Stateful execution graphs with deterministic rule filters, typed tool schemas, and explicit human approval gates.",
    nodes: [
      {
        step: "01",
        title: "Ingestion & Normalization",
        detail: "Structured signal collection with rate-limit pacing and deduplication.",
      },
      {
        step: "02",
        title: "Stateful Graph Routing",
        detail: "LangGraph StateGraph planning, query linting, and checkpoint recovery.",
      },
      {
        step: "03",
        title: "Evidence-Grounded Judge",
        detail: "Structured LLM scoring requiring verbatim source quotes before triage.",
      },
      {
        step: "04",
        title: "Human Approval & Delivery",
        detail: "Approval-gated export and action dispatch via FastAPI and MCP tools.",
      },
    ],
  },
  {
    id: "vision",
    label: "Open-Vocabulary Vision",
    tag: "Grounding DINO · CLIP · BLIP · SAM",
    summary:
      "Training-free cooperative detection combining region proposals, distributional semantic alignment, and mask refinement.",
    nodes: [
      {
        step: "01",
        title: "Dual Proposal Initialization",
        detail: "Mask R-CNN known-class regions fused with Grounding DINO open-set boxes.",
      },
      {
        step: "02",
        title: "Semantic Captioning",
        detail: "Prompt-independent vision-language reasoning on candidate background regions.",
      },
      {
        step: "03",
        title: "Mahalanobis Alignment",
        detail: "CLIP distributional distance over multi-template embeddings for class separation.",
      },
      {
        step: "04",
        title: "OT Fusion & SAM Refinement",
        detail: "Hybrid Optimal Transport + Hungarian matching with SAM mask calibration.",
      },
    ],
  },
  {
    id: "memory",
    label: "Governed AI Memory",
    tag: "ChromaDB · PostgreSQL 16 RLS · RBAC",
    summary:
      "Tenant-isolated organizational memory distinguishing ephemeral chat from durable, provenance-tracked decisions.",
    nodes: [
      {
        step: "01",
        title: "Allowlist & Privacy Gate",
        detail: "DMs and non-allowlisted channels excluded; credential patterns blocked.",
      },
      {
        step: "02",
        title: "Deterministic Extraction",
        detail: "Auditable extraction of facts, decisions, tasks, and classifier rules.",
      },
      {
        step: "03",
        title: "Vector & Append-Only Store",
        detail: "ChromaDB (bge-small-en-v1.5) with temporal supersession and provenance.",
      },
      {
        step: "04",
        title: "RLS & RBAC Enforcement",
        detail: "PostgreSQL 16 FORCE RLS across 63 tables and RBAC-gated tool execution.",
      },
    ],
  },
];

export const engineeringHighlights: EngineeringHighlight[] = [
  {
    code: "01 // RESEARCH DISTINCTION",
    value: "1st / 70",
    label: "SEAS FYP Display Competition (2026)",
    evidence:
      "BS Data Science Final Year Project in training-free open-vocabulary object detection at GIFT University.",
  },
  {
    code: "02 // VISION BENCHMARKS",
    value: "1,203 Classes",
    label: "LVIS v1.0 & COCO-OVD Evaluation",
    evidence:
      "21.77 mAP@[.5:.95] on LVIS v1.0 (17.32 Novel AP) and 56.6 Novel AP50 on COCO-OVD without retraining.",
  },
  {
    code: "03 // TENANT ISOLATION",
    value: "63 Tables",
    label: "PostgreSQL 16 FORCE RLS Policies",
    evidence:
      "Multi-workspace row-level security, deny-by-default RBAC, and Pydantic-validated agent tool boundaries in Corithm.",
  },
  {
    code: "04 // VERIFIED SYSTEMS",
    value: "6 Flagships",
    label: "Agentic, RAG, Vision & SaaS Engineering",
    evidence:
      "X-Intel, Corithm, Open-Vocabulary Object Detection, AI Ad Intelligence, CloseChase and OSOD Benchmark, with a complete archive of supporting work.",
  },
];

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "x-intel",
    code: "CASE-01",
    title: "X-Intel",
    subtitle: "Agentic Social Listening & Buying-Intent Qualification Engine",
    categories: ["Agentic AI", "LLM & RAG", "AI Products"],
    primaryCategory: "Agentic AI",
    implementationStatus: "Active Internal Engineering Build",
    repoVisibility: "Private Repository",
    repoLabel: "Bloxit-Tech/x-lead-gen (Private)",
    summary:
      "Multi-platform social intelligence pipeline combining X/Twitter and public Telegram signal ingestion, MCP tool wrapping, LangGraph workflow orchestration, and verbatim-quote-grounded LLM intent qualification.",
    problemStatement:
      "B2B sales and recruiting teams waste hours manually scanning noisy social feeds for genuine hiring or procurement signals, while naive keyword scraping floods review queues with irrelevant chatter and ungrounded LLM hallucinations.",
    solutionSummary:
      "Built an asynchronous ingestion and qualification pipeline using Python, FastAPI, LangGraph StateGraph orchestration, an MCP stdio/HTTP scraper server (FastMCP), SQLite WAL + FTS5 storage, and a React/TypeScript triage studio.",
    personalContribution:
      "Designed and implemented the LangGraph lead-intelligence subgraph, deterministic query linting, rate-limited Groq/Ollama LLM judge with verbatim quote grounding, FastAPI REST surface, and multi-channel Telegram/X ingestion orchestration.",
    techStack: [
      "Python 3.11",
      "LangGraph",
      "LangChain",
      "FastAPI",
      "FastMCP (MCP 1.x)",
      "Playwright",
      "SQLite WAL / FTS5",
      "SQLAlchemy / pgvector",
      "React 18",
      "TypeScript",
      "Docker",
    ],
    engineeringChallenges: [
      "Enforcing Groq free-tier TPM/TPD rate pacing and automatic fallback models without stalling background qualification runs.",
      "Preventing hallucinated intent flags by requiring the LLM judge to extract an exact <=30-word verbatim quote from the ingested post.",
      "Handling Windows Playwright subprocess event-loop constraints alongside FastAPI background execution and session cooldown recovery.",
    ],
    pipeline: [
      {
        id: "ingest",
        label: "01. Ingestion",
        component: "Playwright Actors & Telethon / HTTP",
        detail:
          "Query-driven X search/timelines and public Telegram channels (t.me/s/...) with adaptive backoff and cooldown checkpoints.",
      },
      {
        id: "mcp",
        label: "02. MCP & Storage",
        component: "FastMCP Server + SQLite WAL / FTS5",
        detail:
          "Serialized single-browser execution via FastMCP stdio/HTTP boundary; polymorphic items indexed in SQLite FTS5.",
      },
      {
        id: "orchestration",
        label: "03. LangGraph Subgraph",
        component: "StateGraph + Deterministic Guards",
        detail:
          "8-stage workflow: load_profile -> build_brief -> plan_strategies -> compile_queries -> lint_queries -> probe_and_judge -> enrich_and_rank -> deliver.",
      },
      {
        id: "triage",
        label: "04. Human Triage",
        component: "React / Vite Studio & Exporters",
        detail:
          "Calibrated role classification (requester, recruiter, seller, bystander) surfaced for human review and CSV/JSONL/XLSX export.",
      },
    ],
    verifiedMetrics: [
      {
        label: "Evidence Grounding",
        value: "<= 30 words",
        context: "Verbatim quote constraint enforced on every LLM intent qualification",
      },
      {
        label: "Orchestration Graph",
        value: "8 Nodes",
        context: "LangGraph StateGraph pipeline in xintel/leadintel/graph.py",
      },
      {
        label: "Storage Engine",
        value: "SQLite WAL + FTS5",
        context: "With SQLAlchemy 2.x PostgreSQL + Vector(384) schema support",
      },
    ],
    caseStudy: {
      overview:
        "X-Intel is an intent listening and lead qualification system engineered to surface genuine B2B buying and hiring signals from public X/Twitter and Telegram feeds while strictly preventing fabricated leads and unverified outreach.",
      problemAndMotivation:
        "Keyword-only social scrapers suffer from extreme false-positive rates because phrases like 'hiring AI engineer' appear in spam, self-promotion, commentary, and reposts. Conversely, sending every raw post to an LLM hits rate limits and risks hallucinated buyer intent.",
      businessOrResearchContext:
        "Designed at Blockrithms to support outbound research teams needing auditable lead discovery without relying on expensive third-party SaaS scraping seats or opaque scoring black boxes.",
      proposedSolution:
        "Separated collection from qualification: deterministic rule filters and language guards prune noise first, then a LangGraph workflow plans and lints queries, invokes a rate-paced LLM judge with strict role categorization, and routes ranked candidates into a human review studio.",
      systemArchitecture:
        "FastAPI serves REST endpoints and static frontend bundles; Playwright and Telegram public scrapers run behind an asyncio-locked FastMCP server (`xintel/mcp_server.py`); SQLite WAL + FTS5 persists runs, datasets, and scores; a React 18 + Vite TypeScript dashboard handles job control, re-evaluation, and exports.",
      dataFlow: [
        "User submits ICP context or raw search query through the React Studio or FastAPI endpoint.",
        "LangGraph `build_brief_node` evaluates query ambiguity and compiles strategy-tagged query variants.",
        "`lint_queries_node` repairs malformed operators before dispatching search jobs via the MCP client or scraping actors.",
        "Extracted posts enter SQLite WAL (`dataset_items` + `items_fts` FTS5 index) with deterministic deduplication.",
        "Deterministic language and rule filters discard noise prior to LLM scoring.",
        "Groq LLM Judge (`Qwen 2.5` / configurable model with Ollama heuristic fallback) assigns intent score, role label, and an exact <=30-word verbatim quote.",
        "Human reviewers triage ranked leads in the Studio UI and export approved records to CSV, JSONL, or XLSX.",
      ],
      modelAndOrchestrationDesign:
        "Uses two LangGraph StateGraphs: an end-to-end collection/qualification pipeline (`xintel/pipeline/graph.py`) and a dedicated Lead Intelligence subgraph (`xintel/leadintel/graph.py`) featuring bandit-based query allocation, learned negative extraction from noise, and Pydantic-structured `LeadBrief` outputs.",
      backendAndInfrastructure:
        "Python 3.11 + FastAPI + Uvicorn (with Windows Proactor event-loop handling for Playwright subprocesses), FastMCP (`mcp>=1.10,<2`) over stdio or streamable-http, SQLite WAL with FTS5 full-text search, SQLAlchemy 2.x PostgreSQL/pgvector models (`LeadEmbedding` 384-d), and multi-stage Dockerfile/Docker Compose specs.",
      technicalChallenges: [
        "Groq free-tier rate limits (200k TPD / ~6k TPM) required a custom pacing limiter (`groq_limiter`), `XINTEL_LLM_TOP_N` gating, and fallback model switching.",
        "X session rate limits required adaptive cooldown states (`RATE_LIMITED`, `SESSION_COOLDOWN`) and serialized browser execution inside `mcp_server.py`.",
        "Semantic search operates strictly over ingested dataset items and stored embeddings — it never pretends to discover content that was never collected.",
      ],
      evaluationAndTesting: [
        "Hermetic unit, integration, and contract test suites (`pytest tests/test_contract_pipeline.py`) plus deterministic fake-provider pipeline verification.",
        "Automated secret-hygiene scanning (`scripts/secret_scan.py`) and frontend TypeScript + Vite production build checks.",
      ],
      resultsAndLimitations: [
        "Successfully delivers auditable lead scoring with verbatim quote provenance and zero auto-outreach.",
        "Limitations: Dependent on an authenticated X session cookie budget (50–300 req/day), Telegram scraper supports public channels only, and `scores` table is currently global rather than multi-tenant scoped.",
      ],
      futureImprovements: [
        "Add tenant-scoped scoring tables for multi-organization deployments.",
        "Expand native pgvector semantic clustering across historical runs in PostgreSQL.",
        "Complete remaining wizard input types for curated lists and media attachments.",
      ],
    },
  },
  {
    slug: "corithm",
    code: "CASE-02",
    title: "Corithm",
    subtitle: "Enterprise Collaboration, Governed AI Memory & Ticket Intelligence",
    categories: ["Agentic AI", "LLM & RAG", "AI Products"],
    primaryCategory: "AI Products",
    implementationStatus: "Active Staging Deployment & CI-Tested Platform",
    repoVisibility: "Private Repository",
    repoLabel: "Bloxit-Tech/corithm-platform (Private)",
    summary:
      "Multi-workspace enterprise collaboration platform pairing Flask-SocketIO real-time messaging, Jev Cognitive Memory (ChromaDB + bge-small-en-v1.5), approval-first LangGraph ticket workflows, and PostgreSQL 16 FORCE RLS across 63 tables.",
    problemStatement:
      "In fast-moving engineering teams, actionable decisions and bug reports disappear inside high-velocity chat threads. Naive AI bots either spam channels with false-positive tickets or silently ingest private DMs and secrets into shared vector stores.",
    solutionSummary:
      "Contributed to Corithm's real-time AI ticket engine, Jev Cognitive Memory lifecycle, governed Corithm Bot tool registry, and architectural documentation — enforcing strict human approval gates and deny-by-default tenant isolation.",
    personalContribution:
      "Engineered real-time Socket.IO thread delivery fixes, overdue ETA tracking and local-time escalation logic, context-aware vector memory and LLM pipeline refinements, and code-grounded activity and sequence architecture documentation.",
    techStack: [
      "Python 3.11",
      "Flask 3",
      "Flask-SocketIO",
      "LangGraph",
      "LangChain-Groq",
      "ChromaDB",
      "bge-small-en-v1.5",
      "PostgreSQL 16 (RLS)",
      "Redis",
      "React 18",
      "TypeScript",
      "Zustand",
      "Electron 33",
    ],
    engineeringChallenges: [
      "Separating ephemeral chat and private DMs from durable organizational memory without leaking personal facts or credentials across workspaces.",
      "Eliminating channel noise by routing detected ticket proposals exclusively to authorized leads via private `@Corithm Bot` handoff before ticket creation.",
      "Guaranteeing consistent local-time overdue escalation and real-time Socket.IO thread synchronization across concurrent workspace clients.",
    ],
    pipeline: [
      {
        id: "messaging",
        label: "01. Real-Time Bus",
        component: "React 18 + Flask-SocketIO / SSE",
        detail:
          "Workspace-scoped channels, threads, and canvases with optional Redis Pub/Sub multi-instance fan-out.",
      },
      {
        id: "signal",
        label: "02. Signal & Memory",
        component: "Jev Classifier + ChromaDB",
        detail:
          "Allowlisted channel extraction only; bge-small-en-v1.5 retrieval with append-only temporal supersession.",
      },
      {
        id: "approval",
        label: "03. Approval Gate",
        component: "LangGraph + Private Bot Handoff",
        detail:
          "Zero auto-approval: structured ticket proposals routed privately to Workspace Owner, Admin, or Team Lead.",
      },
      {
        id: "security",
        label: "04. Isolation & MCP",
        component: "PostgreSQL 16 RLS + RBAC Tool Registry",
        detail:
          "63 tables enforced with ENABLE + FORCE RLS; Pydantic v2 tool registry and /api/mcp governance.",
      },
    ],
    verifiedMetrics: [
      {
        label: "Database Isolation",
        value: "63 Tables",
        context: "Configured with ENABLE + FORCE ROW LEVEL SECURITY in PostgreSQL 16",
      },
      {
        label: "Memory Embeddings",
        value: "bge-small-en-v1.5",
        context: "ChromaDB durable store with deterministic ingestion & secret filtering",
      },
      {
        label: "Governance Policy",
        value: "0 Auto-Tickets",
        context: "Human approval gate required before any AI-proposed ticket enters execution",
      },
    ],
    caseStudy: {
      overview:
        "Corithm is an enterprise team collaboration and AI-assisted ticket execution platform developed at Blockrithms. It connects real-time workspace communication with Jev Cognitive Memory and approval-governed AI ticket intelligence.",
      problemAndMotivation:
        "Chat-first engineering teams lose track of commitments made inside threads, yet autonomous bots that auto-create tickets erode trust by flooding boards with misclassified tasks. At the same time, storing all messages in a naive RAG index risks cross-tenant leaks and credential exposure.",
      businessOrResearchContext:
        "Built for security-conscious product and engineering teams that need AI-assisted triage and institutional memory with strict RBAC, auditability, and zero silent mutations.",
      proposedSolution:
        "Implemented a governed architecture where only human messages in admin-allowlisted channels undergo deterministic memory extraction, detected ticket signals are routed privately for human approval, and every database query executes under PostgreSQL 16 Row-Level Security.",
      systemArchitecture:
        "React 18 + TypeScript + Vite + Zustand frontend (plus Electron 33 sandboxed desktop wrapper and Capacitor 8 mobile wrappers) communicates with a Flask 3 + Flask-SocketIO backend. `corithm_memory/` houses cognitive memory, LangGraph ticket orchestration (`ticket_graph.py`), prompt-injection firewalling, and the RBAC-enforced `Corithm Bot` tool registry.",
      dataFlow: [
        "Human message arrives in a channel or thread via REST or Socket.IO.",
        "Ingestion policy checks: DMs (`is_private=True`), non-allowlisted channels, assistant outputs, and credential-like strings are immediately skipped from memory extraction.",
        "Deterministic heuristic extractors (`extraction.py`) classify durable items (`fact`, `preference`, `decision`, `task`, `procedure`, `rule`) with channel-prefixed category keys.",
        "Append-only supersession marks replaced memories (`is_current=false`, `superseded_by=<id>`) while preserving provenance (`source_message_id`, `origin`, `confidence`).",
        "Signal detection (`realtime_intelligence.py` + `jev_classifier.py`) evaluates ticket intent using ChromaDB retrieval and workspace correction rules.",
        "LangGraph (`ticket_graph.py`) formats a structured proposal and delivers it privately to authorized reviewers (`@Corithm Bot`) — never auto-approving or flooding public channels.",
        "Upon human approval, the ticket enters the Kanban lifecycle with ETA tracking, audit logging, and memory feedback updates.",
      ],
      modelAndOrchestrationDesign:
        "Combines deterministic extraction (preferring precision over recall so LLM hallucinations are never persisted as durable facts) with `BAAI/bge-small-en-v1.5` vector retrieval in ChromaDB, LangGraph `StateGraph` ticket workflows, Groq LLM reasoning (`langchain-groq`), and a Pydantic v2-validated tool registry (`corithm_memory/agent/tool_registry.py`) plus `/api/mcp`.",
      backendAndInfrastructure:
        "Python 3.11, Flask 3, Gunicorn, Flask-SocketIO, Redis Pub/Sub (optional multi-instance), SQLite for local development and PostgreSQL 16 (`POSTGRESQL_RLS_POLICIES.sql` with least-privilege `corithm_app` role) for multi-tenant deployments, containerized via Docker and deployed to `staging.corithm.app` via GitHub Actions + Nginx.",
      technicalChallenges: [
        "Resolving real-time Socket.IO thread delivery race conditions and local-time overdue ETA escalation edge cases.",
        "Preventing prompt-injection overrides and unauthorized role escalation through `corithm_memory/security/firewall.py` and server-side session RBAC (`demo/rbac.py`).",
        "Maintaining clean separation between personal facts (`private` visibility) and team decisions (`channel` visibility) with zero cross-workspace leakage.",
      ],
      evaluationAndTesting: [
        "CI-enforced pytest suites covering red-team security (`test_security_redteam_audit.py`), tenant isolation (`test_isolation_hardening.py`), API hardening, and real-time idempotency.",
        "Frontend TypeScript check, Vitest unit tests, Vite production build, and Electron IPC sandbox security tests (`desktop/test_ipc_security.js`).",
      ],
      resultsAndLimitations: [
        "Web platform, PostgreSQL 16 RLS policies (63 tables), AI ticket governance, and Electron IPC security controls are implemented and CI-tested.",
        "Limitations: Multi-instance Redis Socket.IO automated E2E coverage is in progress; mobile Capacitor wrappers are configured but not hardware-verified in CI.",
      ],
      futureImprovements: [
        "Complete automated multi-instance Redis Pub/Sub end-to-end test coverage.",
        "Finalize signed desktop and mobile release distribution pipelines.",
        "Add external issue tracker and enterprise identity provider integrations.",
      ],
    },
  },
  {
    slug: "open-vocabulary-object-detection",
    code: "CASE-03",
    title: "Open-Vocabulary Novel Object Detection",
    subtitle: "Training-Free Cooperative Foundation Model Pipeline (BS Data Science FYP)",
    categories: ["Computer Vision", "Machine Learning"],
    primaryCategory: "Computer Vision",
    implementationStatus: "1st Place FYP (70 Groups) · Paper In Progress",
    repoVisibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/fyp-novel-object-detection",
    repoLabel: "kkfaraz/fyp-novel-object-detection",
    summary:
      "Training-free 3-stage open-vocabulary detection framework uniting Mask R-CNN, Grounding DINO, BLIP, CLIP Mahalanobis Semantic Alignment, Hybrid Optimal Transport + Hungarian fusion, and SAM — evaluated on COCO-OVD and all 1,203 LVIS v1.0 categories.",
    problemStatement:
      "Closed-set detectors treat unseen real-world objects as background, while existing training-free pipelines rely on cosine similarity and naive concatenation that struggle with fine-grained class separation and duplicate cross-detector proposals.",
    solutionSummary:
      "Designed a modular 3-stage framework with frozen foundation models: dual proposal initialization (Mask R-CNN + Grounding DINO), prompt-independent captioning paired with Mahalanobis CLIP semantic alignment, and Hybrid Optimal Transport + Hungarian matching with SAM mask refinement.",
    personalContribution:
      "Served as Final Year Project Research Lead at GIFT University: architected the Mahalanobis Semantic Alignment module and Hybrid OT + Hungarian fusion pipeline, ran comparative evaluations on COCO-OVD and LVIS v1.0, and built the companion OSOD Benchmark suite.",
    techStack: [
      "Python",
      "PyTorch",
      "Detectron2",
      "Grounding DINO",
      "CLIP / SigLIP",
      "BLIP",
      "SAM",
      "Mask R-CNN",
      "Optimal Transport",
    ],
    engineeringChallenges: [
      "Replacing standard CLIP cosine similarity with regularized Mahalanobis distance over multi-template text embeddings to capture covariance structure across visually similar categories.",
      "Resolving box conflicts and duplicate proposals between closed-set Mask R-CNN and open-set Grounding DINO without retraining either backbone.",
      "Managing GPU memory and inference latency across four sequential frozen foundation models on 1,203-category LVIS validation splits.",
    ],
    pipeline: [
      {
        id: "init",
        label: "01. Proposal Init",
        component: "Mask R-CNN + Grounding DINO",
        detail:
          "Generates complementary region proposals capturing known-class detections and candidate novel objects.",
      },
      {
        id: "caption",
        label: "02. Unknown Labeling",
        component: "BLIP / VLRM + Mahalanobis CLIP",
        detail:
          "Prompt-independent captions for background proposals; CLIP assigns labels via Mahalanobis distance.",
      },
      {
        id: "fusion",
        label: "03. Hybrid Fusion",
        component: "Optimal Transport + Hungarian",
        detail:
          "Conflict-free detection fusion replacing Sinkhorn-only baseline matching across proposal sources.",
      },
      {
        id: "refine",
        label: "04. Mask & Calibration",
        component: "SAM + Score Reliability Module",
        detail:
          "Fine-grained pixel mask refinement and confidence recalibration evaluated on COCO-OVD and LVIS v1.0.",
      },
    ],
    verifiedMetrics: [
      {
        label: "COCO-OVD Novel AP50",
        value: "56.6 AP50",
        context: "40.72 AP unseen (+6.40 AP50 over cosine + concatenation baseline); 37.35 overall AP (65 classes)",
      },
      {
        label: "LVIS v1.0 (1,203 Classes)",
        value: "21.77 mAP",
        context: "Overall mAP@[.5:.95] across the 1,203-category LVIS vocabulary (17.32 Novel AP, 55.08 Known AP)",
      },
      {
        label: "Academic Distinction",
        value: "1st / 70 Groups",
        context: "SEAS Final Year Project Display Competition, GIFT University (2026)",
      },
    ],
    caseStudy: {
      overview:
        "Our BS Data Science Final Year Project ('Training-Free Novel Object Detection using Mahalanobis Semantic Alignment and Hybrid Optimal Transport Fusion') transforms closed-set detectors into open-set detectors by cooperatively orchestrating frozen foundation models without task-specific retraining.",
      problemAndMotivation:
        "Standard object detectors fail when deployed outside their fixed training label set, labeling rare or novel objects as background. Fine-tuning on large open-vocabulary datasets is compute-intensive and risks catastrophic forgetting of base classes.",
      businessOrResearchContext:
        "Conducted at the Department of Computer Science, GIFT University (supervised by Sir Usman Ali) for real-world safety-critical monitoring, surveillance, and robotics contexts where rare categories appear without warning.",
      proposedSolution:
        "Built a training-free three-stage pipeline: (1) Initialization via Mask R-CNN and Grounding DINO, (2) Unknown Object Labeling via BLIP prompt-independent reasoning and Mahalanobis-aligned CLIP matching, and (3) Hybrid Optimal Transport + Hungarian detection fusion with SAM segmentation and a Score Reliability Module (SRM).",
      systemArchitecture:
        "Built on PyTorch and Detectron2 v0.6 with modular model wrappers for Mask R-CNN, Grounding DINO (Swin-T), SigLIP/CLIP, BLIP, and SAM. Experimental configuration and evaluation scripts target both Novel Object Detection (LVIS v1.0) and Open-Vocabulary Detection (COCO-OVD).",
      dataFlow: [
        "Input image passes in parallel through frozen Mask R-CNN (known categories) and Grounding DINO (open-set prompts).",
        "Unmatched background proposals are routed to a Vision-Language Reasoning Model (BLIP / VLRM) for prompt-independent semantic descriptions.",
        "Multi-template class text embeddings are constructed in CLIP/SigLIP space and scored via Mahalanobis distance with shared regularized covariance.",
        "Hybrid Optimal Transport and Hungarian assignment merge overlapping known and novel detections without duplicate conflicts.",
        "SAM generates refined pixel-level segmentation masks from fused bounding boxes, and SRM recalibrates final confidence scores.",
      ],
      modelAndOrchestrationDesign:
        "Key mathematical contribution: replacing isotropic cosine similarity with Mahalanobis Semantic Alignment to account for anisotropic embedding variance, and replacing Sinkhorn-only fusion with Hybrid Optimal Transport + Hungarian matching for conflict-free assignment.",
      backendAndInfrastructure:
        "Python 3.8+, PyTorch, Detectron2 v0.6, CUDA-accelerated inference scripts (`scripts/novel_object_detection/main.py` and `scripts/open_vocab_detection/evaluate_method/main.py`), plus companion open-source evaluation suite (`osod-benchmark`) with Docker GPU support.",
      technicalChallenges: [
        "What '1,203 LVIS categories' actually means: LVIS v1.0 defines a 1,203-category long-tail evaluation taxonomy (frequent, common, and rare classes). Our evaluation measured mAP across that full 1,203-category benchmark vocabulary — it does not mean detecting 1,203 objects in one image.",
        "Estimating stable covariance matrices for Mahalanobis alignment across high-dimensional CLIP embeddings without overfitting rare templates.",
        "Balancing inference throughput when chaining four large frozen models sequentially.",
      ],
      evaluationAndTesting: [
        "Evaluated against baselines (K-Means, ORCA, UNO, RNCDL, Grounding DINO standalone, Base pipeline) on `lvis_val` (1,203 classes) and `COCO-OVD` (48 base + 17 novel = 65 classes).",
        "Qualitative side-by-side failure and localization comparison visualizations across RNCDL, GDINO, MaskRCNN+CLIP, and Ours.",
      ],
      resultsAndLimitations: [
        "COCO-OVD: 56.6 Novel AP50 (+6.40 AP50 over base pipeline) and 40.72 unseen AP (37.35 overall AP).",
        "LVIS v1.0: 21.77 overall mAP@[.5:.95], 17.32 Novel AP, and 55.08 Known AP (vs. Grounding DINO standalone 13.47 Novel AP / 15.30 All AP).",
        "Limitations: Sequential multi-model inference increases per-image latency compared to single-stage detectors, making real-time edge FPS challenging without distillation or tensor compilation.",
      ],
      futureImprovements: [
        "Distill cooperative teacher outputs into a single lightweight real-time student detector.",
        "Complete peer-reviewed publication submission and release precomputed evaluation artifacts in `osod-benchmark`.",
      ],
    },
  },
  {
    slug: "ai-ad-intelligence",
    code: "CASE-04",
    title: "AI Ad Intelligence Platform",
    subtitle: "Two-Stage Ad Discovery & Meta Ad Library Verification Engine",
    categories: ["Agentic AI", "AI Products"],
    primaryCategory: "AI Products",
    implementationStatus: "Meta Stage Live · Other Platforms Gated",
    repoVisibility: "Private Repository",
    repoLabel: "kkfaraz/updated-wh (Private)",
    summary:
      "Evidence-first advertising research platform built on Flask, SQLite, Playwright Chromium, and dual decoupled LangGraph workflows that separate multi-source candidate discovery from independent Meta Ad Library verification.",
    problemStatement:
      "Ad-spy and competitive research tools routinely surface broken links, stale creatives, or unverified third-party claims — while mixing unauthenticated scrapers with platforms that restrict public bulk API access.",
    solutionSummary:
      "Built a two-stage LangGraph architecture where Stage 1 normalizes and deduplicates candidate ads into an Inbox, and Stage 2 independently verifies each candidate against Meta's Ad Library via Playwright Chromium before promoting proven records into the Ad Vault.",
    personalContribution:
      "Architected the decoupled Discovery and Meta Verification LangGraph graphs, append-only evidence scoring ledger, Competitor Intelligence identity grouping, frozen execution reports, and honest provider-state registry.",
    techStack: [
      "Python",
      "Flask",
      "SQLite",
      "LangGraph",
      "LangChain",
      "Playwright Chromium",
      "Pytest",
      "Docker",
    ],
    engineeringChallenges: [
      "Preventing slow or failing external discovery connectors from blocking verification or corrupting verified library counts.",
      "Designing deterministic ID deduplication and append-only evidence rows so every Ad Vault entry traces to stored Meta proof.",
      "Representing gated ad networks (TikTok CCL, Google Ads Transparency, Pinterest) honestly by approval status rather than faking active connectors.",
    ],
    pipeline: [
      {
        id: "discover",
        label: "01. Stage 1 Discovery",
        component: "LangGraph Discovery Thread",
        detail:
          "Connectors normalize source records, deduplicate via deterministic IDs, and store raw provenance in Inbox.",
      },
      {
        id: "verify",
        label: "02. Stage 2 Meta Verify",
        component: "Playwright Chromium + LangGraph",
        detail:
          "Queries Meta Ad Library detail/advertiser pages and scores identity + creative evidence.",
      },
      {
        id: "ledger",
        label: "03. Evidence Ledger",
        component: "Append-Only SQLite Store",
        detail:
          "Only exact Meta IDs or corroborated identity proof promote candidates into the verified Ad Vault.",
      },
      {
        id: "reports",
        label: "04. Competitor Reports",
        component: "Frozen Execution Snapshots",
        detail:
          "Deduplicated competitor profiles and A-G structured reports exportable to CSV, JSON, and HTML.",
      },
    ],
    verifiedMetrics: [
      {
        label: "Automated Test Suite",
        value: "88 Passed",
        context: "Verified via python -m pytest tests -q in updated-wh repository",
      },
      {
        label: "Live Verification",
        value: "Score 1.00",
        context: "Meta Ad Library Chromium verification with append-only evidence ledger",
      },
      {
        label: "Avg Verify Latency",
        value: "11.91 s",
        context: "Measured in documented December 2026 acceptance execution report",
      },
    ],
    caseStudy: {
      overview:
        "AI Ad Intelligence Platform (internal codename `updated-wh`) is a multi-source advertising research system that separates raw ad discovery from independent verification against Meta's Ad Library.",
      problemAndMotivation:
        "Marketing analysts need trustworthy creative and competitor intelligence without paying for inflated proxy networks or confusing unverified scraper hits with live verified ads.",
      businessOrResearchContext:
        "Developed as a self-hosted, zero-paid-API local research tool using Flask, SQLite, local Chromium, and local/fallback LangChain orchestration.",
      proposedSolution:
        "Implemented two non-blocking LangGraph workflows: Discovery populates an Inbox and Verification Queue; Meta Verification independently validates identity and creative assets before granting Ad Vault status.",
      systemArchitecture:
        "Flask server exposes REST endpoints (`/api/v1/intel/*`, `/api/research/*`, `/api/competitors`, `/api/reports`) and multi-view templates (`/ad-vault`, `/inbox`, `/queue`, `/competitors`, `/reports/<id>`, `/sources`). Background threads run Stage 1 and Stage 2 LangGraph graphs with SQLite checkpointing.",
      dataFlow: [
        "User triggers a research execution (`/research`) with keyword, country, or advertiser parameters.",
        "Stage 1 Discovery graph normalizes candidate records, computes deterministic IDs, and writes provenance rows to Inbox.",
        "Candidates enter the Stage 2 Verification Queue without blocking other providers.",
        "Stage 2 Verification graph launches Playwright Chromium against Meta Ad Library, scoring creative and advertiser identity signals.",
        "Candidates passing exact ID or identity-corroboration thresholds receive an append-only evidence row and enter `/ad-vault`.",
        "Competitor profiles and frozen execution reports (`/reports/<execution_id>`) aggregate verified ads and allow CSV/JSON/HTML export.",
      ],
      modelAndOrchestrationDesign:
        "Dual decoupled LangGraph state machines for Discovery and Verification paired with local/fallback LangChain schema helpers, ensuring a failed provider or verification timeout preserves candidate state and exact error logs.",
      backendAndInfrastructure:
        "Python, Flask, SQLite, Playwright Chromium, optional residential proxy transport test (`disabled` by default, no CAPTCHA bypass), Docker, and NSSM/systemd service specs.",
      technicalChallenges: [
        "Ensuring verified library exports and candidate exports remain strictly separated so unverified records never pollute verified metrics.",
        "Managing provider circuit states and truthful capability reporting across gated ad platforms.",
      ],
      evaluationAndTesting: [
        "88 automated pytest tests passing across discovery, verification, reports, and API contracts.",
        "Documented live acceptance runs (Dec 2026) verifying Meta Ad Library candidates and retaining failed runs transparently with exact error traces.",
      ],
      resultsAndLimitations: [
        "Meta Ad Library discovery, verification, competitor grouping, and frozen reports are working and tested.",
        "Limitations: TikTok Commercial Content Library code is implemented but unconfigured pending research approval/credentials; Google Ads Transparency Center and Pinterest Ads require approval and are not active.",
      ],
      futureImprovements: [
        "Activate TikTok Commercial Content Library once official research API credentials are approved.",
        "Add scheduled differential monitoring for approved advertiser watchlists.",
      ],
    },
  },
  {
    slug: "closechase",
    code: "CASE-05",
    title: "CloseChase",
    subtitle: "Agentic HOA Estoppel & Real Estate Closing Verification Platform",
    categories: ["Agentic AI", "LLM & RAG", "AI Products"],
    primaryCategory: "Agentic AI",
    implementationStatus: "Pilot-Ready Build · Pre-Commercial Launch",
    repoVisibility: "Private Repository",
    repoLabel: "kkfaraz/CloseChase (Private)",
    summary:
      "FastAPI and PostgreSQL 16 closing-coordination system featuring a 15-node durable LangGraph PostgresSaver workflow, PyMuPDF + Tesseract OCR document extraction, deterministic Decimal fee verification, and human approval gates.",
    problemStatement:
      "US residential real estate closings frequently stall over missing HOA contacts, overdue estoppel certificates, and manual payoff fee reconciliation errors that create financial liability days before closing.",
    solutionSummary:
      "Architected an end-to-end closing workflow pairing local OCR and structured contract extraction with deterministic Decimal arithmetic, statutory Florida pilot checks, and explicit coordinator approval before any external dispatch.",
    personalContribution:
      "Authored the full platform transformation (`kkfaraz/CloseChase`), resolving LangGraph PostgresSaver DDL deadlocks, building deterministic fee reconciliation and closing-readiness logic, and implementing the 13-screen React UI with Playwright E2E verification.",
    techStack: [
      "Python",
      "FastAPI",
      "LangGraph (PostgresSaver)",
      "PostgreSQL 16 (RLS)",
      "Alembic",
      "PyMuPDF",
      "Tesseract OCR",
      "React",
      "TypeScript",
      "Playwright",
    ],
    engineeringChallenges: [
      "Preventing LLM arithmetic hallucinations on financial payoff statements by isolating extraction from deterministic Python `Decimal` fee verification.",
      "Resolving LangGraph `PostgresSaver` DDL self-deadlocks and worker startup race conditions under containerized Docker execution.",
      "Balancing local CPU OCR accuracy across multi-page scanned PDFs with strict per-transaction latency.",
    ],
    pipeline: [
      {
        id: "ocr",
        label: "01. PDF & OCR",
        component: "PyMuPDF + Tesseract OCR",
        detail:
          "Extracts property, seller, and HOA metadata from Sales Contracts and Estoppel PDFs.",
      },
      {
        id: "graph",
        label: "02. Durable Workflow",
        component: "15-Node LangGraph PostgresSaver",
        detail:
          "Checkpoints missing-info detection, estoppel draft creation, and statutory deadline tracking.",
      },
      {
        id: "reconcile",
        label: "03. Decimal Verification",
        component: "Deterministic Financial Engine",
        detail:
          "Checks fee totals, duplicates, owner mismatches, and Florida § 720.30851 / § 718.116(8) rules.",
      },
      {
        id: "readiness",
        label: "04. Approval & Report",
        component: "Human Review + Readiness PDF",
        detail:
          "Coordinator approves drafts/exports and generates authoritative closing readiness reports.",
      },
    ],
    verifiedMetrics: [
      {
        label: "Durable Workflow",
        value: "15 Nodes",
        context: "LangGraph PostgresSaver checkpoints persisted in PostgreSQL 16 (18 entities)",
      },
      {
        label: "Financial Accuracy",
        value: "Decimal-Safe",
        context: "Deterministic arithmetic verification decoupled from LLM text extraction",
      },
      {
        label: "Automated QA",
        value: "T01–T22 + E2E",
        context: "Backend pytest, Vitest, and non-mocked Playwright browser E2E suite",
      },
    ],
    caseStudy: {
      overview:
        "CloseChase automates HOA and Condominium estoppel request preparation, overdue follow-ups, and payoff fee verification for title companies and closing coordinators under strict human-in-the-loop governance.",
      problemAndMotivation:
        "Escrow teams manage dozens of active closings across spreadsheets and email threads, risking missed statutory delivery windows or unspotted duplicate HOA transfer fees.",
      businessOrResearchContext:
        "Built in `kkfaraz/CloseChase` targeting Florida title and escrow pilot workflows (HOA § 720.30851 and Condo § 718.116(8) statutory timelines).",
      proposedSolution:
        "Combined PyMuPDF + Windows/Linux Tesseract OCR document intelligence with a 15-node durable LangGraph workflow, organization-isolated PostgreSQL 16 + Alembic persistence, and deterministic `Decimal` reconciliation.",
      systemArchitecture:
        "FastAPI backend with JWT RBAC and PostgreSQL 16 RLS, dedicated background worker running LangGraph `PostgresSaver` checkpoints, local CPU OCR pipeline, and a 13-screen React + TypeScript frontend.",
      dataFlow: [
        "Coordinator uploads Sales Contract PDF; PyMuPDF + Tesseract OCR extract property, seller, and HOA fields.",
        "LangGraph workflow flags missing HOA contacts or seller authorizations and drafts an idempotent Estoppel Request.",
        "Human Approval Gate pauses workflow until coordinator approves export/send.",
        "Scheduler tracks statutory delivery windows and overdue follow-up alerts.",
        "Uploaded Estoppel Certificate undergoes financial line-item extraction and deterministic `Decimal` verification.",
        "Human reviewer inspects flagged discrepancies and exports the branded Closing Readiness Report.",
      ],
      modelAndOrchestrationDesign:
        "Uses a 15-node durable `PostgresSaver` LangGraph state machine so every approval pause and asynchronous follow-up survives restarts, paired with strict deterministic `Decimal` checks for financial totals.",
      backendAndInfrastructure:
        "FastAPI, Alembic, PostgreSQL 16 (18 domain entities + native RLS), Docker Compose, PyMuPDF, Tesseract OCR, React, Vite, and Playwright E2E.",
      technicalChallenges: [
        "Diagnosing and fixing `PostgresSaver` DDL deadlocks during concurrent container startup.",
        "Optimizing local CPU OCR preprocessing for scanned real estate forms without external paid OCR APIs.",
      ],
      evaluationAndTesting: [
        "Backend T01–T22 integration, OCR benchmark, and PostgreSQL RLS restore/rollback verification scripts.",
        "Frontend Vitest suite and non-mocked Playwright end-to-end tests across 5 seeded demo transactions.",
      ],
      resultsAndLimitations: [
        "Complete pilot-ready architecture with documented benchmark, security, and QA certification reports in repository.",
        "Limitations: Built for controlled pilot evaluation with title teams — not yet deployed on live commercial title company traffic.",
      ],
      futureImprovements: [
        "Conduct supervised pilot validation with 1–3 title/escrow teams using anonymized closing files.",
        "Expand statutory rule packs beyond the Florida pilot jurisdictions.",
      ],
    },
  },
  {
    slug: "osod-benchmark",
    code: "CASE-06",
    title: "OSOD Benchmark Suite",
    subtitle: "Unified Open-Set & Open-Vocabulary Object Detection Evaluation Framework",
    categories: ["Computer Vision", "Machine Learning"],
    primaryCategory: "Machine Learning",
    implementationStatus: "Open-Source MIT Release",
    repoVisibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/osod-benchmark",
    repoLabel: "kkfaraz/osod-benchmark",
    summary:
      "End-to-end PyTorch benchmarking framework unifying closed-set detectors, open-vocabulary VLMs, and foundation segmentation models across COCO, LVIS, and Pascal VOC with automated hardware profiling and LaTeX report generation.",
    problemStatement:
      "Comparing closed-set detectors against open-vocabulary VLMs across different libraries (HuggingFace, Torchvision, Ultralytics) produces inconsistent metrics due to mismatched dataset loaders, threshold conventions, and hardware profiling gaps.",
    solutionSummary:
      "Built a standardized evaluation harness (`osod-benchmark`) with YAML configs, unified model wrappers, standardized COCO/LVIS/VOC dataset loaders, latency/FPS/parameter profiling, and automated publication-ready visualization and LaTeX/CSV/Excel exports.",
    personalContribution:
      "Architected the modular model/dataset wrapper interfaces, hardware and failure-analysis evaluation modules, plotting pipeline, Docker GPU orchestration, and Pytest test suite.",
    techStack: [
      "Python",
      "PyTorch",
      "Mask R-CNN",
      "DETR",
      "Grounding DINO",
      "SAM / Grounded-SAM",
      "YOLO-World",
      "BLIP-2",
      "Pytest",
      "Docker GPU",
    ],
    engineeringChallenges: [
      "Normalizing prediction output formats and class-mapping protocols across 7 heterogeneous vision architectures.",
      "Capturing reproducible mAP, AP50, zero-shot recall, FPS, and parameter efficiency under consistent GPU constraints.",
    ],
    pipeline: [
      {
        id: "configs",
        label: "01. Config & Weights",
        component: "YAML Registry + Downloaders",
        detail:
          "Automated checkpoint fetching and dataset verification for COCO, LVIS, VOC, and custom splits.",
      },
      {
        id: "wrappers",
        label: "02. Unified Wrappers",
        component: "HF / Torchvision / Ultralytics",
        detail:
          "Evaluates Mask R-CNN, DETR, Grounding DINO, SAM, Grounded-SAM, YOLO-World, and BLIP-2.",
      },
      {
        id: "metrics",
        label: "03. Eval & Profiling",
        component: "mAP, AP50, FPS & Failure Analysis",
        detail:
          "Computes known vs. novel recall, ROC curves, parameter counts, and hardware latency.",
      },
      {
        id: "reports",
        label: "04. Paper Artifacts",
        component: "Charts + LaTeX / CSV / Excel",
        detail:
          "Generates radar/bubble/heatmap figures and publication-ready LaTeX and Markdown tables.",
      },
    ],
    verifiedMetrics: [
      {
        label: "Models Unified",
        value: "7 Architectures",
        context: "Mask R-CNN, DETR, Grounding DINO, SAM, Grounded-SAM, YOLO-World, BLIP-2",
      },
      {
        label: "Datasets Supported",
        value: "COCO · LVIS · VOC",
        context: "Standardized dataset loaders plus custom annotation split support",
      },
      {
        label: "License",
        value: "MIT Open Source",
        context: "Containerized with CUDA Docker & Kaggle GPU setup scripts",
      },
    ],
    caseStudy: {
      overview:
        "OSOD Benchmark provides a single reproducible pipeline to evaluate closed-set detectors, open-vocabulary vision-language models, and foundation segmentation models side-by-side.",
      problemAndMotivation:
        "Academic comparative studies often suffer from incompatible preprocessing and incomparable latency numbers when models live in separate codebases.",
      businessOrResearchContext:
        "Companion engineering suite to our comparative research study 'Beyond Closed-Set Detection: A Comparative Study of Open-Set Object Detection Models for Known and Novel Objects'.",
      proposedSolution:
        "Created unified Python model and dataset interfaces driven by YAML configs (`configs/models.yaml`, `configs/default.yaml`) with automated weight downloads, evaluation metrics, failure analysis, and report compilation.",
      systemArchitecture:
        "Modular Python package organized into `datasets/`, `models/`, `evaluation/`, `visualization/`, `scripts/`, and `tests/`, runnable locally on CUDA, on Kaggle P100/T4 notebooks, or via GPU-enabled Docker Compose.",
      dataFlow: [
        "CLI downloads model checkpoints and configures COCO, LVIS, or VOC dataset paths.",
        "Standardized model wrappers emit normalized boxes, labels, scores, and optional masks.",
        "Evaluation engine computes mAP, AP50, zero-shot novel recall, FPS, and failure cases.",
        "Visualization and reporting scripts emit Matplotlib/Seaborn figures plus LaTeX, Markdown, CSV, and Excel summaries.",
      ],
      modelAndOrchestrationDesign:
        "Abstract wrapper pattern isolates library differences (HuggingFace Transformers, Torchvision, Ultralytics, SAM) behind a consistent inference contract.",
      backendAndInfrastructure:
        "Python, PyTorch, Conda (`environment.yml`), Docker with NVIDIA CUDA 11.8+ passthrough, Kaggle setup script, and Pytest suite.",
      technicalChallenges: [
        "Aligning vocabulary prompt tokenization and confidence thresholding across open-set and closed-set detectors.",
      ],
      evaluationAndTesting: [
        "Unit and integration tests runnable via `pytest tests/`.",
      ],
      resultsAndLimitations: [
        "Provides reproducible multi-model evaluation and automated LaTeX/figure generation for open-set vision benchmarking.",
        "Limitations: Requires NVIDIA CUDA GPU environment for full-scale LVIS/COCO inference sweeps.",
      ],
      futureImprovements: [
        "Add newer open-vocabulary transformer detectors and TensorRT latency profiling.",
      ],
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "agentic",
    code: "01 // AI & AGENTIC SYSTEMS",
    title: "LLMs, Orchestration & Memory",
    description:
      "Designing stateful multi-agent workflows, deterministic tool registries, retrieval pipelines, and evidence-grounded evaluation.",
    skills: [
      { name: "LangGraph", tier: "Core Engineering" },
      { name: "LangChain", tier: "Core Engineering" },
      { name: "RAG & Hybrid Retrieval", tier: "Core Engineering" },
      { name: "MCP (FastMCP / Tool Servers)", tier: "Applied in Systems" },
      { name: "Structured Tool Calling", tier: "Core Engineering" },
      { name: "Multi-Agent Workflows", tier: "Core Engineering" },
      { name: "Prompt & Context Engineering", tier: "Core Engineering" },
      { name: "Ollama / Local LLM Routing", tier: "Working Proficiency" },
    ],
  },
  {
    id: "vision",
    code: "02 // ML & COMPUTER VISION",
    title: "Foundation Vision & Deep Learning",
    description:
      "Translating open-vocabulary vision research into modular inference and benchmark evaluation pipelines.",
    skills: [
      { name: "PyTorch", tier: "Core Engineering" },
      { name: "Grounding DINO", tier: "Core Engineering" },
      { name: "CLIP / SigLIP", tier: "Core Engineering" },
      { name: "SAM (Segment Anything)", tier: "Applied in Systems" },
      { name: "BLIP / Vision-Language Models", tier: "Applied in Systems" },
      { name: "Open-Vocabulary Detection", tier: "Core Engineering" },
      { name: "Scikit-learn", tier: "Core Engineering" },
      { name: "TensorFlow / Keras", tier: "Working Proficiency" },
    ],
  },
  {
    id: "backend",
    code: "03 // BACKEND & DATA",
    title: "APIs, Persistence & Security Boundaries",
    description:
      "Building reliable inference services, vector stores, and tenant-isolated relational schemas.",
    skills: [
      { name: "Python", tier: "Core Engineering" },
      { name: "FastAPI", tier: "Core Engineering" },
      { name: "Flask & Flask-SocketIO", tier: "Applied in Systems" },
      { name: "PostgreSQL (incl. RLS)", tier: "Applied in Systems" },
      { name: "SQLite WAL & FTS5", tier: "Core Engineering" },
      { name: "ChromaDB / Vector Stores", tier: "Applied in Systems" },
      { name: "SQL & Data Engineering", tier: "Core Engineering" },
      { name: "Redis", tier: "Working Proficiency" },
    ],
  },
  {
    id: "infra",
    code: "04 // SOFTWARE & INFRASTRUCTURE",
    title: "Interfaces, Automation & Delivery",
    description:
      "Shipping full-stack AI applications with typed frontends, browser automation, containers, and automated tests.",
    skills: [
      { name: "Git & GitHub", tier: "Core Engineering" },
      { name: "REST APIs & Webhooks", tier: "Core Engineering" },
      { name: "React & TypeScript", tier: "Applied in Systems" },
      { name: "Playwright Automation & E2E", tier: "Applied in Systems" },
      { name: "Docker & Compose", tier: "Applied in Systems" },
      { name: "Pytest", tier: "Core Engineering" },
      { name: "n8n Workflow Automation", tier: "Applied in Systems" },
      { name: "Next.js & CI/CD (GitHub Actions)", tier: "Working Proficiency" },
    ],
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "blockrithms",
    period: "Sep 2026 – Present",
    role: "AI / Machine Learning Engineer",
    organization: "Blockrithms",
    employmentType: "Full-Time",
    location: "Pakistan · Remote",
    summary:
      "Engineering agentic AI applications, governed cognitive memory workflows, and FastAPI/Flask backend services across internal and client platforms.",
    contributions: [
      "Built and maintained LangGraph orchestration, real-time Socket.IO thread delivery, overdue ETA tracking, and vector memory pipeline refinements for Corithm.",
      "Engineered X-Intel's multi-platform social signal ingestion, FastMCP tool boundary, and verbatim-evidence-grounded Groq LLM qualification subgraph.",
      "Containerized inference and scraping services with Docker, authored code-grounded technical architecture documentation, and maintained automated pytest coverage.",
    ],
    stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "Flask",
      "PostgreSQL",
      "ChromaDB",
      "FastMCP",
      "Docker",
    ],
  },
  {
    id: "nexltech",
    // TODO(verify): records conflict — earlier CV/portfolio notes cite a
    // six-month 2025 internship, while the most recent data listed
    // Apr 2025 – Dec 2025. Only the confirmed year is displayed until the
    // exact start/end months are verified against the appointment letter.
    period: "2025",
    role: "AI & Machine Learning Engineer (Intern)",
    organization: "NexlTech",
    employmentType: "Internship · Onsite",
    location: "Pakistan",
    summary:
      "Developed applied ML/DL services, RAG document-intelligence chatbots, real-time voice AI workflows, and automated lead-generation pipelines.",
    contributions: [
      "Worked on a real-time Voice AI appointment workflow for Toothsi Dental Clinic using Retell AI, Deepgram, ElevenLabs, and n8n, designed around a sub-200 ms turn-taking target documented in internal notes (not an independently benchmarked result).",
      "Built multi-step AI automation agents for Instagram and LinkedIn prospecting workflows, reducing repetitive manual outreach effort in daily operations.",
      "Developed RAG chatbots and document-intelligence workflows using LangChain, vector embeddings, and Python APIs alongside supervised ML model evaluation.",
    ],
    stack: [
      "Python",
      "LangChain",
      "RAG",
      "n8n",
      "Retell AI",
      "Deepgram",
      "ElevenLabs",
      "Scikit-learn",
    ],
  },
  {
    id: "hisl",
    period: "2025 – 2026",
    role: "Research Contributor",
    organization: "Human Intelligence Systems Lab (HISL), GIFT University",
    employmentType: "Applied Research Lab",
    location: "Gujranwala, Pakistan",
    summary:
      "Contributed applied machine learning and behavioral time-series analysis to the MindGuard passive mental health detection research platform.",
    contributions: [
      "Performed behavioral time-series preprocessing, statistical feature selection, and supervised ML model evaluation for MindGuard.",
    ],
    stack: ["Python", "Pandas", "SciPy", "Scikit-learn", "Statistical Modeling"],
  },
];

export const educationAndResearch: EducationAndResearch = {
  degree: "Bachelor of Science in Data Science (BS Data Science)",
  institution: "GIFT University",
  period: "Nov 2022 – Aug 2026",
  location: "Gujranwala, Pakistan",
  cgpa: "3.63 / 4.00",
  fypTitle:
    "Cooperative Foundational Models for Training-Free Novel Object Detection using Mahalanobis Semantic Alignment and Hybrid Optimal Transport Fusion",
  fypSupervisor: "Supervised by Sir Usman Ali · Department of Computer Science",
  fypDistinction:
    "Ranked 1st among 70 FYP groups — SEAS Final Year Project Display Competition (2026)",
  fypSummary:
    "Led a 4-member research team building a training-free open-vocabulary object detection pipeline uniting Mask R-CNN, Grounding DINO, BLIP, CLIP, and SAM, achieving 56.6 Novel AP50 on COCO-OVD and 21.77 overall mAP@[.5:.95] across LVIS v1.0 (1,203 categories).",
  coursework: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Statistical Inference",
    "Database Systems (SQL)",
    "Data Structures & Algorithms",
  ],
  researchPapers: [
    {
      title:
        "Training-Free Novel Object Detection via Mahalanobis Semantic Alignment and Hybrid Optimal Transport Fusion",
      status: "Manuscript in Progress",
      summary:
        "Introduces regularized Mahalanobis semantic matching and Hybrid OT + Hungarian fusion for training-free open-vocabulary detection.",
    },
    {
      title:
        "A Comprehensive Survey of Training-Free and Open-Vocabulary Novel Object Detection Using Foundation Models",
      status: "Survey Manuscript in Progress",
      summary:
        "Comparative taxonomy of vision-language alignment, foundation segmentation priors, and open-set evaluation protocols.",
    },
  ],
  additionalVerificationNote:
    "Academic degree, CGPA (3.63/4.00), and 1st/70 FYP ranking are verified against academic records and repository documentation. Additional credentials (such as IBM AI certification) are listed only where verifiable.",
};

export const engineeringNotes: EngineeringNote[] = [
  {
    id: "note-approval-memory",
    code: "NOTE-01 // ARCHITECTURE",
    title:
      "Designing Approval-First Ticket Intelligence & Governed Memory in Multi-Tenant Chat",
    sourceContext: "Derived from Corithm (`corithm-platform`)",
    statusLabel: "Internal Engineering Note (Unpublished)",
    summary:
      "Why autonomous ticket bots fail in real engineering workspaces — and how deterministic extraction, private DMs exclusion, append-only memory supersession, and human approval gates solve noise and privacy leaks.",
    keyTakeaways: [
      "Never let an LLM write directly into long-term organizational memory: deterministic extractors protect against hallucinated facts persisting as institutional truth.",
      "Exclude private DMs, non-allowlisted channels, and credential patterns before extraction runs.",
      "Route ticket proposals through private `@Corithm Bot` handoffs rather than flooding public engineering channels.",
    ],
  },
  {
    id: "note-mahalanobis-ovd",
    code: "NOTE-02 // COMPUTER VISION",
    title:
      "Why Cosine Similarity Falls Short in Training-Free Open-Vocabulary Detection",
    sourceContext: "Derived from FYP (`fyp-novel-object-detection`)",
    statusLabel: "Research Engineering Note (Manuscript in Progress)",
    summary:
      "Replacing isotropic CLIP cosine similarity with regularized Mahalanobis distance and Hybrid Optimal Transport + Hungarian fusion improved COCO-OVD unseen AP50 by +6.40 points over the baseline pipeline.",
    keyTakeaways: [
      "Multi-template class embeddings exhibit anisotropic covariance across fine-grained categories; Mahalanobis distance calibrates class separation.",
      "Combining closed-set Mask R-CNN proposals with Grounding DINO open-set boxes requires conflict-free assignment via Hybrid OT + Hungarian matching.",
      "Reporting '1,203 LVIS categories' must always clarify benchmark taxonomy scope rather than per-image detection counts.",
    ],
  },
  {
    id: "note-evidence-grounding",
    code: "NOTE-03 // AGENTIC AI",
    title:
      "Rate-Limited Agentic Lead Qualification with Verbatim Evidence Grounding",
    sourceContext: "Derived from X-Intel (`x-lead-gen`)",
    statusLabel: "Internal Engineering Note (Unpublished)",
    summary:
      "How separating deterministic noise filters, FastMCP browser serialization, and strict <=30-word verbatim quote constraints turns noisy social streams into auditable B2B signals under free-tier LLM budgets.",
    keyTakeaways: [
      "Require the LLM judge to cite an exact verbatim substring (<=30 words) from the post — any ungrounded intent claim is rejected.",
      "Gate expensive LLM calls behind language guards and heuristic filters so rate limits are spent only on plausible candidates.",
      "Separate scraping transport behind an `asyncio.Lock`-guarded FastMCP server to isolate session cooldowns.",
    ],
  },
  {
    id: "note-decoupled-verification",
    code: "NOTE-04 // DATA SYSTEMS",
    title:
      "Decoupling Discovery from Platform Verification with Append-Only Evidence Ledgers",
    sourceContext: "Derived from AI Ad Intelligence (`updated-wh`)",
    statusLabel: "Internal Engineering Note (Unpublished)",
    summary:
      "Architectural pattern for multi-source intelligence systems where Stage 1 discovery never blocks or pollutes Stage 2 verified records.",
    keyTakeaways: [
      "Run Discovery and Verification as independent LangGraph threads connected through a durable queue and append-only evidence table.",
      "Represent gated external connectors truthfully by approval state rather than inflating active-source claims.",
    ],
  },
];
