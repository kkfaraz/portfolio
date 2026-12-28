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
    "Curriculum Vitae of Faraz Khokhar (Muhammad Faraz Liaqat Ali) — AI Engineer specializing in Agentic AI, LLMs, RAG, and Computer Vision.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#09090B] px-4 py-10 text-zinc-100 sm:px-6 lg:px-8 print:bg-white print:p-0 print:text-slate-900">
      <div className="mx-auto max-w-4xl">
        {/* Top Action Bar */}
        <div className="mb-6 flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <PrintResumeButton />
        </div>

        {/* Printable Resume Sheet */}
        <article className="rounded-xl border border-zinc-800 bg-[#111114] p-8 sm:p-10 print:border-0 print:bg-white print:p-0">
          <header className="border-b border-zinc-800 pb-6 print:border-slate-300">
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 print:text-slate-900">
              {developerProfile.shortName}{" "}
              <span className="text-lg font-normal text-zinc-400 print:text-slate-600">
                ({developerProfile.fullName})
              </span>
            </h1>
            <p className="mt-1 font-mono text-sm text-blue-400 print:text-blue-700">
              {developerProfile.positioning}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 print:text-slate-700">
              {developerProfile.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-zinc-400 print:text-slate-600">
              <span>{developerProfile.contactEmail}</span>
              <span>{developerProfile.github}</span>
              <span>{developerProfile.linkedin}</span>
              <span>{developerProfile.location}</span>
            </div>
          </header>

          {/* Professional Experience */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-blue-400 print:text-blue-700">
              Professional Experience
            </h2>
            <div className="mt-3 space-y-4">
              {experienceEntries.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-zinc-800/60 pb-3 last:border-0 print:border-slate-200"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-zinc-50 print:text-slate-900">
                      {item.role} ·{" "}
                      <span className="font-normal text-blue-400 print:text-slate-700">
                        {item.organization}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-zinc-400 print:text-slate-600">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-zinc-300 print:text-slate-700">
                    {item.contributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Engineering Projects */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-blue-400 print:text-blue-700">
              Selected AI &amp; Computer Vision Systems
            </h2>
            <div className="mt-3 space-y-3.5">
              {projectCaseStudies.slice(0, 5).map((project) => (
                <div
                  key={project.slug}
                  className="border-b border-zinc-800/60 pb-3 last:border-0 print:border-slate-200"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-zinc-50 print:text-slate-900">
                      {project.title} —{" "}
                      <span className="font-normal text-zinc-300 print:text-slate-700">
                        {project.subtitle}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-400 print:text-slate-600">
                      {project.implementationStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300 print:text-slate-700">
                    {project.solutionSummary}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-400 print:text-slate-600">
                    Stack: {project.techStack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Research */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-blue-400 print:text-blue-700">
              Education &amp; Research
            </h2>
            <div className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-zinc-50 print:text-slate-900">
                  {educationAndResearch.degree} ·{" "}
                  <span className="font-normal text-zinc-300 print:text-slate-700">
                    {educationAndResearch.institution}
                  </span>
                </h3>
                <span className="font-mono text-xs text-zinc-400 print:text-slate-600">
                  {educationAndResearch.period} · CGPA {educationAndResearch.cgpa}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 print:text-slate-700">
                <strong>FYP ({educationAndResearch.fypDistinction}):</strong>{" "}
                {educationAndResearch.fypTitle}
              </p>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-blue-400 print:text-blue-700">
              Technical Expertise
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="text-xs font-semibold text-zinc-100 print:text-slate-900">
                    {group.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-400 print:text-slate-700">
                    {group.skills.map((s) => s.name).join(", ")}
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
