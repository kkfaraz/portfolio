"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, ArrowUpRight } from "lucide-react";
import { educationAndResearch } from "@/data/portfolio";

export function EducationResearchSection() {
  return (
    <section
      id="research"
      className="border-t border-zinc-800/80 bg-[#0D0D10] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-zinc-800 pb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            04 // Research &amp; Education
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Academic Foundation &amp; Computer Vision Research
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Degree & FYP */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border border-zinc-800 bg-[#111114] p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-xs text-blue-400">
                <GraduationCap className="h-3.5 w-3.5" />
                {educationAndResearch.period}
              </span>
              <span className="font-mono text-xs font-semibold text-emerald-400">
                CGPA: {educationAndResearch.cgpa}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-semibold text-zinc-50">
              {educationAndResearch.degree}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              {educationAndResearch.institution} · {educationAndResearch.location}
            </p>

            {/* FYP Highlight Box */}
            <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <Award className="h-3.5 w-3.5" />
                  {educationAndResearch.fypDistinction}
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-zinc-100">
                {educationAndResearch.fypTitle}
              </p>
              <p className="mt-1 font-mono text-[11px] text-zinc-500">
                {educationAndResearch.fypSupervisor}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {educationAndResearch.fypSummary}
              </p>
              <div className="mt-3">
                <Link
                  href="/projects/open-vocabulary-object-detection"
                  className="inline-flex items-center gap-1 font-mono text-xs text-blue-400 hover:text-blue-300"
                >
                  Read FYP Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Coursework */}
            <div className="mt-5">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Core Coursework
              </p>
              <div className="flex flex-wrap gap-1.5">
                {educationAndResearch.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Ongoing Manuscripts & Verification Note */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 lg:col-span-5"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <BookOpen className="h-4 w-4 text-blue-400" />
                Research Manuscripts (In Progress)
              </div>

              <div className="space-y-4">
                {educationAndResearch.researchPapers.map((paper) => (
                  <div
                    key={paper.title}
                    className="rounded-lg border border-zinc-800/80 bg-zinc-950 p-4"
                  >
                    <span className="inline-block rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                      {paper.status}
                    </span>
                    <h4 className="mt-2 text-sm font-medium leading-snug text-zinc-100">
                      {paper.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {paper.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 border-t border-zinc-800 pt-4 text-xs leading-relaxed text-zinc-500">
              {educationAndResearch.additionalVerificationNote}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
