"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers, Lock } from "lucide-react";
import {
  featuredProjectSlugs,
  projectCaseStudies,
  type ProjectCaseStudy,
  type ProjectCategory,
} from "@/data/portfolio";
import { ProjectArt, projectAccent } from "./ProjectArt";
import { ArchitectureModal } from "./ArchitectureModal";
import { GitHubIcon } from "./SocialIcons";
import { HeadingAccent, SectionHeading } from "./SectionHeading";
import { EASE_OUT, Reveal } from "./motion/Reveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Agentic AI",
  "LLM & RAG",
  "Computer Vision",
  "Machine Learning",
  "AI Products",
];

const FEATURED = new Set(featuredProjectSlugs);

export function SelectedWork() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [quickView, setQuickView] = useState<ProjectCaseStudy | null>(null);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const filtered = useMemo(() => {
    if (category === "All") return projectCaseStudies;
    return projectCaseStudies.filter((project) =>
      project.categories.includes(category)
    );
  }, [category]);

  const isAll = category === "All";
  const featured = useMemo(
    () => projectCaseStudies.filter((project) => FEATURED.has(project.slug)),
    []
  );
  const secondary = useMemo(
    () => projectCaseStudies.filter((project) => !FEATURED.has(project.slug)),
    []
  );
  const gridProjects = isAll ? secondary : filtered;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div id="work-heading">
          <SectionHeading
            index="02"
            label="Selected Work"
            title={
              <>
                Systems that reason,
                <br />
                <HeadingAccent>verify and act.</HeadingAccent>
              </>
            }
            description="Six engineering case studies — agentic pipelines, governed AI memory, computer vision research and production-minded AI products. Each one is documented from the repository outward."
          />
        </div>

        {/* Filters */}
        <Reveal
          delay={0.08}
          className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex w-fit max-w-full flex-wrap gap-1 rounded-full border border-line bg-white/[0.02] p-1.5"
          >
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={`relative rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 sm:px-4 ${
                    active ? "text-ink" : "text-muted hover:text-paper"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-full bg-paper"
                      transition={{ type: "spring", stiffness: 400, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative">{item}</span>
                </button>
              );
            })}
          </div>
          <p
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint"
            aria-live="polite"
          >
            {isAll
              ? `Showing ${projectCaseStudies.length} of ${projectCaseStudies.length} case studies`
              : `${filtered.length} of ${projectCaseStudies.length} — ${category}`}
          </p>
        </Reveal>

        {/* Featured editorial rows (default view) */}
        {isAll ? (
          <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
            {featured.map((project, index) => (
              <FeaturedProjectRow
                key={project.slug}
                project={project}
                index={index}
                onQuickView={setQuickView}
              />
            ))}
          </div>
        ) : null}

        {/* Secondary work / filtered results */}
        <div className={isAll ? "mt-24 sm:mt-32" : "mt-14 sm:mt-16"}>
          <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-7 bg-accent/60" aria-hidden="true" />
                {isAll ? "More engineering work" : `Filtered — ${category}`}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
                {isAll
                  ? "Applied AI products, automation & research tooling"
                  : `${filtered.length} matching ${
                      filtered.length === 1 ? "case study" : "case studies"
                    }`}
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              {isAll
                ? "03 — 06 / 06"
                : filtered
                    .map((project) => project.code.replace("CASE-", ""))
                    .join(" · ") || "—"}
            </span>
          </Reveal>

          {isAll ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridProjects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.07}>
                  <CompactProjectCard
                    project={project}
                    onQuickView={setQuickView}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <motion.div
              layout
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {gridProjects.map((project) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                  >
                    <CompactProjectCard
                      project={project}
                      onQuickView={setQuickView}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <ArchitectureModal project={quickView} onClose={closeQuickView} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Large editorial row for the first three flagship projects           */
/* ------------------------------------------------------------------ */

function FeaturedProjectRow({
  project,
  index,
  onQuickView,
}: {
  project: ProjectCaseStudy;
  index: number;
  onQuickView: (project: ProjectCaseStudy) => void;
}) {
  const accent = projectAccent(project.slug);
  const reversed = index % 2 === 1;
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.85, ease: EASE_OUT }}
      className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16"
    >
      {/* Visual */}
      <div
        className={`relative lg:col-span-7 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-surface sm:aspect-[16/11]">
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
            <ProjectArt slug={project.slug} className="h-full w-full" />
          </div>

          {/* Top row chips */}
          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
            <span className="rounded-full border border-white/10 bg-ink/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper backdrop-blur-md">
              {project.code}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink/65 text-paper backdrop-blur-md transition-all duration-500 group-hover:border-transparent group-hover:bg-paper group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          {/* Bottom row */}
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
            <span className="rounded-full border border-white/10 bg-ink/65 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted backdrop-blur-md">
              {project.primaryCategory}
            </span>
            <span className="translate-y-0 rounded-full bg-paper px-3.5 py-2 text-xs font-medium text-ink opacity-100 transition-all duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
              Read case study
            </span>
          </div>
        </div>
        <Link
          href={caseStudyHref}
          aria-label={`Read the ${project.title} case study`}
          className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        />
      </div>

      {/* Copy */}
      <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: accent }}
          >
            {project.code}
          </span>
          <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
            {project.categories.join(" / ")}
          </span>
        </div>

        <h3 className="mt-5 text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-paper">
          <Link
            href={caseStudyHref}
            className="transition-colors duration-300 hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p
          className="mt-3 font-serif text-xl italic leading-snug"
          style={{ color: accent }}
        >
          {project.subtitle}
        </p>

        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          {project.problemStatement}
        </p>

        <div className="mt-5 rounded-2xl border border-line bg-white/[0.02] px-4 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
            What I built
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-paper/85">
            {project.personalContribution}
          </p>
        </div>

        {/* Verified metrics */}
        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-5 sm:grid-cols-3">
          {project.verifiedMetrics.map((metric) => (
            <div key={metric.label}>
              <dd className="text-xl font-semibold leading-tight tracking-[-0.02em] text-paper">
                {metric.value}
              </dd>
              <dt className="mt-1 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-faint">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* Pipeline strip */}
        <ol
          aria-label={`${project.title} architecture stages`}
          className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
        >
          {project.pipeline.map((stage, stageIndex) => (
            <li key={stage.id} className="flex items-center gap-2">
              <span>{stage.label}</span>
              {stageIndex < project.pipeline.length - 1 ? (
                <ArrowRight
                  className="h-3 w-3 text-line-strong"
                  aria-hidden="true"
                />
              ) : null}
            </li>
          ))}
        </ol>

        {/* Stack */}
        <ul
          aria-label="Technology stack"
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {project.techStack.slice(0, 6).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-muted"
            >
              {tech}
            </li>
          ))}
          {project.techStack.length > 6 ? (
            <li className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-faint">
              +{project.techStack.length - 6}
            </li>
          ) : null}
        </ul>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
          <Link
            href={caseStudyHref}
            className="group/cta inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
          >
            Read case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <button
            type="button"
            onClick={() => onQuickView(project)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white/[0.02] px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10"
          >
            <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
            Quick view
          </button>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-paper"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {project.repoLabel}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Compact editorial card for secondary / filtered projects            */
/* ------------------------------------------------------------------ */

function CompactProjectCard({
  project,
  onQuickView,
}: {
  project: ProjectCaseStudy;
  onQuickView: (project: ProjectCaseStudy) => void;
}) {
  const accent = projectAccent(project.slug);
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-soft transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <ProjectArt
          slug={project.slug}
          className="h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper backdrop-blur-md">
          {project.code}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-ink/65 text-paper backdrop-blur-md transition-all duration-500 group-hover:border-transparent group-hover:bg-paper group-hover:text-ink">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <Link
          href={caseStudyHref}
          aria-label={`Read the ${project.title} case study`}
          className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          <span style={{ color: accent }}>{project.primaryCategory}</span>
          <span aria-hidden="true">·</span>
          <span>{project.implementationStatus}</span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] text-paper">
          <Link
            href={caseStudyHref}
            className="transition-colors duration-300 hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-snug text-muted">
          {project.subtitle}
        </p>
        <p className="mt-4 line-clamp-3 text-[13px] leading-relaxed text-muted">
          {project.summary}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
          {project.verifiedMetrics.slice(0, 2).map((metric) => (
            <div key={metric.label}>
              <dd className="text-[13px] font-semibold leading-snug text-paper">
                {metric.value}
              </dd>
              <dt className="mt-0.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <Link
            href={caseStudyHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-paper transition-colors group-hover:text-accent"
          >
            Read case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <div className="flex items-center gap-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub (opens in a new tab)`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-paper"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => onQuickView(project)}
              aria-label={`Quick view ${project.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-paper"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
