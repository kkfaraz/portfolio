"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { developerProfile } from "@/data/portfolio";
import { EASE_OUT } from "./motion/Reveal";

const NAV_LINKS = [
  { label: "About", href: "/#about", id: "about", index: "01" },
  { label: "Work", href: "/#work", id: "work", index: "02" },
  { label: "Archive", href: "/#archive", id: "archive", index: "03" },
  {
    label: "Engineering",
    href: "/#engineering",
    id: "engineering",
    index: "04",
  },
  { label: "Expertise", href: "/#expertise", id: "expertise", index: "05" },
  { label: "Experience", href: "/#experience", id: "experience", index: "06" },
  { label: "Research", href: "/#research", id: "research", index: "07" },
  { label: "Notes", href: "/#notes", id: "notes", index: "08" },
  { label: "Contact", href: "/#contact", id: "contact", index: "09" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 16);
  });

  // Track the section currently in the reading band (home page only).
  useEffect(() => {
    if (!isHome) return;
    const observers: IntersectionObserver[] = [];
    const visible = new Map<string, boolean>();

    for (const link of NAV_LINKS) {
      const element = document.getElementById(link.id);
      if (!element) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visible.set(link.id, entry.isIntersecting);
          }
          const current = NAV_LINKS.find((item) => visible.get(item.id));
          setActiveSection(current ? current.id : null);
        },
        { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
      );
      observer.observe(element);
      observers.push(observer);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, [isHome]);

  // Lock scrolling and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const activeId = isHome ? activeSection : null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled || mobileOpen
              ? "border-b border-line/80 bg-ink/80 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
            {/* Brand */}
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="group flex shrink-0 items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-white/[0.03] font-serif text-[13px] italic leading-none text-paper transition-colors group-hover:border-accent/70 group-hover:text-accent"
              >
                MF
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[13px] font-semibold tracking-tight text-paper">
                  {developerProfile.displayName}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                  AI Engineer
                </span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <nav
              className="hidden items-center gap-0.5 xl:flex"
              aria-label="Primary"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative rounded-full px-2.5 py-2 text-[12.5px] transition-colors 2xl:px-3.5 2xl:text-[13px] ${
                      isActive
                        ? "text-paper"
                        : "text-muted hover:text-paper"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full border border-line bg-white/[0.05]"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href={developerProfile.resumePath}
                className="group hidden items-center gap-1.5 rounded-full border border-line-strong bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:border-accent/60 hover:bg-accent/10 sm:inline-flex"
              >
                <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Resume
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-white/[0.03] text-paper transition-colors hover:border-accent/60 xl:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Reading progress */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="h-px origin-left bg-gradient-to-r from-accent via-accent-2 to-accent/0"
          />
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/95 px-5 pb-10 pt-24 backdrop-blur-xl xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 + index * 0.055,
                    duration: 0.5,
                    ease: EASE_OUT,
                  }}
                  className="border-b border-line/70"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="text-3xl font-semibold tracking-[-0.03em] text-paper">
                      {link.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-faint">
                      {link.index}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5, ease: EASE_OUT }}
              className="mt-8 space-y-3"
            >
              <Link
                href={developerProfile.resumePath}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-full border border-line-strong bg-white/[0.03] px-5 py-3 text-sm font-medium text-paper"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  View &amp; Download Resume
                </span>
                <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden="true" />
              </Link>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 pt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                <a
                  href={developerProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  GitHub
                </a>
                <a
                  href={developerProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${developerProfile.contactEmail}`}
                  className="transition-colors hover:text-paper"
                >
                  Email
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
