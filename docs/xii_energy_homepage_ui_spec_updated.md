# XII Energy and Resources Limited — Master Homepage UI Specification & Design System (v2.6)

**Document Status:** Production Ready — Aligned with Sitemap v2.6, Architecture v2.6 & Locked 7-Module Homepage  
**Primary Breakpoints:** Desktop `1440px` (`1280px` Max Container, 12-Col Grid, `24px` Gutter) | Mobile `390px–440px` (`svh` Viewport Scaling, 4-Col Grid, `16px` Gutter)

---

## 0. Foundational Design Tokens (Tailwind CSS v4)

### Approved Color Tokens
| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | `--color-xii-green` | `#13753C` | Primary brand anchor, active links, focus rings |
| **Secondary** | `--color-eng-green` | `#2C8548` | Gradient transitions, secondary hover states |
| **Energy Green** | `--color-energy-green` | `#78A94C` | Supporting icons, hairlines, gradient mid-stops |
| **Accent** | `--color-growth-lime` | `#B9D56A` | Hero highlights, active dark-surface text, progress indicators |
| **Abyssal** | `--color-abyssal` | `#14221C` | Hero dark base, primary dark headings, scrims |
| **Footer Base** | `--color-footer` | `#112019` | Footer topographic backdrop (`#0A140F` legal bar) |
| **Carbon** | `--color-carbon` | `#20282D` | Dark surface base, primary light-mode ink, ink on `#B9D56A` |
| **Deep Ocean** | `--color-deep-ocean` | `#183B4B` | Offshore/marine surfaces, gradient shadow anchors |
| **Metallic** | `--color-metallic` | `#B8BEC2` | Muted dark-mode text, `1px` blueprint lines |
| **Light** | `--color-light` | `#F7F9F7` | Light editorial canvas |
| **Pure White** | `--color-white` | `#FFFFFF` | Primary light section canvas & technical cards |

### Typography System (`next/font/google`)
- **Headings (`font-heading`):** `Manrope` (`700`, `800`), tight tracking `-0.025em`.
- **Body & UI (`font-sans`):** `Inter` (`400`, `500`, `600`), `tabular-nums` for telemetry and metrics.
- **Technical Eyebrows (`font-mono`):** `IBM Plex Mono` (`400`, `500`, `600`), uppercase with `+0.12em` to `+0.20em` tracking.

### Tailwind CSS v4 Rules
- Use v4 canonical syntax (`bg-linear-to-r`, `bg-linear-to-b`, `z-60`, `max-w-340`) instead of legacy v3 `bg-gradient-to-*` classes.

---

## 1. Brand Aesthetic Gradient System

- **`Primary / XII_Energy_Action`:** `radial-gradient(120% 140% at 92% 8%, rgba(185, 213, 106, 0.28) 0%, transparent 58%), linear-gradient(118deg, #183B4B 0%, #13753C 38%, #2C8548 100%)`
- **`Primary / XII_Authority_Band`:** `radial-gradient(65% 110% at 88% 20%, rgba(185, 213, 106, 0.22) 0%, transparent 70%), linear-gradient(115deg, #20282D 0%, #183B4B 44%, #13753C 82%, #2C8548 100%)`
- **`Primary / Lime_Signal_Surface`:** `linear-gradient(125deg, #B9D56A 0%, rgba(185, 213, 106, 0.90) 60%, #2C8548 155%)` *(Strictly pair with `#20282D` Carbon ink; never white text on `#B9D56A`)*.
- **`Secondary / Engineering_Steel_Dark`:** `radial-gradient(80% 70% at 85% 10%, rgba(24, 59, 75, 0.52) 0%, transparent 75%), linear-gradient(160deg, #20282D 0%, #183B4B 135%)`
- **`Secondary / Offshore_Horizon`:** `radial-gradient(90% 90% at 100% 100%, rgba(44, 133, 72, 0.34) 0%, transparent 65%), linear-gradient(135deg, #183B4B 0%, #20282D 72%, #183B4B 100%)`
- **`Signature / Precision_Border_Gradient`:** `linear-gradient(90deg, #13753C 0%, #2C8548 58%, #B9D56A 100%)`

---

## 2. Implemented Global Chrome (Header & Footer)

### 2.1 Navigation Header (`src/components/layout/site-header.tsx` — Shipped)
- **Mobile (`< lg`):** Strict 3-slot grid (`1fr auto 1fr`) — Hamburger left, centered XII Energy mark (`/logos/XII-Energy-Logo-White-Transparent.png` over hero, `/logos/xii-energy-transparent.png` in scrolled/light pill), Search button right. Full-screen drawer exposes all root routes and 7 solution sub-links.
- **Desktop (`lg+`):** 3-column symmetric layout (`Who we are` + `Solutions` mega-menus + `Sustainability` | Centered Logo | `Projects` + `Contact us` -> `/contact` + Search). Transitions smoothly into a floating frosted-glass pill (`bg-white/75 backdrop-blur-xl rounded-full shadow-lg`) on scroll or on white inner pages.

### 2.2 Global Footer (`src/components/layout/site-footer.tsx` — Shipped)
- Top `3px` `Signature / Precision_Border_Gradient` hairline over `#112019` topographic contour SVG backdrop.
- **Mobile Order:** Brand Mark + Tagline + Summary + Social Icons -> Always-Visible `Quick Links` (`+` rotated hover icons) -> Collapsible `Get in touch` accordion -> `#0A140F/85` Legal Bar.
- **Desktop Order:** 12-column 3-6-3 grid (`Quick Links` left | Brand & Socials center | `Get in touch` Port Harcourt & Lagos offices right).

---

## 3. Complete Homepage UI Specification (Locked 7 Content Modules)

### Module 01: Hero (`src/components/sections/hero.tsx`)
- **Viewport Framing:** `h-[100svh] min-h-[580px] lg:min-h-[640px] lg:max-h-[960px]`.
- **Photography Layer:** Full-bleed `inset-0 h-full` industrial photography (`HERO_SLIDES`) with top header scrim and bottom vignette; respects `prefers-reduced-motion` (no forced drift or autoplay).
- **Storyboard Card (`hero-glider-card`):** Single stable `<h1>` (*Engineering Confidence. Powering Progress.*), user-controlled domain switcher tabs, visible Play/Pause control, and slide-specific capability descriptions & CTA.

### Module 02: Who We Are / Intro (`src/components/sections/intro.tsx`)
- **Structure:** Clean white editorial band pairing XII's verified mission/vision positioning and key company facts (incorporated October 2019; south-west downstream fuel supply; seven solution areas) with a direct link to `/who-we-are`.

### Module 03: Solutions Overview (`src/components/sections/solutions.tsx` — 7 Pillars)
- **Purpose:** Showcase all **7 Approved Capability Pillars** aligned 1:1 with `/solutions/*` routes in a scannable **3+4 architectural grid** over a dark Engineering Steel surface (`#20282D` / `#14221C`), replacing the previous carousel.

### Module 04: Operational Excellence (`src/components/sections/operational-excellence.tsx`)
- **4 Verified Pillars:** Project Planning & Management | Inland & International Value Chains | Fabrication Traceability Packages | Strategic NIPCO PLC Partnership.
- **Design Direction:** `Secondary / Offshore_Horizon` (`#183B4B` / `#14221C`) dark authority band with `1px` structural grid dividers (zero unverified KPI counters or `"0 Harm"` claims).

### Module 05: Featured Project Experience (`src/components/sections/projects.tsx`)
- **Design Direction (Technip Energies):** Light editorial surface (`#F7F9F7`), capability overview records from `src/data/project.ts` (labelled honestly as company-profile capability records until verified case studies are approved), linking directly to `/projects/[slug]`.

### Module 06: Sustainability (`src/components/sections/sustainability.tsx`)
- **Design Direction (Technip Energies):** Light white editorial split (`#FFFFFF`) — left editorial positioning + visual frame, right `2 x 2` exposed `1px` structural grid presenting profile-backed HSE commitments, environmental responsibility, QHSE management system, and CSR core focuses linking to `/sustainability`.

### Module 07: Contact CTA (`src/components/sections/contact-cta.tsx`)
- **Design Direction:** Full-bleed `Primary / XII_Authority_Band` topped by a `3px` `Signature / Precision_Border_Gradient` rule, `PROJECT & TENDER ENQUIRIES` mono eyebrow, `Primary / Lime_Signal_Surface` button (`#20282D` Carbon ink) routing to `/contact`.

*(Header and Footer are shared global chrome and do not count as homepage content modules.)*
