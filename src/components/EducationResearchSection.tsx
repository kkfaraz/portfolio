"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BookOpen, GraduationCap } from "lucide-react";
import { educationAndResearch } from "@/data/portfolio";
import { EASE_OUT, Reveal } from "./motion/Reveal";

export function EducationResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative scroll-mt-20 border-t border-line bg-ink-soft py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_10%_20%,rgba(167,139,250,0.07),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
                07 — Education &amp; Research
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="research-heading"
                className="mt-6 text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-paper"
              >
                Academic foundation,
                <br />
                <em className="font-serif font-normal italic tracking-[-0.015em] text-gradient-violet">
                  applied outcomes.
                </em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-1.5">
            <p className="max-w-md text-[15px] leading-relaxed text-muted lg:ml-auto">
              A BS in Data Science from GIFT University, a first-place Final Year
              Project among 70 groups, and two manuscripts in progress built on
              the same open-vocabulary detection research.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Degree + FYP */}
          <Reveal className="lg:col-span-7">
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface">
              <div className="border-b border-line p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {educationAndResearch.period}
                  </span>
                  <div className="text-right">
                    <p className="font-serif text-4xl italic leading-none text-paper">
                      {educationAndResearch.cgpa}
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                      CGPA
                    </p>
                  </div>
                </div>
                <h3 className="mt-6 max-w-lg text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-[-0.03em] text-paper">
                  {educationAndResearch.degree}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {educationAndResearch.institution} ·{" "}
                  {educationAndResearch.location}
                </p>
              </div>

              {/* FYP */}
              <div className="flex flex-1 flex-col p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {educationAndResearch.fypDistinction}
                  </span>
                </div>

                <p className="mt-5 max-w-2xl text-lg font-medium leading-snug tracking-[-0.01em] text-paper">
                  {educationAndResearch.fypTitle}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  {educationAndResearch.fypSupervisor}
                </p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                  {educationAndResearch.fypSummary}
                </p>

                <div className="mt-5">
                  <Link
                    href="/projects/open-vocabulary-object-detection"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-paper transition-colors hover:text-accent"
                  >
                    Read the FYP case study
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="mt-auto pt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    Core coursework
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {educationAndResearch.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-muted"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Manuscripts */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-9">
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                <BookOpen className="h-4 w-4 text-accent-2" aria-hidden="true" />
                Research manuscripts
              </div>

              <div className="mt-6 space-y-3">
                {educationAndResearch.researchPapers.map((paper, index) => (
                  <motion.article
                    key={paper.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      duration: 0.7,
                      ease: EASE_OUT,
                      delay: 0.1 + index * 0.08,
                    }}
                    className="rounded-2xl border border-line bg-white/[0.02] p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-2">
                        Manuscript 0{index + 1}
                      </span>
                      <span className="rounded-full border border-line-strong bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                        {paper.status}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[15px] font-medium leading-snug text-paper">
                      {paper.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {paper.summary}
                    </p>
                    <Link
                      href={`/archive/${
                        index === 0
                          ? "training-free-nod-manuscript"
                          : "training-free-ovd-survey"
                      }`}
                      className="group mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-paper"
                    >
                      Open manuscript record
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.article>
                ))}
              </div>

              <p className="mt-auto border-t border-line pt-5 text-xs leading-relaxed text-faint">
                {educationAndResearch.additionalVerificationNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
