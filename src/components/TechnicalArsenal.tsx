"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups, type ProficiencyTier } from "@/data/portfolio";
import { HeadingAccent, SectionHeading } from "./SectionHeading";
import { EASE_OUT, Reveal } from "./motion/Reveal";

const TIER_LABEL: Record<ProficiencyTier, string> = {
  "Core Engineering": "Core",
  "Applied in Systems": "Applied",
  "Working Proficiency": "Working",
};

const TIER_STYLE: Record<ProficiencyTier, string> = {
  "Core Engineering": "border-accent/40 bg-accent/10 text-[#c7d2fe]",
  "Applied in Systems": "border-line-strong bg-white/[0.04] text-paper/90",
  "Working Proficiency": "border-line bg-transparent text-muted",
};

const TIER_KEY: Array<{ tier: ProficiencyTier; meaning: string }> = [
  {
    tier: "Core Engineering",
    meaning: "Primary tool used across shipped systems and repositories.",
  },
  {
    tier: "Applied in Systems",
    meaning: "Used directly in delivered projects and evaluated prototypes.",
  },
  {
    tier: "Working Proficiency",
    meaning: "Used in supporting work or applied where the problem calls for it.",
  },
];

export function TechnicalArsenal() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    skillGroups.findIndex((group) => group.id === activeId)
  );
  const active = skillGroups[activeIndex];

  function selectByOffset(offset: number) {
    const next =
      (activeIndex + offset + skillGroups.length) % skillGroups.length;
    setActiveId(skillGroups[next].id);
    tabRefs.current[next]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectByOffset(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectByOffset(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveId(skillGroups[0].id);
      tabRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      const last = skillGroups.length - 1;
      setActiveId(skillGroups[last].id);
      tabRefs.current[last]?.focus();
    }
  }

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative scroll-mt-20 border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div id="expertise-heading">
          <SectionHeading
            index="04"
            label="Expertise"
            title={
              <>
                Depth across the stack,
                <br />
                <HeadingAccent tone="violet">grounded in shipped work.</HeadingAccent>
              </>
            }
            description="Capabilities grouped by engineering domain — calibrated by actual repository usage, not percentage bars. Every badge maps to something built, tested or evaluated."
          />
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Domain tabs */}
          <Reveal className="min-w-0 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Engineering domains"
              aria-orientation="vertical"
              className="-mx-5 flex w-auto min-w-0 max-w-[calc(100%+2.5rem)] gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:max-w-[calc(100%+4rem)] sm:px-8 lg:mx-0 lg:max-w-none lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {skillGroups.map((group, index) => {
                const isActive = group.id === active.id;
                return (
                  <button
                    key={group.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${group.id}`}
                    aria-selected={isActive}
                    aria-controls={`skill-panel-${group.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(group.id)}
                    onKeyDown={handleKeyDown}
                    className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-left transition-colors duration-300 lg:block lg:w-full lg:whitespace-normal lg:rounded-2xl lg:px-5 lg:py-4 ${
                      isActive
                        ? "border-line-strong bg-surface"
                        : "border-line bg-transparent hover:bg-white/[0.02] lg:border-transparent"
                    }`}
                  >
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-faint lg:block">
                      {group.code}
                    </span>
                    <span
                      className={`text-sm font-medium lg:mt-1.5 lg:block lg:text-[17px] lg:tracking-[-0.01em] ${
                        isActive ? "text-paper" : "text-muted"
                      }`}
                    >
                      {group.title}
                    </span>
                    <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-faint lg:block">
                      {group.skills.length} capabilities
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="skill-active-bar"
                        className="absolute left-0 top-1/2 hidden h-8 w-[2px] -translate-y-1/2 rounded-full bg-accent lg:block"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 hidden rounded-2xl border border-line bg-white/[0.015] p-5 lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                Proficiency key
              </p>
              <ul className="mt-3.5 space-y-3">
                {TIER_KEY.map((item) => (
                  <li key={item.tier} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${TIER_STYLE[item.tier]}`}
                    >
                      {TIER_LABEL[item.tier]}
                    </span>
                    <span className="text-xs leading-relaxed text-muted">
                      <span className="text-paper">{item.tier}</span> —{" "}
                      {item.meaning}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Active domain panel */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-8">
            <div className="relative min-h-[440px] overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-9 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(109,139,255,0.12),transparent_65%)]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  id={`skill-panel-${active.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${active.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: EASE_OUT }}
                  className="relative"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                        {active.code}
                      </span>
                      <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
                        {active.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                        {active.description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden shrink-0 font-serif text-7xl italic leading-none text-line-strong lg:block"
                    >
                      0{activeIndex + 1}
                    </span>
                  </div>

                  <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                    {active.skills.map((skill, index) => (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.06 + index * 0.045,
                          duration: 0.4,
                          ease: EASE_OUT,
                        }}
                        className="group flex items-center justify-between gap-3 border-b border-line/70 py-3.5"
                      >
                        <span className="text-[15px] text-paper/95 transition-colors group-hover:text-paper">
                          {skill.name}
                        </span>
                        <span
                          title={skill.tier}
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                            TIER_STYLE[skill.tier]
                          }`}
                        >
                          {TIER_LABEL[skill.tier]}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <p className="mt-6 text-[11px] leading-relaxed text-faint lg:hidden">
                    Core = primary in shipped systems · Applied = used in
                    delivered projects · Working = used where the problem calls
                    for it.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
