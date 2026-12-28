# Project Inventory, Discovery & Reconciliation

**Prepared for:** Muhammad Faraz — Complete AI Engineering Portfolio  
**Audit date:** 28 December 2026  
**Canonical registry:** `src/data/projects.ts`  
**Deep case studies (flagships):** `src/data/portfolio.ts` → `projectCaseStudies`

This report records what was inspected, what was included, how each item is classified, and what remains unverified. The archive on the homepage is generated from `src/data/projects.ts`; counts in the UI come from that registry, not from hardcoded marketing copy.

---

## 1. Sources inspected

1. **Existing portfolio source and content**
   - `src/data/portfolio.ts`: identity, bio, engineering highlights, six flagship case studies, experience entries, education/research record, engineering notes.
   - All existing homepage sections and all six `/projects/[slug]` case-study pages.
   - Existing assets: `public/images/profile.png` (1672×941, untouched), `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/opengraph-image.tsx`.
2. **Public GitHub account — `https://github.com/kkfaraz`**
   - Repository list retrieved from the GitHub API (`/users/kkfaraz/repos?per_page=100`): 21 repositories, 20 original + 1 fork.
   - README and repository metadata inspected for every non-fork repository.
   - Commit history inspected for the major repositories (`future-education-pakistan-2035`, `fyp-novel-object-detection`, `osod-benchmark`, `-FD-MVNet-...`, `AI-Task-Automation-Agent`, `Exploratory-Data-Analysis-Statistical-Testing`, `Software-Houses-in-Major-Pakistani-Cities-Data-Analysis`, `kkfaraz/kkfaraz`).
   - File trees inspected directly for `Syntecxhub_smart_chat_bot`, `Syntecxhub_Sentiment_Analysis_Tool`, `scratch-ai-voice-agent` and `kkfaraz/kkfaraz` to resolve naming inconsistencies and empty repositories.
3. **Limit of verification**
   - Only public GitHub data was accessible during this audit. Private repositories (`Bloxit-Tech/x-lead-gen`, `Bloxit-Tech/corithm-platform`, `kkfaraz/updated-wh`, `kkfaraz/CloseChase`) and internal NexlTech/HISL work cannot be independently re-inspected; their records rely on the existing portfolio case studies and professional-experience data and are labelled accordingly.

---

## 2. Registry summary

| Measure | Count |
| --- | ---: |
| Total registry entries | 27 |
| Software / engineering projects | 25 |
| Research manuscripts (not software products) | 2 |
| Flagship case studies (`/projects/[slug]`) | 6 |
| Archive records (`/archive/[slug]`) | 19 projects + 2 manuscripts |
| Public repositories linked | 17 |
| Private / internal / manuscript records without a public repository | 10 (4 private flagship + 4 internal applied records + 2 manuscripts) |

**Archive filter:** all 27 entries are shown under **All Projects** by default. Filters cover Agentic AI, LLM & RAG, Computer Vision, Machine Learning, AI Automation, Voice AI, Data Science, Research, SaaS / Product Engineering and Software Engineering. Entries can appear under more than one filter when accurately applicable.

---

## 3. Reconciliation table

Every known item from the directive and every discovered public repository is accounted for below.

### 3.1 Flagship AI engineering systems

| Known item | Project | Discovery evidence | Registry code / slug | Archive shown | Detail verified | Classification / notes |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | X-Intel | Existing case study + internal architecture record | `CASE-01` / `x-intel` | Yes (All + Agentic AI, LLM & RAG, SaaS) | Existing `/projects/x-intel` | Active internal engineering build; private repository; architecture sanitized |
| 02 | Corithm | Existing case study + internal architecture record | `CASE-02` / `corithm` | Yes | Existing `/projects/corithm` | Active development / staging CI-tested; private repository |
| 03 | Open-Vocabulary Novel Object Detection | Existing case study + public `fyp-novel-object-detection` | `CASE-03` / `open-vocabulary-object-detection` | Yes | Existing `/projects/open-vocabulary-object-detection` | Completed research project; MIT repository; metrics attributed to FYP evaluation; manuscript unpublished |
| 04 | AI Ad Intelligence | Existing case study + internal architecture record | `CASE-04` / `ai-ad-intelligence` | Yes | Existing `/projects/ai-ad-intelligence` | Active internal build; Meta stage documented live, other providers gated; private repository |
| 05 | CloseChase | Existing case study + internal architecture record | `CASE-05` / `closechase` | Yes | Existing `/projects/closechase` | Prototype / pilot-ready, pre-commercial; private repository; no customer claims |
| 06 | OSOD Benchmark Suite | Existing case study + public `osod-benchmark` | `CASE-06` / `osod-benchmark` | Yes | Existing `/projects/osod-benchmark` | Completed open-source research tooling; MIT; kept separate from FYP |

### 3.2 Applied professional AI projects

| Known item | Project | Discovery evidence | Registry code / slug | Archive shown | Detail verified | Classification / notes |
| --- | --- | --- | --- | --- | --- | --- |
| 07 | Toothsi Dental Clinic — Voice AI Appointment Assistant | NexlTech experience record | `PROJ-07` / `toothsi-voice-ai` | Yes (Voice AI, AI Automation) | Yes — sanitized `/archive/toothsi-voice-ai` | Internal client work, 2025; no public repo/demo; `<200 ms` is labelled a design target, not a measured result |
| 08 + 09 | Instagram & LinkedIn Prospecting Automation | NexlTech experience record lists both channels as one prospecting workstream | `PROJ-08/09` / `instagram-linkedin-prospecting` | Yes (AI Automation, Agentic AI) | Yes — sanitized record | Presented as two channels of one workstream because separate products cannot be substantiated; no unrestricted-outreach or compliance claims |
| 10 | RAG Document Intelligence Chatbots | NexlTech experience record | `PROJ-10` / `rag-document-intelligence-chatbots` | Yes (LLM & RAG, AI Automation) | Yes — sanitized record | Internal client work, 2025; pattern-level architecture; no accuracy benchmark claimed |
| 11 | MindGuard Research Platform | HISL experience record | `PROJ-11` / `mindguard-research-platform` | Yes (Machine Learning, Research, Data Science) | Yes — sanitized record | Research contributor, HISL 2025–2026; behavioral data and results confidential; not a clinical tool or diagnosis claim |

### 3.3 Data science, research and supporting engineering

| Known item | Project | Discovery evidence | Registry code / slug | Archive shown | Detail verified | Classification / notes |
| --- | --- | --- | --- | --- | --- | --- |
| 12 | Exploratory Data Analysis & Statistical Testing — KP TMA Finances | Public `Exploratory-Data-Analysis-Statistical-Testing` + README | `PROJ-12` / `exploratory-data-analysis-kp-tma` | Yes (Data Science, Research) | Yes — README-grounded detail | Completed analysis; MIT; findings attributed to README; notebook not re-executed |
| 13 | Training-Free Novel Object Detection manuscript | FYP + research record | `RES-01` / `training-free-nod-manuscript` | Yes (Research, Computer Vision, Machine Learning) | Yes — manuscript record | Manuscript in progress; no preprint, DOI or publication claim |
| 14 | Comprehensive Survey of Training-Free OVD manuscript | Research record | `RES-02` / `training-free-ovd-survey` | Yes (Research, CV, ML) | Yes — manuscript record | Survey manuscript in progress; no public draft or publication claim |
| 15 (discovered) | Future Education System of Pakistan 2035 | Public `future-education-pakistan-2035` (4 commits authored by `kkfaraz`) + live Vercel deployment | `PROJ-13` / `future-education-system-2035` | Yes (SaaS / Product Engineering) | Yes — README/repo-grounded detail | GIFT University exhibition prototype; institutional credit; team boundaries undocumented; AI features are concept/demo-level; MIT badge but no detected LICENSE file |
| 15 (discovered) | FD-MVNet — Foundation-Distilled Medical Vision Network | Public `-FD-MVNet-...` + README/commit history | `PROJ-14` / `fd-mvnet-medical-vision` | Yes (ML, CV, Research) | Yes — README-grounded detail | Research prototype; MIT; self-reported metrics only; attribution flagged because README clone URL references `HassanRasheed91` |
| 15 (discovered) | AI Task Automation Agent — Adaptive Study Planner | Public `AI-Task-Automation-Agent` + README/commits | `PROJ-15` / `ai-task-automation-agent` | Yes (AI Automation, Agentic AI) | Yes — README-grounded detail | Completed prototype; GPL-3.0; actually policy/algorithm scheduling + Wikipedia summarizer, not an LLM agent; tests documented, not re-run |
| 15 (discovered) | Software Houses in Major Pakistani Cities — Data Analysis | Public `Software-Houses-in-Major-Pakistani-Cities-Data-Analysis` | `PROJ-16` / `pakistan-software-houses-analysis` | Yes (Data Science) | Yes — README-grounded detail | Completed analysis; MIT; findings attributed to README |
| 15 (discovered) | House Price Prediction — Linear Regression | Public `PRODIGY_MAY25_TaskNumber_1` | `PROJ-17` / `prodigy-house-price-regression` | Yes (ML, Data Science) | Yes — concise record | Prodigy InfoTech MAY25 Task 01; completed internship task; no metric values in README |
| 15 (discovered) | Customer Segmentation — K-Means Clustering | Public `PRODIGY_MAY25_TaskNumber_2` | `PROJ-18` / `prodigy-customer-segmentation` | Yes (ML, Data Science) | Yes — concise record | Prodigy InfoTech MAY25 Task 02; completed internship task |
| 15 (discovered) | Cats vs Dogs Classification — Linear SVM | Public `PRODIGY_MAY25_TaskNumber_3` | `PROJ-19` / `prodigy-cats-dogs-svm` | Yes (ML, CV) | Yes — concise record | Prodigy InfoTech MAY25 Task 03; self-reported ~93% train / ~89% validation accuracy attributed to README |
| 15 (discovered) | Interactive A* Maze Solver | Public `Syntecxhub_AStar_Maze_Solver` | `PROJ-20` / `astar-maze-solver` | Yes (Software Engineering) | Yes — README-grounded detail | Completed internship/learning project; GPL-2.0; no tests documented |
| 15 (discovered) | Rule-Based Medical Expert System | Public `Syntecxhub_Rule-Based_Expert_System` | `PROJ-21` / `rule-based-medical-expert-system` | Yes (AI Automation, Software Engineering) | Yes — README-grounded detail | Symbolic AI prototype; educational only; not medical advice |
| 15 (discovered) | Rule-Based AI/ML Chatbot | Public repository named `Syntecxhub_Sentiment_Analysis_Tool` (actual contents verified) | `PROJ-22` / `rule-based-ai-chatbot` | Yes (AI Automation, Software Engineering) | Yes — repository contents verified | Completed prototype; MIT; repository name/content mismatch flagged |
| 15 (discovered) | Sentiment Analysis Tool | Public repository named `Syntecxhub_smart_chat_bot` (actual contents verified) | `PROJ-23` / `sentiment-analysis-tool` | Yes (ML, Data Science) | Yes — repository contents verified | Completed NLP baseline; README example 87.4% accuracy attributed, not re-run; repository name/content mismatch flagged |
| 15 (discovered) | University Management System | Public `University_Management_System` | `PROJ-24` / `university-management-system` | Yes (Software Engineering) | Yes — README-grounded detail | Completed Java/OOP course project; no tests documented |
| 15 (discovered) | Cricket Tournament Management System | Public `Cricket-Tournament-Management` | `PROJ-25` / `cricket-tournament-management` | Yes (Software Engineering) | Yes — README-grounded detail | Completed early Java/OOP coursework |
| 15 (discovered) | Event Management System | Public `Event_Management_System` | `PROJ-26` / `event-management-system` | Yes (Software Engineering) | Yes — README-grounded detail | Completed PHP/MySQL DBMS course project; not hardened for production |

### 3.4 Excluded or mapped items (explicit reasons)

| Repository / item | Decision | Reason |
| --- | --- | --- |
| `kkfaraz/portfolio` | Excluded from registry | This portfolio repository itself; not an engineering project entry |
| `kkfaraz/kkfaraz` | Excluded from registry | GitHub profile README repository, not a project |
| `kkfaraz/scratch-ai-voice-agent` | Excluded from registry | Effectively empty: 24-byte README + LICENSE only, no implementation or description |
| `kkfaraz/cooperative-foundational-models` | Excluded from authored project list | Fork of third-party WACV 2025 code (`fork=True`), not original work; upstream reference only |
| Known item 08 & 09 combined | Mapped to one registry entry `PROJ-08/09` | Source experience record describes Instagram and LinkedIn prospecting as one workstream; presenting two independent products would be unsupported |
| Known item 13 & 14 manuscripts | Registry kind `manuscript` | Correctly separated from software projects and marked "in progress", not publications |

---

## 4. Public repository inspection log

All 20 original repositories plus the single fork returned by the GitHub API are listed here.

| Repository | Original? | Language / licence | Audit use | Outcome |
| --- | --- | --- | --- | --- |
| `portfolio` | Yes | TypeScript / none detected | Site repository itself | Excluded — portfolio being edited |
| `future-education-pakistan-2035` | Yes | TypeScript / none detected (README badge says MIT) | README, commits, metadata, live URL | `PROJ-13` |
| `fyp-novel-object-detection` | Yes | Jupyter Notebook / MIT | Existing case study + repo metadata | `CASE-03` |
| `-FD-MVNet-Foundation-Distilled-Medical-Vision-Network` | Yes | Python / MIT | README, commits, metadata | `PROJ-14` (attribution caveat) |
| `AI-Task-Automation-Agent` | Yes | HTML / GPL-3.0 | README, commits, metadata | `PROJ-15` |
| `osod-benchmark` | Yes | Python / MIT | Existing case study + repo metadata | `CASE-06` |
| `Software-Houses-in-Major-Pakistani-Cities-Data-Analysis` | Yes | Jupyter Notebook / MIT | README, commits, metadata | `PROJ-16` |
| `Exploratory-Data-Analysis-Statistical-Testing` | Yes | Jupyter Notebook / MIT | README, commits, metadata | `PROJ-12` |
| `kkfaraz` | Yes | none | README, metadata | Excluded — profile README |
| `cooperative-foundational-models` | **Fork** | MIT | Metadata | Excluded — third-party upstream code |
| `Syntecxhub_smart_chat_bot` | Yes | Python / none detected | README, file tree, metadata | `PROJ-23` (contains sentiment analyzer) |
| `Syntecxhub_Sentiment_Analysis_Tool` | Yes | Python / MIT | README, file tree, metadata | `PROJ-22` (contains chatbot) |
| `Syntecxhub_Rule-Based_Expert_System` | Yes | Python / none detected | README, metadata | `PROJ-21` |
| `Syntecxhub_AStar_Maze_Solver` | Yes | Python / GPL-2.0 | README, metadata | `PROJ-20` |
| `scratch-ai-voice-agent` | Yes | none | File tree | Excluded — empty |
| `University_Management_System` | Yes | none | README, metadata | `PROJ-24` |
| `PRODIGY_MAY25_TaskNumber_1` | Yes | Jupyter Notebook / none detected | README, metadata | `PROJ-17` |
| `PRODIGY_MAY25_TaskNumber_2` | Yes | Jupyter Notebook / none detected | README, metadata | `PROJ-18` |
| `PRODIGY_MAY25_TaskNumber_3` | Yes | Jupyter Notebook / none detected | README, metadata | `PROJ-19` |
| `Cricket-Tournament-Management` | Yes | Java / none detected | README, metadata | `PROJ-25` |
| `Event_Management_System` | Yes | PHP / none detected | README, metadata | `PROJ-26` |

---

## 5. Important audit findings

1. **Syntecxhub repository names are swapped.**
   - `Syntecxhub_smart_chat_bot` contains `sentiment_analysis.py`, `best_model.pkl`, `requirements.txt` and a sentiment-analysis README — recorded as **Sentiment Analysis Tool** (`PROJ-23`).
   - `Syntecxhub_Sentiment_Analysis_Tool` contains `chatbot.py`, `knowledge_base.json`, `conversation_log.txt` and a chatbot README — recorded as **Rule-Based AI/ML Chatbot** (`PROJ-22`).
   - Archive records follow the actual code, and both detail pages state the mismatch explicitly.
2. **FD-MVNet attribution needs confirmation before claiming sole authorship.** The repository sits under `kkfaraz` with commits by `kkfaraz`, but the README's clone example references `HassanRasheed91`'s repository. The archive label is `Research Prototype · Attribution to Confirm`.
3. **Future Education System of Pakistan 2035 is institutional exhibition work.** The README credits GIFT University; all four commits are by `kkfaraz`; the AI features are concept/demo pages rather than validated models. The archive marks it as an exhibition prototype and notes the missing LICENSE file despite the README's MIT badge.
4. **AI Task Automation Agent is not an LLM agent.** README and implementation describe policy/algorithm-based Pomodoro scheduling plus a Wikipedia summarizer. The record corrects that framing.
5. **Toothsi latency is treated as a target.** The NexlTech description mentions a `<200 ms` turn-taking target; no benchmark evidence is available, so it is not published as an achieved metric.
6. **MindGuard remains confidential research.** No dataset, model scores or clinical claims are published.
7. **NexlTech internship months remain unresolved.** Repository history and supplied records conflict (Apr–Dec 2025 vs a six-month record); the site currently shows only `2025`. This is the one open content-verification item.
8. **No original project screenshots exist in the portfolio source.** The only original image is `public/images/profile.png`. Flagship covers are clearly labelled code-drawn SVG schematics (`ProjectArt`), and non-flagship archive previews use typographic cards with "No public screenshot is attached". Nothing was fabricated or cropped.

---

## 6. Navigation and route map

| Surface | Location | Contents |
| --- | --- | --- |
| Homepage | `/` | Hero, About (01), Selected Work (02), Complete Project Archive (03), How I Engineer (04), Expertise (05), Experience (06), Research & Education (07), Engineering Notes (08), Contact (09) |
| Flagship case studies | `/projects/[slug]` (6) | Full architecture, data flow, challenges, evaluation, limitations, next project |
| Archive detail pages | `/archive/[slug]` (21) | 19 archived projects + 2 manuscripts with evidence, contribution, approach, workflow, challenges, evaluation, results, limitations and links |
| Resume | `/resume` | Print-ready resume view |
| Sitemap | `/sitemap.xml` | Homepage, resume, six flagship routes and all 21 archive detail routes |
| Assets | `/opengraph-image`, `/icon.svg`, `/favicon.ico` | Rebranded social card and favicons |

---

## 7. Remaining verification items

- **NexlTech internship dates:** confirm exact start/end months from the appointment letter; then update `experienceEntries` in `src/data/portfolio.ts` and remove the `TODO(verify)` comment.
- **FD-MVNet authorship:** confirm whether this is collaborative work and how to credit the linked upstream author.
- **Future Education System license/team:** clarify team role and licence file if this is to be represented as open source.
- **Private repositories:** if any private flagship record is ever made public, replace the sanitized summaries with linkable evidence.
