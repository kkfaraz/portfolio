"use client";

import { motion } from "framer-motion";
import { Network, Eye, Database, Wrench } from "lucide-react";
import { skillGroups, type ProficiencyTier } from "@/data/portfolio";

const groupIcons: Record<string, typeof Network> = {
  agentic: Network,
  vision: Eye,
  backend: Database,
  infra: Wrench,
};

const tierStyles: Record<ProficiencyTier, string> = {
  "Core Engineering": "border-blue-500/40 bg-blue-500/10 text-blue-300",
  "Applied in Systems": "border-zinc-700 bg-zinc-900 text-zinc-200",
  "Working Proficiency": "border-zinc-800 bg-zinc-950 text-zinc-400",
};

export function TechnicalArsenal() {
  return (
    <section
      id="expertise"
      className="border-t border-zinc-800/80 bg-[#0D0D10] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
              02 // Technical Expertise
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Skills Grounded in Delivered Systems
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Grouped by engineering domain and calibrated by actual repository
              usage rather than flat keyword lists.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <span className="rounded border border-blue-500/40 bg-blue-500/10 px-2.5 py-1 text-blue-300">
              Core Engineering
            </span>
            <span className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-zinc-200">
              Applied in Systems
            </span>
            <span className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-zinc-400">
              Working Proficiency
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id] ?? Network;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="rounded-xl border border-zinc-800 bg-[#111114] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                      {group.code}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-zinc-50">
                      {group.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-blue-400">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={skill.tier}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs ${tierStyles[skill.tier]}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
