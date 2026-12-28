"use client";

import { useState } from "react";
import { ChevronDown, FileCode2 } from "lucide-react";
import { engineeringNotes } from "@/data/portfolio";

export function EngineeringNotes() {
  const [openId, setOpenId] = useState<string | null>(engineeringNotes[0].id);

  return (
    <section
      id="notes"
      className="border-t border-zinc-800/80 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 border-b border-zinc-800 pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
          05 // Engineering Notes &amp; Architecture Briefs
        </span>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Implementation Notes from Real Systems
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Technical lessons extracted directly from repository architectures and
          FYP research. These are internal engineering notes rather than
          externally published articles.
        </p>
      </div>

      <div className="space-y-3">
        {engineeringNotes.map((note) => {
          const isOpen = openId === note.id;
          return (
            <div
              key={note.id}
              className="rounded-xl border border-zinc-800 bg-[#111114] transition-colors hover:border-zinc-700"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : note.id)}
                className="flex w-full items-start justify-between gap-4 p-5 text-left"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="text-blue-400">{note.code}</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-400">{note.sourceContext}</span>
                    <span className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] text-zinc-400">
                      {note.statusLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-zinc-100 sm:text-lg">
                    {note.title}
                  </h3>
                </div>
                <ChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                    isOpen ? "rotate-180 text-blue-400" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-zinc-800/80 px-5 pt-4 pb-5">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {note.summary}
                  </p>
                  <div className="mt-4 space-y-2 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      <FileCode2 className="h-3.5 w-3.5 text-blue-400" />
                      Key Engineering Takeaways
                    </div>
                    <ul className="space-y-1.5">
                      {note.keyTakeaways.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
