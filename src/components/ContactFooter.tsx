"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  Send,
  FileText,
  Mail,
  ArrowUp,
  ExternalLink,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { developerProfile } from "@/data/portfolio";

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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
      };

      if (!res.ok || !data.ok) {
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
            "Inquiry validated. Click below to open your email client or copy my address directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while validating form. Please email directly.");
    }
  }

  return (
    <footer
      id="contact"
      className="border-t border-zinc-800 bg-[#0D0D10] pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
              06 // Contact
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Open to AI Engineering roles, agentic system builds, and applied
              computer vision collaborations.
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Resume */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">
                  Direct Channels
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {developerProfile.location} · {developerProfile.availabilityText}
                </p>
              </div>

              {/* Email Copy Box */}
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Email
                </p>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5">
                  <a
                    href={`mailto:${developerProfile.contactEmail}`}
                    className="flex min-w-0 items-center gap-2 text-sm text-zinc-200 hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {developerProfile.contactEmail}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-zinc-600"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social & Resume Links */}
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Links &amp; Resume
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={developerProfile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2 font-mono">
                      <GitHubIcon className="h-4 w-4 text-zinc-300" />
                      github.com/kkfaraz
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                  <a
                    href={developerProfile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2 font-mono">
                      <LinkedInIcon className="h-4 w-4 text-blue-400" />
                      linkedin.com/in/kkfaraz
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                  <Link
                    href={developerProfile.resumePath}
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-300 transition-colors hover:border-blue-500/50 hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2 font-mono">
                      <FileText className="h-4 w-4 text-blue-400" />
                      View / Print Resume (PDF)
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Accessible Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-zinc-800 bg-[#111114] p-6 lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-base font-semibold text-zinc-100">
                Send an Inquiry
              </h3>
              <span className="font-mono text-[11px] text-zinc-500">
                Validated via /api/contact
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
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
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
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
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, AI system, or technical collaboration..."
                className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-4 rounded-lg border px-4 py-3 text-xs ${
                  status === "delivered" || status === "validated"
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/35 bg-rose-500/10 text-rose-300"
                }`}
              >
                <p>{feedback}</p>
                {status === "validated" && mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="mt-2 inline-flex items-center gap-1.5 rounded border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] text-emerald-200 hover:bg-emerald-500/25"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Prefilled Email Draft
                  </a>
                )}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-zinc-500">
                Direct email: {developerProfile.contactEmail}
              </span>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Validating..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-zinc-800/80 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {developerProfile.shortName} (
            {developerProfile.fullName})
          </span>
          <span>
            {developerProfile.positioning}
          </span>
        </div>
      </div>
    </footer>
  );
}
