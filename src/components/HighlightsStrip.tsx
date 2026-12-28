"use client";

import { motion } from "framer-motion";
import { engineeringHighlights } from "@/data/portfolio";

export function HighlightsStrip() {
  return (
    <section
      aria-label="Verified Engineering Highlights"
      className="border-b border-zinc-800/80 bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringHighlights.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {item.code}
              </span>
              <div className="mt-2.5 font-mono text-2xl font-semibold tracking-tight text-zinc-50">
                {item.value}
              </div>
              <p className="mt-1 text-sm font-medium text-blue-400">
                {item.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {item.evidence}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
