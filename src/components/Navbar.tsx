"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { developerProfile } from "@/data/portfolio";

const navLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "Notes", href: "/#notes" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 font-mono text-xs font-semibold text-blue-400 transition-colors group-hover:border-blue-500/50 group-hover:text-blue-300">
            FK
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-semibold text-zinc-100">
              {developerProfile.shortName}
            </span>
            <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
              / AI Engineer
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={developerProfile.resumePath}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100 transition-colors hover:border-blue-500/60 hover:bg-zinc-800"
          >
            <FileText className="h-3.5 w-3.5 text-blue-400" />
            Resume
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#09090B] px-4 py-4 md:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs text-zinc-300">
              {developerProfile.availabilityText}
            </span>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={developerProfile.resumePath}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-xs font-medium text-zinc-100"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-blue-400" />
                View &amp; Download Resume
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
