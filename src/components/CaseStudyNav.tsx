"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CASE_STUDY_SECTION_IDS,
  CASE_STUDY_SECTIONS,
} from "@/data/caseStudySections";
import { ProjectArt } from "./ProjectArt";

/** Track which case-study section currently occupies the reading band. */
function useActiveSection() {
  const [active, setActive] = useState<string>(
    CASE_STUDY_SECTION_IDS[0] ?? "overview"
  );

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observers: IntersectionObserver[] = [];

    for (const id of CASE_STUDY_SECTION_IDS) {
      const element = document.getElementById(id);
      if (!element) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visible.set(entry.target.id, entry.isIntersecting);
          }
          const current = CASE_STUDY_SECTION_IDS.find((sectionId) =>
            visible.get(sectionId)
          );
          if (current) setActive(current);
        },
        { rootMargin: "-26% 0px -62% 0px", threshold: 0 }
      );
      observer.observe(element);
      observers.push(observer);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return active;
}

interface NavMetaProps {
  slug: string;
  code: string;
  category: string;
}

/** Desktop sticky contents rail with scroll-spy highlighting. */
export function CaseStudySidebar({ slug, code, category }: NavMetaProps) {
  const active = useActiveSection();

  return (
    <div className="sticky top-24">
      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
        Contents
        <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
      </p>
      <nav
        aria-label="Case study sections"
        className="mt-4 border-l border-line"
      >
        {CASE_STUDY_SECTIONS.map((section) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`relative -ml-px flex items-baseline gap-3 border-l-2 py-1.5 pl-4 text-[13px] leading-snug transition-colors duration-300 ${
                isActive
                  ? "border-accent text-paper"
                  : "border-transparent text-muted hover:border-line-strong hover:text-paper"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="case-study-toc-active"
                  aria-hidden="true"
                  className="absolute -left-[2px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              ) : null}
              <span
                className={`font-mono text-[10px] ${
                  isActive ? "text-accent" : "text-faint"
                }`}
              >
                {section.num}
              </span>
              {section.title}
            </a>
          );
        })}
      </nav>

      <div className="mt-8 hidden overflow-hidden rounded-2xl border border-line bg-surface/60 xl:block">
        <ProjectArt slug={slug} className="aspect-[10/7] w-full" />
      </div>
      <p className="mt-3 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-faint xl:block">
        {code} — {category} · schematic preview
      </p>
    </div>
  );
}

/** Sticky, horizontally scrollable section chips for tablet and mobile. */
export function CaseStudyMobileNav() {
  const active = useActiveSection();
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll only the chip strip horizontally — `scrollIntoView` can cancel an
    // in-flight page scroll to the clicked anchor, so compute scrollLeft here.
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(
      `[data-section="${active}"]`
    );
    if (!list || !chip) return;
    const listRect = list.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const targetLeft =
      list.scrollLeft +
      (chipRect.left - listRect.left) -
      (list.clientWidth - chipRect.width) / 2;
    list.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active, reduced]);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-16 z-30 -mx-5 mb-8 border-y border-line/80 bg-ink/85 backdrop-blur-xl sm:-mx-8 lg:hidden"
    >
      <div
        ref={listRef}
        className="flex gap-1.5 overflow-x-auto px-5 py-2.5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {CASE_STUDY_SECTIONS.map((section) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              data-section={section.id}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex shrink-0 items-baseline gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] leading-none transition-colors duration-300 ${
                isActive
                  ? "border-accent/60 bg-paper text-ink"
                  : "border-line bg-white/[0.02] text-muted hover:text-paper"
              }`}
            >
              <span
                aria-hidden="true"
                className={`font-mono text-[9px] tracking-[0.08em] ${
                  isActive ? "text-ink/55" : "text-faint"
                }`}
              >
                {section.num}
              </span>
              {section.short}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
