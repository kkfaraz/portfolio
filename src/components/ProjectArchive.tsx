"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  Layers,
  Lock,
} from "lucide-react";
import {
  ARCHIVE_FILTERS,
  PROJECT_REGISTRY,
  archiveCountLabel,
  projectHref,
  registryStats,
  type ArchiveFilter,
  type ProjectRegistryEntry,
} from "@/data/projects";
import { ProjectArt } from "./ProjectArt";
import { HeadingAccent, SectionHeading } from "./SectionHeading";
import { EASE_OUT, Reveal } from "./motion/Reveal";

export function ProjectArchive() {
  const [filter, setFilter] = useState<ArchiveFilter>("All Projects");
  const [activeSlug, setActiveSlug] = useState<string>(
    PROJECT_REGISTRY[0]?.slug ?? ""
  );
  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    if (filter === "All Projects") return PROJECT_REGISTRY;
    return PROJECT_REGISTRY.filter((entry) =>
      entry.categories.includes(filter)
    );
  }, [filter]);

  // Keep a valid preview selection whenever the filter changes.
  const active =
    filtered.find((entry) => entry.slug === activeSlug) ?? filtered[0];

  const handleFilter = (next: ArchiveFilter) => {
    setFilter(next);
    if (next !== "All Projects") {
      const first = PROJECT_REGISTRY.find((entry) =>
        entry.categories.includes(next)
      );
      if (first) setActiveSlug(first.slug);
    }
  };

  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="relative scroll-mt-20 border-t border-line bg-ink-soft/40 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_88%_8%,rgba(109,139,255,0.08),transparent_64%)]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div id="archive-heading">
          <SectionHeading
            index="03"
            label="Complete Project Archive"
            title={
              <>
                Every project.
                <br />
                <HeadingAccent tone="violet">One engineering record.</HeadingAccent>
              </>
            }
            description={`${registryStats.total} entries in one canonical registry: ${registryStats.flagship} flagship case studies plus ${registryStats.archived} applied AI, data-science, software and research records. Nothing is filtered out by default.`}
          />
        </div>

        {/* Filters + live count */}
        <Reveal
          delay={0.08}
          className="mt-10 border-t border-line pt-6"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div
              role="group"
              aria-label="Filter project archive by domain"
              className="flex flex-wrap gap-1.5"
            >
              {ARCHIVE_FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilter(item)}
                    className={`relative rounded-full border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.09em] transition-colors duration-300 sm:px-4 ${
                      isActive
                        ? "border-paper text-ink"
                        : "border-line bg-white/[0.02] text-muted hover:border-line-strong hover:text-paper"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="archive-filter-pill"
                        className="absolute inset-0 rounded-full bg-paper"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 36,
                        }}
                      />
                    ) : null}
                    <span className="relative">{item}</span>
                  </button>
                );
              })}
            </div>

            <div className="shrink-0 lg:text-right">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent"
                aria-live="polite"
              >
                {archiveCountLabel(filter)}
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-faint lg:ml-auto">
                All entries shown by default. Research manuscripts are labelled
                as manuscripts, not software products.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive archive: numbered list + live preview */}
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {filtered.length === 0 ? (
              <p className="rounded-2xl border border-line bg-white/[0.02] p-8 text-sm text-muted">
                No verified entries match this filter yet.
              </p>
            ) : (
              <ol
                id="archive-list"
                className="border-t border-line"
                aria-label="Project archive entries"
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {filtered.map((entry, index) => (
                    <motion.li
                      key={entry.slug}
                      layout={!reduced}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{
                        duration: reduced ? 0.01 : 0.3,
                        ease: EASE_OUT,
                        delay: reduced ? 0 : Math.min(index * 0.018, 0.16),
                      }}
                      className="border-b border-line"
                    >
                      <ArchiveRow
                        entry={entry}
                        active={active?.slug === entry.slug}
                        onActivate={() => setActiveSlug(entry.slug)}
                      />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
            )}

            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-faint">
              <Layers
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              Counts and filters are generated from{" "}
              <code className="font-mono text-[11px] text-muted">
                src/data/projects.ts
              </code>
              . Flagship entries link to full case studies; every other record
              has its own detail page with verification notes and limitations.
            </p>
          </div>

          {/* Desktop preview panel */}
          <aside className="hidden lg:col-span-5 lg:block" aria-label="Selected archive entry preview">
            {active ? (
              <ArchivePreview entry={active} reduced={Boolean(reduced)} />
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Archive list row                                                    */
/* ------------------------------------------------------------------ */

function ArchiveRow({
  entry,
  active,
  onActivate,
}: {
  entry: ProjectRegistryEntry;
  active: boolean;
  onActivate: () => void;
}) {
  const href = projectHref(entry);
  const isManuscript = entry.kind === "manuscript";

  return (
    <article
      onMouseEnter={onActivate}
      className={`group relative transition-colors duration-300 ${
        active ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
      }`}
    >
      <Link
        href={href}
        onFocus={onActivate}
        className="block px-1 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-3 sm:py-6"
      >
        <div className="flex items-start gap-4 sm:gap-5">
          {/* Index + rail marker */}
          <div className="flex w-16 shrink-0 flex-col items-start gap-2 pt-1 sm:w-20">
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                active ? "text-accent" : "text-faint group-hover:text-accent"
              }`}
            >
              {entry.code}
            </span>
            <span
              aria-hidden="true"
              className={`h-px transition-all duration-500 ${
                active ? "w-10 bg-accent" : "w-5 bg-line-strong group-hover:w-8"
              }`}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-faint">
              <span
                className={
                  active ? "text-paper/85" : "text-muted group-hover:text-paper"
                }
              >
                {entry.primaryCategory}
              </span>
              <span aria-hidden="true">·</span>
              <span>{entry.year}</span>
              {isManuscript ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-accent-2">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    Manuscript
                  </span>
                </>
              ) : entry.visibility === "Private Repository" ||
                entry.visibility === "Internal — No Public Repository" ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                    {entry.visibility === "Private Repository"
                      ? "Private repo"
                      : "Internal record"}
                  </span>
                </>
              ) : null}
            </div>

            <h3
              className={`mt-2 text-[clamp(1.15rem,1.7vw,1.55rem)] font-semibold leading-snug tracking-[-0.025em] transition-colors duration-300 ${
                active ? "text-paper" : "text-paper/85 group-hover:text-paper"
              }`}
            >
              {entry.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-snug text-muted">
              {entry.subtitle}
            </p>

            <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted lg:hidden">
              {entry.summary}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                {isManuscript ? "Unpublished manuscript" : entry.status}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                  active ? "text-accent" : "text-paper/80 group-hover:text-accent"
                }`}
              >
                <span className="lg:hidden">
                  Open {isManuscript ? "record" : "details"}
                </span>
                <span className="hidden lg:inline">
                  Preview {active ? "active" : "entry"}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop preview panel                                               */
/* ------------------------------------------------------------------ */

function ArchivePreview({
  entry,
  reduced,
}: {
  entry: ProjectRegistryEntry;
  reduced: boolean;
}) {
  const href = projectHref(entry);
  const isFlagship = entry.tier === "flagship";
  const isManuscript = entry.kind === "manuscript";

  return (
    <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain rounded-3xl [scrollbar-width:thin]">
      <div className="overflow-hidden rounded-3xl border border-line bg-ink-soft/90 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={entry.slug}
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -6 }}
            transition={{ duration: reduced ? 0.01 : 0.28, ease: EASE_OUT }}
          >
            {/* Visual header: flagship schematic or typographic archive record */}
            {isFlagship ? (
              <div className="relative border-b border-line">
                <div className="aspect-[16/9] overflow-hidden">
                  <ProjectArt slug={entry.slug} className="h-full w-full" />
                </div>
                <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper backdrop-blur-md">
                  {entry.code} · Flagship case study
                </span>
                <span className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
                  Code-drawn schematic — not a screenshot
                </span>
              </div>
            ) : (
              <div className="relative overflow-hidden border-b border-line bg-surface px-6 py-5 sm:px-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(109,139,255,0.2),transparent_65%)] blur-2xl"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent">
                      {isManuscript
                        ? "Research manuscript"
                        : "Archive project record"}
                    </p>
                    <p className="mt-2.5 font-serif text-4xl italic leading-none text-paper/90">
                      {entry.code.replace(/^[A-Z]+-/, "")}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white/[0.03] text-accent">
                    {isManuscript ? (
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </div>
                <p className="relative mt-3 text-[12px] leading-relaxed text-muted">
                  No public screenshot is attached to this record — this panel
                  uses typography and the verified summary, not a fabricated
                  image.
                </p>
              </div>
            )}

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                  {entry.primaryCategory}
                </span>
                {entry.statusTags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="mt-4 text-[clamp(1.5rem,2.1vw,2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-paper">
                {entry.title}
              </h3>
              <p className="mt-2 font-serif text-lg italic leading-snug text-accent">
                {entry.subtitle}
              </p>
              <p className="mt-3 line-clamp-4 text-[13px] leading-relaxed text-muted">
                {entry.summary}
              </p>

              <div className="mt-4 rounded-2xl border border-line bg-white/[0.025] p-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                  {isManuscript ? "Contribution & scope" : "My contribution"}
                </p>
                <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-paper/85">
                  {entry.contribution}
                </p>
              </div>

              <ul
                aria-label="Technology stack"
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {entry.techStack.slice(0, 6).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[9.5px] text-muted"
                  >
                    {tech}
                  </li>
                ))}
                {entry.techStack.length > 6 ? (
                  <li className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] text-faint">
                    +{entry.techStack.length - 6}
                  </li>
                ) : null}
              </ul>

              <div className="mt-4 border-t border-line pt-3.5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                  Verification note
                </p>
                <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-faint">
                  {entry.verification}
                </p>
              </div>

              <Link
                href={href}
                className="group mt-5 inline-flex h-11 w-full items-center justify-between gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
              >
                <span>
                  {isFlagship
                    ? "Read full case study"
                    : isManuscript
                      ? "Open manuscript record"
                      : "Open project record"}
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
