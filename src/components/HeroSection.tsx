"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
} from "lucide-react";
import { developerProfile } from "@/data/portfolio";
import { EASE_OUT, Magnetic, SplitWords } from "./motion/Reveal";
import { HeroCanvas } from "./HeroCanvas";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-24 sm:pt-28"
    >
      {/* Atmospheric backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_78%_16%,rgba(109,139,255,0.17),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_45%_at_10%_92%,rgba(167,139,250,0.09),transparent_65%)]" />
        <div className="absolute inset-0 bg-editorial-grid opacity-55 [mask-image:linear-gradient(to_bottom,black_0%,black_50%,transparent_96%)]" />
        <HeroCanvas className="absolute inset-0 h-full w-full opacity-85 [mask-image:radial-gradient(ellipse_75%_75%_at_68%_42%,black_18%,transparent_80%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 pb-14 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Copy column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {developerProfile.availabilityText}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Lahore, PK · Remote worldwide
              </span>
            </motion.div>

            <h1
              id="hero-heading"
              aria-label={`${developerProfile.shortName} — ${developerProfile.heroTagline}`}
              className="mt-8 text-paper"
            >
              <span
                aria-hidden="true"
                className="block font-serif text-[clamp(1.7rem,2.9vw,2.3rem)] italic leading-none text-muted"
              >
                <SplitWords
                  text={developerProfile.displayName}
                  delay={0.18}
                  stagger={0.08}
                />
              </span>
              <span
                aria-hidden="true"
                className="mt-3 block text-[clamp(2.9rem,7.3vw,7.1rem)] font-semibold leading-[0.88] tracking-[-0.048em]"
              >
                <span className="block">
                  <SplitWords text="Engineering" delay={0.28} />
                </span>
                <span className="block pb-[0.08em] pr-[0.05em] font-serif text-[clamp(3rem,7.9vw,7.7rem)] font-normal italic leading-[0.9] tracking-[-0.02em]">
                  <SplitWords
                    text="Intelligence."
                    delay={0.42}
                    wordClassName="text-gradient"
                  />
                </span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.62 }}
              className="mt-7 max-w-xl text-[clamp(1.05rem,1.45vw,1.3rem)] font-medium leading-snug text-paper/90"
            >
              Building autonomous AI systems, intelligent workflows &amp;
              computer vision solutions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.72 }}
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted"
            >
              {developerProfile.heroDescription}
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.8 }}
              aria-label="Core areas of focus"
              className="mt-6 flex flex-wrap gap-2"
            >
              {developerProfile.focusPillars.map((pillar) => (
                <li
                  key={pillar}
                  className="rounded-full border border-line bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-muted"
                >
                  {pillar}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.88 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#work"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
                >
                  Explore My Work
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>

              <Link
                href={developerProfile.resumePath}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-white/[0.02] px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10"
              >
                <Download
                  className="h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download Resume
              </Link>

              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-1.5 px-3 text-sm font-medium text-muted transition-colors hover:text-paper"
              >
                Contact Me
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 1 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line/70 pt-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                Profiles
              </span>
              <a
                href={developerProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-paper"
              >
                <GitHubIcon className="h-4 w-4" />
                github.com/kkfaraz
                <ArrowUpRight className="h-3 w-3 text-faint" aria-hidden="true" />
              </a>
              <a
                href={developerProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-paper"
              >
                <LinkedInIcon className="h-4 w-4" />
                linkedin.com/in/kkfaraz
                <ArrowUpRight className="h-3 w-3 text-faint" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.35 }}
            className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:col-span-5 lg:max-w-[430px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] border border-line/70 sm:-inset-5"
            />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-line-strong bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={developerProfile.profileImage}
                  alt={`Portrait of ${developerProfile.shortName}, AI Engineer`}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 430px"
                  className="object-cover object-center transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/5 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(109,139,255,0.16),transparent_55%)]"
                />
                {/* Corner registration marks */}
                <span aria-hidden="true" className="absolute right-4 top-4 h-3 w-3 border-r border-t border-paper/40" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-paper/40" />

                <div className="absolute inset-x-0 top-0 p-5">
                  <p className="text-sm font-semibold text-paper">
                    {developerProfile.shortName}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    AI Engineer · Agentic Systems
                  </p>
                </div>
              </div>
            </div>

            {/* Floating credential chip */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.9 }}
              className="absolute -right-2 top-16 rounded-xl border border-line bg-ink/85 px-3.5 py-2.5 shadow-2xl backdrop-blur-md sm:-right-4"
            >
              <p className="font-serif text-[1.7rem] italic leading-none text-paper">
                1st<span className="text-accent">/</span>70
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                FYP Distinction · 2026
              </p>
            </motion.div>

            {/* Floating current-role chip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 1.05 }}
              className="absolute -bottom-6 -left-2 rounded-xl border border-line bg-ink/85 px-4 py-3 shadow-2xl backdrop-blur-md sm:-left-6"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                Currently
              </p>
              <p className="mt-1 flex items-center gap-2 text-[13px] font-medium text-paper">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                AI Engineer · Blockrithms
              </p>
            </motion.div>

            {!reduced ? (
              <span
                aria-hidden="true"
                className="absolute -left-10 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[9px] uppercase tracking-[0.32em] text-faint xl:block"
              >
                Portfolio — MMXXVI
              </span>
            ) : null}
          </motion.div>
        </div>

        {/* Hero footer rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.1 }}
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line/70 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-faint"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 transition-colors hover:text-paper"
          >
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-line-strong pt-1.5">
              <motion.span
                animate={reduced ? undefined : { y: [0, 12, 0] }}
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
            </span>
            Scroll to explore
            <ArrowDown
              className="h-3 w-3 transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <span className="hidden sm:inline">
            Agentic AI · LLMs &amp; RAG · Computer Vision
          </span>
          <span className="hidden lg:inline">
            Selected work — 06 case studies
          </span>
        </motion.div>
      </div>
    </section>
  );
}
