"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Filter, RotateCcw, Boxes } from "lucide-react";
import {
  featuredSystems,
  type FeaturedSystem,
  type ProjectCategory,
} from "@/data/portfolio";
import { ArchitectureModal } from "./ArchitectureModal";

const categories: ProjectCategory[] = [
  "All",
  "Agentic AI",
  "Computer Vision",
  "Full-Stack / SaaS",
  "Automation",
];

const interactiveStackTags = [
  "LangGraph",
  "FastMCP",
  "Grounding DINO",
  "CLIP",
  "SAM",
  "Next.js",
  "FastAPI",
  "n8n",
  "Docker",
  "PostgreSQL",
  "Supabase",
];

export function SystemsShowcase() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [activeSystem, setActiveSystem] = useState<FeaturedSystem | null>(null);

  const filteredSystems = useMemo(() => {
    return featuredSystems.filter((sys) => {
      const categoryMatch =
        selectedCategory === "All" || sys.category === selectedCategory;
      const techMatch =
        !selectedTech ||
        sys.techStack.some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        );
      return categoryMatch && techMatch;
    });
  }, [selectedCategory, selectedTech]);

  return (
    <section
      id="systems"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            01 // Featured Systems &amp; Architecture
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Production AI &amp; Vision Architectures
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Select any system to inspect the full engineering breakdown:
            Problem, Architecture Pipeline, Stack, and Verified Impact.
          </p>
        </div>

        {/* Domain Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter systems by domain"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-3.5 py-2 font-mono text-xs transition-all ${
                  isActive
                    ? "border-indigo-500 bg-indigo-500/15 text-white shadow-[0_0_18px_rgba(99,102,241,0.25)]"
                    : "border-[#1F2937] bg-[#111827]/70 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Tech-Stack Filter Strip */}
      <div className="mb-8 flex flex-wrap items-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827]/60 px-4 py-3">
        <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
          <Filter className="h-3.5 w-3.5 text-cyan-400" />
          Stack Filter:
        </span>
        {interactiveStackTags.map((tag) => {
          const active = selectedTech === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTech(active ? null : tag)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-all ${
                active
                  ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                  : "border-[#1F2937] bg-[#0B0F19] text-slate-400 hover:border-indigo-500/50 hover:text-slate-200"
              }`}
            >
              {tag}
            </button>
          );
        })}
        {(selectedTech || selectedCategory !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSelectedTech(null);
              setSelectedCategory("All");
            }}
            className="ml-auto inline-flex items-center gap-1 rounded-md border border-[#1F2937] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-rose-500/40 hover:text-rose-300"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Systems Grid */}
      {filteredSystems.length === 0 ? (
        <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/70 p-10 text-center">
          <Boxes className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm text-slate-300">
            No architecture matches both{" "}
            <span className="font-mono text-indigo-300">{selectedCategory}</span>{" "}
            and{" "}
            <span className="font-mono text-cyan-300">{selectedTech}</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTech(null);
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 font-mono text-xs text-indigo-200 hover:bg-indigo-500/20"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredSystems.map((sys, idx) => (
            <motion.article
              key={sys.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setActiveSystem(sys)}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827]/85 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/60 hover:shadow-[0_0_38px_rgba(99,102,241,0.16)]"
            >
              {/* Subtle Hover Top Accent Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                {/* Top Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                      {sys.code}
                    </span>
                    <span className="font-mono text-xs text-cyan-400">
                      {sys.category}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#1F2937] bg-[#0B0F19] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {sys.metricsBadge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="mt-4 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200">
                  {sys.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-300/90">
                  {sys.subtitle}
                </p>

                {/* Summary */}
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {sys.summary}
                </p>

                {/* Compact Pipeline Preview */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#1F2937]/80 bg-[#0B0F19]/80 px-3 py-2">
                  {sys.pipeline.map((step, i) => (
                    <span
                      key={step.label}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300"
                    >
                      <span>{step.label}</span>
                      {i < sys.pipeline.length - 1 && (
                        <span className="text-indigo-400">-&gt;</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer: Tech Stack + Inspect Trigger */}
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#1F2937]/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {sys.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#1F2937] bg-[#0B0F19] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {sys.techStack.length > 5 && (
                    <span className="rounded border border-[#1F2937] bg-[#0B0F19] px-2 py-0.5 font-mono text-[11px] text-slate-500">
                      +{sys.techStack.length - 5}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSystem(sys);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-cyan-300 transition-colors group-hover:text-white"
                >
                  Inspect
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Interactive Modal/Drawer */}
      <ArchitectureModal
        system={activeSystem}
        onClose={() => setActiveSystem(null)}
      />
    </section>
  );
}
