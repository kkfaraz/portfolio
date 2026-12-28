"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, ShieldCheck } from "lucide-react";
import { timelineItems, type TimelineItem } from "@/data/portfolio";

const typeConfig: Record<
  TimelineItem["type"],
  { icon: typeof Briefcase; badgeClass: string; dotClass: string }
> = {
  Experience: {
    icon: Briefcase,
    badgeClass: "border-indigo-500/35 bg-indigo-500/10 text-indigo-300",
    dotClass: "bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.8)]",
  },
  Education: {
    icon: GraduationCap,
    badgeClass: "border-cyan-500/35 bg-cyan-500/10 text-cyan-300",
    dotClass: "bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]",
  },
  Certification: {
    icon: ShieldCheck,
    badgeClass: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
    dotClass: "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]",
  },
};

export function ExperienceTimeline() {
  return (
    <section
      id="credentials"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          03 // Experience, Research &amp; Credentials
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Engineering Trajectory
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Production AI systems development, academic foundations in Data
          Science, and verified AI &amp; cybersecurity credentials.
        </p>
      </div>

      <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-cyan-500/40 before:to-transparent sm:before:left-6">
        {timelineItems.map((item, idx) => {
          const cfg = typeConfig[item.type];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className={`absolute top-7 left-[11px] h-2.5 w-2.5 rounded-full sm:left-[19px] ${cfg.dotClass}`}
              />

              <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/80 p-6 backdrop-blur-md transition-colors hover:border-indigo-500/45">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs ${cfg.badgeClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {item.locationOrContext}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">
                  {item.roleOrTitle}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-cyan-300/90">
                  {item.organization}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#1F2937] bg-[#0B0F19] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
