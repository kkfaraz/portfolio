# Muhammad Faraz — AI Engineer Portfolio (`kkfaraz/portfolio`)

Cinematic, editorial portfolio for **Muhammad Faraz**, AI Engineer working across agentic AI systems, LLM applications, machine learning, computer vision and intelligent software engineering. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion for React (`framer-motion`)** and **lucide-react**, and configured for Vercel SSR and image optimization.

## Identity & Focus

- **Display name:** Muhammad Faraz (formal identity: Muhammad Faraz Liaqat Ali; formerly published as Faraz Khokhar, kept only as an alternate name in structured data)
- **Role:** AI Engineer · Agentic AI, Machine Learning & Computer Vision
- **Repository:** `https://github.com/kkfaraz/portfolio`
- **Core stack:** Python, LangGraph, FastMCP, FastAPI, Next.js, TypeScript, Grounding DINO, CLIP, SAM, n8n, Docker, PostgreSQL / Supabase
- **Sources of truth:** profile copy, flagship case studies, experience and education live in `src/data/portfolio.ts`; the canonical master project registry for every archive entry lives in `src/data/projects.ts`. Archive counts, filters and detail routes are generated from the registry.
- **Project coverage:** 27 verified works — 25 projects (6 flagship case studies + 19 archived applied AI, data-science and software projects) and 2 research manuscripts. See [`docs/PROJECT_INVENTORY.md`](docs/PROJECT_INVENTORY.md) for the discovery log, reconciliation table, excluded repositories and verification caveats, and [`docs/QA_REPORT.md`](docs/QA_REPORT.md) for the route, interaction, responsive, accessibility, reduced-motion, image-preservation and deployment-readiness checks.

## Design System

- **Theme:** near-black ink (`#07070A`), graphite surfaces, warm off-white paper (`#F4F3EF`), restrained blue accent (`#6D8BFF`) with a secondary violet, hairline borders, a fixed cosmic starfield/nebula layer behind transparent sections, and an editorial grid backdrop. Tokens are defined in `src/app/globals.css` via Tailwind v4 `@theme inline`.
- **Typography:** Geist (sans), Instrument Serif (italic display accents) and JetBrains Mono (labels/code), loaded through `next/font`.
- **Motion:** hero word reveal, canvas neural field (`HeroCanvas`) with pointer glow (`CursorGlow`), CSS route fade (`template.tsx`), scroll reveals (`Reveal` / `SplitWords`), sticky floating nav with active-section tracking and scroll progress, animated project filtering, sequentially stepped architecture diagrams, and lightbox transitions.
- **Reduced motion:** `MotionConfig reducedMotion="user"` plus CSS media-query overrides; the canvas paints a single static frame, route fades are removed, stars stop twinkling and diagrams do not autoplay when the user prefers reduced motion.
- **Image policy:** original files are never edited. The only source photograph (`public/images/profile.png`, 1672×941) is rendered complete at its intrinsic ratio (`width`/`height`, `object-contain`, no `fill`, no crop, no hover scale) with a full-resolution lightbox. Project covers are code-drawn SVG schematics generated from the documented pipelines — not fabricated screenshots.

## Sections

- **Hero:** positioning line, "Muhammad Faraz / Engineering Intelligence." editorial headline, supporting headline, professional introduction, focus pillars, full-frame portrait plate with lightbox, CTAs and social links.
- **About:** editorial introduction, six engineering focus areas and an evidence band sourced from verified profile data.
- **Selected Work (02):** 6 flagship case studies from `src/data/portfolio.ts` (3 featured editorial rows + 3 compact cards on "All"), category filters, per-project generated SVG schematics (`ProjectArt`, never scaled on hover), and a quick-view architecture dialog.
- **Complete Project Archive (03):** all 27 registry entries shown by default, domain filters with live counts, a numbered interactive list with a desktop live-preview panel (flagship schematic or typographic archive card), and mobile rows that carry their own summary. Non-flagship entries never fabricate screenshots.
- **How I Engineer (04):** tabbed, stepped architecture flows for the flagship projects using the real `pipeline` data.
- **Technical Arsenal (05):** tabbed expertise domains with proficiency tiers.
- **Experience (06):** chronological roles and research contributions with verification notes.
- **Education & Research (07):** degree, FYP distinction, coursework and the two in-progress manuscript records with links to their archive detail pages.
- **Engineering Notes (08):** accordion of working principles.
- **Contact (09):** closing CTA, email/phone/social channels, copy-email action and the `/api/contact` form (falls back to a mailto draft when `RESEND_API_KEY` is not configured).
- **Flagship case studies:** `/projects/[slug]` editorial pages with numbered sections, sticky desktop contents with scroll-spy, sticky mobile section chips (`CaseStudyNav`), the shared `ArchitectureFlow`, data flow, challenges, evaluation, limitations and next-project navigation.
- **Archive detail pages:** `/archive/[slug]` concise records for the 19 archived projects and 2 manuscripts — verification and provenance, problem, why it matters, contribution, approach, workflow, challenges, evaluation, results, status, limitations and links. Content depth follows available evidence rather than padding every entry into a flagship case study.
- **Resume:** `/resume` restyled to match, with a print button (`PrintResumeButton`).
- **SEO:** title "Muhammad Faraz | AI Engineer — Agentic AI, Machine Learning & Computer Vision", the matching description, Open Graph/Twitter metadata, a dynamic `/opengraph-image`, `src/app/icon.svg` favicon, JSON-LD (`ProfilePage`, `Person`, `WebSite`), case-study and archive metadata, `sitemap.ts` (home, resume, six flagship routes and 21 archive routes) and `robots.ts`.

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

To move to a cleaner URL (suggested target: `muhammadfaraz.vercel.app`; alternatives: `kkfaraz.vercel.app` or `farazkhokhar.vercel.app`):

1. In the Vercel dashboard open the project → **Settings → General → Project Name**, change it, and save. If the resulting `*.vercel.app` hostname is already taken, Vercel will reject it; fall back to the alternative.
2. Add the new production URL under **Settings → Domains** (Vercel keeps the old `*.vercel.app` alias working alongside the new one).
3. Set `NEXT_PUBLIC_SITE_URL=https://<new-host>` in **Settings → Environment Variables** for Production (and Preview if desired), then trigger a redeploy so metadata, JSON-LD, sitemap, robots and the OG image use the new origin.
4. Verify the new URL (page loads, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, contact route) before sharing it. Keep the old deployment untouched until then.
5. Only after verification, update `siteConfig.url`'s fallback in `src/data/portfolio.ts` and `README.md` to the new host; leaving it as the old default merely keeps `NEXT_PUBLIC_SITE_URL` as the override.
