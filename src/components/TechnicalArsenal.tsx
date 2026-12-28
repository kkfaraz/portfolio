"use client";

import { motion } from "framer-motion";
import { Network, Eye, Server, CloudCog } from "lucide-react";
import { technicalArsenal } from "@/data/portfolio";

const categoryIcons: Record<string, typeof Network> = {
  "agentic-ai": Network,
  "computer-vision": Eye,
  "backend-apis": Server,
  "frontend-devops": CloudCog,
};

export function TechnicalArsenal() {
  return (
    <section
      id="arsenal"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          02 // Technical Arsenal
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Core Engineering Stack
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Specialized tooling across multi-agent orchestration, open-vocabulary
          computer vision, resilient API backends, and modern cloud deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {technicalArsenal.map((group, idx) => {
          const Icon = categoryIcons[group.id] ?? Network;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative rounded-2xl border border-[#1F2937] bg-[#111827]/80 p-6 backdrop-blur-md transition-all hover:border-cyan-500/45 hover:shadow-[0_0_32px_rgba(6,182,212,0.1)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                    {group.code}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {group.title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1F2937] bg-[#0B0F19] text-cyan-400 transition-colors group-hover:border-indigo-500/50 group-hover:text-indigo-300">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-indigo-500/50 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
