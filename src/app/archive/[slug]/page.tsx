import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { developerProfile } from "@/data/portfolio";
import {
  archiveDetailEntries,
  getRegistryEntry,
  type ProjectRegistryEntry,
} from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { Reveal } from "@/components/motion/Reveal";

export function generateStaticParams() {
  return archiveDetailEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getRegistryEntry(slug);

  if (!entry || entry.tier === "flagship") {
    return { title: "Archive Record Not Found" };
  }

  const label =
    entry.kind === "manuscript" ? "Research Manuscript" : "Project Archive";

  return {
    title: `${entry.title} — ${label}`,
    description: entry.summary,
    alternates: {
      canonical: `/archive/${entry.slug}`,
    },
    openGraph: {
      title: `${entry.title} | ${developerProfile.displayName}`,
      description: entry.summary,
      type: "article",
      url: `/archive/${entry.slug}`,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${developerProfile.displayName} — AI Engineer | Agentic AI, Machine Learning & Computer Vision`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | ${developerProfile.displayName}`,
      description: entry.summary,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ArchiveDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getRegistryEntry(slug);
  const detail = entry?.detail;

  if (!entry || entry.tier === "flagship" || !detail) notFound();

  const index = archiveDetailEntries.findIndex((item) => item.slug === entry.slug);
  const nextEntry =
    archiveDetailEntries[(index + 1) % archiveDetailEntries.length];
  const isManuscript = entry.kind === "manuscript";
  const accent = isManuscript ? "#a78bfa" : "#8fa8ff";

  return (
    <div id="top" className="relative min-h-screen text-paper">
      <Navbar />

      <main id="main-content">
        <ArchiveHeader entry={entry} detail={detail} accent={accent} />

        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid min-w-0 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Main narrative */}
            <article className="order-2 min-w-0 space-y-10 lg:order-1 lg:col-span-8">
              <ArchiveSection
                id="problem"
                num="01"
                title={isManuscript ? "Research problem" : "Problem statement"}
                accent={accent}
              >
                <p>{detail.problem}</p>
              </ArchiveSection>

              <ArchiveSection
                id="why"
                num="02"
                title="Why it matters"
                accent={accent}
              >
                <p>{detail.whyItMatters}</p>
              </ArchiveSection>

              <ArchiveSection
                id="contribution"
                num="03"
                title={isManuscript ? "Contribution & scope" : "My contribution"}
                accent={accent}
              >
                <div className="rounded-2xl border border-line bg-white/[0.025] p-5 sm:p-6">
                  <p className="text-[15px] leading-relaxed text-paper/90">
                    {entry.contribution}
                  </p>
                </div>
              </ArchiveSection>

              <ArchiveSection
                id="approach"
                num="04"
                title={isManuscript ? "Methodology" : "Technical approach"}
                accent={accent}
              >
                <p>{detail.approach}</p>
              </ArchiveSection>

              {detail.workflow.length > 0 ? (
                <ArchiveSection
                  id="workflow"
                  num="05"
                  title={isManuscript ? "Method at a glance" : "Workflow"}
                  accent={accent}
                >
                  {detail.architecture ? (
                    <div className="mb-6 rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                        Architecture
                      </p>
                      <p className="mt-2 text-[14px] leading-relaxed text-paper/85">
                        {detail.architecture}
                      </p>
                    </div>
                  ) : null}
                  <ol className="border-t border-line">
                    {detail.workflow.map((step) => (
                      <li
                        key={step.label}
                        className="grid grid-cols-1 gap-2 border-b border-line/70 py-4 sm:grid-cols-[10.5rem_1fr] sm:gap-6"
                      >
                        <span
                          className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em]"
                          style={{ color: accent }}
                        >
                          {step.label}
                        </span>
                        <span className="text-[14.5px] leading-relaxed text-muted">
                          {step.detail}
                        </span>
                      </li>
                    ))}
                  </ol>
                </ArchiveSection>
              ) : null}

              <ArchiveSection
                id="challenges"
                num="06"
                title="Engineering challenges"
                accent={accent}
              >
                <BulletList items={detail.challenges} accent={accent} />
              </ArchiveSection>

              <ArchiveSection
                id="evaluation"
                num="07"
                title={
                  isManuscript ? "Current evidence" : "Testing & evaluation"
                }
                accent={accent}
              >
                <StackedParagraphs items={detail.evaluation} />
              </ArchiveSection>

              <ArchiveSection
                id="results"
                num="08"
                title={isManuscript ? "Current status" : "Results & outcomes"}
                accent={accent}
              >
                <StackedParagraphs items={detail.results} />
              </ArchiveSection>

              <ArchiveSection
                id="limitations"
                num="09"
                title="Status & limitations"
                accent={accent}
              >
                <p>{detail.statusNote}</p>
                <div className="mt-5 rounded-2xl border border-line bg-white/[0.02] p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    Known limitations
                  </p>
                  <div className="mt-3">
                    <BulletList items={detail.limitations} accent={accent} />
                  </div>
                </div>
              </ArchiveSection>

              <ArchiveSection
                id="links"
                num="10"
                title="Links & documentation"
                accent={accent}
              >
                <LinkList links={detail.links} />
              </ArchiveSection>
            </article>

            {/* At-a-glance rail */}
            <aside className="order-1 min-w-0 lg:order-2 lg:col-span-4">
              <div className="space-y-4 lg:sticky lg:top-24">
                <div className="rounded-3xl border border-line bg-ink-soft/80 p-6">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    At a glance
                  </p>

                  <dl className="mt-5 space-y-4">
                    <GlanceRow label="Record" value={`${entry.code} · ${isManuscript ? "Manuscript" : "Project"}`} />
                    <GlanceRow label="Status" value={entry.status} />
                    <GlanceRow label="Category" value={entry.primaryCategory} />
                    <GlanceRow label="Year" value={entry.year} />
                    <GlanceRow label="Visibility" value={entry.visibility} />
                  </dl>

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                      Stack & methods
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {entry.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                      Classification tags
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.statusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-white/[0.02] p-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Archive navigation
                  </p>
                  <Link
                    href="/#archive"
                    className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-paper transition-colors hover:text-accent"
                  >
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                    Back to all projects
                  </Link>
                  <p className="mt-2 text-xs leading-relaxed text-faint">
                    Every verified entry lives in one archive. This page is a
                    concise record sized to the available evidence, not an
                    inflated case study.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {nextEntry ? <NextArchiveLink entry={nextEntry} /> : null}
      </main>

      <ContactFooter />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function ArchiveHeader({
  entry,
  detail,
  accent,
}: {
  entry: ProjectRegistryEntry;
  detail: NonNullable<ProjectRegistryEntry["detail"]>;
  accent: string;
}) {
  const isManuscript = entry.kind === "manuscript";

  return (
    <header className="relative isolate overflow-hidden border-b border-line pb-14 pt-28 sm:pb-20 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-editorial-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 62% 55% at 82% 0%, ${accent}26, transparent 66%)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#archive"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-line-strong hover:text-paper"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back to archive
          </Link>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
            {isManuscript ? (
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            ) : entry.visibility === "Private Repository" ||
              entry.visibility === "Internal — No Public Repository" ? (
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {entry.code} · {isManuscript ? "Research manuscript" : "Archive project"}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span style={{ color: accent }}>{entry.primaryCategory}</span>
          <span aria-hidden="true" className="text-faint">
            ·
          </span>
          <span className="text-muted">{entry.year}</span>
          <span aria-hidden="true" className="text-faint">
            ·
          </span>
          <span className="text-muted">{entry.status}</span>
        </div>

        <h1 className="mt-5 max-w-5xl text-[clamp(2.2rem,4.8vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-paper">
          {entry.title}
        </h1>
        <p
          className="mt-4 max-w-3xl font-serif text-[clamp(1.15rem,1.8vw,1.5rem)] italic leading-snug"
          style={{ color: accent }}
        >
          {entry.subtitle}
        </p>
        <p className="mt-6 max-w-3xl text-[15.5px] leading-relaxed text-muted">
          {entry.summary}
        </p>

        <div className="mt-7 flex flex-wrap gap-1.5">
          {entry.statusTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {detail.links.length > 0 ? (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {detail.links.map((link, index) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    index === 0
                      ? "group inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
                      : "group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white/[0.02] px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10"
                  }
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    index === 0
                      ? "group inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
                      : "group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white/[0.02] px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10"
                  }
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              )
            )}
          </div>
        ) : null}

        <Reveal
          delay={0.08}
          className="mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-line bg-ink-soft/70 p-4 sm:p-5"
        >
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              Verification &amp; provenance
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              {entry.verification}
            </p>
          </div>
        </Reveal>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Section building blocks                                             */
/* ------------------------------------------------------------------ */

function ArchiveSection({
  id,
  num,
  title,
  accent,
  children,
}: {
  id: string;
  num: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-8">
      <div className="mb-4 flex items-baseline gap-3">
        <span
          className="font-mono text-[10px] tracking-[0.18em]"
          style={{ color: accent }}
        >
          {num}
        </span>
        <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-paper">
          {title}
        </h2>
      </div>
      <div className="space-y-4 break-words text-[15px] leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="text-[14.5px] leading-relaxed text-muted">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function StackedParagraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <p
          key={item}
          className="border-l border-line pl-4 text-[14.5px] leading-relaxed text-paper/80"
        >
          {item}
        </p>
      ))}
    </div>
  );
}

function LinkList({
  links,
}: {
  links: { label: string; href: string; external?: boolean }[];
}) {
  if (links.length === 0) {
    return (
      <p className="rounded-2xl border border-line bg-white/[0.02] p-5 text-[14px] leading-relaxed text-faint">
        No public links are available for this record. Confidentiality or the
        project&apos;s internal nature is noted in the verification section above.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-white/[0.02]">
      {links.map((link) => {
        const Icon = link.external ? ExternalLink : ArrowUpRight;
        const content = (
          <>
            <span className="text-sm font-medium text-paper transition-colors group-hover:text-accent">
              {link.label}
            </span>
            <span className="flex min-w-0 items-start gap-2 font-mono text-[10px] leading-relaxed text-faint">
              <span className="min-w-0 break-all">{link.href}</span>
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </span>
          </>
        );

        return (
          <li key={`${link.label}-${link.href}`}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col gap-1 px-5 py-4 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                {content}
              </a>
            ) : (
              <Link
                href={link.href}
                className="group flex min-w-0 flex-col gap-1 px-5 py-4 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function GlanceRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-faint">
        {label}
      </dt>
      <dd className="mt-1 text-[13.5px] leading-snug text-paper/90">{value}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Next archive record                                                 */
/* ------------------------------------------------------------------ */

function NextArchiveLink({ entry }: { entry: ProjectRegistryEntry }) {
  return (
    <section
      aria-label="Next archive record"
      className="relative border-t border-line bg-ink-soft"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <Link href={`/archive/${entry.slug}`} className="group block">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Next in archive — {entry.code}
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-paper transition-colors duration-300 group-hover:text-accent">
                {entry.title}
              </h2>
              <p className="mt-2 max-w-2xl font-serif text-lg italic leading-snug text-muted">
                {entry.subtitle}
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-strong text-paper transition-all duration-500 group-hover:border-transparent group-hover:bg-paper group-hover:text-ink">
              <ArrowRight
                className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
