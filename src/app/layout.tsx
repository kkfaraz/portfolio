import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Faraz Khokhar | AI Systems Engineer & Agentic AI Architect",
  description:
    "Portfolio of Faraz Khokhar (Muhammad Faraz Liaqat Ali) — AI Systems Engineer specializing in Autonomous Multi-Agent Workflows (LangGraph, FastMCP), Open-Vocabulary Computer Vision (Grounding DINO, CLIP, SAM), and Full-Stack AI Systems.",
  keywords: [
    "Faraz Khokhar",
    "Muhammad Faraz Liaqat Ali",
    "AI Systems Engineer",
    "Agentic AI",
    "LangGraph",
    "Computer Vision",
    "Open-Vocabulary Object Detection",
    "Grounding DINO",
    "CLIP",
    "SAM",
    "FastAPI",
    "Next.js",
  ],
  openGraph: {
    title: "Faraz Khokhar | AI Systems Engineer & Agentic AI Architect",
    description:
      "Architecting Autonomous AI Agents & Production Vision Systems.",
    siteName: "kkfaraz/portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
