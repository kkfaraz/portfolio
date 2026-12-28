"use client";

import { motion } from "framer-motion";
import { engineeringMetrics } from "@/data/portfolio";

export function MetricsBar() {
  return (
    <section
      aria-label="Core Engineering Metrics"
      className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 divide-y divide-[#1F2937] overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827]/85 backdrop-blur-md sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
      >
        {engineeringMetrics.map((metric, idx) => (
          <div
            key={metric.label}
            className="group relative flex flex-col justify-between p-6 transition-colors hover:bg-indigo-500/[0.04]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                0{idx + 1}
                {" // "}METRIC
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/60 transition-colors group-hover:bg-cyan-400" />
            </div>
            <div className="mt-3">
              <div className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                  {metric.value}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-200">
                {metric.label}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400">
                {metric.sublabel}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
