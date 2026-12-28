"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Cpu,
  Eye,
  Network,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { developerProfile } from "@/data/portfolio";

const badgeIcons = [Network, Eye, Cpu];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Ambient Indigo & Cyan Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-indigo-600/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/6 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Identity, Headline, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          {/* Mobile / Compact Live Status Indicator */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#1F2937] bg-[#111827]/90 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-slate-300">
              {developerProfile.statusText}
            </span>
          </div>

          {/* Identity Block */}
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-cyan-400 sm:text-sm">
            <span>{developerProfile.shortName}</span>
            <span className="text-slate-600">{"/"}</span>
            <span className="text-slate-400">{developerProfile.fullName}</span>
          </div>

          <p className="mb-4 text-sm font-medium text-indigo-300 sm:text-base">
            {developerProfile.title}
          </p>

          {/* Crisp Headline */}
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Architecting{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
              Autonomous AI Agents
            </span>{" "}
            &amp; Production Vision Systems
          </h1>

          {/* Value Proposition */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {developerProfile.valueProposition}
          </p>

          {/* Primary Core Stack Chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {developerProfile.coreStack.slice(0, 8).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#1F2937] bg-[#111827]/80 px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#systems"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.35)] transition-all hover:brightness-110 hover:shadow-[0_0_36px_rgba(6,182,212,0.45)]"
            >
              Explore Architecture
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <Link
              href={developerProfile.resumePath}
              className="inline-flex items-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827] px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-indigo-500/60 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              Download Resume
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#1F2937] bg-transparent px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-5 border-t border-[#1F2937]/80 pt-6">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Channels
            </span>
            <a
              href={developerProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <GitHubIcon className="h-4 w-4 text-indigo-400" />
              GitHub
            </a>
            <a
              href={developerProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-cyan-400" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right Column: Geometric Studio Frame + Floating Tech Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          {/* Outer Subtle Glowing Frame */}
          <div className="relative rounded-2xl border border-indigo-500/30 bg-[#111827]/90 p-3 shadow-[0_0_50px_rgba(99,102,241,0.16)] backdrop-blur-xl">
            {/* Corner Technical Markers */}
            <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                SYS.PROFILE // FK-01
              </span>
              <span className="text-indigo-400">VISION + AGENTS</span>
            </div>

            {/* Geometric Portrait Container with Studio Lighting */}
            <div className="relative aspect-square overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F19]">
              {/* Studio Rim Light Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.18),transparent_58%),radial-gradient(circle_at_80%_85%,rgba(6,182,212,0.14),transparent_50%)]"
              />
              <Image
                src={developerProfile.profileImage}
                alt={`${developerProfile.shortName} — ${developerProfile.title}`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover object-top contrast-[1.08] brightness-[1.03] saturate-[1.05]"
              />
              {/* Bottom Subtle Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#0B0F19]/90 via-[#0B0F19]/30 to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between rounded-lg border border-[#1F2937]/90 bg-[#0B0F19]/80 px-3 py-2 backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold text-white">
                    {developerProfile.shortName}
                  </p>
                  <p className="font-mono text-[10px] text-cyan-300">
                    AI Systems Architect
                  </p>
                </div>
                <span className="rounded border border-indigo-500/30 bg-indigo-500/15 px-2 py-0.5 font-mono text-[10px] text-indigo-200">
                  VERIFIED
                </span>
              </div>
            </div>

            {/* Subtle Floating Tech Badges */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {developerProfile.heroFloatingBadges.map((badge, idx) => {
                const Icon = badgeIcons[idx % badgeIcons.length];
                return (
                  <motion.div
                    key={badge}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + idx * 0.1, duration: 0.4 }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#0B0F19]/90 px-3 py-1.5 font-mono text-[11px] text-slate-200 shadow-sm transition-colors hover:border-cyan-500/50 hover:text-cyan-200"
                  >
                    <Icon className="h-3.5 w-3.5 text-indigo-400" />
                    {badge}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
