"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import type { ArchitectureStage } from "@/data/portfolio";
import { EASE_OUT } from "./motion/Reveal";

interface ArchitectureFlowProps {
  stages: ArchitectureStage[];
  accent?: string;
  /** Autoplay steps through the pipeline when in view (disabled for reduced motion). */
  autoPlay?: boolean;
  className?: string;
}

/**
 * Sequential architecture visualisation. Every node is a real stage from the
 * project's documented pipeline; nothing is invented for the animation.
 */
export function ArchitectureFlow({
  stages,
  accent = "#6d8bff",
  autoPlay = true,
  className = "",
}: ArchitectureFlowProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "-20% 0px -20% 0px" });

  useEffect(() => {
    if (reduced || !playing || !inView || stages.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % stages.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduced, playing, inView, stages.length]);

  if (stages.length === 0) return null;

  const safeActive = Math.min(active, stages.length - 1);
  const current = stages[safeActive];
  // Rendered for every multi-stage flow (CSS hides it under reduced motion)
  // so server and client markup always match during hydration.
  const canPlay = stages.length > 1;
  const progress = stages.length > 1 ? safeActive / (stages.length - 1) : 1;

  return (
    <div ref={containerRef} className={className}>
      {/* Header rail */}
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          Execution path
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
            Step {String(safeActive + 1).padStart(2, "0")} /{" "}
            {String(stages.length).padStart(2, "0")}
          </span>
          {canPlay ? (
            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              aria-label={
                playing
                  ? "Pause architecture walkthrough"
                  : "Play architecture walkthrough"
              }
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line-strong bg-white/[0.03] text-muted transition-colors hover:border-accent/60 hover:text-paper motion-reduce:hidden"
            >
              {playing ? (
                <Pause className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>
      </div>

      {/* Stage nodes */}
      <div className="relative mt-5">
        {/* Connector rail (desktop) */}
        <div
          aria-hidden="true"
          className="absolute left-[12.5%] right-[12.5%] top-[28px] hidden h-px bg-line lg:block"
        >
          <motion.div
            className="h-full origin-left"
            style={{ backgroundColor: accent }}
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          />
        </div>

        <div
          role="group"
          aria-label="Architecture stages"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stages.map((stage, index) => {
            const isActive = index === safeActive;
            const isDone = index < safeActive;
            const shortLabel = stage.label.replace(/^\d+\.\s*/, "");
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setActive(index);
                  setPlaying(false);
                }}
                aria-pressed={isActive}
                className={`group relative rounded-2xl border p-4 text-left transition-[border-color,background-color] duration-300 sm:p-5 ${
                  isActive
                    ? "bg-white/[0.03]"
                    : isDone
                      ? "border-line-strong bg-white/[0.025]"
                      : "border-line bg-white/[0.012] hover:border-line-strong hover:bg-white/[0.03]"
                }`}
                style={
                  isActive
                    ? {
                        borderColor: `${accent}99`,
                        backgroundColor: `${accent}12`,
                      }
                    : undefined
                }
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] transition-colors duration-300 ${
                      isActive
                        ? "font-semibold text-ink"
                        : isDone
                          ? ""
                          : "border-line-strong text-faint"
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: accent, borderColor: accent }
                        : isDone
                          ? {
                              borderColor: `${accent}66`,
                              color: accent,
                              backgroundColor: "#0b0b0f",
                            }
                          : undefined
                    }
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    {shortLabel}
                  </span>
                </span>
                <span
                  className={`mt-3 block text-sm font-medium leading-snug transition-colors ${
                    isActive ? "text-paper" : "text-muted"
                  }`}
                >
                  {stage.component}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active-stage inspector */}
      <div className="mt-4 rounded-2xl border border-line bg-ink p-5 sm:p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span style={{ color: accent }}>{current.label}</span>
              <span className="text-faint" aria-hidden="true">
                /
              </span>
              <span className="normal-case tracking-normal text-paper">
                {current.component}
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {current.detail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
