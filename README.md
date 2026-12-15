# XII Energy and Resources Limited — Corporate Website

Corporate web platform for **XII Energy and Resources Limited** (*Engineering Confidence. Powering Progress.*), built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.

---

## Stack & Prerequisites

- **Node.js:** `22+` (verified on `v26.13.1`)
- **Package Manager:** `pnpm` (`12.x`, locked via `pnpm-lock.yaml`)
- **Framework:** Next.js `16.4.6` (App Router + Turbopack CSS pipeline)
- **UI & Styling:** React `19.3.0`, Tailwind CSS `4.3.3`, `lucide-react`
- **Fonts:** `Manrope` (700/800), `Inter` (400/500/600), and `IBM Plex Mono` (400/500/600) loaded via `next/font/google`

---

## Local Development & Verification Scripts

```bash
pnpm install --frozen-lockfile   # Install exact locked dependencies
pnpm dev                         # Start development server at http://localhost:3000
pnpm lint                        # Run ESLint across project source
pnpm typecheck                   # Run TypeScript compiler check (tsc --noEmit)
pnpm build                       # Build optimized production bundle
pnpm start                       # Serve production build locally
```

---

## Architecture & Central Content Governance

| Path | Purpose |
|---|---|
| `src/data/solutions.ts` | Single source of truth for all seven approved capability pillars and canonical routes |
| `src/config/navigation.ts` | Header, mobile drawer, quick search, footer quick links, and project filters derived from `solutions.ts` |
| `src/data/site-config.ts` | Central site configuration with per-field `verified` flags for contacts, offices, partners, leadership, and QHSE/CSR text |
| `src/data/project.ts` | Evidence-first portfolio model (`capability` vs verified `case-study` records) |
| `src/data/legal.ts` | Owner-managed placeholders for `/privacy`, `/terms`, and `/cookies` |
| `src/data/hero-slides.ts` | Hero storyboard slide content and constant `<h1>` headline |
| `src/lib/email/send-enquiry.ts` | `sendEnquiry()` provider boundary defaulting to the Resend HTTP API |
| `src/app/api/contact/route.ts` | Server-side validation, honeypot/timing/IP rate limiting, and enquiry delivery endpoint |
| `docs/` | Sitemap v2.6, Master Architecture v2.6, Art Direction v1.3, UI Spec v2.6, and source Company Profile PDF |

### Homepage Structure (7 Content Modules)

1. Hero (`src/components/sections/hero.tsx`)
2. Intro / Who We Are (`src/components/sections/intro.tsx`)
3. Solutions Overview (`src/components/sections/solutions.tsx` — 3+4 architectural grid)
4. Operational Excellence (`src/components/sections/operational-excellence.tsx`)
5. Featured Projects (`src/components/sections/projects.tsx` — profile capability records)
6. Sustainability (`src/components/sections/sustainability.tsx` — QHSE & CSR overview)
7. Contact CTA (`src/components/sections/contact-cta.tsx`)

---

## Contact Form Delivery & Environment Variables

Enquiries submitted at `/contact` post to `POST /api/contact`, which validates inputs on the server and delegates email delivery to `sendEnquiry()` in `src/lib/email/send-enquiry.ts` using **Resend's HTTP API**.

Copy `.env.example` to `.env.local` and configure:

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site origin (e.g. `https://xiienergy.com`) used for `metadataBase`, `sitemap.xml`, `robots.txt`, and JSON-LD |
| `NEXT_PUBLIC_SITE_ENV` | Production | Set to `"production"` only on the live deployment so `robots.txt` allows crawling |
| `RESEND_API_KEY` | For live delivery | API key from your Resend account with verified domain DNS (`SPF` / `DKIM`) |
| `CONTACT_FROM` | For live delivery | Verified sender address on your domain (e.g. `website@xiienergy.com`) |
| `CONTACT_TO_PROJECT` | For live delivery | Receiving inbox for Project & Tender enquiries (falls back to `CONTACT_TO_GENERAL`) |
| `CONTACT_TO_PARTNERSHIP` | For live delivery | Receiving inbox for Partnership enquiries (falls back to `CONTACT_TO_GENERAL`) |
| `CONTACT_TO_GENERAL` | For live delivery | Default receiving inbox for General enquiries |
| `CONTACT_DEV_LOG` | Optional (`0`/`1`) | In local `development` only, logs valid submissions cleanly without external delivery |
| `TURNSTILE_SECRET_KEY` / `HCAPTCHA_SECRET_KEY` | Optional | Server verification secret if enabling anti-bot challenge widgets |

When Resend credentials are absent, `POST /api/contact` returns HTTP `503` and the form displays an honest `"Online enquiry delivery is not enabled yet"` message rather than faking delivery.

### Cookies & Tracking Statement

This site currently sets **no non-essential cookies** and loads **no third-party analytics or advertising trackers**.

---

## Updating Content & Adding Verified Case Studies

- **Approve Contact Details & Partners:** Review conflicting values documented in `src/data/site-config.ts`, set verified values, and flip `verified: true` on approved addresses, phone numbers, email, and partners.
- **Add Social Links:** Populate `href` URLs inside `SITE_CONFIG.socials` in `src/data/site-config.ts`; the footer strip and JSON-LD `sameAs` render them automatically once non-empty.
- **Publish Legal Notices:** Replace `sections: null` inside `src/data/legal.ts` for `privacy`, `terms`, and `cookies`; pages automatically switch from `noindex` to indexable and appear in `sitemap.xml`.
- **Add Verified Case Studies:** Append a `ProjectRecord` in `src/data/project.ts` with `recordType: "case-study"`, `evidence: { source: "owner-supplied", reference: "...", verified: true, clientPermission: true }`, verified client/dates/location/outcomes, and an existing local image under `public/images/projects/<slug>.webp`.

---

## Assets & Image Conventions

- Store active imagery under `public/images/hero/` (converted to WebP/AVIF where possible) and brand marks under `public/logos/`.
- Every image path referenced in `src/data/` must exist on disk, or use `image: null` so `VisualFrame` renders a server-side gradient container with zero failed requests.

---

## Deployment Notes & Release Risk

- Active integration work is maintained on branch **`develop`**.
- `origin/main` sits behind `develop` at an earlier initialization commit (`7ce1628`). Do **not** merge into `main` or point production traffic until owner-approved contact details, Resend DNS/API keys, legal texts (`src/data/legal.ts`), and `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_SITE_ENV=production` are configured.
