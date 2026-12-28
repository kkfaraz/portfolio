import {
  projectCaseStudies,
  type ProjectCaseStudy,
} from "./portfolio";

/**
 * Canonical project registry.
 *
 * Every project card, archive row, filter and detail page reads from this
 * file. Flagship engineering case studies are joined from `projectCaseStudies`
 * so their case-study pages stay the single source of truth for deep technical
 * content; every other record carries its own verified, appropriately sized
 * detail content.
 */

export const ARCHIVE_FILTERS = [
  "All Projects",
  "Agentic AI",
  "LLM & RAG",
  "Computer Vision",
  "Machine Learning",
  "AI Automation",
  "Voice AI",
  "Data Science",
  "Research",
  "SaaS / Product Engineering",
  "Software Engineering",
] as const;

export type ArchiveFilter = (typeof ARCHIVE_FILTERS)[number];
export type ProjectDomain = Exclude<ArchiveFilter, "All Projects">;

export type ProjectKind = "project" | "manuscript";
export type ProjectTier = "flagship" | "archive" | "research";

export interface RegistryLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectDetailContent {
  problem: string;
  whyItMatters: string;
  approach: string;
  /** Numbered workflow / methodology steps rendered as an editorial list. */
  workflow: { label: string; detail: string }[];
  architecture?: string;
  challenges: string[];
  evaluation: string[];
  results: string[];
  statusNote: string;
  limitations: string[];
  links: RegistryLink[];
}

export interface ProjectRegistryEntry {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  kind: ProjectKind;
  tier: ProjectTier;
  categories: ProjectDomain[];
  primaryCategory: ProjectDomain;
  status: string;
  statusTags: string[];
  visibility:
    | "Public Repository"
    | "Private Repository"
    | "Internal — No Public Repository"
    | "Manuscript";
  repoUrl?: string;
  liveDemoUrl?: string;
  year: string;
  summary: string;
  contribution: string;
  techStack: string[];
  /** Evidence provenance and any caveats the reader should know. */
  verification: string;
  /** Only non-flagship records carry their own long-form detail. */
  detail?: ProjectDetailContent;
}

/* ------------------------------------------------------------------ */
/* Flagship case studies — joined from the existing deep case studies  */
/* ------------------------------------------------------------------ */

const FLAGSHIP_META: Record<
  string,
  {
    categories: ProjectDomain[];
    primaryCategory: ProjectDomain;
    statusTags: string[];
    visibility: ProjectRegistryEntry["visibility"];
    year: string;
    verification: string;
    links: RegistryLink[];
  }
> = {
  "x-intel": {
    categories: ["Agentic AI", "LLM & RAG", "SaaS / Product Engineering"],
    primaryCategory: "Agentic AI",
    statusTags: ["Active Development", "Internal Engineering Project", "Private Repository"],
    visibility: "Private Repository",
    year: "2026",
    verification:
      "Private repository (Bloxit-Tech/x-lead-gen). Case study is grounded in the internal architecture, graph modules and test suite; implementation details are sanitized for confidentiality.",
    links: [],
  },
  corithm: {
    categories: ["Agentic AI", "LLM & RAG", "SaaS / Product Engineering"],
    primaryCategory: "SaaS / Product Engineering",
    statusTags: ["Active Development", "Internal Engineering Project", "Private Repository"],
    visibility: "Private Repository",
    year: "2026",
    verification:
      "Private repository (Bloxit-Tech/corithm-platform). Staging deployment, RLS schema, CI test suites and architecture documents were inspected directly; client identifiers are omitted.",
    links: [],
  },
  "open-vocabulary-object-detection": {
    categories: ["Computer Vision", "Machine Learning", "Research"],
    primaryCategory: "Computer Vision",
    statusTags: ["Completed", "Research", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    year: "2026",
    verification:
      "Public MIT-licensed repository (fyp-novel-object-detection), commit history and README inspected. Metrics are taken from the FYP evaluation artifacts; manuscript is not yet published.",
    links: [],
  },
  "ai-ad-intelligence": {
    categories: ["Agentic AI", "AI Automation", "SaaS / Product Engineering"],
    primaryCategory: "AI Automation",
    statusTags: ["Active Development", "Internal Engineering Project", "Private Repository"],
    visibility: "Private Repository",
    year: "2026",
    verification:
      "Private repository (kkfaraz/updated-wh). Case study is based on the repository's LangGraph workflows, evidence ledger and documented pytest/acceptance runs.",
    links: [],
  },
  closechase: {
    categories: ["Agentic AI", "LLM & RAG", "SaaS / Product Engineering"],
    primaryCategory: "Agentic AI",
    statusTags: ["Prototype", "Private Repository"],
    visibility: "Private Repository",
    year: "2026",
    verification:
      "Private repository (kkfaraz/CloseChase). Pilot-ready build with documented backend/frontend QA reports; not represented as a live commercial deployment.",
    links: [],
  },
  "osod-benchmark": {
    categories: ["Computer Vision", "Machine Learning", "Research"],
    primaryCategory: "Machine Learning",
    statusTags: ["Completed", "Research", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    year: "2026",
    verification:
      "Public MIT-licensed repository (osod-benchmark), README and repository metadata inspected. Kept as a separate project from the FYP because it is a reusable evaluation framework.",
    links: [],
  },
};

function toFlagshipEntry(study: ProjectCaseStudy): ProjectRegistryEntry {
  const meta = FLAGSHIP_META[study.slug];
  return {
    slug: study.slug,
    code: study.code,
    title: study.title,
    subtitle: study.subtitle,
    kind: "project",
    tier: "flagship",
    categories: meta.categories,
    primaryCategory: meta.primaryCategory,
    status: study.implementationStatus,
    statusTags: meta.statusTags,
    visibility: meta.visibility,
    repoUrl: study.repoUrl,
    liveDemoUrl: study.liveDemoUrl,
    year: meta.year,
    summary: study.summary,
    contribution: study.personalContribution,
    techStack: study.techStack,
    verification: meta.verification,
    // Full detail lives in the existing flagship case-study route.
  };
}

const flagshipEntries: ProjectRegistryEntry[] =
  projectCaseStudies.map(toFlagshipEntry);

/* ------------------------------------------------------------------ */
/* Additional archived projects                                        */
/* ------------------------------------------------------------------ */

const archiveEntries: ProjectRegistryEntry[] = [
  {
    slug: "toothsi-voice-ai",
    code: "PROJ-07",
    title: "Toothsi Dental Clinic — Voice AI Appointment Assistant",
    subtitle: "Conversational voice workflow for dental appointment scheduling",
    kind: "project",
    tier: "archive",
    categories: ["Voice AI", "AI Automation"],
    primaryCategory: "Voice AI",
    status: "Internal Client Work · Sanitized Record",
    statusTags: ["Internal Engineering Project"],
    visibility: "Internal — No Public Repository",
    year: "2025",
    summary:
      "A real-time voice assistant designed to handle dental appointment scheduling for Toothsi Dental Clinic, combining Retell AI call orchestration with Deepgram speech-to-text, ElevenLabs speech synthesis and n8n workflow automation.",
    contribution:
      "Worked on the voice conversation and automation workflow during my AI/ML internship at NexlTech, connecting the telephony agent to scheduling steps and fallback paths. Client data, prompt content and exact production metrics stay private.",
    techStack: ["Retell AI", "Deepgram", "ElevenLabs", "n8n", "Voice Workflows"],
    verification:
      "Reported in professional experience records (NexlTech, 2025). Public repository, demo and client-approved assets are not available; the record is intentionally high-level and the under-200 ms turn-taking figure is treated as a design target, not a measured result.",
    detail: {
      problem:
        "A dental clinic's front desk spends a large share of the day on routine appointment calls. A voice assistant is only useful if it can understand free-form caller replies, ask for the right details and stop cleanly when a request falls outside its script.",
      whyItMatters:
        "Missed calls turn into missed appointments. A well-scoped scheduling assistant reduces repetitive call load while keeping uncertain or clinical questions with the human team.",
      approach:
        "The voice layer is split into three responsibilities: Retell AI runs the call and conversation flow, Deepgram converts speech to text, and ElevenLabs renders the agent's reply. n8n coordinates the surrounding automation so scheduling operations are not hard-coded into the voice prompt. Every path is designed to fall back to a receptionist when the caller's intent is unclear.",
      workflow: [
        {
          label: "01. Call intake",
          detail:
            "The caller's speech is transcribed continuously and passed to the conversational agent as the active turn.",
        },
        {
          label: "02. Guided booking",
          detail:
            "The agent asks for the details needed for an appointment and confirms them back to the caller before the workflow writes anything.",
        },
        {
          label: "03. Automation handoff",
          detail:
            "n8n receives the structured booking outcome and runs the surrounding workflow steps outside the voice agent.",
        },
        {
          label: "04. Spoken response",
          detail:
            "ElevenLabs generates the reply, keeping the interaction sounding like a normal phone conversation.",
        },
        {
          label: "05. Fallback path",
          detail:
            "If the caller changes topic, gives unclear details or asks for something outside scope, the flow routes to a human instead of guessing.",
        },
      ],
      challenges: [
        "Telephony turn-taking is unforgiving: pauses, barge-in and poor audio quality can make a competent workflow sound broken.",
        "Free-form caller answers rarely match form fields cleanly, so confirmation steps matter more than aggressive parsing.",
        "Any booking flow has to fail safely. A dropped call is recoverable; a wrong appointment is not.",
      ],
      evaluation: [
        "Exercised through internal call-flow testing during the internship. No public call recordings, transcripts or latency benchmarks exist, so no accuracy or latency result is claimed.",
      ],
      results: [
        "Delivered a voice appointment workflow integrating Retell AI, Deepgram, ElevenLabs and n8n during the NexlTech internship.",
        "The sub-200 ms turn-taking latency target mentioned in internal notes is documented here as an engineering target rather than a verified production measurement.",
      ],
      statusNote:
        "This is a sanitized record of client work from the NexlTech internship. It is not a public product and does not include clinic names beyond the project reference, prompts, phone numbers or patient data.",
      limitations: [
        "No public repository, demo or performance benchmark is available for independent verification.",
        "The assistant scope is appointment scheduling; it is not a diagnostic or clinical tool.",
      ],
      links: [],
    },
  },
  {
    slug: "instagram-linkedin-prospecting",
    code: "PROJ-08/09",
    title: "Instagram & LinkedIn Prospecting Automation",
    subtitle: "Agentic lead-generation workflows across two social channels",
    kind: "project",
    tier: "archive",
    categories: ["AI Automation", "Agentic AI"],
    primaryCategory: "AI Automation",
    status: "Internal Client Work · Sanitized Record",
    statusTags: ["Internal Engineering Project"],
    visibility: "Internal — No Public Repository",
    year: "2025",
    summary:
      "Multi-step prospecting automation for Instagram and LinkedIn, covering prospect identification, data collection, qualification and human-reviewed follow-up. Both channels are recorded together because the professional record describes them as one prospecting workstream.",
    contribution:
      "Built multi-step AI automation agents during the NexlTech internship to cut repetitive manual prospecting work. Exact qualification rules, message templates and target-account details remain private.",
    techStack: ["Python", "n8n", "Agentic Workflows", "LLM Automation"],
    verification:
      "Verified against the NexlTech experience record, which lists Instagram and LinkedIn prospecting workflows together. The two channels are therefore presented as modules of one workstream (mapped to items 08 and 09) rather than inflated into unrelated products. No public repository or demo exists.",
    detail: {
      problem:
        "Prospecting is tedious: sourcing relevant profiles, checking whether each account is a plausible fit and entering context into a CRM takes hours of repetitive work every week. Naive automation makes this worse by sending generic mass outreach.",
      whyItMatters:
        "The value is in consistent research and qualification, not raw message volume. A good workflow helps a human choose who is worth contacting and arrive prepared.",
      approach:
        "The automation is structured as sequential steps: collect candidate profiles, enrich the record, apply qualification checks, and stop at a review queue for a human decision. I worked on the agent steps that connect the channel-specific collection and qualification stages. The workflow was designed around human approval; automated outreach at scale is not claimed or documented.",
      workflow: [
        {
          label: "01. Prospect discovery",
          detail:
            "Candidate accounts are collected from channel-specific searches and lists.",
        },
        {
          label: "02. Collection & normalization",
          detail:
            "Profile fields are gathered into a consistent record so qualification rules can compare accounts fairly.",
        },
        {
          label: "03. Qualification",
          detail:
            "Rules and model-assisted checks score relevance before anything enters the human queue.",
        },
        {
          label: "04. Human review",
          detail:
            "A person reviews qualified prospects, edits context and decides whether any follow-up happens.",
        },
      ],
      challenges: [
        "Platform rules and rate limits constrain what automation is acceptable; the workflow must respect those boundaries rather than assume unrestricted outreach.",
        "Profile data is messy and inconsistent, so qualification logic needs to tolerate missing fields.",
        "Automating too early in the funnel destroys trust. Human review is the control that keeps quality intact.",
      ],
      evaluation: [
        "Tested against daily prospecting operations during the internship. No public dataset, outreach numbers or conversion metrics are available, and none are claimed here.",
      ],
      results: [
        "Automation agents reduced repetitive manual steps in the team's prospecting workflow according to internal operations feedback; the effect has not been quantified publicly.",
      ],
      statusNote:
        "Internal client work from the NexlTech internship, 2025. Descriptions are deliberately sanitized: no client names, account lists, prompts or campaign data are published.",
      limitations: [
        "No public repository, screenshots or reproducible demo.",
        "Instagram and LinkedIn are described in the source experience record as part of one prospecting workflow; separate standalone implementations cannot be substantiated.",
        "Platform policy compliance and any automation's long-term reliability depend on current platform rules and are not independently audited here.",
      ],
      links: [],
    },
  },
  {
    slug: "rag-document-intelligence-chatbots",
    code: "PROJ-10",
    title: "RAG Document Intelligence Chatbots",
    subtitle: "Retrieval-augmented document question answering over private knowledge bases",
    kind: "project",
    tier: "archive",
    categories: ["LLM & RAG", "AI Automation"],
    primaryCategory: "LLM & RAG",
    status: "Internal Client Work · Sanitized Record",
    statusTags: ["Internal Engineering Project"],
    visibility: "Internal — No Public Repository",
    year: "2025",
    summary:
      "Document-intelligence chatbots built around retrieval-augmented generation: ingest documents, chunk and embed them into a vector index, retrieve relevant context and answer questions grounded in that context through Python APIs.",
    contribution:
      "Developed RAG pipelines, document-processing steps and Python API endpoints during the NexlTech internship using LangChain and vector embeddings. Client documents and deployment details are confidential.",
    techStack: ["Python", "LangChain", "RAG", "Vector Embeddings", "Python APIs"],
    verification:
      "Recorded in professional experience data (NexlTech, 2025). No public repository, dataset or accuracy benchmark is available; architecture is described at the pattern level and no retrieval score is claimed.",
    detail: {
      problem:
        "Important operational knowledge is buried in long PDFs and internal documents. Keyword search misses paraphrased questions, while passing whole documents to an LLM is expensive and invites hallucination.",
      whyItMatters:
        "Teams need answers they can check. Retrieving a short set of relevant passages gives the model evidence for its reply and gives the user something to inspect.",
      approach:
        "Documents pass through an ingestion pipeline that extracts text and splits it into overlapping chunks. Each chunk is embedded into a vector store. At query time the question is embedded, top-k passages are retrieved, and the LLM is prompted to answer only from that context. LangChain ties the stages together behind Python APIs.",
      workflow: [
        {
          label: "01. Ingestion",
          detail:
            "Documents are loaded and parsed, with layout-heavy files handled carefully to keep useful text intact.",
        },
        {
          label: "02. Chunking & embedding",
          detail:
            "Text is split into overlapping chunks and mapped to vectors with an embedding model.",
        },
        {
          label: "03. Retrieval",
          detail:
            "A user question is embedded and matched against the vector index to select the most relevant passages.",
        },
        {
          label: "04. Grounded response",
          detail:
            "Retrieved context is assembled into the prompt and the model answers from that evidence.",
        },
        {
          label: "05. API delivery",
          detail:
            "The pipeline is exposed through a Python API so applications and automation flows can call it.",
        },
      ],
      challenges: [
        "Chunk size is a trade-off: tiny chunks lose surrounding meaning, while huge chunks dilute retrieval precision.",
        "The model has to be instructed to admit when retrieved context is insufficient instead of filling gaps from memory.",
        "PDF tables and multi-column layouts can corrupt extracted text if parsing is treated as an afterthought.",
      ],
      evaluation: [
        "Evaluated through internal usage and manual spot checks during development. No public retrieval benchmark, groundedness score or accuracy figure is claimed.",
      ],
      results: [
        "Delivered working RAG chatbot flows for internal document-intelligence use cases during the internship.",
      ],
      statusNote:
        "Sanitized NexlTech internship record. Client documents, prompts, internal endpoints and evaluation data are not public.",
      limitations: [
        "Retrieval quality depends heavily on source document quality and parsing; scanned or table-heavy documents need extra handling.",
        "No public demo or reproducible evaluation is available.",
        "The approach reduces hallucination risk but does not eliminate it; human review remains necessary for high-stakes answers.",
      ],
      links: [],
    },
  },
  {
    slug: "mindguard-research-platform",
    code: "PROJ-11",
    title: "MindGuard Research Platform",
    subtitle: "Applied ML on behavioral time-series data for passive mental-health research",
    kind: "project",
    tier: "archive",
    categories: ["Machine Learning", "Research", "Data Science"],
    primaryCategory: "Machine Learning",
    status: "Applied Research Contribution · Sanitized Record",
    statusTags: ["Research", "Internal Engineering Project"],
    visibility: "Internal — No Public Repository",
    year: "2025 – 2026",
    summary:
      "A research contribution at GIFT University's Human Intelligence Systems Lab (HISL) exploring passive behavioral time-series signals with statistical feature selection and supervised machine learning evaluation for the MindGuard platform.",
    contribution:
      "Worked on behavioral time-series preprocessing, statistical feature selection and supervised model evaluation as a research contributor at HISL. This was a research collaboration, not a clinical deployment.",
    techStack: ["Python", "Pandas", "SciPy", "Scikit-learn", "Time-Series Analysis"],
    verification:
      "Verified against the HISL research experience record (2025–2026). No public repository is available because the underlying behavioral data is sensitive and unpublished.",
    detail: {
      problem:
        "Mental-health research increasingly looks at passive behavioral signals — sleep timing, activity patterns and similar time-series data — as soft indicators that could support early outreach. The modeling problem is hard because these signals are noisy, sparse and highly individual.",
      whyItMatters:
        "If such signals can be used at all, they need careful preprocessing and honest evaluation. Overstating model performance in this space can cause real harm; the work was scoped as research, not diagnosis.",
      approach:
        "The contribution centered on preparing behavioral time-series data into analysis windows, extracting statistical features, screening those features for relevance and redundancy, and evaluating supervised classifiers under a consistent protocol. The emphasis was on disciplined methodology rather than fitting the most complex model.",
      workflow: [
        {
          label: "01. Preprocessing",
          detail:
            "Behavioral time-series data is cleaned, aligned and divided into comparable analysis windows.",
        },
        {
          label: "02. Feature extraction",
          detail:
            "Statistical and temporal features are derived for each window and screened for relevance and collinearity.",
        },
        {
          label: "03. Supervised evaluation",
          detail:
            "Candidate classifiers are trained and compared using consistent metrics and validation splits.",
        },
        {
          label: "04. Research review",
          detail:
            "Findings are reviewed with the lab team to guide the next research iteration.",
        },
      ],
      challenges: [
        "Passive behavioral data has missing intervals and wide individual variation, which complicates windowing and normalization.",
        "Class imbalance and subtle leakage through overlapping windows can make supervised scores look better than they are.",
        "There is a thin line between a research signal and a clinical claim; interpretation must stay conservative.",
      ],
      evaluation: [
        "Models were assessed with supervised ML metrics on the lab's internal research data. Results remain unpublished and confidential, so no scores are published here.",
      ],
      results: [
        "Contributed preprocessing, feature-selection and model-evaluation work to MindGuard's research effort at HISL.",
      ],
      statusNote:
        "Research contribution only. This is not a medical device, diagnostic service or commercial product, and no patient-level data is published.",
      limitations: [
        "Sensitive dataset and unpublished results cannot be shared publicly.",
        "Findings are exploratory and would require much broader validation before any real-world health use.",
        "No public repository or reproducible benchmark exists.",
      ],
      links: [],
    },
  },
  {
    slug: "exploratory-data-analysis-kp-tma",
    code: "PROJ-12",
    title: "Exploratory Data Analysis & Statistical Testing — KP TMA Finances",
    subtitle: "District-level analysis of income and development expenditure in Khyber Pakhtunkhwa",
    kind: "project",
    tier: "archive",
    categories: ["Data Science", "Research"],
    primaryCategory: "Data Science",
    status: "Completed Analysis · Public Repository",
    statusTags: ["Completed", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    repoUrl:
      "https://github.com/kkfaraz/Exploratory-Data-Analysis-Statistical-Testing",
    year: "2025",
    summary:
      "An exploratory data-analysis and hypothesis-testing project on district-wise Tehsil Municipal Administration finances from the KP Open Data Portal, examining income, development spending and non-development expenditure.",
    contribution:
      "Repository owner and author. I handled data cleaning, exploratory analysis, statistical tests and the visual/report write-up.",
    techStack: ["Python", "Pandas", "NumPy", "SciPy", "Seaborn", "Matplotlib", "Jupyter Notebook"],
    verification:
      "Public MIT-licensed repository inspected (README and commit history authored by kkfaraz). Findings below are the repository's documented findings; the notebook was not re-executed during this audit.",
    detail: {
      problem:
        "KP district financial records mix income, administrative spending and development spending. Without exploratory analysis and formal tests, it is easy to compare districts by raw totals and miss structural imbalances.",
      whyItMatters:
        "Budget allocation questions are public-interest questions. Simple, transparent statistics can show where spending is misaligned with income and where further audit is warranted.",
      approach:
        "I cleaned the district dataset (nulls, types, outliers) and produced summary statistics and distribution plots: violins for income, a pair plot for correlations, a swarm plot for per-district development spend, a lollipop chart for the top ten spenders and a donut chart for development vs non-development share. I then applied a t-test between high- and low-income districts, ANOVA across districts and correlation analysis.",
      workflow: [
        {
          label: "01. Data preparation",
          detail:
            "Nulls were handled, numeric types corrected and district-level records checked for consistency.",
        },
        {
          label: "02. Exploratory visuals",
          detail:
            "Violin, pair, swarm, lollipop and donut plots exposed distributions, outliers and composition.",
        },
        {
          label: "03. Statistical tests",
          detail:
            "A t-test compared high- vs low-income districts, ANOVA compared total expenditure across districts, and correlation measured income vs total spending.",
        },
        {
          label: "04. Interpretation",
          detail:
            "Findings were translated into cautious policy observations rather than causal claims.",
        },
      ],
      challenges: [
        "District totals vary widely in scale, so raw comparisons can be dominated by a few large districts.",
        "Statistical tests rely on assumptions (normality, similar variance) that need to be checked rather than assumed.",
        "Observational financial data can suggest patterns but cannot establish why a district spends the way it does.",
      ],
      evaluation: [
        "Analysis is documented in a Jupyter notebook with named statistical tests and visual diagnostics. It has not been peer-reviewed or independently reproduced during this audit.",
      ],
      results: [
        "Peshawar, Haripur and D.I. Khan hold the highest total expenditure in the dataset.",
        "Mardan records high income but comparatively low development spending.",
        "Income and total expenditure show a strong positive correlation, while development spending is not consistently aligned with income level.",
        "The repository recommends reallocating funds in high-income, low-development districts and strengthening financial monitoring.",
      ],
      statusNote:
        "Completed data-science project published as a notebook and README. Findings describe the KP dataset at the time of analysis and should not be read as an up-to-date budget audit.",
      limitations: [
        "Observational, aggregated public data; no causal identification strategy.",
        "Test assumptions and effect sizes are not summarized in the README beyond significance descriptions.",
        "No live dashboard or refreshed data pipeline is included.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/Exploratory-Data-Analysis-Statistical-Testing",
          external: true,
        },
      ],
    },
  },
  {
    slug: "future-education-system-2035",
    code: "PROJ-13",
    title: "Future Education System of Pakistan 2035",
    subtitle: "AI-powered smart-campus concept presented as a GIFT University exhibition platform",
    kind: "project",
    tier: "archive",
    categories: ["SaaS / Product Engineering"],
    primaryCategory: "SaaS / Product Engineering",
    status: "Exhibition Prototype · Public Repository",
    statusTags: ["Prototype", "Public Repository"],
    visibility: "Public Repository",
    repoUrl:
      "https://github.com/kkfaraz/future-education-pakistan-2035",
    liveDemoUrl: "https://future-education-pakistan-2035.vercel.app",
    year: "2026",
    summary:
      "A full-stack smart-campus concept built as an exhibition project for GIFT University: a 20+ route Next.js 15 frontend with interactive 3D campus views and AI-learning concept pages, paired with a FastAPI/PostgreSQL backend and Docker setup.",
    contribution:
      "The public repository sits under my GitHub account and all four commits are authored by me, from initial commit through deployment fixes. The README credits GIFT University institutionally; team boundaries beyond the repository history are not documented, so this is presented as a GIFT University exhibition platform I published and maintained.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Nginx",
    ],
    verification:
      "Discovered from the public GitHub repository (created and pushed August 2026) and its live Vercel homepage. Four commits, all from kkfaraz. README badge says MIT, but GitHub detects no license file, so license status is marked unverified.",
    detail: {
      problem:
        "How should a university present a long-horizon vision for AI-enabled education in a way people can actually explore? A static proposal document is easy to ignore; an interactive exhibition platform makes the ideas tangible.",
      whyItMatters:
        "It demonstrates product-level full-stack execution — routing, motion, 3D scenes, backend scaffolding and deployment — while being honest that the AI features are conceptual previews rather than validated educational interventions.",
      approach:
        "The monorepo puts a Next.js App Router frontend beside a FastAPI backend, an Nginx config and Docker Compose orchestration. The frontend carries the exhibition experience: 20+ routes covering smart campus, virtual labs, AI learning, research, library, accessibility, gallery and demo video, with Three.js/React Three Fiber scenes and GSAP/Framer Motion transitions. The FastAPI layer includes SQLAlchemy models and JWT auth scaffolding. Many AI-related pages describe the 2035 vision through concept UI and demos; there is no evidence of trained models or real student data.",
      workflow: [
        {
          label: "01. Exhibition routes",
          detail:
            "Visitors move through concept pages — campus, classroom, AI learning, virtual labs, research, sustainability and inclusion.",
        },
        {
          label: "02. Interactive 3D & motion",
          detail:
            "Three.js / React Three Fiber scenes and GSAP transitions turn the concept into a visual tour.",
        },
        {
          label: "03. Full-stack scaffold",
          detail:
            "FastAPI endpoints, PostgreSQL models and JWT auth are wired behind a Docker Compose setup.",
        },
        {
          label: "04. Deployment",
          detail:
            "The frontend is deployed on Vercel with a linked demonstration video; later commits resolved workspace/package boundaries for the deployment.",
        },
      ],
      architecture:
        "Monorepo layout: `frontend/` (Next.js 15, React 19, TypeScript, Tailwind, Framer Motion, Three.js, React Three Fiber, GSAP), `backend/` (FastAPI, SQLAlchemy, PostgreSQL, JWT), `nginx/` reverse-proxy config and `docker-compose.yml` for full-stack local orchestration.",
      challenges: [
        "Keeping a visually heavy 3D and animation frontend fast across 20+ routes.",
        "Separating exhibition concept pages from claims of production AI capability.",
        "Fixing Vercel monorepo/workspace build and output-path errors during deployment.",
      ],
      evaluation: [
        "Validated through an exhibition demo video and the live Vercel deployment. No automated test suite, load test or model evaluation is documented in the repository.",
      ],
      results: [
        "A public exhibition platform with 20+ routes, a live Vercel deployment and an official 4K demo video.",
        "A Docker-ready full-stack structure pairing Next.js with FastAPI/PostgreSQL.",
      ],
      statusNote:
        "Exhibition prototype, not a production learning platform. AI features are presented as concept/demo experiences; no real student data is used.",
      limitations: [
        "No automated tests or production usage metrics are documented.",
        "AI/ML capability is concept-level and not independently validated.",
        "The README shows an MIT badge, but no LICENSE file is detected by GitHub. License should be clarified before reuse.",
        "Contribution beyond the four commits is not documented; treated as GIFT University exhibition work published on this account.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/future-education-pakistan-2035",
          external: true,
        },
        {
          label: "Live deployment",
          href: "https://future-education-pakistan-2035.vercel.app",
          external: true,
        },
      ],
    },
  },
  {
    slug: "fd-mvnet-medical-vision",
    code: "PROJ-14",
    title: "FD-MVNet — Foundation-Distilled Medical Vision Network",
    subtitle: "Distilling a foundation-model ensemble into a compact chest-CT classifier",
    kind: "project",
    tier: "archive",
    categories: ["Machine Learning", "Computer Vision", "Research"],
    primaryCategory: "Machine Learning",
    status: "Research Prototype · Attribution to Confirm",
    statusTags: ["Research", "Prototype", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    repoUrl:
      "https://github.com/kkfaraz/-FD-MVNet-Foundation-Distilled-Medical-Vision-Network",
    year: "2025",
    summary:
      "A research prototype that combines BiomedCLIP, DINOv2 and OpenAI CLIP as a teacher ensemble for COVID-19 chest-CT classification, then distils their predictions into a roughly 1.46M-parameter student model.",
    contribution:
      "The repository is published on my account with upload commits authored by me. The README's clone example points to HassanRasheed91's repository, so the authorship split is not established from metadata alone and is flagged for confirmation before claiming primary authorship.",
    techStack: ["Python", "PyTorch", "BiomedCLIP", "DINOv2", "OpenAI CLIP", "Knowledge Distillation", "Medical Imaging"],
    verification:
      "Repository metadata, README and commit history inspected. Implementation details and metrics are taken from the README; metrics are self-reported and not independently reproduced. Attribution/ownership is flagged because the clone URL references another account.",
    detail: {
      problem:
        "Foundation-model ensembles can classify chest CT scans accurately but are far too large for resource-constrained clinical hardware. Distillation offers a way to transfer ensemble behaviour into a small student network.",
      whyItMatters:
        "A 1.46M-parameter student is dramatically cheaper to store and serve than a 435M-parameter ensemble. This is a useful research question about efficiency, but reported accuracy does not make the prototype a clinical diagnostic tool.",
      approach:
        "Three frozen image encoders — BiomedCLIP for medical representations, DINOv2 for self-supervised visual features and OpenAI CLIP for general vision — form the teacher ensemble. Their softened outputs guide a lightweight student built with depthwise separable convolutions and squeeze-excitation attention, using temperature-scaled multi-teacher distillation and feature alignment.",
      workflow: [
        {
          label: "01. Teacher inference",
          detail:
            "Chest-CT images pass through the three frozen foundation models to produce teacher predictions.",
        },
        {
          label: "02. Soft targets",
          detail:
            "Temperature scaling (T = 3.0 per README) softens the ensemble outputs for distillation.",
        },
        {
          label: "03. Student training",
          detail:
            "A compact student is trained to match teacher predictions and intermediate features.",
        },
        {
          label: "04. Evaluation",
          detail:
            "Student and teacher are compared on accuracy, AUC-ROC, F1 and parameter count.",
        },
      ],
      architecture:
        "PyTorch training script (`main.py`) plus supporting modules runnable locally or on Kaggle GPU; README describes a 435,012,363-parameter teacher ensemble distilled into a 1,464,530-parameter student with depthwise separable blocks and SE attention. Microsoft Excel not involved.",
      challenges: [
        "Preserving teacher ensemble behaviour while shrinking the parameter count by roughly 297×.",
        "Combining soft-target and feature-level distillation without letting one objective dominate training.",
        "Reporting medical-imaging metrics responsibly: a small dataset and single split can overstate real clinical performance.",
      ],
      evaluation: [
        "Self-reported README results: student test accuracy 97.86% (teacher 99.20%), validation accuracy 97.59%, AUC-ROC 0.9949, F1 0.9786, versus 435M → 1.46M parameters and ~1,659 MB → 5.6 MB model size.",
        "No independent reproduction, cross-site validation or clinical study is documented during this audit.",
      ],
      results: [
        "Repository implements a working distillation pipeline and reports a compact student that retains most of the teacher's attribution metrics.",
        "Metrics are attributed to the repository README and should be treated as self-reported prototype results.",
      ],
      statusNote:
        "Research prototype only — not a medical device and not validated for clinical use. Attribution split with the linked upstream repository needs confirmation.",
      limitations: [
        "Authorship/ownership needs verification against the referenced HassanRasheed91 repository.",
        "Self-reported metrics on one chest-CT dataset; no external validation or peer-reviewed publication tied to this repo.",
        "No inference API, deployment package or clinical trial.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/-FD-MVNet-Foundation-Distilled-Medical-Vision-Network",
          external: true,
        },
      ],
    },
  },
  {
    slug: "ai-task-automation-agent",
    code: "PROJ-15",
    title: "AI Task Automation Agent — Adaptive Study Planner",
    subtitle: "Task decomposition, Pomodoro scheduling and rescheduling with human-in-the-loop control",
    kind: "project",
    tier: "archive",
    categories: ["AI Automation", "Agentic AI"],
    primaryCategory: "AI Automation",
    status: "Completed Prototype · Public Repository",
    statusTags: ["Completed", "Prototype", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/AI-Task-Automation-Agent",
    year: "2025",
    summary:
      "A Flask-based study-planning automation prototype that decomposes subjects and chapters into Pomodoro sessions, builds a calendar schedule, fetches topic summaries from Wikipedia and reallocates missed sessions.",
    contribution:
      "Repository owner and author; commits are under kkfaraz. I built the scheduling logic, Flask endpoints, Wikipedia summarizer wrapper, rescheduling behaviour and test suite described in the README.",
    techStack: ["Python", "Flask", "Wikipedia API", "ICS Calendar Export", "Pytest"],
    verification:
      "Public GPL-3.0 repository inspected (README, commit history). The README calls it an AI agent, but the documented implementation is policy/algorithm-based scheduling with a Wikipedia summarizer rather than an LLM agent; the record below reflects the actual design.",
    detail: {
      problem:
        "During exam week, students know what they need to study but lose time deciding what to do next and re-planning every time a session slips.",
      whyItMatters:
        "A planner that decomposes goals into concrete Pomodoro sessions and adapts when sessions are missed lowers the friction of starting, without pretending to replace the student's judgement.",
      approach:
        "The app decomposes subjects into chapters and 25-minute Pomodoro slots, allocates them into a timetable and exports an ICS calendar file. A policy-based rescheduler reallocates missed sessions, while a summarizer fetches concise topic context from Wikipedia for difficult subjects. Users stay in control through override, confirm and auto modes. There is no LLM planner in the documented implementation — 'AI' here refers to the automation and summarization layer.",
      workflow: [
        {
          label: "01. Input & decomposition",
          detail:
            "Subjects and chapters are loaded from JSON and broken down into Pomodoro-sized study units.",
        },
        {
          label: "02. Scheduling",
          detail:
            "Units are placed into study slots by the scheduler and written to an ICS calendar export.",
        },
        {
          label: "03. Rescheduling",
          detail:
            "When a session is missed, the rescheduler moves it according to explicit policy rules.",
        },
        {
          label: "04. Topic summaries",
          detail:
            "A summarizer fetches concise context from Wikipedia for topics flagged as difficult.",
        },
        {
          label: "05. Human control",
          detail:
            "Override, confirm and auto modes keep the student in charge of plan changes.",
        },
      ],
      architecture:
        "Flask app organized into `app/` (routes, scheduler, rescheduler, summarizer, utils), templates/static UI, JSON sample inputs, an ICS output file and a Pytest suite (`test_scheduler.py`, `test_rescheduler.py`, `test_summarizer.py`).",
      challenges: [
        "Rescheduling missed sessions without cascading conflicts through the rest of a tight exam-week plan.",
        "Keeping the scheduling policy understandable and testable.",
        "Handling topic summary failures gracefully instead of blocking schedule generation.",
      ],
      evaluation: [
        "README documents Pytest unit tests for scheduling, rescheduling and summarization; tests were not re-run during this portfolio audit.",
      ],
      results: [
        "A working Flask study-planner prototype with calendar export, adaptive rescheduling, summarization and documented unit tests.",
      ],
      statusNote:
        "Completed open-source prototype. It is a single-user local planning tool, not a production learning platform.",
      limitations: [
        "Scheduling uses deterministic policy rules with a Wikipedia summarizer rather than an LLM agent.",
        "No live deployment or real-user study is documented.",
        "Summary quality depends entirely on Wikipedia coverage.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/AI-Task-Automation-Agent",
          external: true,
        },
      ],
    },
  },
  {
    slug: "pakistan-software-houses-analysis",
    code: "PROJ-16",
    title: "Software Houses in Major Pakistani Cities — Data Analysis",
    subtitle: "Exploratory analysis of software-house distribution, digital presence and ratings",
    kind: "project",
    tier: "archive",
    categories: ["Data Science"],
    primaryCategory: "Data Science",
    status: "Completed Analysis · Public Repository",
    statusTags: ["Completed", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    repoUrl:
      "https://github.com/kkfaraz/Software-Houses-in-Major-Pakistani-Cities-Data-Analysis",
    year: "2025",
    summary:
      "A Jupyter/Python analysis of software houses in Lahore, Karachi, Islamabad and Gujranwala, covering city distribution, ratings, website presence and contact-data completeness.",
    contribution:
      "Repository owner and author; commits are under kkfaraz. I collected and cleaned the dataset, engineered completeness features and produced the visual analysis and report.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Jupyter Notebook"],
    verification:
      "Public MIT-licensed repository inspected (README, commit history). Findings below are the repository's own documented insights; the notebooks were not re-executed during this audit.",
    detail: {
      problem:
        "Public directories list thousands of software houses across Pakistani cities, but the raw data is inconsistent: missing websites, duplicated listings and uneven rating coverage make quick comparisons misleading.",
      whyItMatters:
        "Reliable exploratory analysis can show where digital maturity differs across cities and where policy or business development attention might be useful — provided the limitations of scraped directory data are stated clearly.",
      approach:
        "Data was collected from Google Maps and local business directories using the Instant Data Scraper Chrome extension. In pandas/numpy I normalised missing text fields, removed duplicates, standardised numeric types, added binary website/phone flags and built a 0–3 completeness score per company. Visual analysis used matplotlib, seaborn and Power BI.",
      workflow: [
        {
          label: "01. Collection",
          detail:
            "Software-house listings were gathered from browser search results for the four focus cities.",
        },
        {
          label: "02. Cleaning",
          detail:
            "Duplicates were removed, missing contact fields normalised and numeric columns standardised.",
        },
        {
          label: "03. Feature engineering",
          detail:
            "Website/phone presence flags and a per-company data-completeness score were added.",
        },
        {
          label: "04. Analysis & reporting",
          detail:
            "City distributions, average ratings, digital presence and completeness were visualised and interpreted.",
        },
      ],
      challenges: [
        "Scraped directory rows have uneven coverage — missing values often mean the business was not discovered online, which is itself a finding but also a bias.",
        "Comparing cities with very different numbers of listings needs rates and distributions, not just raw counts.",
        "Ratings come from a self-selected set of reviewers and cannot be treated as objective quality measures.",
      ],
      evaluation: [
        "Analysis is documented in notebooks and README with visual artefacts; no statistical significance tests or independent reproduction are reported.",
      ],
      results: [
        "Islamabad and Karachi lead in number of listed software houses; Lahore follows closely, while Gujranwala lags significantly.",
        "Islamabad's average rating is slightly higher than Karachi's and Lahore's.",
        "Listings with a website consistently show higher average ratings than those without.",
        "Islamabad has the most complete contact data; Gujranwala the least, pointing to a digital-maturity gap.",
      ],
      statusNote:
        "Completed exploratory analysis based on a scraped directory snapshot. Findings are descriptive, not causal.",
      limitations: [
        "Scraped snapshot with selection bias and no live refresh pipeline.",
        "No significance testing; findings should be treated as exploratory.",
        "Power BI visuals are included as static artefacts.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/Software-Houses-in-Major-Pakistani-Cities-Data-Analysis",
          external: true,
        },
      ],
    },
  },
  {
    slug: "prodigy-house-price-regression",
    code: "PROJ-17",
    title: "House Price Prediction — Linear Regression",
    subtitle: "Prodigy InfoTech ML internship — Task 01 (MAY25)",
    kind: "project",
    tier: "archive",
    categories: ["Machine Learning", "Data Science"],
    primaryCategory: "Machine Learning",
    status: "Completed Internship Task · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/PRODIGY_MAY25_TaskNumber_1",
    year: "2025",
    summary:
      "A linear regression baseline that estimates house prices from living area, bedroom count and bathroom count, completed as Task 01 of the Prodigy InfoTech MAY25 machine learning internship.",
    contribution:
      "Repository owner and author; README identifies this as my Prodigy MAY25 internship Task 01 submission.",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    verification:
      "Public repository README and commit history inspected. README states the evaluation uses MSE and R² but does not print the resulting values, so no score is claimed here.",
    detail: {
      problem:
        "Estimate house sale prices from a handful of structural features as an introductory supervised-regression exercise.",
      whyItMatters:
        "A simple baseline forces clear thinking about data cleaning, feature selection and evaluation before reaching for complex models.",
      approach:
        "I cleaned and preprocessed the Kaggle House Prices training data, selected three core numeric features (square footage, bedrooms, bathrooms), fitted a scikit-learn linear regression model and visualised predictions and residuals with Matplotlib/Seaborn.",
      workflow: [
        {
          label: "01. Prepare data",
          detail:
            "Load the training data, handle missing values and choose the feature columns.",
        },
        {
          label: "02. Train baseline",
          detail:
            "Fit a linear regression model to the selected features.",
        },
        {
          label: "03. Evaluate",
          detail:
            "Compute Mean Squared Error and R² and inspect prediction visualisations.",
        },
      ],
      challenges: [
        "The Kaggle dataset is not stored in the repo because of its sharing policy, so reproducing the run requires downloading it manually.",
        "Three features leave substantial price variance unexplained; that is expected for a first linear baseline.",
      ],
      evaluation: [
        "Mean Squared Error and R² are computed in the notebook; exact values are not given in the README and were not re-run during this audit.",
      ],
      results: [
        "A working end-to-end linear regression submission for the Prodigy InfoTech MAY25 internship.",
      ],
      statusNote:
        "Completed internship task, kept as an early supervised-learning baseline rather than a production pricing model.",
      limitations: [
        "Small feature subset and a linear hypothesis space.",
        "Dataset excluded from the repository; no reproduced metric available in the README.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/PRODIGY_MAY25_TaskNumber_1",
          external: true,
        },
      ],
    },
  },
  {
    slug: "prodigy-customer-segmentation",
    code: "PROJ-18",
    title: "Customer Segmentation — K-Means Clustering",
    subtitle: "Prodigy InfoTech ML internship — Task 02 (MAY25)",
    kind: "project",
    tier: "archive",
    categories: ["Machine Learning", "Data Science"],
    primaryCategory: "Machine Learning",
    status: "Completed Internship Task · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/PRODIGY_MAY25_TaskNumber_2",
    year: "2025",
    summary:
      "Unsupervised segmentation of retail customers from the Mall_Customers dataset using feature scaling, K-Means, the elbow method and silhouette validation.",
    contribution:
      "Repository owner and author; README identifies this as my Prodigy MAY25 internship Task 02 submission.",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Seaborn", "Matplotlib"],
    verification:
      "Public repository README and commit history inspected. README documents the methodology but not the chosen k or numeric scores; none are invented here.",
    detail: {
      problem:
        "A retailer wants to understand distinct customer groups from annual income and spending behaviour so marketing can be targeted sensibly.",
      whyItMatters:
        "Segmentation is a common unsupervised workflow where picking the right number of clusters matters more than model complexity. The exercise is about method rather than a specific business result.",
      approach:
        "I cleaned the Mall_Customers data, scaled the numeric features, evaluated candidate cluster counts with the elbow method and silhouette score, then fitted K-Means and visualised the labelled customer segments with Seaborn.",
      workflow: [
        {
          label: "01. Clean & scale",
          detail:
            "Remove irrelevant identifiers, check missing values and standardise features for distance-based clustering.",
        },
        {
          label: "02. Choose k",
          detail:
            "Compare inertia (elbow method) and silhouette scores across candidate cluster counts.",
        },
        {
          label: "03. Cluster & profile",
          detail:
            "Fit K-Means with the chosen k and describe each segment by income and spending score.",
        },
      ],
      challenges: [
        "K-Means distance metrics are sensitive to unscaled features, so scaling is essential.",
        "Choosing k from a small two-dimensional dataset is partly subjective; silhouette only guides the decision.",
      ],
      evaluation: [
        "Elbow and silhouette diagnostics are documented in the notebook; exact numeric values are not printed in the README.",
      ],
      results: [
        "A clean clustering workflow with labelled customer segments saved for follow-up analysis.",
      ],
      statusNote:
        "Completed internship task on a well-known teaching dataset; illustrative of clustering method rather than a client campaign.",
      limitations: [
        "Two behavioural features only; no transaction history.",
        "Teaching dataset does not reflect a live retailer's customer base.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/PRODIGY_MAY25_TaskNumber_2",
          external: true,
        },
      ],
    },
  },
  {
    slug: "prodigy-cats-dogs-svm",
    code: "PROJ-19",
    title: "Cats vs Dogs Classification — Linear SVM",
    subtitle: "Prodigy InfoTech ML internship — Task 03 (MAY25)",
    kind: "project",
    tier: "archive",
    categories: ["Machine Learning", "Computer Vision"],
    primaryCategory: "Machine Learning",
    status: "Completed Internship Task · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/PRODIGY_MAY25_TaskNumber_3",
    year: "2025",
    summary:
      "A fast image-classification baseline distinguishing cats from dogs on the 25,000-image Kaggle Dogs vs. Cats dataset using grayscale resizing, pixel features and linear SVM-style classifiers.",
    contribution:
      "Repository owner and author; README identifies this as my Prodigy MAY25 internship Task 03 submission.",
    techStack: ["Python", "OpenCV", "Scikit-learn", "NumPy", "Matplotlib"],
    verification:
      "Public repository README and commit history inspected. README reports ~93% training and ~89% validation accuracy; these are attributed to the README and were not re-run during this audit.",
    detail: {
      problem:
        "Build a computationally lightweight image classifier for cats vs. dogs that trains quickly without a deep neural network.",
      whyItMatters:
        "Before reaching for a CNN, a linear baseline on simple features shows how much signal is available in raw pixels and how much a learned representation adds.",
      approach:
        "OpenCV loads each image in grayscale, resizes it to a compact fixed size and flattens pixels into feature vectors. I trained a LinearSVC and a calibrated SGDClassifier for probability output, compared accuracy and log loss, and visualised the results.",
      workflow: [
        {
          label: "01. Preprocess images",
          detail:
            "Read grayscale images with OpenCV, resize them and flatten each into a feature vector.",
        },
        {
          label: "02. Train linear classifiers",
          detail:
            "Fit LinearSVC and a calibrated SGDClassifier to the pixel features.",
        },
        {
          label: "03. Evaluate",
          detail:
            "Compare accuracy and log loss and plot results in bar charts.",
        },
      ],
      challenges: [
        "25,000 images are slow to fit with generic SVC implementations; linear solvers and calibrated SGD make training practical.",
        "Grayscale resizing discards colour and fine texture, capping what a linear model can learn.",
      ],
      evaluation: [
        "README reports training accuracy ~93% and validation accuracy ~89% for the baseline; no independent reproduction was performed during this audit.",
      ],
      results: [
        "A fast, reproducible linear vision baseline with documented preprocessing and comparison plots.",
      ],
      statusNote:
        "Completed internship task. This is a classical baseline, not a modern image-recognition system.",
      limitations: [
        "Pixel features and a linear decision boundary are far weaker than a trained CNN.",
        "Grayscale resizing drops colour information.",
        "Reported accuracy is self-reported and not re-verified.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/PRODIGY_MAY25_TaskNumber_3",
          external: true,
        },
      ],
    },
  },
  {
    slug: "astar-maze-solver",
    code: "PROJ-20",
    title: "Interactive A* Maze Solver",
    subtitle: "Pygame visualisation of A* pathfinding with dual heuristics",
    kind: "project",
    tier: "archive",
    categories: ["Software Engineering"],
    primaryCategory: "Software Engineering",
    status: "Completed Internship Project · Public Repository",
    statusTags: ["Completed", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/Syntecxhub_AStar_Maze_Solver",
    year: "2026",
    summary:
      "An interactive desktop maze game that visualises A* search in real time with Manhattan and Euclidean heuristics, random maze generation and Matplotlib path rendering.",
    contribution:
      "Repository owner and author; README explicitly labels it a Syntecxhub internship project; commits are under kkfaraz.",
    techStack: ["Python", "Pygame", "Matplotlib", "A* Search", "Heuristics"],
    verification:
      "Public GPL-2.0 repository inspected (README, commit history). Behaviour and controls are documented in the README; no automated test suite is documented.",
    detail: {
      problem:
        "A* is easy to state and surprisingly hard to build interactively: the open set, heuristic updates and visualization have to stay in sync as a user edits a maze.",
      whyItMatters:
        "Building the algorithm as a playable visualiser makes frontier expansion and heuristic choice legible, and exercises event-loop, grid and algorithm design together.",
      approach:
        "The application is split into a Pygame grid/game loop, a standalone A* implementation, node/grid state, Matplotlib final-path rendering and settings. Users place start and goal cells, draw walls, toggle Manhattan or Euclidean heuristics and run the search with live visualisation. Terminal output reports path length, nodes explored, execution time and path coordinates.",
      workflow: [
        {
          label: "01. Build maze",
          detail:
            "Users set start (S) and goal (G) cells, draw walls and can generate a random maze.",
        },
        {
          label: "02. Configure heuristic",
          detail:
            "Switch between Manhattan and Euclidean distance estimates.",
        },
        {
          label: "03. Run A*",
          detail:
            "The search expands nodes in real time on the Pygame grid while recording statistics.",
        },
        {
          label: "04. Inspect results",
          detail:
            "The final path is rendered in Matplotlib and metrics are printed to the terminal.",
        },
      ],
      architecture:
        "Modules: `main.py` (game loop + Pygame UI), `astar.py` (search), `grid.py` (nodes/grid), `visualize.py` (Matplotlib output) and `settings.py` (colours/config).",
      challenges: [
        "Redrawing a smooth animation in Pygame without blocking the event loop.",
        "Recovering the final path cleanly from parent pointers once the goal is reached.",
        "Keeping the heuristics admissible for grid movement with unit or diagonal costs.",
      ],
      evaluation: [
        "Manual/interactive verification through the playable demo shown in the README. No benchmark or automated tests are documented.",
      ],
      results: [
        "A working interactive A* visualiser with two heuristics, random maze generation and path rendering.",
      ],
      statusNote:
        "Completed internship/learning project. Educational visualisation, not a production routing library.",
      limitations: [
        "Single-agent unweighted grid; no terrain costs or dynamic obstacles.",
        "No automated test suite or performance benchmarks.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/Syntecxhub_AStar_Maze_Solver",
          external: true,
        },
      ],
    },
  },
  {
    slug: "rule-based-medical-expert-system",
    code: "PROJ-21",
    title: "Rule-Based Medical Expert System",
    subtitle: "Forward-chaining inference with explanation traces and a Streamlit UI",
    kind: "project",
    tier: "archive",
    categories: ["AI Automation", "Software Engineering"],
    primaryCategory: "AI Automation",
    status: "Completed Prototype · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl:
      "https://github.com/kkfaraz/Syntecxhub_Rule-Based_Expert_System",
    year: "2026",
    summary:
      "A symbolic AI expert system that infers candidate conditions from symptoms using forward chaining, rule priority and conflict resolution, exposed through both CLI and Streamlit interfaces with explanation traces.",
    contribution:
      "Repository owner and author; commits are under kkfaraz. The repository naming places it in the Syntecxhub series; the README documents an educational medical-diagnosis knowledge base.",
    techStack: ["Python", "Streamlit", "Rule-Based Inference", "Forward Chaining", "Unit Tests"],
    verification:
      "Public repository README and commit history inspected. The repo name follows the Syntecxhub series; the README does not explicitly state an internship. No performance evaluation is documented.",
    detail: {
      problem:
        "Rule-based diagnosis is a classic symbolic-AI problem: symptoms must be matched against a knowledge base, overlapping rules need priorities and users should be able to see why a conclusion was reached.",
      whyItMatters:
        "It is a clean exercise in inference engines, modular knowledge representation and explainability. It is also a good reminder that medical content needs strong disclaimers — this is educational software, not a clinical tool.",
      approach:
        "Rules live in a knowledge base separate from the inference engine. A forward-chaining engine matches known facts against rule premises, resolves competing rules by priority, prevents duplicate firing and logs each step. The interface is available as a CLI and a Streamlit GUI, and both show an explanation of the reasoning chain. Core modules include a Rule class, knowledge base, inference engine, domain rules and a logging/explanation layer.",
      workflow: [
        {
          label: "01. Enter facts",
          detail:
            "Users select symptoms through the Streamlit UI or CLI.",
        },
        {
          label: "02. Match rules",
          detail:
            "The forward-chaining engine finds rules whose premises are satisfied by known facts.",
        },
        {
          label: "03. Resolve conflicts",
          detail:
            "Higher-priority rules fire first; fired rules are marked so they do not repeat.",
        },
        {
          label: "04. Explain",
          detail:
            "The system emits a step-by-step reasoning chain and candidate conclusions, saved to the inference log.",
        },
      ],
      architecture:
        "`engine/` (rule, knowledge_base, inference_engine), `rules/` (domain rule set), `main.py` entry point, a Streamlit interface and unit tests for core inference behaviour.",
      challenges: [
        "Conflict resolution when multiple rules could fire from the same facts.",
        "Preventing duplicate facts and infinite cycles in a forward-chaining loop.",
        "Presenting reasoning transparently enough that users can audit a conclusion.",
      ],
      evaluation: [
        "Unit tests for core functionality are documented in the README; an explanation trace is shown per diagnosis. No benchmark accuracy or clinical validation is claimed.",
      ],
      results: [
        "A working symbolic-AI expert-system prototype with CLI and GUI, modular rule base, conflict handling and explanation traces.",
      ],
      statusNote:
        "Educational prototype. It must not be used for real medical diagnosis, treatment decisions or clinical triage.",
      limitations: [
        "Small hand-authored rule base cannot cover real clinical complexity.",
        "No expert validation, sensitivity/specificity study or regulatory review.",
        "Not a machine-learning or LLM system.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/Syntecxhub_Rule-Based_Expert_System",
          external: true,
        },
      ],
    },
  },
  {
    slug: "rule-based-ai-chatbot",
    code: "PROJ-22",
    title: "Rule-Based AI/ML Chatbot",
    subtitle: "Intent-matched educational chatbot with a JSON knowledge base",
    kind: "project",
    tier: "archive",
    categories: ["AI Automation", "Software Engineering"],
    primaryCategory: "AI Automation",
    status: "Completed Project · Public Repository",
    statusTags: ["Completed", "Open Source", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/Syntecxhub_Sentiment_Analysis_Tool",
    year: "2026",
    summary:
      "A pattern-matching educational chatbot covering AI and machine-learning topics through 66+ knowledge-base entries, intent matching, greeting/help/thanks handling, fallback replies and timestamped conversation logging.",
    contribution:
      "Repository owner and author; commits are under kkfaraz. The chatbot is actually stored in the repository named `Syntecxhub_Sentiment_Analysis_Tool`; I verified the file tree (`chatbot.py`, `knowledge_base.json`) to confirm the contents before publishing this record.",
    techStack: ["Python", "Regex", "JSON Knowledge Base"],
    verification:
      "Public MIT-licensed repository verified via GitHub contents: `chatbot.py`, `knowledge_base.json`, `conversation_log.txt` and a chatbot README. Naming is swapped with the separate Sentiment Analysis Tool repository — see the audit note.",
    detail: {
      problem:
        "A beginner-friendly assistant for AI/ML definitions that works without external services, API keys or LLM calls.",
      whyItMatters:
        "Rule-based intent handling is the baseline that every conversational system eventually gets compared to. Implementing it explicitly makes the limits of pattern matching obvious.",
      approach:
        "A Python script matches user input with regular-expression/pattern rules for greetings, help, thanks, goodbye and domain questions. Domain answers come from a JSON knowledge base of 66+ AI/ML entries. Unknown inputs trigger fallback responses and every turn is written to a timestamped conversation log. The project uses the Python standard library only.",
      workflow: [
        {
          label: "01. Read input",
          detail:
            "The CLI captures a user message and normalises the text.",
        },
        {
          label: "02. Match intent",
          detail:
            "Pattern rules identify greetings, small talk, help requests or a domain question.",
        },
        {
          label: "03. Answer or fall back",
          detail:
            "Matching entries are looked up in `knowledge_base.json`; otherwise a fallback reply is returned.",
        },
        {
          label: "04. Log turn",
          detail:
            "The exchange is appended to `conversation_log.txt` with a timestamp.",
        },
      ],
      challenges: [
        "Rules are hand-written and brittle: paraphrased questions can miss the matching pattern.",
        "Keeping the JSON knowledge base maintainable as topics grow.",
        "Avoiding overlap between generic FAQ intents and specific domain questions.",
      ],
      evaluation: [
        "No automated test suite is documented; the README describes behaviour and the repository includes a sample conversation log.",
      ],
      results: [
        "A dependency-free rule-based chatbot with a substantial AI/ML FAQ knowledge base.",
      ],
      statusNote:
        "Completed educational prototype. Repository name and contents are mismatched relative to the sibling Sentiment Analysis Tool repo; this record follows the actual code.",
      limitations: [
        "Pattern matching has no semantic understanding and cannot generalise to unseen phrasing.",
        "No tests, retrieval or learning component.",
        "Not an LLM chatbot.",
      ],
      links: [
        {
          label: "Repository (content verified)",
          href: "https://github.com/kkfaraz/Syntecxhub_Sentiment_Analysis_Tool",
          external: true,
        },
      ],
    },
  },
  {
    slug: "sentiment-analysis-tool",
    code: "PROJ-23",
    title: "Sentiment Analysis Tool",
    subtitle: "Classical NLP baseline with TF-IDF and scikit-learn classifiers",
    kind: "project",
    tier: "archive",
    categories: ["Machine Learning", "Data Science"],
    primaryCategory: "Machine Learning",
    status: "Completed Project · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/Syntecxhub_smart_chat_bot",
    year: "2026",
    summary:
      "A Python text-classification CLI that trains and compares scikit-learn classifiers on NLTK's movie_reviews corpus and saves the best model for interactive positive/negative sentiment prediction.",
    contribution:
      "Repository owner and author; commits are under kkfaraz. The sentiment analyzer is actually stored in the repository named `Syntecxhub_smart_chat_bot`; the file tree (`sentiment_analysis.py`, `best_model.pkl`) was verified before publishing this record.",
    techStack: ["Python", "NLTK", "Scikit-learn", "TF-IDF", "Linear Models"],
    verification:
      "Repository contents verified via GitHub: `sentiment_analysis.py` and `best_model.pkl` alongside a sentiment-analysis README. Naming is swapped with the separate rule-based chatbot repository — see the audit note. The example accuracy is from the README and was not re-run.",
    detail: {
      problem:
        "Classify short text as positive or negative using classical NLP, while comparing several classifier/vectorizer combinations instead of assuming one is best.",
      whyItMatters:
        "Text-classification baselines are a useful reference point: they train fast, are interpretable and expose how much a simple feature representation can achieve before deep models enter the picture.",
      approach:
        "The script loads NLTK's movie_reviews corpus, preprocesses the text, combines vectorizers such as TF-IDF and CountVectorizer with classifiers including MultinomialNB, LogisticRegression and linear models, compares metrics and saves the best pipeline with pickle. An interactive CLI then loads the saved model and prints the predicted sentiment with a probability breakdown.",
      workflow: [
        {
          label: "01. Load corpus",
          detail:
            "Download/load NLTK movie_reviews and prepare positive/negative labels.",
        },
        {
          label: "02. Compare pipelines",
          detail:
            "Train several classifier + vectorizer combinations and score accuracy/F1.",
        },
        {
          label: "03. Save best model",
          detail:
            "Persist the best pipeline as `best_model.pkl`.",
        },
        {
          label: "04. Predict interactively",
          detail:
            "The CLI accepts text, predicts sentiment and prints a probability breakdown.",
        },
      ],
      challenges: [
        "Bag-of-words and TF-IDF features ignore word order and can mishandle negation or sarcasm.",
        "A model tuned on movie reviews does not automatically transfer to social posts, reviews of other products or business text.",
        "Selecting a model on the same split used for reporting risks an optimistic estimate.",
      ],
      evaluation: [
        "README example shows LogisticRegression + TfidfVectorizer at 87.4% accuracy and F1 0.874 on the movie_reviews corpus. No separate held-out test protocol or independent reproduction is documented.",
      ],
      results: [
        "A working sentiment-analysis CLI with a saved model and an example ~87% accuracy run on the movie-review corpus.",
      ],
      statusNote:
        "Completed NLP baseline. Repository name and contents are swapped relative to the sibling Chatbot repo; this record follows the actual code. Domain-specific sentiment use would need re-training and evaluation.",
      limitations: [
        "Movie-review domain and binary labels only.",
        "No tests or calibration beyond printed probabilities.",
        "Reported score is from an example run, not an externally validated benchmark.",
      ],
      links: [
        {
          label: "Repository (content verified)",
          href: "https://github.com/kkfaraz/Syntecxhub_smart_chat_bot",
          external: true,
        },
      ],
    },
  },
  {
    slug: "university-management-system",
    code: "PROJ-24",
    title: "University Management System",
    subtitle: "Java/OOP desktop application for academic administration",
    kind: "project",
    tier: "archive",
    categories: ["Software Engineering"],
    primaryCategory: "Software Engineering",
    status: "Completed Course Project · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/University_Management_System",
    year: "2025",
    summary:
      "A Java GUI application for managing student and teacher records, exams, attendance, leave requests and fee billing as an object-oriented university administration project.",
    contribution:
      "Repository owner and author; commits are under kkfaraz.",
    techStack: ["Java", "OOP", "Desktop GUI"],
    verification:
      "Public repository README and commit history inspected. Feature list is taken from the README; no automated tests are documented.",
    detail: {
      problem:
        "University administration involves overlapping records — students, teachers, exams, attendance, leave and fees — that are hard to keep consistent in spreadsheets.",
      whyItMatters:
        "It is a substantial exercise in class design, CRUD workflows and tying several administrative modules together behind one interface.",
      approach:
        "The system models students, teachers, exams, attendance, leave requests and fee records as domain objects behind a desktop GUI. Users can add, edit and query records, define exams and schedules, record attendance, submit or approve leave and generate fee summaries.",
      workflow: [
        {
          label: "01. Records",
          detail:
            "Create, edit and view student and teacher profiles.",
        },
        {
          label: "02. Academics",
          detail:
            "Define exams and schedules and manage attendance.",
        },
        {
          label: "03. Administration",
          detail:
            "Track leave requests and process fee billing and summaries.",
        },
      ],
      challenges: [
        "Keeping object relationships coherent across modules that share student and teacher records.",
        "Validating inputs in a desktop GUI so invalid records do not propagate.",
      ],
      evaluation: [
        "README feature documentation and manual usage only; no automated test suite is listed.",
      ],
      results: [
        "A working Java desktop course project covering the core university administration modules.",
      ],
      statusNote:
        "Completed academic OOP project. Not designed for production university deployment.",
      limitations: [
        "No tests or concurrency handling documented.",
        "Single-institution desktop tool without role-based security.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/University_Management_System",
          external: true,
        },
      ],
    },
  },
  {
    slug: "cricket-tournament-management",
    code: "PROJ-25",
    title: "Cricket Tournament Management System",
    subtitle: "Java OOP project for tournaments, points tables and player statistics",
    kind: "project",
    tier: "archive",
    categories: ["Software Engineering"],
    primaryCategory: "Software Engineering",
    status: "Completed Course Project · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/Cricket-Tournament-Management",
    year: "2025",
    summary:
      "A Java object-oriented coursework project that manages tournament teams, match scheduling, points-table calculations, results and individual player statistics.",
    contribution:
      "Repository owner and author; commits are under kkfaraz.",
    techStack: ["Java", "OOP", "JDK 8+"],
    verification:
      "Public repository README inspected. It is a compact console-based academic project; no automated tests are documented.",
    detail: {
      problem:
        "Running a cricket tournament means keeping team standings, match points and player statistics consistent as results come in.",
      whyItMatters:
        "It is an early exercise in designing related classes and applying encapsulation and responsibilities to a domain with straightforward rules.",
      approach:
        "Separate Java classes model tournament management, the points system, match results and player statistics. The program initializes teams, schedules matches, updates points and records results, then displays the points table and player stats.",
      workflow: [
        {
          label: "01. Set up tournament",
          detail:
            "Create teams and tournament structure using the management class.",
        },
        {
          label: "02. Record results",
          detail:
            "Enter match outcomes and update the points table and player statistics.",
        },
        {
          label: "03. Display standings",
          detail:
            "Print the current points table and individual player records.",
        },
      ],
      challenges: [
        "Keeping points and player stats updated in one place when a result is recorded.",
        "Designing simple class boundaries that avoid duplicating player data.",
      ],
      evaluation: [
        "README example usage only; no automated tests or benchmark.",
      ],
      results: [
        "A working Java OOP tournament tracker for small console-based use.",
      ],
      statusNote:
        "Completed early academic Java project, archived as part of the complete record.",
      limitations: [
        "Console application with no persistence layer or GUI.",
        "No tests; simple domain rules only.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/Cricket-Tournament-Management",
          external: true,
        },
      ],
    },
  },
  {
    slug: "event-management-system",
    code: "PROJ-26",
    title: "Event Management System",
    subtitle: "PHP/MySQL DBMS course project for event CRUD",
    kind: "project",
    tier: "archive",
    categories: ["Software Engineering"],
    primaryCategory: "Software Engineering",
    status: "Completed Course Project · Public Repository",
    statusTags: ["Completed", "Public Repository"],
    visibility: "Public Repository",
    repoUrl: "https://github.com/kkfaraz/Event_Management_System",
    year: "2025",
    summary:
      "A database-management course project implementing event creation, updates and deletion with PHP, MySQL, HTML and CSS, including a SQL database backup file.",
    contribution:
      "Repository owner and author; commits are under kkfaraz.",
    techStack: ["PHP", "MySQL", "HTML", "CSS", "XAMPP"],
    verification:
      "Public repository README inspected. The project is a course DBMS exercise run locally on XAMPP; no deployment or tests are documented.",
    detail: {
      problem:
        "Practice relational database design and server-side CRUD by building a basic event-management web app for an academic DBMS course.",
      whyItMatters:
        "It covers the fundamentals that sit underneath every larger product: schema design, connection handling, prepared queries and a working interface.",
      approach:
        "PHP pages connect to a MySQL database through a dedicated reusable connection file. HTML/CSS pages expose forms for creating, updating and deleting events; the repository includes an SQL backup for setting up the schema and data.",
      workflow: [
        {
          label: "01. Import schema",
          detail:
            "Load the provided SQL backup into MySQL using XAMPP/phpMyAdmin.",
        },
        {
          label: "02. Manage events",
          detail:
            "Use the web forms to create, update and delete event records.",
        },
        {
          label: "03. Review",
          detail:
            "Verify persisted changes through the event list interface.",
        },
      ],
      challenges: [
        "Keeping database connection details centralized and reusable.",
        "Handling CRUD form input safely and consistently.",
      ],
      evaluation: [
        "Manual testing on a local XAMPP stack is implied by the README; no automated tests are documented.",
      ],
      results: [
        "A working local event-CRUD web app with SQL schema backup.",
      ],
      statusNote:
        "Completed DBMS coursework project. It is not hardened for public internet deployment.",
      limitations: [
        "No authentication, authorization or security hardening is documented.",
        "No tests or deployment configuration.",
      ],
      links: [
        {
          label: "Repository",
          href: "https://github.com/kkfaraz/Event_Management_System",
          external: true,
        },
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Research manuscripts                                                */
/* ------------------------------------------------------------------ */

const researchEntries: ProjectRegistryEntry[] = [
  {
    slug: "training-free-nod-manuscript",
    code: "RES-01",
    title:
      "Training-Free Novel Object Detection via Mahalanobis Semantic Alignment and Hybrid Optimal Transport Fusion",
    subtitle: "Research manuscript in progress",
    kind: "manuscript",
    tier: "research",
    categories: ["Research", "Computer Vision", "Machine Learning"],
    primaryCategory: "Research",
    status: "Manuscript in Progress",
    statusTags: ["Manuscript in Progress", "Research"],
    visibility: "Manuscript",
    year: "2026",
    summary:
      "The research manuscript accompanying the Final Year Project pipeline, covering Mahalanobis semantic alignment and Hybrid Optimal Transport + Hungarian fusion for training-free novel object detection.",
    contribution:
      "Manuscript based on the GIFT University Final Year Project conducted with Hassan Rasheed, Muhammad Haseeb Butt and Mamoon Abbas, supervised by Sir Usman Ali. The work is not yet published or peer-reviewed.",
    techStack: ["Grounding DINO", "Mask R-CNN", "CLIP / SigLIP", "BLIP", "SAM", "Optimal Transport"],
    verification:
      "Listed in the academic research record and the FYP repository; no public preprint, venue acceptance or DOI exists yet. Treat the status as manuscript in progress, not a publication.",
    detail: {
      problem:
        "Closed-set detectors treat every unseen object as background. Existing training-free open-vocabulary pipelines rely on cosine similarity and naive proposal concatenation, which struggle with fine-grained class separation and duplicate boxes across detectors.",
      whyItMatters:
        "If reliable open-vocabulary detection can be assembled from frozen foundation models, rare and novel categories can be recognised without retraining a detector for every deployment.",
      approach:
        "The paper formalises a three-stage training-free pipeline: dual proposals from Mask R-CNN and Grounding DINO; BLIP prompt-independent captions scored with regularised Mahalanobis distance over multi-template CLIP/SigLIP embeddings; and Hybrid Optimal Transport plus Hungarian matching to fuse cross-detector proposals before SAM mask refinement and score calibration.",
      workflow: [
        {
          label: "01. Proposal initialisation",
          detail:
            "Closed-set Mask R-CNN regions and open-set Grounding DINO boxes provide complementary candidates.",
        },
        {
          label: "02. Semantic alignment",
          detail:
            "Background candidates receive BLIP descriptions and are matched with Mahalanobis CLIP alignment.",
        },
        {
          label: "03. Conflict-free fusion",
          detail:
            "Hybrid Optimal Transport and Hungarian assignment merge overlapping known and novel detections.",
        },
        {
          label: "04. Refinement & evaluation",
          detail:
            "SAM refines masks and Score Reliability recalibrates confidence, evaluated on COCO-OVD and LVIS v1.0.",
        },
        {
          label: "05. Manuscript writing",
          detail:
            "Method, ablations and limitations are being written up for peer-reviewed submission.",
        },
      ],
      challenges: [
        "Estimating stable regularised covariance matrices for Mahalanobis alignment without overfitting rare classes.",
        "Reporting the 1,203-category LVIS benchmark scope accurately rather than implying per-image detections.",
        "Managing the latency of chaining four frozen foundation models.",
      ],
      evaluation: [
        "The underlying FYP reports 56.6 Novel AP50 on COCO-OVD and 21.77 overall mAP@[.5:.95] with 17.32 Novel AP across LVIS v1.0 (1,203 classes). These are FYP results; the manuscript has not yet completed peer review.",
      ],
      results: [
        "Manuscript in progress; no publication venue or acceptance is claimed.",
        "Research direction and FYP implementation are linked via the flagship Open-Vocabulary Novel Object Detection case study.",
      ],
      statusNote:
        "Manuscript in progress (unpublished). No preprint or citation record is available yet.",
      limitations: [
        "Not peer-reviewed or published.",
        "Sequential multi-model inference is slow relative to single-stage detectors; distillation is future work.",
      ],
      links: [
        {
          label: "FYP case study",
          href: "/projects/open-vocabulary-object-detection",
        },
        {
          label: "FYP repository",
          href: "https://github.com/kkfaraz/fyp-novel-object-detection",
          external: true,
        },
      ],
    },
  },
  {
    slug: "training-free-ovd-survey",
    code: "RES-02",
    title:
      "A Comprehensive Survey of Training-Free and Open-Vocabulary Novel Object Detection Using Foundation Models",
    subtitle: "Survey manuscript in progress",
    kind: "manuscript",
    tier: "research",
    categories: ["Research", "Computer Vision", "Machine Learning"],
    primaryCategory: "Research",
    status: "Survey Manuscript in Progress",
    statusTags: ["Manuscript in Progress", "Research"],
    visibility: "Manuscript",
    year: "2026",
    summary:
      "A survey manuscript in progress organising training-free and open-vocabulary detection methods built on foundation models — covering vision-language alignment, segmentation priors, proposal fusion and open-set evaluation protocols.",
    contribution:
      "Survey research recorded in the academic research record; no public draft, preprint or publication record exists yet.",
    techStack: ["Grounding DINO", "CLIP / SigLIP", "BLIP", "SAM", "Mask R-CNN", "Evaluation Protocols"],
    verification:
      "Recorded as an in-progress manuscript in the research record. No public preprint or draft is available for inspection, so this entry documents scope and status only.",
    detail: {
      problem:
        "Research on training-free open-vocabulary detection has grown quickly across vision-language models, open-set detectors and segmentation foundation models. Papers use different vocabularies, thresholds and benchmarks, making comparisons hard.",
      whyItMatters:
        "A clear taxonomy and fair evaluation comparison helps researchers see which design choices actually drive gains and which reported improvements are artifacts of incompatible protocols.",
      approach:
        "The survey is being structured around four themes: proposal sources (closed-set vs open-set vs caption-driven), semantic matching methods (cosine, prompt ensembles, distributional distances), fusion strategies (concatenation, NMS variants, optimal transport) and evaluation practice across COCO-OVD, LVIS and related open-set benchmarks.",
      workflow: [
        {
          label: "01. Literature collection",
          detail:
            "Collect training-free and open-vocabulary detection papers built on foundation models.",
        },
        {
          label: "02. Taxonomy",
          detail:
            "Group methods by proposal generation, semantic alignment, fusion and evaluation choices.",
        },
        {
          label: "03. Comparative analysis",
          detail:
            "Compare reported results while noting protocol and threshold differences.",
        },
        {
          label: "04. Writing",
          detail:
            "Draft the survey structure, tables and open-problems discussion.",
        },
      ],
      challenges: [
        "Methods use different base detectors, vocabularies and threshold rules, so headline numbers are not directly comparable.",
        "The field moves quickly; the survey needs a clear cutoff date.",
      ],
      evaluation: [
        "Ongoing literature review; no public draft or completed evaluation artefacts yet.",
      ],
      results: [
        "Survey manuscript in progress; no publication claim is made.",
      ],
      statusNote:
        "Survey manuscript in progress. Scope summary reflects the planned taxonomy; final content may change before submission.",
      limitations: [
        "No public draft or submitted preprint.",
        "Work in progress; not peer-reviewed.",
      ],
      links: [
        {
          label: "Related FYP case study",
          href: "/projects/open-vocabulary-object-detection",
        },
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Public registry API                                                 */
/* ------------------------------------------------------------------ */

/** Canonical master registry — flagship first, then archive, then research. */
export const PROJECT_REGISTRY: ProjectRegistryEntry[] = [
  ...flagshipEntries,
  ...archiveEntries,
  ...researchEntries,
];

export const FLAGSHIP_COUNT = flagshipEntries.length;
export const ARCHIVE_PROJECT_COUNT = PROJECT_REGISTRY.filter(
  (entry) => entry.kind === "project"
).length;
export const MANUSCRIPT_COUNT = PROJECT_REGISTRY.filter(
  (entry) => entry.kind === "manuscript"
).length;
export const TOTAL_WORKS_COUNT = PROJECT_REGISTRY.length;

/** Non-flagship records that have their own `/archive/[slug]` detail page. */
export const archiveDetailEntries = PROJECT_REGISTRY.filter(
  (entry) => entry.tier !== "flagship"
);

export function getRegistryEntry(slug: string): ProjectRegistryEntry | undefined {
  return PROJECT_REGISTRY.find((entry) => entry.slug === slug);
}

export function projectHref(entry: ProjectRegistryEntry): string {
  return entry.tier === "flagship"
    ? `/projects/${entry.slug}`
    : `/archive/${entry.slug}`;
}

export function countRegistryEntries(
  filter: ArchiveFilter,
  entries: ProjectRegistryEntry[] = PROJECT_REGISTRY
): number {
  if (filter === "All Projects") return entries.length;
  return entries.filter((entry) => entry.categories.includes(filter)).length;
}

export function archiveCountLabel(filter: ArchiveFilter): string {
  const count = countRegistryEntries(filter);
  if (filter === "All Projects") {
    return `${count} works — ${ARCHIVE_PROJECT_COUNT} projects · ${MANUSCRIPT_COUNT} manuscript${
      MANUSCRIPT_COUNT === 1 ? "" : "s"
    }`;
  }
  return `${count} ${count === 1 ? "entry" : "entries"} in ${filter}`;
}

/** Project-level stats used in the archive header. */
export const registryStats = {
  total: TOTAL_WORKS_COUNT,
  projects: ARCHIVE_PROJECT_COUNT,
  manuscripts: MANUSCRIPT_COUNT,
  flagship: FLAGSHIP_COUNT,
  publicRepositories: PROJECT_REGISTRY.filter(
    (entry) => entry.visibility === "Public Repository"
  ).length,
  archived: PROJECT_REGISTRY.filter((entry) => entry.tier === "archive").length,
};
