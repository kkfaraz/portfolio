"use client";

import { motion } from "framer-motion";
import { developerProfile, engineeringHighlights } from "@/data/portfolio";
import { EASE_OUT, Reveal } from "./motion/Reveal";
import { HeadingAccent, SectionHeading } from "./SectionHeading";

const tickerItems = [
  "Agentic AI",
  "LangGraph",
  "LLM Orchestration",
  "RAG & Hybrid Retrieval",
  "Model Context Protocol",
  "Computer Vision",
  "Open-Vocabulary Detection",
  "FastAPI",
  "PostgreSQL RLS",
  "Human-in-the-Loop",
];

const focusAreas = [
  {
    title: "Agentic AI",
    description:
      "Stateful LangGraph orchestration, deterministic guardrails and explicit human-in-the-loop control.",
  },
  {
    title: "LLM applications & RAG",
    description:
      "Retrieval-augmented systems, hybrid search and evidence-grounded generation over real data.",
  },
  {
    title: "MCP & tool orchestration",
    description:
      "Typed FastMCP tool boundaries connecting agents to live sources and actions.",
  },
  {
    title: "Computer Vision",
    description:
      "Open-vocabulary detection, segmentation and training-free model fusion.",
  },
  {
    title: "Applied Machine Learning",
    description:
      "Evaluation, feature engineering and model assessment grounded in documented results.",
  },
  {
    title: "Backend & AI product engineering",
    description:
      "FastAPI and Flask services, PostgreSQL, vector stores and typed React interfaces.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-line"
    >
      {/* Capability ticker */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-line/70 bg-ink-soft/50 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="anim-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {tickerItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-7 pr-7 font-mono text-[10px] uppercase tracking-[0.28em] text-faint"
                >
                  {item}
                  <span className="text-accent/80">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        {/* Subtle cosmic depth behind the editorial intro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(109,139,255,0.12),transparent_65%)] blur-2xl"
        />

        <div id="about-heading">
          <SectionHeading
            index="01"
            label="About"
            title={
              <>
                Beyond models.
                <br />
                <HeadingAccent>Building intelligent systems.</HeadingAccent>
              </>
            }
            description="Applied AI research, system architecture and backend engineering — combined to turn complex technical challenges into practical intelligent products."
          />
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Professional introduction */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                Muhammad Faraz — AI Engineer
              </p>
            </Reveal>
            <div className="mt-6 space-y-5">
              {developerProfile.aboutParagraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.06 + index * 0.06}>
                  <p
                    className={
                      index === 0
                        ? "text-[clamp(1.2rem,1.7vw,1.5rem)] font-medium leading-snug tracking-[-0.01em] text-paper"
                        : "text-[15px] leading-relaxed text-muted"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
                <div>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                    Based in
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    Lahore &amp; Gujranwala, Pakistan
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                    Focus
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    Agentic AI · LLMs · Vision
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Focus areas */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
                Engineering focus
              </p>
            </Reveal>
            <div className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {focusAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{
                    duration: 0.6,
                    ease: EASE_OUT,
                    delay: index * 0.055,
                  }}
                  className="group border-t border-line py-5 transition-colors duration-500 hover:border-accent/50"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-tight text-paper">
                      {area.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-8 text-[13px] leading-relaxed text-muted">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified evidence band */}
        <dl className="mt-16 grid grid-cols-1 gap-px border-y border-line bg-line/50 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringHighlights.map((item, index) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                ease: EASE_OUT,
                delay: index * 0.07,
              }}
              className="group relative bg-ink-soft/80 px-2 py-8 sm:px-6 lg:px-7 lg:py-10"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-700 ease-out group-hover:w-full"
              />
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                {item.code}
              </dt>
              <dd className="mt-5 text-[clamp(1.9rem,2.7vw,2.6rem)] font-semibold leading-none tracking-[-0.035em] text-paper">
                {item.value}
              </dd>
              <dd className="mt-2.5 text-sm font-medium text-accent">
                {item.label}
              </dd>
              <dd className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
                {item.evidence}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
