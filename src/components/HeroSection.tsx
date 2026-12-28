"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Network,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { developerProfile, heroBlueprintPillars } from "@/data/portfolio";

const pillarIcons: Record<string, typeof Network> = {
  agentic: Network,
  vision: Eye,
  memory: ShieldCheck,
};

export function HeroSection() {
  const [activePillarId, setActivePillarId] = useState(
    heroBlueprintPillars[0].id
  );
  const activePillar =
    heroBlueprintPillars.find((p) => p.id === activePillarId) ??
    heroBlueprintPillars[0];

  return (
    <section className="border-b border-zinc-800/80 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Positioning, Identity & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Status & Location */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {developerProfile.availabilityText}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {developerProfile.location}
              </span>
            </div>

            {/* Identity & Role */}
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-400 sm:text-sm">
              {developerProfile.shortName} · {developerProfile.fullName}
            </p>
            <p className="mt-2 text-base font-medium text-zinc-200 sm:text-lg">
              {developerProfile.positioning}
            </p>

            {/* Editorial Headline */}
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {developerProfile.headline}
            </h1>

            {/* Concise Engineering Summary */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-[17px]">
              {developerProfile.summary}
            </p>

            {/* Core Focus Pillars */}
            <div className="mt-6 flex flex-wrap gap-2">
              {developerProfile.focusPillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-md border border-zinc-800 bg-zinc-900/80 px-3 py-1 font-mono text-xs text-zinc-300"
                >
                  {pillar}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <Link
                href={developerProfile.resumePath}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
              >
                <Download className="h-4 w-4 text-blue-400" />
                Download Resume
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Mail className="h-4 w-4 text-zinc-400" />
                Contact Me
              </a>
            </div>

            {/* External Profiles */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-zinc-800/80 pt-5">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Profiles
              </span>
              <a
                href={developerProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-300" />
                github.com/kkfaraz
              </a>
              <a
                href={developerProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-400" />
                linkedin.com/in/kkfaraz
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait + Interactive System Architecture Blueprint */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Editorial Portrait Card */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                <Image
                  src={developerProfile.profileImage}
                  alt={`${developerProfile.shortName} — AI Engineer`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111114] via-[#111114]/35 to-transparent"
                />
              </div>
              <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-zinc-100">
                    {developerProfile.shortName}
                  </p>
                  <p className="font-mono text-xs text-zinc-400">
                    BS Data Science · GIFT University (3.63 CGPA)
                  </p>
                </div>
                <span className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-blue-400">
                  Blockrithms
                </span>
              </div>
            </div>

            {/* Interactive System Blueprint Explorer */}
            <div className="rounded-xl border border-zinc-800 bg-[#111114] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  System Blueprints
                </span>
                <span className="font-mono text-[11px] text-blue-400">
                  {activePillar.tag}
                </span>
              </div>

              <div
                className="grid grid-cols-3 gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-1"
                role="tablist"
                aria-label="Inspect core engineering blueprints"
              >
                {heroBlueprintPillars.map((pillar) => {
                  const Icon = pillarIcons[pillar.id] ?? Network;
                  const active = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 font-mono text-[11px] transition-colors ${
                        active
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                      <span className="truncate">
                        {pillar.id === "agentic"
                          ? "Agents"
                          : pillar.id === "vision"
                          ? "Vision"
                          : "Memory"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {activePillar.summary}
              </p>

              <div className="mt-3 space-y-2">
                {activePillar.nodes.map((node) => (
                  <div
                    key={node.step}
                    className="flex items-start gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-950/80 px-3 py-2"
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-blue-400">
                      {node.step}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-200">
                        {node.title}
                      </p>
                      <p className="text-[11px] leading-snug text-zinc-500">
                        {node.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
