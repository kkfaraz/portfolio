import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Lock,
} from "lucide-react";
import { projectCaseStudies } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { CaseStudyArchitectureDiagram } from "@/components/CaseStudyArchitectureDiagram";
import { GitHubIcon } from "@/components/SocialIcons";

export function generateStaticParams() {
  return projectCaseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectCaseStudies.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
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
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projectCaseStudies.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projectCaseStudies[projectIndex];
  const nextProject =
    projectCaseStudies[(projectIndex + 1) % projectCaseStudies.length];

  return (
    <div id="top" className="min-h-screen bg-[#09090B] text-zinc-50">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 font-mono text-xs text-zinc-100 transition-colors hover:border-blue-500/50"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                {project.repoLabel}
                <ExternalLink className="h-3 w-3 text-zinc-400" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111114] px-3.5 py-2 font-mono text-xs text-zinc-400">
                <Lock className="h-3.5 w-3.5" />
                {project.repoLabel}
              </span>
            )}
          </div>
        </div>

        {/* Case Study Header */}
        <header className="border-b border-zinc-800 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="text-blue-400">{project.code}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">{project.categories.join(" / ")}</span>
            <span className="rounded border border-zinc-800 bg-[#111114] px-2.5 py-0.5 text-[11px] text-zinc-300">
              {project.implementationStatus}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-zinc-300">{project.subtitle}</p>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {project.summary}
          </p>

          {/* Verified Metrics Row */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.verifiedMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-zinc-800 bg-[#111114] p-4"
              >
                <div className="font-mono text-xl font-semibold text-zinc-50">
                  {metric.value}
                </div>
                <p className="mt-1 text-xs font-medium text-blue-400">
                  {metric.label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-zinc-800 bg-[#111114] px-2.5 py-1 font-mono text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* 12-Part Case Study Sections */}
        <div className="mt-10 space-y-10">
          <SectionBlock number="01" title="Overview">
            <p>{project.caseStudy.overview}</p>
            <p className="mt-3 rounded-lg border border-zinc-800 bg-[#111114] p-4 text-xs text-zinc-300">
              <strong className="font-mono uppercase tracking-wider text-blue-400">
                My Contribution:{" "}
              </strong>
              {project.personalContribution}
            </p>
          </SectionBlock>

          <SectionBlock number="02" title="Problem & Motivation">
            <p>{project.caseStudy.problemAndMotivation}</p>
          </SectionBlock>

          <SectionBlock number="03" title="Business / Research Context">
            <p>{project.caseStudy.businessOrResearchContext}</p>
          </SectionBlock>

          <SectionBlock number="04" title="Proposed Solution">
            <p>{project.caseStudy.proposedSolution}</p>
          </SectionBlock>

          <SectionBlock number="05" title="System Architecture">
            <p className="mb-4">{project.caseStudy.systemArchitecture}</p>
            <CaseStudyArchitectureDiagram stages={project.pipeline} />
          </SectionBlock>

          <SectionBlock number="06" title="Data Flow">
            <ol className="space-y-2.5">
              {project.caseStudy.dataFlow.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-lg border border-zinc-800/80 bg-[#111114] px-4 py-3 text-sm text-zinc-300"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-blue-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </SectionBlock>

          <SectionBlock number="07" title="Model & Orchestration Design">
            <p>{project.caseStudy.modelAndOrchestrationDesign}</p>
          </SectionBlock>

          <SectionBlock number="08" title="Backend & Infrastructure">
            <p>{project.caseStudy.backendAndInfrastructure}</p>
          </SectionBlock>

          <SectionBlock number="09" title="Technical Challenges">
            <BulletList items={project.caseStudy.technicalChallenges} />
          </SectionBlock>

          <SectionBlock number="10" title="Evaluation & Testing">
            <BulletList items={project.caseStudy.evaluationAndTesting} />
          </SectionBlock>

          <SectionBlock number="11" title="Results & Limitations">
            <BulletList items={project.caseStudy.resultsAndLimitations} />
          </SectionBlock>

          <SectionBlock number="12" title="Future Improvements">
            <BulletList items={project.caseStudy.futureImprovements} />
          </SectionBlock>
        </div>

        {/* Next Case Study Link */}
        <div className="mt-14 border-t border-zinc-800 pt-8">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Next Case Study · {nextProject.code}
              </span>
              <p className="mt-1 text-lg font-semibold text-zinc-100 group-hover:text-blue-400">
                {nextProject.title}
              </p>
              <p className="mt-0.5 text-sm text-zinc-400">
                {nextProject.subtitle}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-400" />
          </Link>
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}

function SectionBlock({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-zinc-800/70 pb-8 last:border-0">
      <h2 className="mb-3 flex items-baseline gap-2.5 text-xl font-semibold text-zinc-50">
        <span className="font-mono text-xs text-blue-400">{number}</span>
        <span>{title}</span>
      </h2>
      <div className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
