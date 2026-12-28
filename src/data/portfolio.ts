export type ProjectCategory =
  | "All"
  | "Agentic AI"
  | "Computer Vision"
  | "Full-Stack / SaaS"
  | "Automation";

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export interface FeaturedSystem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  status: string;
  summary: string;
  problem: string;
  architectureSummary: string;
  pipeline: ArchitectureStage[];
  techStack: string[];
  impact: string[];
  metricsBadge: string;
  repoUrl?: string;
}

export interface EngineeringMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface ArsenalCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: string[];
}

export interface TimelineItem {
  id: string;
  type: "Experience" | "Education" | "Certification";
  period: string;
  roleOrTitle: string;
  organization: string;
  locationOrContext: string;
  highlights: string[];
  tags: string[];
}

/**
 * Update `contactEmail`, `github`, and `linkedin` below with your live personal handles.
 */
export const developerProfile = {
  shortName: "Faraz Khokhar",
  fullName: "Muhammad Faraz Liaqat Ali",
  handle: "farazkhokhar",
  title: "AI Systems Engineer | Agentic AI & Computer Vision Specialist",
  headline: "Architecting Autonomous AI Agents & Production Vision Systems",
  valueProposition:
    "I design and ship resilient multi-agent orchestration graphs, open-vocabulary computer vision pipelines, and full-stack AI infrastructure built for production reliability.",
  statusText: "System Status: Available for AI Engineering Roles",
  location: "Gujranwala, PK · Remote Worldwide",
  contactEmail: "khokharfaraz54@gmail.com",
  github: "https://github.com/kkfaraz",
  linkedin: "https://www.linkedin.com/in/kkfaraz/",
  resumePath: "/resume",
  profileImage: "/images/profile.png",
  heroFloatingBadges: [
    "LangGraph",
    "Computer Vision",
    "Multi-Agent Systems",
  ],
  coreStack: [
    "Python",
    "LangGraph",
    "LangChain",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Grounding DINO",
    "CLIP",
    "SAM",
    "n8n",
    "Docker",
    "PostgreSQL / Supabase",
  ],
};

export const engineeringMetrics: EngineeringMetric[] = [
  {
    value: "1,200+",
    label: "Object Categories Evaluated on LVIS",
    sublabel: "Open-Vocabulary Vision Benchmark",
  },
  {
    value: "End-to-End",
    label: "Agentic Workflows",
    sublabel: "LangGraph & FastMCP Orchestration",
  },
  {
    value: "Full-Stack",
    label: "AI SaaS Deployment",
    sublabel: "Next.js, FastAPI & PostgreSQL",
  },
  {
    value: "4-Stage",
    label: "Cooperative Detection Loop",
    sublabel: "BLIP · Grounding DINO · CLIP · SAM",
  },
];

export const featuredSystems: FeaturedSystem[] = [
  {
    id: "x-intel",
    code: "SYS-01",
    title: "X-Intel",
    subtitle: "Autonomous Social Intelligence & Prospecting Engine",
    category: "Agentic AI",
    status: "Production Architecture",
    metricsBadge: "LangGraph · FastMCP",
    summary:
      "Autonomous multi-platform intelligence pipeline combining distributed scraping, LLM intent classification, stateful LangGraph orchestration, and FastMCP tool execution.",
    problem:
      "Manual social prospecting across noisy platforms creates high false-positive rates, fragmented lead context, and slow outreach cycles that fail to scale with demand.",
    architectureSummary:
      "Engineered a stateful multi-agent graph in LangGraph that coordinates distributed platform collectors, normalizes social telemetry, classifies buyer intent via structured LLM outputs, and exposes deterministic tool actions over FastMCP.",
    pipeline: [
      {
        label: "01. Ingestion",
        detail: "Multi-platform scraping & rate-limited signal collectors",
      },
      {
        label: "02. Orchestration",
        detail: "LangGraph stateful routing, retries & memory checkpoints",
      },
      {
        label: "03. Intelligence",
        detail: "LLM intent classification & semantic relevance scoring",
      },
      {
        label: "04. Action Bus",
        detail: "FastMCP tool server & structured FastAPI delivery",
      },
    ],
    techStack: [
      "Python",
      "LangGraph",
      "LangChain",
      "FastMCP",
      "FastAPI",
      "Docker",
      "PostgreSQL",
    ],
    impact: [
      "Unified multi-platform social intelligence into a deterministic agent pipeline",
      "Filtered signal noise using structured LLM intent scoring before human review",
      "Decoupled external tools cleanly via standardized FastMCP interfaces",
    ],
  },
  {
    id: "open-vocab-vision",
    code: "SYS-02",
    title: "Open-Vocabulary Object Detection Pipeline",
    subtitle: "Cooperative Multi-Stage Vision Architecture on LVIS",
    category: "Computer Vision",
    status: "Benchmark Evaluated",
    metricsBadge: "1,200+ LVIS Categories",
    summary:
      "Cooperative multi-stage zero-shot vision system uniting BLIP, Grounding DINO, CLIP, and SAM to detect and segment long-tail object categories without closed-set retraining.",
    problem:
      "Conventional detectors are locked to fixed training classes and degrade sharply on long-tail, unseen objects without expensive dataset annotation and retraining.",
    architectureSummary:
      "Designed a sequential cooperative inference pipeline: BLIP extracts rich semantic hypotheses, Grounding DINO predicts open-set bounding boxes from text prompts, CLIP performs cross-modal region verification, and SAM produces fine-grained pixel masks.",
    pipeline: [
      {
        label: "01. Hypothesis",
        detail: "BLIP semantic captioning & candidate vocabulary generation",
      },
      {
        label: "02. Localization",
        detail: "Grounding DINO open-vocabulary box proposal prediction",
      },
      {
        label: "03. Verification",
        detail: "CLIP region-text similarity filtering & score calibration",
      },
      {
        label: "04. Segmentation",
        detail: "SAM promptable mask refinement evaluated on LVIS",
      },
    ],
    techStack: [
      "Python",
      "Grounding DINO",
      "BLIP",
      "CLIP",
      "SAM",
      "PyTorch",
      "Docker",
    ],
    impact: [
      "Evaluated across 1,200+ fine-grained object categories on the LVIS benchmark",
      "Combined four specialized foundation models into a unified zero-shot pipeline",
      "Reduced false-positive box proposals through cross-modal CLIP verification",
    ],
  },
  {
    id: "corithm",
    code: "SYS-03",
    title: "Corithm",
    subtitle: "Enterprise Memory & Platform Engine",
    category: "Full-Stack / SaaS",
    status: "Full-Stack System",
    metricsBadge: "Realtime · CI/CD",
    summary:
      "Real-time enterprise memory and platform engine built on Next.js, TypeScript, and Supabase/PostgreSQL with automated CI/CD deployment workflows.",
    problem:
      "Modern AI-assisted teams suffer from context fragmentation across tools, lacking a low-latency persistent memory layer and automated deployment discipline.",
    architectureSummary:
      "Architected a full-stack TypeScript platform with Next.js App Router, row-level secured PostgreSQL/Supabase storage, real-time state synchronization, and automated CI/CD verification gates.",
    pipeline: [
      {
        label: "01. Interface",
        detail: "Next.js + TypeScript modular control plane & live updates",
      },
      {
        label: "02. State & Auth",
        detail: "Supabase Realtime channels & PostgreSQL schema isolation",
      },
      {
        label: "03. Memory Core",
        detail: "Structured context persistence & fast retrieval endpoints",
      },
      {
        label: "04. Delivery",
        detail: "Automated CI/CD build, lint & deployment pipelines",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "FastAPI",
      "Docker",
    ],
    impact: [
      "Delivered real-time persistent memory workflows with strict relational integrity",
      "Eliminated manual release friction via automated CI/CD validation workflows",
      "Built scalable full-stack architecture ready for enterprise multi-tenant workloads",
    ],
  },
  {
    id: "autonomous-crm-agents",
    code: "SYS-04",
    title: "Autonomous Workflow & CRM Agents",
    subtitle: "Self-Hosted n8n Orchestration & Lead Conversion Pipelines",
    category: "Automation",
    status: "Deployed Infrastructure",
    metricsBadge: "n8n · Webhooks",
    summary:
      "Self-hosted containerized n8n automation architecture wiring real-time webhooks, LLM enrichment nodes, and automated CRM lead conversion.",
    problem:
      "Inbound leads arriving from disparate forms and APIs often stall due to manual triage, inconsistent enrichment, and brittle third-party SaaS connectors.",
    architectureSummary:
      "Deployed self-hosted n8n workers inside Docker with authenticated webhook ingestion, LLM-driven lead qualification, deterministic branching guardrails, and bidirectional CRM synchronization.",
    pipeline: [
      {
        label: "01. Webhook Ingress",
        detail: "Signature-verified inbound events & payload normalization",
      },
      {
        label: "02. n8n Engine",
        detail: "Self-hosted Dockerized workflow routing & retry queues",
      },
      {
        label: "03. AI Enrichment",
        detail: "LLM qualification, context extraction & priority tagging",
      },
      {
        label: "04. CRM Sync",
        detail: "Automated pipeline updates, alerts & conversion tracking",
      },
    ],
    techStack: [
      "n8n",
      "Docker",
      "FastAPI",
      "PostgreSQL",
      "LangChain",
      "Python",
    ],
    impact: [
      "Automated end-to-end lead ingestion, qualification, and CRM state updates",
      "Retained full data sovereignty using self-hosted Dockerized n8n infrastructure",
      "Built resilient webhook error-handling and replayable workflow stages",
    ],
  },
];

export const technicalArsenal: ArsenalCategory[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI & LLMs",
    code: "01 // ORCHESTRATION",
    description:
      "Stateful multi-agent graphs, deterministic tool calling, and structured reasoning pipelines.",
    skills: [
      "LangGraph",
      "LangChain",
      "FastMCP",
      "Multi-Agent Systems",
      "Tool & Function Calling",
      "Structured LLM Outputs",
      "RAG & Memory Systems",
      "Prompt Engineering",
    ],
  },
  {
    id: "computer-vision",
    title: "Computer Vision & ML",
    code: "02 // PERCEPTION",
    description:
      "Open-vocabulary detection, cross-modal grounding, and zero-shot segmentation pipelines.",
    skills: [
      "Grounding DINO",
      "CLIP",
      "SAM (Segment Anything)",
      "BLIP",
      "Open-Vocabulary Detection",
      "LVIS Benchmark Evaluation",
      "PyTorch",
      "Data Science & Modeling",
    ],
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    code: "03 // RUNTIME",
    description:
      "High-throughput asynchronous APIs, relational persistence, and workflow automation engines.",
    skills: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "n8n (Self-Hosted)",
      "Webhooks & Event Streams",
      "REST & MCP Servers",
      "Async Task Queues",
    ],
  },
  {
    id: "frontend-devops",
    title: "Frontend & Cloud/DevOps",
    code: "04 // INTERFACE & INFRA",
    description:
      "Production TypeScript interfaces, containerized deployments, and automated CI/CD workflows.",
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Docker",
      "CI/CD Workflows",
      "Vercel",
      "Linux & Git",
    ],
  },
];

export const timelineItems: TimelineItem[] = [
  {
    id: "systems-engineer",
    type: "Experience",
    period: "2024 – Present",
    roleOrTitle: "AI Systems Engineer",
    organization: "Production Agentic AI, Vision & Full-Stack Systems (incl. NexlTech)",
    locationOrContext: "Gujranwala, PK · Remote",
    highlights: [
      "Architected autonomous multi-agent workflows with LangGraph, LangChain, and FastMCP (X-Intel) for real-time social intelligence and prospecting.",
      "Delivered production voice AI, lead-generation CRM agents (n8n, webhooks, PostgreSQL/Supabase), and full-stack AI SaaS systems (Corithm).",
      "Built and evaluated cooperative open-vocabulary object detection pipelines (Grounding DINO, BLIP, CLIP, SAM) across 1,200+ LVIS categories.",
    ],
    tags: ["LangGraph", "FastAPI", "Grounding DINO", "n8n", "Next.js", "Docker"],
  },
  {
    id: "bs-data-science",
    type: "Education",
    period: "2022 – 2026",
    roleOrTitle: "Bachelor of Science in Data Science (BS Data Science)",
    organization: "GIFT University",
    locationOrContext: "Gujranwala, PK · Research Lead",
    highlights: [
      "Led Final Year Project research on cooperative open-vocabulary novel object detection (Grounding DINO + BLIP + CLIP + SAM) evaluated on LVIS and COCO OVD.",
      "Focused on machine learning, statistical modeling, computer vision, and scalable data engineering.",
    ],
    tags: ["Data Science", "Computer Vision", "LVIS Benchmark", "Python"],
  },
  {
    id: "cisco-cert",
    type: "Certification",
    period: "Verified Credential",
    roleOrTitle: "AI & Cybersecurity Certifications",
    organization: "Cisco Networking Academy",
    locationOrContext: "Artificial Intelligence & Network Security",
    highlights: [
      "Completed verified coursework bridging modern AI fundamentals with secure systems and network defense principles.",
    ],
    tags: ["Cisco Networking Academy", "AI", "Cybersecurity"],
  },
  {
    id: "digital-pakistan-hackathon",
    type: "Certification",
    period: "Competition",
    roleOrTitle: "Digital Pakistan Cybersecurity Hackathon",
    organization: "Digital Pakistan",
    locationOrContext: "National Cybersecurity Challenge",
    highlights: [
      "Competed in applied security problem-solving, systems hardening, and rapid analytical engineering under time constraints.",
    ],
    tags: ["Cybersecurity", "Hackathon", "Systems Analysis"],
  },
];
