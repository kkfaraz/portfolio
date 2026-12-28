"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Target,
  Cpu,
  AlertTriangle,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface ArchitectureModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ArchitectureModal({
  project,
  onClose,
}: ArchitectureModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-zinc-700 bg-[#111114] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-xs text-blue-400">
                    {project.code}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {project.implementationStatus}
                  </span>
                  <span className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    {project.repoLabel}
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="text-2xl font-semibold tracking-tight text-zinc-50"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                aria-label="Close architecture preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* Problem & Contribution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <Target className="h-3.5 w-3.5 text-blue-400" />
                    Problem
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <Cpu className="h-3.5 w-3.5 text-blue-400" />
                    My Contribution
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {project.personalContribution}
                  </p>
                </div>
              </div>

              {/* Pipeline */}
              <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <Layers className="h-3.5 w-3.5 text-blue-400" />
                  Architecture Stages
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.pipeline.map((stage, index) => (
                    <div
                      key={stage.id}
                      className="rounded-lg border border-zinc-800 bg-[#111114] p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-blue-400">
                          {stage.label}
                        </span>
                        {index < project.pipeline.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium text-zinc-200">
                        {stage.component}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Challenges */}
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                  Engineering Challenges
                </div>
                <ul className="space-y-1.5">
                  {project.engineeringChallenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500"
                >
                  Open Full Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
