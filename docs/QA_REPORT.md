# QA & Deployment Readiness Report

**Scope:** Complete Project Archive, 21 archive detail routes, navigation renumbering, and integration with the existing Muhammad Faraz portfolio.  
**Tested build:** Local production build (`npm run build`, `next start -p 3100`) on 28 December 2026.  
**Browser:** Headless Microsoft Edge driven over CDP. All checks below were run against the production build, not the dev server.

---

## 1. Static checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass — no TypeScript errors |
| `npm run lint` | Pass — no ESLint warnings or errors |
| `npm run build` | Pass — compiled, TypeScript checked, 37 static pages generated |
| New dependencies | None — `package.json` / `package-lock.json` unchanged |
| Commit / deploy | Not performed |

Build route summary:

- `/` — static
- `/resume` — static
- `/projects/[slug]` — 6 static flagship case studies
- `/archive/[slug]` — 21 static archive records (19 projects + 2 manuscripts)
- `/api/contact` — dynamic route handler
- `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/opengraph-image` — generated

---

## 2. Route and content checks

| Check | Result |
| --- | --- |
| All 21 `/archive/[slug]` routes return HTTP 200 | Pass |
| Every archive page contains verification and limitations sections | Pass (21/21) |
| Unknown archive slug returns 404 | Pass — `/archive/not-a-real-entry` |
| Flagship slug requested under `/archive/` returns 404 | Pass — `/archive/x-intel`; flagship lives at `/projects/x-intel` |
| Unknown flagship slug returns 404 | Pass — `/projects/not-a-real-entry` |
| `/sitemap.xml` returns 200 and lists 29 URLs | Pass — home, resume, 6 flagship pages, 21 archive pages |
| Contact API validation still returns 400 for invalid payloads | Pass — `{"ok":false,"message":"Please provide your name (2-120 characters)."}` |
| Archive page metadata (title, canonical, description, Open Graph, Twitter image) | Pass for representative internal, public, manuscript and naming-mismatch records |
| Client-side navigation from an archive row to its detail page | Pass — row click navigates to `/archive/rule-based-ai-chatbot` and renders its H1 |

The 21 archive detail pages each render 10 numbered sections. Manuscript records swap project-specific labels for research-appropriate labels (for example “Research problem”, “Methodology”, “Current evidence”, “Current status”).

---

## 3. Archive interaction checks

| Check | Result |
| --- | --- |
| Default archive view | 27 entries listed; label reads “27 works — 25 projects · 2 manuscripts” |
| Filter counts | All Projects 27 · Agentic AI 6 · LLM & RAG 4 · Computer Vision 6 · Machine Learning 10 · AI Automation 7 · Voice AI 1 · Data Science 6 · Research 7 · SaaS / Product Engineering 5 · Software Engineering 6 |
| Filter list contents match counts | Pass — after transitions settle, rendered row counts match each live label |
| Reset to All Projects | Pass — returns to 27 rows and the original count label |
| Filters are multi-category | Yes — entries can appear in more than one filter, so filter counts are intentionally not additive to 27 |
| Desktop hover preview changes | Pass — hovering Corithm updates the preview to Corithm with its `ProjectArt` schematic; hovering FD-MVNet switches to the typographic “Archive project record” preview |
| Keyboard focus / Tab changes preview | Pass — tabbing to the next row updates the preview title to that row |
| Flagship preview has schematic label | Pass — “Code-drawn schematic — not a screenshot” |
| Non-flagship preview has no fabricated screenshot | Pass — displays typographic record header, explicit “No public screenshot” note, summary, contribution, stack, verification and detail CTA |
| Mobile Voice AI filter tap | Pass — 1 row (Toothsi record), no horizontal overflow |
| Mobile archive layout | Pass — 27 rows, preview aside hidden, mobile row summaries visible, all 11 filter buttons fit |

---

## 4. Responsive and navigation QA

Tested widths for the homepage header and layout: **1440, 1280, 1100, 768, 360 px**.

| Width | Header behaviour | Horizontal overflow |
| --- | --- | ---: |
| 1440 | Full 9-item nav (`About … Contact`), no hamburger | 0 px |
| 1280 | Full nav still fits, no hamburger | 0 px |
| 1100 | Primary nav hidden; hamburger shown | 0 px |
| 768 | Primary nav hidden; hamburger shown | 0 px |
| 360 | Primary nav hidden; hamburger shown | 0 px |

- The mobile menu lists all nine links with their section indices: About 01, Work 02, Archive 03, Engineering 04, Expertise 05, Experience 06, Research 07, Notes 08, Contact 09.
- Scroll spy on desktop highlights **Archive** when the archive section is in view.
- All 21 archive detail pages were checked at **390 × 844**: `scrollWidth === clientWidth` on every page.
- Representative archive detail pages were also checked at 1440 px: zero horizontal overflow.
- An initial mobile-detail overflow of 36 px caused by long linked URLs in the “Links & documentation” list was fixed by allowing URL text to wrap (`break-all`) and adding `min-w-0` constraints to the grid item and link rows. The re-run passed on all 21 pages.

Accessibility observations:

- Archive filters are native `<button>` elements in a labelled group with `aria-pressed`.
- Live result count uses `aria-live="polite"`.
- Archive list is an ordered list of links; preview is an `<aside>` with an accessible name on desktop.
- Keyboard Tab activity updates the desktop preview, and focus rings are preserved (`focus-visible:ring` on archive rows).
- Section headings and numbered labels follow the existing heading hierarchy; each archive detail page keeps one H1.
- “Skip to content” remains the first focusable element.

---

## 5. Reduced-motion QA

With `prefers-reduced-motion: reduce`:

- Archive list rows show `animation-name: none` and `transition-duration: 0s` for CSS transitions.
- The 27 rows still render and the preview still switches content.
- Framer Motion animations in the archive are collapsed to near-zero duration (`0.01s`) and vertical offsets are removed when reduced motion is requested.
- No runtime console errors were recorded in reduced-motion mode.

---

## 6. Animation system

- **Engine:** existing Motion for React (`framer-motion` 15.0.3); no new animation library or dependency.
- **Homepage route transition:** retained opacity-only template transition.
- **Archive:**
  - filter pill uses a shared `layoutId` spring;
  - list rows enter/exit with opacity plus a small vertical offset and a capped stagger (max 0.16s);
  - desktop preview crossfades/slides on entry with `AnimatePresence mode="wait"`;
  - hover cues use CSS transitions on rails, arrows and row backgrounds rather than continuous motion.
- **Restraint:** no project artwork zoom, crop, stretch or hover-scale; no scroll-jacking; reduced-motion collapses transforms and shortens durations.

---

## 7. Image-preservation verification

| Asset / surface | Verification |
| --- | --- |
| `public/images/profile.png` | Unchanged (`git diff -- public/images/profile.png` empty); still rendered via `next/image` with its original aspect ratio |
| Original project screenshots | None exist in the repository; nothing was invented or downloaded |
| Flagship cards and archive preview | Use `ProjectArt`, generated SVG schematics with a visible “Code-drawn schematic — not a screenshot” label |
| Flagship case studies | Continue to use the existing full-aspect `ProjectArt` render; no crop or zoom classes added |
| Non-flagship archive previews | Typographic record panels with explicit “No public screenshot is attached to this record” text |
| New raster images | None added |

---

## 8. Content and confidentiality QA

- Internal/client records (Toothsi, Instagram/LinkedIn prospecting, RAG document chatbots, MindGuard) contain no client names beyond the existing professional record, no prompts, no account lists, no patient data, no proprietary assets and no unsupported deployment or clinical claims.
- Toothsi `<200 ms` is described as a design target from internal notes, not an achieved benchmark.
- The two manuscripts are labelled **in progress** with no publication, preprint, DOI or venue claim.
- The Syntecxhub naming swap is explicitly noted on the affected detail pages.
- FD-MVNet carries the “Attribution to Confirm” status and explains the README/HassanRasheed91 discrepancy.
- Future Education System 2035 is described as an exhibition prototype with AI features at concept/demo level; team boundaries and licence-file mismatch are noted.

---

## 9. Performance and deployment readiness

**Observed:**

- All public pages are pre-rendered at build time; archive detail pages use `generateStaticParams`.
- No new dependencies or client libraries were added.
- Archive filtering is in-memory over 27 records; no additional network requests are made by the archive UI.
- Project visuals are inline SVG / CSS rather than added raster assets.
- No console errors were recorded across homepage, archive interaction, detail-page and reduced-motion runs.
- Production build and start both succeeded locally.

**Not measured / not claimed:**

- No Lighthouse score or field Core Web Vitals measurement was run in this audit.
- Production deployment, Vercel project settings and domain configuration were not touched.
- No performance improvement is claimed beyond the static rendering, zero new dependencies and lightweight archive interaction described above.

**Deployment readiness:** code-complete and locally verified. Before deploying, resolve or accept the one open content-verification item (NexlTech internship months), and ideally confirm the FD-MVNet attribution and Future Education licence/team notes.

---

## 10. Open verification items carried into the site

1. **NexlTech dates:** exact months still unresolved (Apr–Dec 2025 vs six-month record). Site currently displays `2025` only, with a `TODO(verify)` in `src/data/portfolio.ts`.
2. **FD-MVNet attribution:** confirm collaboration/credit split with the author referenced in the README.
3. **Future Education System 2035:** confirm team contribution boundaries and whether an MIT LICENSE file should exist.
4. **Private/internal flagship evidence:** private repositories cannot be independently re-audited from public GitHub; their case-study content remains based on existing portfolio records and is labelled private/internal.
