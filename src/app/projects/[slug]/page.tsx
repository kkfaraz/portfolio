import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";
import { projectCaseStudies, type ProjectCaseStudy } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { ProjectArt, projectAccent } from "@/components/ProjectArt";
import { GitHubIcon } from "@/components/SocialIcons";
import { Reveal } from "@/components/motion/Reveal";

const SECTIONS = [
  { id: "overview", num: "01", title: "Overview" },
  { id: "problem", num: "02", title: "Problem & Motivation" },
  { id: "context", num: "03", title: "Business / Research Context" },
  { id: "solution", num: "04", title: "Proposed Solution" },
  { id: "architecture", num: "05", title: "System Architecture" },
  { id: "data-flow", num: "06", title: "Data Flow" },
  { id: "orchestration", num: "07", title: "Model & Orchestration" },
  { id: "infrastructure", num: "08", title: "Backend & Infrastructure" },
  { id: "challenges", num: "09", title: "Technical Challenges" },
  { id: "evaluation", num: "10", title: "Evaluation & Testing" },
  { id: "results", num: "11", title: "Results & Limitations" },
  { id: "future", num: "12", title: "Future Improvements" },
] as const;

export function generateStaticParams() {
  return projectCaseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectCaseStudies.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} — ${project.primaryCategory} Case Study`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Faraz Khokhar`,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Faraz Khokhar`,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projectCaseStudies.findIndex(
    (project) => project.slug === slug
  );
  if (projectIndex === -1) notFound();

  const project = projectCaseStudies[projectIndex];
  const nextProject =
    projectCaseStudies[(projectIndex + 1) % projectCaseStudies.length];
  const accent = projectAccent(project.slug);
  const nextAccent = projectAccent(nextProject.slug);

  return (
    <div id="top" className="relative min-h-screen bg-ink text-paper">
      <Navbar />

      <main id="main-content">
        <CaseStudyHeader project={project} accent={accent} />
        <CaseStudyBody project={project} accent={accent} />
        <NextProjectLink project={nextProject} accent={nextAccent} />
      </main>

      <ContactFooter />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function CaseStudyHeader({
  project,
  accent,
}: {
  project: ProjectCaseStudy;
  accent: string;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line pb-14 pt-28 sm:pb-20 sm:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-editorial-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 62% 55% at 82% 0%, ${accent}26, transparent 66%)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-line-strong hover:text-paper"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            All work
          </Link>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-paper transition-colors hover:border-accent/60"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              {project.repoLabel}
              <ExternalLink className="h-3 w-3 text-faint" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {project.repoLabel}
            </span>
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2.5 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span style={{ color: accent }}>{project.code}</span>
          <span className="text-faint" aria-hidden="true">
            /
          </span>
          <span className="text-muted">{project.categories.join(" · ")}</span>
          <span className="rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 tracking-[0.12em] text-muted">
            {project.implementationStatus}
          </span>
        </div>

        <h1 className="mt-5 max-w-5xl text-[clamp(2.5rem,6.4vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-paper">
          {project.title}
        </h1>
        <p
          className="mt-4 max-w-3xl font-serif text-[clamp(1.35rem,2.4vw,2rem)] italic leading-snug"
          style={{ color: accent }}
        >
          {project.subtitle}
        </p>
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        {/* Verified metrics */}
        <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line/60 sm:grid-cols-3">
          {project.verifiedMetrics.map((metric) => (
            <div key={metric.label} className="bg-ink-soft p-5 sm:p-6">
              <dd className="text-[clamp(1.45rem,2.3vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-paper">
                {metric.value}
              </dd>
              <dt
                className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em]"
                style={{ color: accent }}
              >
                {metric.label}
              </dt>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {metric.context}
              </p>
            </div>
          ))}
        </dl>

        {/* Tech stack */}
        <ul
          aria-label="Technology stack"
          className="mt-6 flex flex-wrap gap-1.5"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Body                                                                */
/* ------------------------------------------------------------------ */

function CaseStudyBody({
  project,
  accent,
}: {
  project: ProjectCaseStudy;
  accent: string;
}) {
  const study = project.caseStudy;

  return (
    <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-20">
      {/* Sticky contents */}
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Contents
          </p>
          <nav aria-label="Case study sections" className="mt-4 border-l border-line">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="-ml-px flex items-baseline gap-3 border-l-2 border-transparent py-1.5 pl-4 text-[13px] leading-snug text-muted transition-colors hover:border-accent hover:text-paper"
              >
                <span className="font-mono text-[10px] text-faint">
                  {section.num}
                </span>
                {section.title}
              </a>
            ))}
          </nav>

          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-line xl:block">
            <ProjectArt
              slug={project.slug}
              className="aspect-[4/3] w-full"
            />
          </div>
          <p className="mt-3 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-faint xl:block">
            {project.code} — {project.primaryCategory}
          </p>
        </div>
      </aside>

      {/* Sections */}
      <article className="space-y-10 lg:col-span-9">
        <CaseSection id="overview" num="01" title="Overview" accent={accent}>
          <p>{study.overview}</p>
          <div className="mt-5 rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              My contribution
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-paper/85">
              {project.personalContribution}
            </p>
          </div>
        </CaseSection>

        <CaseSection id="problem" num="02" title="Problem & Motivation" accent={accent}>
          <p>{study.problemAndMotivation}</p>
        </CaseSection>

        <CaseSection
          id="context"
          num="03"
          title="Business / Research Context"
          accent={accent}
        >
          <p>{study.businessOrResearchContext}</p>
        </CaseSection>

        <CaseSection id="solution" num="04" title="Proposed Solution" accent={accent}>
          <p>{study.proposedSolution}</p>
        </CaseSection>

        <CaseSection
          id="architecture"
          num="05"
          title="System Architecture"
          accent={accent}
        >
          <p>{study.systemArchitecture}</p>
          <div className="mt-6 rounded-3xl border border-line bg-ink-soft p-5 sm:p-7">
            <ArchitectureFlow
              stages={project.pipeline}
              accent={accent}
              autoPlay={false}
            />
          </div>
        </CaseSection>

        <CaseSection id="data-flow" num="06" title="Data Flow" accent={accent}>
          <ol className="mt-1 border-t border-line">
            {study.dataFlow.map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line/70 py-4 sm:grid-cols-[3rem_1fr] sm:gap-5"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-2xl italic leading-none sm:text-[1.75rem]"
                  style={{ color: accent }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-relaxed text-paper/85">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection
          id="orchestration"
          num="07"
          title="Model & Orchestration Design"
          accent={accent}
        >
          <p>{study.modelAndOrchestrationDesign}</p>
        </CaseSection>

        <CaseSection
          id="infrastructure"
          num="08"
          title="Backend & Infrastructure"
          accent={accent}
        >
          <p>{study.backendAndInfrastructure}</p>
        </CaseSection>

        <CaseSection
          id="challenges"
          num="09"
          title="Technical Challenges"
          accent={accent}
        >
          <BulletList items={study.technicalChallenges} accent={accent} />
        </CaseSection>

        <CaseSection
          id="evaluation"
          num="10"
          title="Evaluation & Testing"
          accent={accent}
        >
          <BulletList items={study.evaluationAndTesting} accent={accent} />
        </CaseSection>

        <CaseSection
          id="results"
          num="11"
          title="Results & Limitations"
          accent={accent}
        >
          <BulletList items={study.resultsAndLimitations} accent={accent} />
        </CaseSection>

        <CaseSection
          id="future"
          num="12"
          title="Future Improvements"
          accent={accent}
        >
          <BulletList items={study.futureImprovements} accent={accent} />
        </CaseSection>
      </article>
    </div>
  );
}

function CaseSection({
  id,
  num,
  title,
  accent,
  children,
}: {
  id: string;
  num: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="scroll-mt-28 border-b border-line pb-10"
      >
        <div className="flex items-baseline gap-4">
          <span
            className="font-mono text-[11px] tracking-[0.2em]"
            style={{ color: accent }}
            aria-hidden="true"
          >
            {num}
          </span>
          <h2
            id={`${id}-title`}
            className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.03em] text-paper"
          >
            {title}
          </h2>
        </div>
        <div className="mt-5 text-[15px] leading-[1.8] text-muted sm:text-base">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

function BulletList({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="mt-[0.68em] h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="text-[15px] leading-relaxed text-paper/85 sm:text-base">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Next project                                                        */
/* ------------------------------------------------------------------ */

function NextProjectLink({
  project,
  accent,
}: {
  project: ProjectCaseStudy;
  accent: string;
}) {
  return (
    <section
      aria-label="Next case study"
      className="relative border-t border-line bg-ink-soft"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <Link href={`/projects/${project.slug}`} className="group block">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Next case study — {project.code}
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-paper transition-colors duration-300 group-hover:text-accent">
                {project.title}
              </h2>
              <p
                className="mt-2 max-w-2xl font-serif text-xl italic leading-snug"
                style={{ color: accent }}
              >
                {project.subtitle}
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-strong text-paper transition-all duration-500 group-hover:border-transparent group-hover:bg-paper group-hover:text-ink">
              <ArrowRight
                className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
