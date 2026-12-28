"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experienceEntries } from "@/data/portfolio";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-800/80 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 border-b border-zinc-800 pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
          03 // Professional Experience
        </span>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Engineering Timeline
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Chronological engineering and research history verified against CV
          records and active repositories.
        </p>
      </div>

      <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-px before:bg-zinc-800 sm:before:left-5">
        {experienceEntries.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="relative pl-10 sm:pl-14"
          >
            <span
              aria-hidden="true"
              className={`absolute top-6 left-[9px] h-2.5 w-2.5 rounded-full border-2 border-[#09090B] sm:left-[15px] ${
                idx === 0 ? "bg-blue-500" : "bg-zinc-500"
              }`}
            />

            <article className="rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-xs text-blue-400">
                    <Briefcase className="h-3 w-3" />
                    {item.employmentType}
                  </span>
                  <span className="font-mono text-xs text-zinc-300">
                    {item.period}
                  </span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {item.location}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold text-zinc-50">
                {item.role}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-blue-400">
                {item.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
                {item.contributions.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
