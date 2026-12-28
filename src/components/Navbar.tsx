"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Terminal, FileText } from "lucide-react";
import { developerProfile } from "@/data/portfolio";

const navLinks = [
  { label: "Architecture", href: "#systems" },
  { label: "Arsenal", href: "#arsenal" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2937]/80 bg-[#0B0F19]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identifier */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/40 bg-indigo-500/10 text-indigo-400 transition-colors group-hover:border-cyan-400/60 group-hover:text-cyan-300">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs sm:text-sm">
            FK<span className="text-indigo-400">{" // "}</span>
            <span className="text-slate-300">AI_SYS</span>
          </span>
        </Link>

        {/* Live Status Pill (Desktop) */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/5 px-3 py-1 lg:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] tracking-wide text-emerald-300">
            {developerProfile.statusText}
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={developerProfile.resumePath}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition-all hover:border-indigo-500/60 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-400" />
            Resume
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#1F2937] bg-[#0B0F19]/95 px-4 py-4 md:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] text-emerald-300">
              {developerProfile.statusText}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#111827] hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <Link
              href={developerProfile.resumePath}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 font-mono text-xs font-medium text-indigo-200"
            >
              <FileText className="h-3.5 w-3.5" />
              View / Download Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
