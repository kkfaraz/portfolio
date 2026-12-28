import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { developerProfile, siteConfig } from "@/data/portfolio";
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
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Faraz Khokhar | AI Engineer — Agentic AI, Machine Learning & Computer Vision",
    template: "%s | Faraz Khokhar",
  },
  description:
    "AI Engineer building agentic AI systems, LLM applications, computer vision pipelines, and intelligent software products.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Faraz Khokhar",
    "Muhammad Faraz Liaqat Ali",
    "AI Engineer",
    "Agentic AI",
    "Machine Learning",
    "Computer Vision",
    "LangGraph",
    "LangChain",
    "RAG",
    "MCP",
    "Open-Vocabulary Object Detection",
    "Grounding DINO",
    "CLIP",
    "SAM",
    "FastAPI",
  ],
  authors: [{ name: developerProfile.shortName, url: siteConfig.url }],
  creator: developerProfile.shortName,
  openGraph: {
    title:
      "Faraz Khokhar | AI Engineer — Agentic AI, Machine Learning & Computer Vision",
    description:
      "AI Engineer building agentic AI systems, LLM applications, computer vision pipelines, and intelligent software products.",
    url: siteConfig.url,
    siteName: "Faraz Khokhar — AI Engineer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Faraz Khokhar | AI Engineer — Agentic AI, Machine Learning & Computer Vision",
    description:
      "AI Engineer building agentic AI systems, LLM applications, computer vision pipelines, and intelligent software products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: developerProfile.shortName,
    alternateName: developerProfile.fullName,
    jobTitle: "AI Engineer",
    description: developerProfile.summary,
    url: siteConfig.url,
    email: `mailto:${developerProfile.contactEmail}`,
    sameAs: [developerProfile.github, developerProfile.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "GIFT University",
    },
    worksFor: {
      "@type": "Organization",
      name: "Blockrithms",
    },
    knowsAbout: [
      "Agentic AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Computer Vision",
      "Open-Vocabulary Object Detection",
      "Machine Learning",
      "Python",
      "FastAPI",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#09090B] text-zinc-50 font-sans selection:bg-blue-500/25 selection:text-blue-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
