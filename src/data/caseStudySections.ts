/**
 * Canonical case-study section outline. Shared by the desktop table of
 * contents, the mobile sticky section navigation and scroll-spy tracking.
 */
export const CASE_STUDY_SECTIONS = [
  { id: "overview", num: "01", title: "Overview", short: "Overview" },
  {
    id: "problem",
    num: "02",
    title: "Problem & Motivation",
    short: "Problem",
  },
  {
    id: "context",
    num: "03",
    title: "Business / Research Context",
    short: "Context",
  },
  { id: "solution", num: "04", title: "Proposed Solution", short: "Solution" },
  {
    id: "architecture",
    num: "05",
    title: "System Architecture",
    short: "Architecture",
  },
  { id: "data-flow", num: "06", title: "Data Flow", short: "Data Flow" },
  {
    id: "orchestration",
    num: "07",
    title: "Model & Orchestration",
    short: "Models",
  },
  {
    id: "infrastructure",
    num: "08",
    title: "Backend & Infrastructure",
    short: "Backend",
  },
  {
    id: "challenges",
    num: "09",
    title: "Technical Challenges",
    short: "Challenges",
  },
  {
    id: "evaluation",
    num: "10",
    title: "Evaluation & Testing",
    short: "Evaluation",
  },
  {
    id: "results",
    num: "11",
    title: "Results & Limitations",
    short: "Results",
  },
  {
    id: "future",
    num: "12",
    title: "Future Improvements",
    short: "Next",
  },
] as const;

export type CaseStudySectionId = (typeof CASE_STUDY_SECTIONS)[number]["id"];

export const CASE_STUDY_SECTION_IDS: readonly string[] =
  CASE_STUDY_SECTIONS.map((section) => section.id);
