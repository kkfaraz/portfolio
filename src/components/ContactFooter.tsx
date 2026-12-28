"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Copy,
  Check,
  Send,
  Terminal,
  FileText,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { developerProfile } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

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
      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message ?? "Unable to dispatch message. Please verify your inputs."
        );
        return;
      }

      setStatus("sent");
      setFeedback(
        data.message ??
          "Transmission received. Thank you for reaching out — I will respond shortly."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please use direct email.");
    }
  }

  return (
    <footer
      id="contact"
      className="border-t border-[#1F2937] bg-[#0B0F19] pt-16 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            04 // Direct Contact &amp; Terminal
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s Architect Something Production-Grade
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Terminal Card + One-Click Email Copy + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827]/85 p-6 backdrop-blur-md lg:col-span-5"
          >
            <div>
              {/* Terminal Header Bar */}
              <div className="mb-5 flex items-center justify-between border-b border-[#1F2937] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  faraz@ai-sys: ~/contact
                </span>
              </div>

              {/* Terminal Snippets */}
              <div className="space-y-2 rounded-xl border border-[#1F2937] bg-[#0B0F19] p-4 font-mono text-xs">
                <p className="text-slate-400">
                  <span className="text-cyan-400">$</span> whoami
                </p>
                <p className="text-slate-200">
                  {developerProfile.shortName} ({developerProfile.fullName})
                </p>
                <p className="pt-1 text-slate-400">
                  <span className="text-cyan-400">$</span> system --status
                </p>
                <p className="text-emerald-300">
                  READY // Available for AI Engineering &amp; Systems Roles
                </p>
                <p className="pt-1 text-slate-400">
                  <span className="text-cyan-400">$</span> focus --domains
                </p>
                <p className="text-indigo-300">
                  [&quot;Agentic AI&quot;, &quot;Open-Vocab Vision&quot;,
                  &quot;Full-Stack AI&quot;]
                </p>
              </div>

              {/* One-Click Email Copy */}
              <div className="mt-6">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                      {developerProfile.contactEmail}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 font-mono text-xs text-indigo-200 transition-colors hover:bg-indigo-500/20"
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
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#1F2937] pt-5">
              <a
                href={developerProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-indigo-500/60 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-indigo-400" />
                GitHub
              </a>
              <a
                href={developerProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-500/60 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                LinkedIn
              </a>
              <Link
                href={developerProfile.resumePath}
                className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-white"
              >
                <FileText className="h-4 w-4 text-emerald-400" />
                Resume
              </Link>
            </div>
          </motion.div>

          {/* Right: Direct Contact Form with Instant Feedback */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#1F2937] bg-[#111827]/85 p-6 backdrop-blur-md lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Send a Direct Message
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                POST /api/contact
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-slate-300"
              >
                Project Scope or Role Details
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your AI system, agent workflow, or engineering team..."
                className="w-full resize-none rounded-xl border border-[#1F2937] bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-4 rounded-xl border px-4 py-3 font-mono text-xs ${
                  status === "sent"
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/35 bg-rose-500/10 text-rose-300"
                }`}
              >
                {feedback}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-slate-500">
                Instant response validation enabled
              </span>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Dispatching..." : "Dispatch Message"}
              </button>
            </div>
          </motion.form>
        </div>

        {/* Bottom Terminal Footer Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#1F2937]/80 pt-6 font-mono text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-indigo-400" />
            <span>
              &copy; {new Date().getFullYear()} {developerProfile.shortName} (
              {developerProfile.fullName})
            </span>
          </div>
          <span>
            Built with Next.js · TypeScript · Tailwind CSS · Vercel SSR
          </span>
        </div>
      </div>
    </footer>
  );
}
