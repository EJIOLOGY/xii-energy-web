# XII Energy and Resources Limited — Final Handover Report

**Date:** 15 December 2026  
**Repository:** `c:\Users\USERR\xii-energy-web`  
**Working Branch:** `develop` (base `HEAD`: `47f70423907d79569ff6bc4ca9c0494698943ed8`)  
**Commits Created:** None (all changes remain uncommitted in the local working tree for owner review)

---

## 1. Executive Summary

- **Completed:**
  - Replaced all 13 route scaffolds with complete, source-backed Next.js 16 App Router pages (`/` with 7 locked modules, `/who-we-are`, `/solutions`, all 7 canonical `/solutions/*` detail pages, `/projects`, `/projects/[slug]`, `/sustainability`, `/contact`), plus placeholder legal routes (`/privacy`, `/terms`, `/cookies`), custom `not-found.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.jpg`, and `icon.png`.
  - Consolidated the seven-pillar taxonomy in [`src/data/solutions.ts`](../src/data/solutions.ts) and derived navigation, quick search, footer quick links, and project filters centrally in [`src/config/navigation.ts`](../src/config/navigation.ts).
  - Centralized contact, office, social, partnership, leadership, and QHSE/CSR configuration in [`src/data/site-config.ts`](../src/data/site-config.ts) with per-field `verified` flags so conflicting or unverified contact data and partner claims do not render publicly.
  - Replaced unverified project/metric claims with an evidence-first portfolio model in [`src/data/project.ts`](../src/data/project.ts) distinguishing `capability` overview records from owner-verified `case-study` records.
  - Rebuilt [`SiteHeader`](../src/components/layout/site-header.tsx) and [`SiteFooter`](../src/components/layout/site-footer.tsx) for keyboard, focus-trap, Escape-key, and `react-hooks/set-state-in-effect` lint compliance.
  - Implemented client/server validation, honeypot/timing/rate-limit spam guards, and the `sendEnquiry()` Resend HTTP API boundary in [`src/lib/email/send-enquiry.ts`](../src/lib/email/send-enquiry.ts) and [`src/app/api/contact/route.ts`](../src/app/api/contact/route.ts).
  - Updated [`README.md`](../README.md) and synced all four `docs/*.md` architecture/design specs to the 7-module homepage and canonical routes (`v2.6` / `v1.3`).
- **Not Completed / Environment Limits:**
  - **`GATE:` status (`design-taste-frontend`):** `GATE: SETUP` / incomplete via `gate.mjs`. Standalone `consistency.mjs` timed out after `180s` spawning local headless Chrome in this environment; browser, viewport (`1440px`–`320px`), keyboard, console, and network QA ran directly via the interactive Chromium browser subagent instead, while static copy verification ran via `copy-lint.mjs` (`0 FAIL` across 8 rendered HTML pages).
  - Live email sending via Resend (credentials absent) and `prefers-reduced-motion: reduce` browser emulation (`page.emulateMedia()` unsupported by the browser sandbox API) could not be executed live.
  - `docs/XII_Energy_Repository_Audit_2026-12-14.pdf` was absent from both the workspace root and `docs/`.

---

## 2. Git State & Proposed Commit Plan

- **Branch:** `develop`
- **Base `HEAD`:** `47f70423907d79569ff6bc4ca9c0494698943ed8`
- **Working Tree Status:** Uncommitted changes across 40 modified files, 11 deleted obsolete files/assets, and newly added files listed below.

### Proposed Commit Plan (for Owner Execution)

1. **`chore(config): add lint ignores, typecheck script, env example, and drop unused deps`**
   - `.gitignore`, `.env.example`, `eslint.config.mjs`, `package.json`, `pnpm-lock.yaml`, `next.config.ts`
2. **`feat(data): unify 7-pillar taxonomy, verified site config, evidence portfolio, and legal slots`**
   - `src/data/solutions.ts`, `src/data/site-config.ts`, `src/data/project.ts`, `src/data/hero-slides.ts`, `src/data/legal.ts`, `src/config/navigation.ts`, delete `src/config/brand.ts`
3. **`perf(assets): convert heavy hero PNGs to WebP and remove starter SVG leftovers`**
   - Add `public/images/hero/slide-01-epc.webp`, `public/images/hero/slide-03-petroleum.webp`; delete `public/images/hero/{slide-01-epc.png,slide-03-petroleum.png}` and `public/{file,globe,next,vercel,window}.svg`
4. **`feat(ui): build design token system, shared UI primitives, and accessible header/footer`**
   - `src/styles/globals.css`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/components/ui/*`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, `src/components/layout/footer-contact-accordion.tsx`, `src/components/sections/contact-cta.tsx`
5. **`feat(home): align 7-module homepage, reduced-motion hero, 3+4 solutions grid, and claim-purged bands`**
   - `src/app/page.tsx`, `src/components/sections/{hero,intro,solutions,operational-excellence,projects,sustainability}.tsx`; delete `src/components/sections/{industries,leadership,partnerships,trust-partnerships,who-we-are}.tsx`
6. **`feat(pages): implement corporate, 7 solution pillar, sustainability, and projects routes`**
   - `src/app/who-we-are/page.tsx`, `src/app/sustainability/page.tsx`, `src/app/solutions/page.tsx`, `src/components/solutions/solution-detail-view.tsx`, `src/app/solutions/*/page.tsx`, `src/app/projects/page.tsx`, `src/app/projects/[slug]/page.tsx`, `src/components/projects/projects-portfolio-view.tsx`
7. **`feat(contact): add enquiry form, validation, Resend API boundary, and legal placeholder routes`**
   - `src/lib/contact-validation.ts`, `src/lib/env.ts`, `src/lib/email/send-enquiry.ts`, `src/app/api/contact/route.ts`, `src/components/contact/contact-form.tsx`, `src/app/contact/page.tsx`, `src/components/legal/legal-page-view.tsx`, `src/app/{privacy,terms,cookies}/page.tsx`
8. **`chore(seo,docs): add sitemap, robots, OG/icon assets, verification script, and sync docs/README`**
   - `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.jpg`, `src/app/opengraph-image.alt.txt`, `src/app/icon.png`, `scripts/verify-links.mjs`, `README.md`, `docs/*.md`

---

## 3. Route Inventory

| Route | Status | Source of Content / Notes |
|---|---|---|
| `/` | Complete (7 locked modules) | `hero-slides.ts`, `solutions.ts`, `project.ts`, `site-config.ts` |
| `/who-we-are` | Complete (`#values`, `#leadership`, `#partnerships`) | `site-config.ts` |
| `/solutions` | Complete (gateway matrix + 3-stage delivery overview) | `solutions.ts` |
| `/solutions/power-generation-distribution` | Complete | `solutions.ts` |
| `/solutions/petroleum-products-supply` | Complete | `solutions.ts` |
| `/solutions/epc-services` | Complete (canonical) | `solutions.ts` |
| `/solutions/offshore-engineering` | Complete | `solutions.ts` |
| `/solutions/marine-logistics` | Complete (restrained to profile evidence) | `solutions.ts` |
| `/solutions/inspection-integrity` | Complete (canonical) | `solutions.ts` |
| `/solutions/fabrication-industrial-manufacturing` | Complete | `solutions.ts` |
| `/projects` | Complete (filter bar synced with `?pillar=`) | `project.ts`, `navigation.ts` |
| `/projects/[slug]` | Complete (`generateStaticParams` + 404 on unknown slug) | `project.ts` |
| `/sustainability` | Complete (HSE, environment, QHSE, CSR) | `site-config.ts` |
| `/contact` | Complete (routing cards + form + `/api/contact`) | `site-config.ts`, `contact-validation.ts` |
| `/privacy`, `/terms`, `/cookies` | Placeholder (`noindex`, omitted from sitemap) | `legal.ts` |
| `/sitemap.xml`, `/robots.txt`, `/_not-found` | Complete | Dynamic Next.js routes & `not-found.tsx` |
| Legacy redirects (`/solutions/engineering-procurement-construction`, `/solutions/inspection-integrity-services`, `/contact-us`) | Verified HTTP `308` to canonical URLs | `next.config.ts` |

---

## 4. Functionality Verified

- **Desktop & mobile navigation:** Verified desktop mega-menu hover and `Enter` / `Escape` keyboard toggle on `"Who we are"` and `"Solutions"`, Search dialog live filtering (`"epc"` matched `/solutions/epc-services`) and `Escape` close, first-`Tab` `"Skip to main content"` visibility (`x=16, y=16`), and mobile drawer drill-down showing all 7 solution pillars.
- **Hero glider:** CSS `@keyframes` progress bar drives slide transitions off the main React render loop (`onAnimationEnd`); tab controls support `ArrowLeft` / `ArrowRight` / `Home` / `End` and Pause/Play toggling.
- **Portfolio filtering & 404 handling:** Clicking `"Offshore Engineering"` on `/projects` updated URL to `?pillar=offshore-engineering` and narrowed 7 cards to 1; `"All Capabilities"` reset to all 7 cards; `/projects/does-not-exist` returned HTTP `404` and rendered the custom 404 page.
- **Contact validation & API route:**
  - Empty form submission halted client-side, focused error summary banner, and displayed 4 field-level validation messages.
  - `POST /api/contact` API tests returned HTTP `400` on empty/invalid email/honeypot submissions, and HTTP `503` when Resend credentials are absent (`"Online enquiry delivery is not enabled yet because email delivery credentials are not configured."`).
  - Browser form submission surfaced that honest `role="alert"` message without claiming delivery.

---

## 5. Visual Decisions, Design-Taste Skill & Assets

- **Reference inspiration:** Chevron-inspired centered header mark, photographic hero restraint, and single-CTA conversion bands; Technip Energies-inspired structured capability index and alternating light/dark 12-column grids; preserved XII `#112019` topographic footer.
- **Skill waivers recorded in `.taste-skill/waivers.json`:**
  1. `grounds` (`section#solutions`): Owner-approved XII Energy Engineering Steel and Offshore Horizon gradient system overrides flat-ground default.
  2. `progress-bar` (`HERO_SLIDES`): Owner-approved hero storyboard glider retained with Pause control and reduced-motion support (homepage Solutions carousel replaced by the 3+4 grid).
- **Asset optimization & fallbacks:**
  - Converted `slide-01-epc.png` (853 KB → 125 KB WebP) and `slide-03-petroleum.png` (2.16 MB → 131 KB WebP).
  - Generated `src/app/opengraph-image.jpg` (`1200x630`, 84.6 KB) and `src/app/icon.png` (`64x64`, 4.0 KB) from approved XII brand assets.
  - Kept `public/images/hero/jjc.jpg` unused pending identification/permission.
  - Pillars lacking supplied imagery (`Power`, `Marine & Logistics`, `Fabrication`) use server-rendered `VisualFrame` gradients (`image: null`) rather than broken image links or misleading stock photography.

---

## 6. Files Added, Changed, or Removed

- **Added:** `src/data/legal.ts`, `src/lib/contact-validation.ts`, `src/lib/env.ts`, `src/lib/email/send-enquiry.ts`, `src/app/api/contact/route.ts`, `src/components/contact/contact-form.tsx`, `src/components/legal/legal-page-view.tsx`, `src/components/projects/projects-portfolio-view.tsx`, `src/components/solutions/solution-detail-view.tsx`, `src/components/layout/footer-contact-accordion.tsx`, `src/components/ui/{breadcrumb,capability-list,eyebrow,page-hero,pillar-card,project-card,section-header,visual-frame}.tsx`, `src/app/{sitemap,robots}.ts`, `src/app/{privacy,terms,cookies}/page.tsx`, `src/app/opengraph-image.{jpg,alt.txt}`, `src/app/icon.png`, `public/images/hero/{slide-01-epc,slide-03-petroleum}.webp`, `scripts/verify-links.mjs`, `.env.example`, `.taste-skill/waivers.json`, and this handover report.
- **Modified:** `src/app/{layout,page,not-found}.tsx`, `src/app/{who-we-are,solutions,projects,sustainability,contact}/page.tsx`, `src/app/projects/[slug]/page.tsx`, all 7 `src/app/solutions/*/page.tsx`, `src/components/layout/{site-header,site-footer}.tsx`, `src/components/sections/{hero,intro,solutions,operational-excellence,projects,sustainability,contact-cta}.tsx`, `src/data/{solutions,site-config,project,hero-slides}.ts`, `src/config/navigation.ts`, `src/styles/globals.css`, `next.config.ts`, `eslint.config.mjs`, `package.json`, `pnpm-lock.yaml`, `.gitignore`, `README.md`, `docs/*.md`.
- **Removed:** Dependencies `framer-motion`, `clsx`, `tailwind-merge`; dead/empty files `src/components/sections/{industries,leadership,partnerships,trust-partnerships,who-we-are}.tsx`, `src/config/brand.ts`; `public/images/hero/{slide-01-epc,slide-03-petroleum}.png`; starter `public/{file,globe,next,vercel,window}.svg`.

---

## 7. Verification Commands & Measured Outcomes

| Check | Outcome | Notes |
|---|---|---|
| `pnpm install --frozen-lockfile` | Exit `0` | Verified lockfile cleanly before final CSS tweak |
| `pnpm lint` | Exit `0` | Clean across project source after final edit |
| `pnpm typecheck` | Exit `0` | `tsc --noEmit` clean after final edit |
| `pnpm build` | Exit `0` | Next.js 16.4.6 Turbopack built 30 static/SSG/API routes after final edit |
| `pnpm audit` | Exit `0` | `No known vulnerabilities found` |
| `node scripts/verify-links.mjs http://localhost:3100` | Exit `0` | Verified 23 internal routes, 20 sitemap URLs, all anchors, 3 permanent redirects (`308`), and unknown slug `404` |
| `node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs` | Exit `0` | `0 FAIL` across 8 rendered pages (`home`, `who-we-are`, `solutions`, `projects`, `sustainability`, `contact`, `epc-services`, `fabrication-industrial-manufacturing`) |
| `consistency.mjs` | Timed out (`>180s`) | Local headless Chrome spawn hung; replaced with interactive Chromium walkthrough |
| Browser responsive/console QA | `0` console errors | Confirmed `0` horizontal overflow at `1440x900`, `1024x768`, `768x1024`, `390x844`, and `320x640` |

---

## 8. Environment Variables & Contact Boundary

Required in `.env.local` / hosting environment (template in `.env.example`):
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SITE_ENV` (`production` on live deployment so `robots.ts` allows indexing)
- `RESEND_API_KEY`
- `CONTACT_FROM` (verified Resend sender domain address)
- `CONTACT_TO_PROJECT`, `CONTACT_TO_PARTNERSHIP`, `CONTACT_TO_GENERAL`
- Optional: `CONTACT_DEV_LOG`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `HCAPTCHA_SECRET_KEY`

*(Note: `/api/contact` uses a single-instance in-memory sliding-window IP rate limiter of 5 requests / 10 minutes.)*

---

## 9. Pending Owner Approvals & Profile Discrepancies

1. **Contact details & RC number (`src/data/site-config.ts`):** Confirm canonical offices, phone numbers (`+234 (0) 803 915 5744` / `+234 (0) 802 333 2818` vs prior `+234 704 496 5784`), working hours, `info@xiienergy.com`, domain `xiienergy.com`, `RC 1624918`, and Abuja mention, then flip `verified: true` on approved entries.
2. **Social URLs:** Populate `SITE_CONFIG.socials` in `src/data/site-config.ts`; footer strip activates automatically once URLs are set.
3. **Legal copy (`src/data/legal.ts`):** Replace `sections: null` for `privacy`, `terms`, and `cookies` (Pages are currently `noindex` and omitted from `sitemap.xml`).
4. **Partners:** Only `NIPCO PLC` (`diesel generator lubricants`) is published; `Diatech Electrical Testing Solutions` and `Shah Engineers & Consultants Pvt. Ltd.` remain gated behind `verified: false`.
5. **Company profile wording & gaps flagged:**
   - Incorporation date PDF text prints `"X16th of October 2019"` (published as `16 October 2019`).
   - Vision and Mission statements lack explicit labels in the PDF layout.
   - `LPFO` expands as `"Low Power Fuel Oil"` in the PDF vs `"Low Pour Fuel Oil"` in earlier code.
   - `CITI` expands as `"Concrete Integrity Test Inspection"` in the PDF vs `"Corrosion & Integrity Technical Inspection"` in earlier code.
   - `"Work Health and Safety Act 2015"` replaced with neutral legislation wording pending Nigerian statutory review.
   - Engr. Lawal Jubril bio prints `MINCE` vs `MNICE` and both Graduate/Prospecting Corporate vs Corporate Member for NSE; no portrait is shown (`jjc.jpg` held unused).
   - `Marine & Logistics` remains scoped to haulage/logistics/marine-sector manufacturing until vessel/base documentation is supplied; geographic copy avoids unverified regions beyond Nigeria and the south-west geo-political zone.
   - Named client case studies (and civil/geotechnical projects listed on PDF p.5 if intended for publication) remain pending verified scope, outcomes, and client permission in `src/data/project.ts`.
6. **Release branch risk:** `origin/main` sits behind `develop` at `7ce1628`. Review working-tree changes, create commits per §2, verify DNS/Resend/legal inputs, and confirm production deployment branch rules before merging or deploying.
