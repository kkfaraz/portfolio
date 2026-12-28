"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileCode2 } from "lucide-react";
import { engineeringNotes } from "@/data/portfolio";
import { EASE_OUT, Reveal } from "./motion/Reveal";

export function EngineeringNotes() {
  const [openId, setOpenId] = useState<string | null>(engineeringNotes[0].id);

  return (
    <section
      id="notes"
      aria-labelledby="notes-heading"
      className="relative scroll-mt-20 border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
                08 — Engineering Notes
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="notes-heading"
                className="mt-6 text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-paper"
              >
                Notes from building
                <br />
                <em className="font-serif font-normal italic tracking-[-0.015em] text-gradient">
                  the systems.
                </em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-1.5">
            <p className="max-w-md text-[15px] leading-relaxed text-muted lg:ml-auto">
              Short engineering briefs extracted from repository architectures
              and FYP research. These are internal working notes, not published
              articles.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-12 border-t border-line lg:mt-16">
          {engineeringNotes.map((note, index) => {
            const isOpen = openId === note.id;
            const panelId = `note-panel-${note.id}`;
            return (
              <div key={note.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : note.id)}
                    className="group flex w-full items-start justify-between gap-6 py-7 text-left"
                  >
                    <span className="flex min-w-0 items-start gap-5 sm:gap-8">
                      <span className="mt-1 hidden shrink-0 font-serif text-2xl italic leading-none text-faint transition-colors group-hover:text-accent sm:block">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                          <span className="text-accent">{note.code}</span>
                          <span aria-hidden="true" className="text-faint">
                            ·
                          </span>
                          <span className="text-muted">{note.sourceContext}</span>
                          <span className="rounded-full border border-line bg-white/[0.02] px-2.5 py-0.5 text-[9px] tracking-[0.1em] text-faint">
                            {note.statusLabel}
                          </span>
                        </span>
                        <span
                          className={`mt-3 block text-[clamp(1.2rem,2.2vw,1.7rem)] font-medium leading-snug tracking-[-0.02em] transition-colors ${
                            isOpen
                              ? "text-paper"
                              : "text-paper/85 group-hover:text-paper"
                          }`}
                        >
                          {note.title}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-accent/60 bg-accent/10 text-accent"
                          : "border-line text-muted group-hover:border-line-strong group-hover:text-paper"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 sm:grid-cols-12 sm:gap-8">
                        <p className="text-[15px] leading-relaxed text-muted sm:col-span-5 sm:col-start-2">
                          {note.summary}
                        </p>
                        <div className="rounded-2xl border border-line bg-ink-soft p-5 sm:col-span-6">
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                            <FileCode2
                              className="h-3.5 w-3.5 text-accent"
                              aria-hidden="true"
                            />
                            Key engineering takeaways
                          </div>
                          <ul className="mt-3.5 space-y-2.5">
                            {note.keyTakeaways.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-[13px] leading-relaxed text-paper/85"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
