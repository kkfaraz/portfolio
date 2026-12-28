"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  Lock,
  ExternalLink,
} from "lucide-react";
import {
  projectCaseStudies,
  type ProjectCaseStudy,
  type ProjectCategory,
} from "@/data/portfolio";
import { ArchitectureModal } from "./ArchitectureModal";
import { GitHubIcon } from "./SocialIcons";

const categories: ProjectCategory[] = [
  "All",
  "Agentic AI",
  "LLM & RAG",
  "Computer Vision",
  "Machine Learning",
  "AI Products",
];

export function SystemsShowcase() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [previewProject, setPreviewProject] =
    useState<ProjectCaseStudy | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectCaseStudies;
    return projectCaseStudies.filter((p) =>
      p.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Editorial Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-zinc-800 pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            01 // Featured Engineering &amp; Case Studies
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Selected AI Systems &amp; Research
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every system below is backed by inspected source repositories,
            documented architecture trade-offs, and verifiable evaluation
            boundaries. Open any case study for the complete 12-section
            technical breakdown.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by domain"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-blue-500/70 bg-blue-500/15 text-blue-300"
                    : "border-zinc-800 bg-[#111114] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
          >
            <div>
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-blue-400">
                    {project.code}
                  </span>
                  <span className="text-zinc-700">·</span>
                  <span className="font-mono text-xs text-zinc-400">
                    {project.primaryCategory}
                  </span>
                </div>
                <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                  {project.implementationStatus}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-50">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>

              {/* Problem & Solution */}
              <div className="mt-4 space-y-2.5 border-t border-zinc-800/80 pt-4 text-xs leading-relaxed">
                <p className="text-zinc-400">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                    Problem:{" "}
                  </span>
                  {project.problemStatement}
                </p>
                <p className="text-zinc-400">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                    Solution:{" "}
                  </span>
                  {project.solutionSummary}
                </p>
                <p className="text-zinc-400">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                    Contribution:{" "}
                  </span>
                  {project.personalContribution}
                </p>
              </div>

              {/* Architecture Pipeline Strip */}
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-zinc-800/80 bg-zinc-950 p-3 sm:grid-cols-4">
                {project.pipeline.map((stage) => (
                  <div key={stage.id} className="min-w-0">
                    <p className="truncate font-mono text-[10px] text-blue-400">
                      {stage.label}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-300">
                      {stage.component}
                    </p>
                  </div>
                ))}
              </div>

              {/* Verified Evidence Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {project.verifiedMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-zinc-800/70 bg-zinc-950/60 px-2.5 py-2"
                  >
                    <p className="font-mono text-xs font-semibold text-zinc-100">
                      {m.value}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack & Card Actions */}
            <div className="mt-6 border-t border-zinc-800 pt-4">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 6 && (
                  <span className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                    +{project.techStack.length - 6}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition-colors hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 text-zinc-400" />
                      GitHub
                      <ExternalLink className="h-3 w-3 text-zinc-500" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                      <Lock className="h-3.5 w-3.5" />
                      {project.repoLabel}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <Layers className="h-3.5 w-3.5 text-blue-400" />
                    Quick View
                  </button>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 font-mono text-xs font-medium text-zinc-950 transition-colors hover:bg-blue-500 hover:text-white"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <ArchitectureModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
