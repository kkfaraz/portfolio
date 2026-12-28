import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { developerProfile, siteConfig } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle =
  "Muhammad Faraz | AI Engineer — Agentic AI, Machine Learning & Computer Vision";
const siteDescription =
  "Muhammad Faraz is an AI Engineer specializing in agentic AI systems, LLM applications, machine learning, computer vision and intelligent software engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteTitle,
    template: "%s | Muhammad Faraz",
  },
  description: siteDescription,
  applicationName: "Muhammad Faraz — AI Engineer",
  authors: [{ name: developerProfile.displayName, url: siteConfig.url }],
  creator: developerProfile.displayName,
  publisher: developerProfile.displayName,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Muhammad Faraz",
    "Faraz Khokhar",
    "Muhammad Faraz Liaqat Ali",
    "AI Engineer",
    "Agentic AI",
    "LLM Engineer",
    "Machine Learning Engineer",
    "Computer Vision Engineer",
    "LangGraph",
    "LangChain",
    "RAG",
    "MCP",
    "Open-Vocabulary Object Detection",
    "Grounding DINO",
    "CLIP",
    "SAM",
    "FastAPI",
    "Python",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteConfig.url,
    siteName: "Muhammad Faraz — AI Engineer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@kkfaraz",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personId = `${siteConfig.url}/#person`;
  const websiteId = `${siteConfig.url}/#website`;
  const profilePageId = `${siteConfig.url}/#profilepage`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: siteConfig.url,
        name: siteTitle,
        description: siteDescription,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: developerProfile.displayName,
        alternateName: [
          developerProfile.formerDisplayName,
          developerProfile.fullName,
        ],
        jobTitle: "AI Engineer",
        description: siteDescription,
        url: siteConfig.url,
        image: `${siteConfig.url}${developerProfile.profileImage}`,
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
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        knowsAbout: [
          "Agentic AI",
          "LangGraph",
          "Large Language Models",
          "Retrieval-Augmented Generation",
          "Model Context Protocol",
          "Computer Vision",
          "Open-Vocabulary Object Detection",
          "Machine Learning",
          "PyTorch",
          "Python",
          "FastAPI",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: "Muhammad Faraz — AI Engineer",
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="cosmic-field min-h-screen font-sans text-paper selection:bg-accent/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
