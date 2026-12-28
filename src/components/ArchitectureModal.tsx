"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Layers, Cpu, Target } from "lucide-react";
import type { FeaturedSystem } from "@/data/portfolio";

interface ArchitectureModalProps {
  system: FeaturedSystem | null;
  onClose: () => void;
}

export function ArchitectureModal({ system, onClose }: ArchitectureModalProps) {
  useEffect(() => {
    if (!system) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [system, onClose]);

  return (
    <AnimatePresence>
      {system && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-system-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0F19]/85 backdrop-blur-md"
          />

          {/* Drawer / Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-indigo-500/40 bg-[#111827] p-6 shadow-[0_0_70px_rgba(99,102,241,0.22)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1F2937] pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 font-mono text-xs text-indigo-300">
                    {system.code}
                  </span>
                  <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs text-cyan-300">
                    {system.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {system.status}
                  </span>
                </div>
                <h3
                  id="modal-system-title"
                  className="text-2xl font-bold tracking-tight text-white"
                >
                  {system.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{system.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1F2937] bg-[#0B0F19] text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-white"
                aria-label="Close architecture breakdown"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: Problem -> Architecture -> Tech Stack -> Impact */}
            <div className="mt-6 space-y-6">
              {/* 1. Problem */}
              <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-4 sm:p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rose-300">
                  <Target className="h-4 w-4" />
                  01 // Problem Statement
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {system.problem}
                </p>
              </div>

              {/* 2. Architecture & Pipeline Flow */}
              <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-4 sm:p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                  <Layers className="h-4 w-4" />
                  02 // System Architecture Flow
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-300">
                  {system.architectureSummary}
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {system.pipeline.map((stage, index) => (
                    <div
                      key={stage.label}
                      className="relative rounded-lg border border-[#1F2937] bg-[#111827] p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-indigo-300">
                          {stage.label}
                        </span>
                        {index < system.pipeline.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 text-cyan-500/70" />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Tech Stack */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-300">
                  <Cpu className="h-4 w-4" />
                  03 // Production Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {system.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4. Impact */}
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 sm:p-5">
                <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  04 // Engineering Impact
                </div>
                <ul className="space-y-2">
                  {system.impact.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
