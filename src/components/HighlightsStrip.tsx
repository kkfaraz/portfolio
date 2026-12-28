"use client";

import { motion } from "framer-motion";
import { engineeringHighlights } from "@/data/portfolio";
import { EASE_OUT } from "./motion/Reveal";

const tickerItems = [
  "Agentic AI",
  "LangGraph",
  "LLM Orchestration",
  "RAG & Hybrid Retrieval",
  "Model Context Protocol",
  "Computer Vision",
  "Open-Vocabulary Detection",
  "FastAPI",
  "PostgreSQL RLS",
  "Human-in-the-Loop",
];

export function HighlightsStrip() {
  return (
    <section
      aria-label="Verified engineering highlights"
      className="relative border-y border-line bg-ink-soft"
    >
      {/* Capability ticker */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-line/70 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="anim-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {tickerItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-7 pr-7 font-mono text-[10px] uppercase tracking-[0.28em] text-faint"
                >
                  {item}
                  <span className="text-accent/80">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Evidence band */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-1 gap-px bg-line/60 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringHighlights.map((item, index) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                ease: EASE_OUT,
                delay: index * 0.07,
              }}
              className="group relative bg-ink-soft px-2 py-8 sm:px-6 lg:px-7 lg:py-10"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-700 ease-out group-hover:w-full"
              />
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                {item.code}
              </dt>
              <dd className="mt-5 text-[clamp(1.9rem,2.7vw,2.6rem)] font-semibold leading-none tracking-[-0.035em] text-paper">
                {item.value}
              </dd>
              <dd className="mt-2.5 text-sm font-medium text-accent">
                {item.label}
              </dd>
              <dd className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
                {item.evidence}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
