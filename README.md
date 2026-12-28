# Faraz Khokhar — AI Engineer Portfolio (`kkfaraz/portfolio`)

Cinematic, editorial portfolio for **Faraz Khokhar**, AI Engineer working across agentic AI systems, LLM applications, machine learning, computer vision and intelligent software engineering. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion for React (`framer-motion`)** and **lucide-react**, and configured for Vercel SSR and image optimization.

## Identity & Focus

- **Developer:** Faraz Khokhar (Muhammad Faraz)
- **Role:** AI Engineer · Agentic AI & Computer Vision
- **Repository:** `https://github.com/kkfaraz/portfolio`
- **Core stack:** Python, LangGraph, FastMCP, FastAPI, Next.js, TypeScript, Grounding DINO, CLIP, SAM, n8n, Docker, PostgreSQL / Supabase
- **Source of truth:** all copy, project data, pipeline stages, metrics and credentials live in `src/data/portfolio.ts`

## Design System

- **Theme:** near-black ink (`#08090C`), graphite surfaces, warm off-white paper (`#F4F1EA`), restrained blue accent (`#6D8BFF`) with a secondary violet, hairline borders and an editorial grid backdrop. Tokens are defined in `src/app/globals.css` via Tailwind v4 `@theme inline`.
- **Typography:** Geist (sans), Instrument Serif (italic display accents) and JetBrains Mono (labels/code), loaded through `next/font`.
- **Motion:** hero word reveal, canvas neural field (`HeroCanvas`) with pointer glow (`CursorGlow`), scroll reveals (`Reveal` / `SplitWords`), sticky floating nav with active-section tracking and scroll progress, animated project filtering, and sequentially stepped architecture diagrams.
- **Reduced motion:** `MotionConfig reducedMotion="user"` plus CSS media-query overrides; the canvas paints a single static frame and diagrams do not autoplay when the user prefers reduced motion.

## Sections

- **Hero:** oversized editorial headline, focus pillars, portrait (`public/images/profile.webp`), CTAs and social links.
- **Highlights strip:** evidence band sourced from verified profile data.
- **Selected Work:** 6 projects from `src/data/portfolio.ts` (3 featured editorial rows + 3 compact cards on "All"), category filters, per-project generated SVG cover art (`ProjectArt`), and a quick-view architecture dialog.
- **How I Engineer:** tabbed, stepped architecture flows for the featured projects using the real `pipeline` data.
- **Technical Arsenal:** tabbed expertise domains with proficiency tiers.
- **Experience & Education:** timeline plus education, research and credentials.
- **Engineering Notes:** accordion of working principles.
- **Contact:** closing CTA, email/phone/social channels, copy-email action and the `/api/contact` form (falls back to a mailto draft when `RESEND_API_KEY` is not configured).
- **Case studies:** `/projects/[slug]` editorial pages with numbered sections, sticky contents, the shared `ArchitectureFlow`, data flow, challenges, evaluation, limitations and next-project navigation.
- **Resume:** `/resume` restyled to match, with a print button (`PrintResumeButton`).
- **SEO:** title "Faraz Khokhar — AI Engineer | Agentic AI & Computer Vision", the matching description, Open Graph/Twitter metadata, a dynamic `/opengraph-image`, JSON-LD (`ProfilePage`, `Person`, `WebSite`), `sitemap.ts` and `robots.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin used by metadata, JSON-LD, sitemap, robots and the OG image | `https://portfolio-psi-lovat-65.vercel.app` |
| `RESEND_API_KEY` | Optional Resend key for `/api/contact` email delivery | unset (mailto fallback) |

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying & Renaming the Vercel Project (procedure only — not performed here)

The default `siteConfig.url` still points at the currently live deployment (`https://portfolio-psi-lovat-65.vercel.app`). Nothing in this repository renames the Vercel project or claims a new domain is live.

To move to a cleaner URL (suggested target: `farazkhokhar.vercel.app`; alternative: `kkfaraz.vercel.app`):

1. In the Vercel dashboard open the project → **Settings → General → Project Name**, change it, and save. If the resulting `*.vercel.app` hostname is already taken, Vercel will reject it; fall back to the alternative.
2. Add the new production URL under **Settings → Domains** (Vercel keeps the old `*.vercel.app` alias working alongside the new one).
3. Set `NEXT_PUBLIC_SITE_URL=https://<new-host>` in **Settings → Environment Variables** for Production (and Preview if desired), then trigger a redeploy so metadata, JSON-LD, sitemap, robots and the OG image use the new origin.
4. Verify the new URL (page loads, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, contact route) before sharing it. Keep the old deployment untouched until then.
5. Only after verification, update `siteConfig.url`'s fallback in `src/data/portfolio.ts` and `README.md` to the new host; leaving it as the old default merely keeps `NEXT_PUBLIC_SITE_URL` as the override.
