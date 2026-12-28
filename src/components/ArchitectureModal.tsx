"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Layers,
  Target,
  Cpu,
  AlertTriangle,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { ProjectArt, projectAccent } from "./ProjectArt";
import { EASE_OUT } from "./motion/Reveal";

interface ArchitectureModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus?.();
    };
  }, [project, onClose]);

  const accent = project ? projectAccent(project.slug) : "#6d8bff";

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="relative z-10 flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-line-strong bg-ink-soft shadow-2xl"
          >
            {/* Banner */}
            <div className="relative h-32 shrink-0 overflow-hidden border-b border-line sm:h-40">
              <ProjectArt slug={project.slug} className="h-full w-full" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-ink/70 text-paper backdrop-blur-md transition-colors hover:border-accent/70 hover:text-accent"
                aria-label="Close architecture preview"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span style={{ color: accent }}>{project.code}</span>
                <span className="text-faint">·</span>
                <span className="text-muted">{project.primaryCategory}</span>
                <span className="rounded-full border border-line-strong bg-ink/70 px-2.5 py-1 tracking-normal text-muted backdrop-blur-md">
                  {project.implementationStatus}
                </span>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto p-5 sm:p-7">
              <h3
                id="modal-project-title"
                className="text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl"
              >
                {project.title}
              </h3>
              <p
                className="mt-1.5 font-serif text-lg italic leading-snug sm:text-xl"
                style={{ color: accent }}
              >
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white/[0.02] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    <Target className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
                    Problem
                  </div>
                  <p className="text-[13px] leading-relaxed text-paper/85">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-white/[0.02] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    <Cpu className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
                    My contribution
                  </div>
                  <p className="text-[13px] leading-relaxed text-paper/85">
                    {project.personalContribution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  <Layers className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
                  Architecture stages
                </div>
                <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.pipeline.map((stage, index) => (
                    <li
                      key={stage.id}
                      className="rounded-xl border border-line bg-white/[0.02] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] uppercase tracking-[0.16em]"
                          style={{ color: accent }}
                        >
                          {stage.label}
                        </span>
                        <span className="font-mono text-[10px] text-faint">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] font-medium text-paper">
                        {stage.component}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {stage.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6">
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-300/80" aria-hidden="true" />
                  Engineering challenges
                </div>
                <ul className="space-y-2">
                  {project.engineeringChallenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-ink px-5 py-4 sm:px-7">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 5 ? (
                  <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-faint">
                    +{project.techStack.length - 5}
                  </span>
                ) : null}
              </div>
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-accent"
              >
                Open full case study
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
