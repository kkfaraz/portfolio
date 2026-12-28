"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { featuredProjectSlugs, projectCaseStudies } from "@/data/portfolio";
import { projectAccent } from "./ProjectArt";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { HeadingAccent, SectionHeading } from "./SectionHeading";
import { EASE_OUT, Reveal } from "./motion/Reveal";

const blueprints = featuredProjectSlugs
  .map((slug) => projectCaseStudies.find((project) => project.slug === slug))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

export function HowIEngineer() {
  const [activeSlug, setActiveSlug] = useState(blueprints[0]?.slug ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    blueprints.findIndex((project) => project.slug === activeSlug)
  );
  const project = blueprints[activeIndex];
  const accent = projectAccent(project.slug);

  function selectByOffset(offset: number) {
    const nextIndex =
      (activeIndex + offset + blueprints.length) % blueprints.length;
    setActiveSlug(blueprints[nextIndex].slug);
    tabRefs.current[nextIndex]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectByOffset(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectByOffset(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveSlug(blueprints[0].slug);
      tabRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      const last = blueprints.length - 1;
      setActiveSlug(blueprints[last].slug);
      tabRefs.current[last]?.focus();
    }
  }

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="relative scroll-mt-20 border-t border-line bg-ink-soft py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_85%_0%,rgba(109,139,255,0.08),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div id="engineering-heading">
          <SectionHeading
            index="03"
            label="How I Engineer"
            title={
              <>
                From raw signal to
                <br />
                <HeadingAccent>governed action.</HeadingAccent>
              </>
            }
            description="Three flagship systems, visualised from the documented pipelines. Step through each stage to see how data, models, agents, tools and human approval actually interact."
          />
        </div>

        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <div className="overflow-hidden rounded-3xl border border-line bg-ink">
            {/* System tabs */}
            <div
              role="tablist"
              aria-label="Inspect system architectures"
              className="grid grid-cols-1 border-b border-line sm:grid-cols-3"
            >
              {blueprints.map((item, index) => {
                const isActive = item.slug === project.slug;
                const itemAccent = projectAccent(item.slug);
                return (
                  <button
                    key={item.slug}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`blueprint-tab-${item.slug}`}
                    aria-selected={isActive}
                    aria-controls={`blueprint-panel-${item.slug}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveSlug(item.slug)}
                    onKeyDown={handleTabKeyDown}
                    className={`relative border-b border-line px-5 py-5 text-left transition-colors duration-300 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 sm:py-6 sm:last:border-r-0 ${
                      isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.015]"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: isActive ? itemAccent : "#8b8b97" }}
                      >
                        {item.code}
                      </span>
                      <span className="font-mono text-[10px] text-faint">
                        0{index + 1} / 0{blueprints.length}
                      </span>
                    </span>
                    <span
                      className={`mt-2 block text-[17px] font-medium tracking-tight transition-colors ${
                        isActive ? "text-paper" : "text-muted"
                      }`}
                    >
                      {item.title}
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="blueprint-tab-indicator"
                        className="absolute inset-x-0 bottom-0 h-[2px]"
                        style={{ backgroundColor: itemAccent }}
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 34,
                        }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Active panel */}
            <div
              id={`blueprint-panel-${project.slug}`}
              role="tabpanel"
              aria-labelledby={`blueprint-tab-${project.slug}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: EASE_OUT }}
                  className="grid lg:grid-cols-12"
                >
                  {/* System brief */}
                  <div className="border-b border-line p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-9">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      {project.primaryCategory}
                    </span>

                    <h3 className="mt-5 text-3xl font-semibold leading-[0.98] tracking-[-0.035em] text-paper">
                      {project.title}
                    </h3>
                    <p
                      className="mt-2 font-serif text-xl italic leading-snug"
                      style={{ color: accent }}
                    >
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-[14px] leading-relaxed text-muted">
                      {project.solutionSummary}
                    </p>

                    <div className="mt-6 border-t border-line pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                        My contribution
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-paper/85">
                        {project.personalContribution}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-paper transition-colors hover:text-accent"
                      >
                        Open case study
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        {project.repoVisibility}
                      </span>
                    </div>
                  </div>

                  {/* Animated architecture */}
                  <div className="p-6 sm:p-8 lg:col-span-8 lg:p-9">
                    <ArchitectureFlow
                      key={project.slug}
                      stages={project.pipeline}
                      accent={accent}
                    />
                    <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-faint">
                      Sequence reflects the documented {project.title} pipeline —
                      select any stage to inspect its implementation detail.
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
