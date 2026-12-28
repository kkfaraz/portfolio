import type { ReactNode } from "react";
import { Reveal } from "./motion/Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "split" | "center";
}

/**
 * Editorial section masthead: numbered eyebrow, oversized display heading and
 * a right-aligned supporting paragraph on desktop.
 */
export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "split",
}: SectionHeadingProps) {
  if (align === "center") {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            {index} — {label}
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 text-[clamp(2.3rem,5.4vw,4.6rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-paper">
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-8">
        <Reveal>
          <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            {index} — {label}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 text-[clamp(2.3rem,5.4vw,4.6rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-paper">
            {title}
          </h2>
        </Reveal>
      </div>
      {description ? (
        <Reveal delay={0.12} className="lg:col-span-4 lg:pb-1.5">
          <p className="max-w-md text-[15px] leading-relaxed text-muted lg:ml-auto">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/** Serif italic accent used inside display headings. */
export function HeadingAccent({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "violet" | "plain";
}) {
  const toneClass =
    tone === "violet"
      ? "text-gradient-violet"
      : tone === "blue"
        ? "text-gradient"
        : "text-paper";
  return (
    <em
      className={`font-serif font-normal italic tracking-[-0.015em] ${toneClass}`}
    >
      {children}
    </em>
  );
}
