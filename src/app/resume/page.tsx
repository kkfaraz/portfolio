import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  developerProfile,
  educationAndResearch,
  experienceEntries,
  projectCaseStudies,
  skillGroups,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Curriculum Vitae of Muhammad Faraz (Muhammad Faraz Liaqat Ali) — AI Engineer specializing in Agentic AI, LLMs, RAG, and Computer Vision.",
  alternates: {
    canonical: "/resume",
  },
};

const SECTION_LABEL =
  "font-mono text-[10px] uppercase tracking-[0.22em] text-accent print:text-blue-700";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-ink px-4 py-8 text-paper sm:px-6 sm:py-10 lg:px-8 print:bg-white print:p-0 print:text-slate-900">
      <div className="mx-auto max-w-4xl">
        {/* Top action bar */}
        <div className="mb-6 flex items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-paper"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to portfolio
          </Link>
          <PrintResumeButton />
        </div>

        {/* Printable resume sheet */}
        <article className="rounded-3xl border border-line bg-surface p-7 sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0">
          <header className="border-b border-line pb-6 print:border-slate-300">
            <p className={SECTION_LABEL}>Curriculum Vitae</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-paper sm:text-4xl print:text-slate-900">
              {developerProfile.shortName}{" "}
              <span className="block pt-1 font-serif text-xl font-normal italic text-muted sm:inline sm:pt-0 sm:text-2xl print:text-slate-600">
                ({developerProfile.fullName})
              </span>
            </h1>
            <p className="mt-2 font-mono text-xs text-accent sm:text-sm print:text-blue-700">
              {developerProfile.positioning}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted print:text-slate-700">
              {developerProfile.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-faint print:text-slate-600">
              <a
                href={`mailto:${developerProfile.contactEmail}`}
                className="transition-colors hover:text-paper"
              >
                {developerProfile.contactEmail}
              </a>
              <span>{developerProfile.github}</span>
              <span>{developerProfile.linkedin}</span>
              <span>{developerProfile.location}</span>
            </div>
          </header>

          {/* Professional experience */}
          <section className="mt-7">
            <h2 className={SECTION_LABEL}>Professional Experience</h2>
            <div className="mt-4 space-y-4">
              {experienceEntries.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-line/60 pb-4 last:border-0 last:pb-0 print:border-slate-200"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-paper print:text-slate-900">
                      {item.role} ·{" "}
                      <span className="font-normal text-accent print:text-slate-700">
                        {item.organization}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-faint print:text-slate-600">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-muted print:text-slate-700">
                    {item.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected engineering projects */}
          <section className="mt-7">
            <h2 className={SECTION_LABEL}>
              Selected AI &amp; Computer Vision Systems
            </h2>
            <div className="mt-4 space-y-3.5">
              {projectCaseStudies.slice(0, 5).map((project) => (
                <div
                  key={project.slug}
                  className="border-b border-line/60 pb-3.5 last:border-0 last:pb-0 print:border-slate-200"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-paper print:text-slate-900">
                      {project.title} —{" "}
                      <span className="font-normal text-muted print:text-slate-700">
                        {project.subtitle}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-faint print:text-slate-600">
                      {project.implementationStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted print:text-slate-700">
                    {project.solutionSummary}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-faint print:text-slate-600">
                    Stack: {project.techStack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & research */}
          <section className="mt-7">
            <h2 className={SECTION_LABEL}>Education &amp; Research</h2>
            <div className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-paper print:text-slate-900">
                  {educationAndResearch.degree} ·{" "}
                  <span className="font-normal text-muted print:text-slate-700">
                    {educationAndResearch.institution}
                  </span>
                </h3>
                <span className="font-mono text-[11px] text-faint print:text-slate-600">
                  {educationAndResearch.period} · CGPA {educationAndResearch.cgpa}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted print:text-slate-700">
                <strong className="text-paper print:text-slate-900">
                  FYP ({educationAndResearch.fypDistinction}):
                </strong>{" "}
                {educationAndResearch.fypTitle}
              </p>
            </div>
          </section>

          {/* Technical skills */}
          <section className="mt-7">
            <h2 className={SECTION_LABEL}>Technical Expertise</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="text-[13px] font-semibold text-paper print:text-slate-900">
                    {group.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-muted print:text-slate-700">
                    {group.skills.map((skill) => skill.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
