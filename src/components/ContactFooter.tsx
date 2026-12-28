"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { developerProfile } from "@/data/portfolio";
import { Reveal, SplitWords } from "./motion/Reveal";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "validated" | "delivered" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(developerProfile.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message ?? "Unable to submit form. Please check your inputs."
        );
        return;
      }

      if (data.delivered) {
        setStatus("delivered");
        setFeedback(
          data.message ?? "Message delivered. Thank you — I will respond shortly."
        );
        setName("");
        setEmail("");
        setMessage("");
        setMailtoHref("");
      } else {
        const subject = encodeURIComponent(
          `Portfolio Inquiry from ${name.trim()}`
        );
        const body = encodeURIComponent(
          `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
        );
        setMailtoHref(
          `mailto:${developerProfile.contactEmail}?subject=${subject}&body=${body}`
        );
        setStatus("validated");
        setFeedback(
          data.message ??
            "Inquiry validated. Open the prefilled email draft below or write to me directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while validating the form. Please email directly.");
    }
  }

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line bg-ink"
    >
      {/* Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(109,139,255,0.14),transparent_65%)]" />
        <div className="absolute inset-0 bg-editorial-grid opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Closing statement */}
        <div className="border-b border-line py-24 sm:py-32">
          <Reveal>
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
              <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
              06 — Contact
            </p>
          </Reveal>

          <h2
            id="contact-heading"
            className="mt-7 text-[clamp(2.6rem,7.2vw,6.75rem)] font-semibold leading-[0.9] tracking-[-0.048em] text-paper"
          >
            <span className="block">
              <SplitWords text="Let's build" inView />
            </span>
            <span className="block pb-[0.09em] pr-[0.04em] font-serif text-[clamp(2.6rem,7.9vw,7.4rem)] font-normal italic leading-[0.92] tracking-[-0.02em]">
              <SplitWords
                text="something intelligent."
                inView
                delay={0.12}
                wordClassName="text-gradient"
              />
            </span>
          </h2>

          <div className="mt-9 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                Open to AI Engineering roles, agentic system builds, applied
                computer vision collaborations, and technical conversations
                about intelligent software.
              </p>
            </Reveal>
            <Reveal
              delay={0.16}
              className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
            >
              <a
                href={`mailto:${developerProfile.contactEmail}`}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me directly
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-white/[0.02] px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy email"}
              </button>
            </Reveal>
          </div>
        </div>

        {/* Channels + form */}
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
          {/* Direct channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
                Direct channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {developerProfile.location} · {developerProfile.availabilityText}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="mt-8">
              <div className="border-t border-line">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 border-b border-line py-5">
                  <a
                    href={`mailto:${developerProfile.contactEmail}`}
                    className="group flex min-w-0 flex-1 items-center gap-4"
                  >
                    <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      Email
                    </span>
                    <span className="truncate text-[15px] text-paper transition-colors group-hover:text-accent sm:text-base">
                      {developerProfile.contactEmail}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent/60 hover:text-paper"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                {/* GitHub */}
                <a
                  href={developerProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-b border-line py-5"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      GitHub
                    </span>
                    <span className="inline-flex items-center gap-2.5 text-[15px] text-paper transition-colors group-hover:text-accent sm:text-base">
                      <GitHubIcon className="h-4 w-4 text-muted" />
                      github.com/kkfaraz
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                    aria-hidden="true"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href={developerProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-b border-line py-5"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      LinkedIn
                    </span>
                    <span className="inline-flex items-center gap-2.5 text-[15px] text-paper transition-colors group-hover:text-accent sm:text-base">
                      <LinkedInIcon className="h-4 w-4 text-muted" />
                      linkedin.com/in/kkfaraz
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                    aria-hidden="true"
                  />
                </a>

                {/* Resume */}
                <Link
                  href={developerProfile.resumePath}
                  className="group flex items-center justify-between gap-4 border-b border-line py-5"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      Resume
                    </span>
                    <span className="inline-flex items-center gap-2.5 text-[15px] text-paper transition-colors group-hover:text-accent sm:text-base">
                      <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
                      View &amp; download CV
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <div className="flex items-start gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
                <span className="relative mt-1 flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <p className="text-[13px] leading-relaxed text-muted">
                  <span className="text-paper">Currently open to new roles.</span>{" "}
                  Based in Pakistan, working remotely worldwide — direct email
                  is the fastest route.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-heading"
              className="rounded-3xl border border-line bg-surface p-6 sm:p-9"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <h3
                  id="contact-form-heading"
                  className="text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl"
                >
                  Send a brief
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  Role · project · collaboration
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-faint/70 transition-colors focus:border-accent/70"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-faint/70 transition-colors focus:border-accent/70"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Share details about the role, AI system, or technical collaboration..."
                  className="w-full resize-none rounded-xl border border-line bg-ink px-4 py-3 text-sm leading-relaxed text-paper placeholder:text-faint/70 transition-colors focus:border-accent/70"
                />
              </div>

              {feedback ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border px-4 py-3.5 text-[13px] leading-relaxed ${
                    status === "delivered" || status === "validated"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                      : "border-rose-400/30 bg-rose-400/10 text-rose-100"
                  }`}
                >
                  <p>{feedback}</p>
                  {status === "validated" && mailtoHref ? (
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-100 transition-colors hover:bg-emerald-400/20"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open prefilled email draft
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Or email {developerProfile.contactEmail}
                </span>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  {status === "submitting" ? "Validating..." : "Send message"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-line py-7 font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {developerProfile.shortName} (
            {developerProfile.fullName})
          </span>
          <span className="hidden lg:inline">{developerProfile.positioning}</span>
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-1.5 transition-colors hover:text-paper"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
