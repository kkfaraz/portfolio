"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  Maximize2,
  MapPin,
} from "lucide-react";
import { developerProfile } from "@/data/portfolio";
import { EASE_OUT, Magnetic, SplitWords } from "./motion/Reveal";
import { HeroCanvas } from "./HeroCanvas";
import { ImageLightbox } from "./ImageLightbox";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function HeroSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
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

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.14 }}
                className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-accent sm:text-[11px]"
              >
                {developerProfile.positioning}
              </motion.p>

              <h1
                id="hero-heading"
                aria-label={`${developerProfile.displayName} — ${developerProfile.heroTagline}`}
                className="mt-4 text-paper"
              >
                <span
                  aria-hidden="true"
                  className="block font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] italic leading-none text-paper"
                >
                  <SplitWords
                    text={developerProfile.displayName}
                    delay={0.18}
                    stagger={0.08}
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="mt-4 block text-[clamp(2.9rem,7.3vw,7.1rem)] font-semibold leading-[0.88] tracking-[-0.048em]"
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
                {developerProfile.heroSecondary}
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

            {/* Original portrait — complete 1672×941 composition, never cropped or zoomed */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE_OUT, delay: 0.35 }}
              className="relative mx-auto w-full max-w-[560px] lg:col-span-5 lg:max-w-none"
            >
              {/* Orbital registration marks behind the plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -top-14 bottom-16 -z-10 sm:-inset-x-10"
              >
                <div className="absolute right-2 top-0 h-[min(22rem,78%)] w-[min(22rem,78%)] rounded-full border border-line/60" />
                <div className="anim-spin-slow absolute right-[8%] top-[10%] h-[min(17rem,60%)] w-[min(17rem,60%)] rounded-full border border-dashed border-line-strong/70" />
                <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(109,139,255,0.18),transparent_65%)] blur-2xl" />
              </div>

              <figure className="relative">
                <div className="relative rounded-[1.75rem] border border-line-strong bg-surface/70 p-2 shadow-[0_36px_90px_-36px_rgba(0,0,0,0.95)] backdrop-blur-sm">
                  {/* Frame registration marks (outside the artwork) */}
                  <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-4 w-4 border-l border-t border-accent/80" />
                  <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 h-4 w-4 border-r border-t border-accent/80" />
                  <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-4 w-4 border-b border-l border-accent/80" />
                  <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-4 w-4 border-b border-r border-accent/80" />

                  <div className="relative overflow-hidden rounded-[1.35rem] bg-[#0b0d14]">
                    <Image
                      src={developerProfile.profileImage}
                      alt={`Portrait of ${developerProfile.displayName}, AI Engineer`}
                      width={developerProfile.profileImageWidth}
                      height={developerProfile.profileImageHeight}
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 560px, 520px"
                      className="block h-auto w-full object-contain"
                      style={{ transform: "none" }}
                    />
                  </div>

                  <figcaption className="flex flex-wrap items-center justify-between gap-3 px-2.5 pb-1.5 pt-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-paper">
                        {developerProfile.displayName}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        AI Engineer · Agentic AI &amp; Computer Vision
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-haspopup="dialog"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/60 hover:text-paper"
                    >
                      <Maximize2
                        className="h-3 w-3 text-accent transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      Full portrait
                    </button>
                  </figcaption>
                </div>
              </figure>

              {/* Editorial meta strip — sits below the artwork, never over it */}
              <div className="mt-4 grid grid-cols-1 gap-3 min-[430px]:grid-cols-2">
                <div className="rounded-2xl border border-line bg-surface/60 px-4 py-3.5 backdrop-blur-sm">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                    Currently
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-[13px] font-medium text-paper">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AI Engineer · Blockrithms
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-surface/60 px-4 py-3.5 backdrop-blur-sm">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                    Distinction · 2026
                  </p>
                  <p className="mt-1.5 font-serif text-[1.55rem] italic leading-none text-paper">
                    1st<span className="text-accent">/</span>70
                    <span className="ml-2 font-sans text-[11px] font-normal not-italic tracking-normal text-muted">
                      among 70 FYP groups
                    </span>
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="absolute -left-10 top-1/2 hidden -translate-y-1/2 -rotate-90 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.32em] text-faint xl:block"
              >
                Portfolio — MMXXVI
              </span>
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
              href="#about"
              className="group inline-flex items-center gap-3 transition-colors hover:text-paper"
            >
              <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-line-strong pt-1.5">
                <span
                  aria-hidden="true"
                  className="anim-scroll-dot h-1.5 w-1.5 rounded-full bg-accent"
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

      <ImageLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={developerProfile.profileImage}
        alt={`Portrait of ${developerProfile.displayName}, AI Engineer`}
        width={developerProfile.profileImageWidth}
        height={developerProfile.profileImageHeight}
        caption={`${developerProfile.displayName} — original portrait · ${developerProfile.profileImageWidth} × ${developerProfile.profileImageHeight} px · full frame, uncropped`}
      />
    </>
  );
}
