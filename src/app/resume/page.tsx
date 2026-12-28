import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  developerProfile,
  featuredSystems,
  technicalArsenal,
  timelineItems,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] px-4 py-10 text-slate-100 sm:px-6 lg:px-8 print:bg-white print:p-0 print:text-slate-900">
      <div className="mx-auto max-w-4xl">
        {/* Top Action Bar */}
        <div className="mb-6 flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <PrintResumeButton />
        </div>

        {/* Resume Document Sheet */}
        <article className="rounded-2xl border border-[#1F2937] bg-[#111827]/90 p-8 sm:p-10 print:border-0 print:bg-white print:p-0">
          <header className="border-b border-[#1F2937] pb-6 print:border-slate-300">
            <h1 className="text-3xl font-bold tracking-tight text-white print:text-slate-900">
              {developerProfile.shortName}{" "}
              <span className="text-lg font-normal text-slate-400 print:text-slate-600">
                ({developerProfile.fullName})
              </span>
            </h1>
            <p className="mt-1 font-mono text-sm text-cyan-400 print:text-indigo-700">
              {developerProfile.title}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 print:text-slate-700">
              {developerProfile.valueProposition}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-slate-400 print:text-slate-600">
              <span>{developerProfile.contactEmail}</span>
              <span>GitHub: {developerProfile.github}</span>
              <span>LinkedIn: {developerProfile.linkedin}</span>
            </div>
          </header>

          {/* Featured Systems */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-indigo-300 print:text-indigo-700">
              Selected Systems &amp; Architecture
            </h2>
            <div className="mt-3 space-y-4">
              {featuredSystems.map((sys) => (
                <div
                  key={sys.id}
                  className="border-b border-[#1F2937]/60 pb-3 last:border-0 print:border-slate-200"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-white print:text-slate-900">
                      {sys.title} —{" "}
                      <span className="font-normal text-slate-300 print:text-slate-700">
                        {sys.subtitle}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-cyan-400 print:text-indigo-700">
                      {sys.metricsBadge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                    {sys.architectureSummary}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400 print:text-slate-600">
                    Stack: {sys.techStack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience & Credentials */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-indigo-300 print:text-indigo-700">
              Experience, Education &amp; Credentials
            </h2>
            <div className="mt-3 space-y-4">
              {timelineItems.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-white print:text-slate-900">
                      {item.roleOrTitle} ·{" "}
                      <span className="font-normal text-cyan-300 print:text-slate-700">
                        {item.organization}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-300 print:text-slate-700">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Arsenal */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-indigo-300 print:text-indigo-700">
              Technical Skills
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {technicalArsenal.map((cat) => (
                <div key={cat.id}>
                  <h3 className="text-xs font-semibold text-white print:text-slate-900">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400 print:text-slate-700">
                    {cat.skills.join(", ")}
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
