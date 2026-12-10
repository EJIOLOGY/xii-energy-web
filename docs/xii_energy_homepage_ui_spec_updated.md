# XII Energy and Resources Limited — Master Homepage UI Specification & Design System (v2.5)

**Document Status:** Production Ready — Aligned with Sitemap v2.5, Architecture v2.5 & Shipped Foundation (`site-header.tsx`, `hero.tsx`, `intro.tsx`, `site-footer.tsx`)  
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

## 3. Complete Homepage UI Specification (Sections 01–10)

### Section 01: Hero (`src/components/sections/hero.tsx` — Shipped)
- **Viewport Framing:** `h-[93svh] min-h-[600px]` on mobile (leaving a subtle peek of the Mission section below); `lg:h-[100svh] lg:max-h-[960px]` on desktop.
- **Photography Layer:** Full-bleed `inset-0 h-full` industrial photography (`HERO_SLIDES` crossfade + subtle `7000ms` scale drift) with top header scrim (`from-[#14221C]/85`) and bottom vignette.
- **Storyboard Card (`hero-glider-card`):**
  - Mobile: Flush bottom-sheet overlay (`h-[52svh] min-h-[385px] rounded-t-[28px] border-t border-white/25`) with integrated progress-bar tabs and play/pause toggle at the bottom.
  - Desktop: Centered floating glass card (`max-w-[1070px] rounded-2xl border border-white/25`) with glider controls floating beneath.

### Section 02: Who We Are / Mission (`src/components/sections/intro.tsx` — Shipped & Expandable)
- **Current Foundation:** Clean white editorial band (`py-20 sm:py-24 lg:py-32`), `IBM Plex Mono` green eyebrow (`MISSION`), large `Manrope` positioning statement, and `Learn more about us ->` link to `/who-we-are`.
- **Redesign Enhancement Scope:** Can be enriched with asymmetric editorial columns, incorporation/footprint telemetry, and Vision/Mission cards while keeping the clean white editorial breathing room (`48–55%` light balance).

### Section 03: Solutions Overview (`src/components/sections/solutions.tsx` — 7 Pillars)
- **Purpose:** Showcase all **7 Approved Capability Pillars** aligned 1:1 with `/solutions/*` routes:
  1. `01` Power Generation & Distribution (`/solutions/power-generation-distribution`)
  2. `02` Petroleum Products Supply (`/solutions/petroleum-products-supply`)
  3. `03` Engineering, Procurement & Construction (`/solutions/epc-services`)
  4. `04` Offshore Engineering (`/solutions/offshore-engineering`)
  5. `05` Marine & Logistics (`/solutions/marine-logistics`)
  6. `06` Inspection & Integrity Services (`/solutions/inspection-integrity`)
  7. `07` Fabrication & Industrial Manufacturing (`/solutions/fabrication-industrial-manufacturing`)
- **Design Direction (Baker Hughes x Technip Energies):** Dark `Secondary / Engineering_Steel_Dark` canvas (`#20282D` / `#14221C`), custom 24px duotone engineering SVGs, interactive capability preview / asymmetric bento or 3+4 architectural grid with `#B9D56A` hover border highlights and direct route links.

### Section 04: Featured Project Experience (`src/components/sections/projects.tsx`)
- **Design Direction (Technip Energies):** Light editorial surface (`#F7F9F7`), 7-pillar discipline filter pills, 1 Flagship horizontal case study (`60/40` split) + 2 secondary project cards linking to `/projects/[slug]`, displaying verified scope and HSE/delivery metrics.

### Section 05: Operational Excellence (`src/components/sections/operational-excellence.tsx`)
- **4 Core Pillars:** `HSE Culture` | `Project Controls` | `Quality Assurance (QA/QC)` | `Technical Partnerships`.
- **Design Direction:** `Secondary / Offshore_Horizon` (`#183B4B`) authority band with interactive specification rows/tabs and exposed `1px` structural grid dividers.

### Section 06: Safety & Sustainability (`src/components/sections/sustainability.tsx`)
- **Design Direction (Technip Energies):** Light editorial split — `2 x 2` Governance tiles (`Goal Zero HSE`, `Environmental Stewardship`, `QHSE Management`, `Community & CSR`) paired with field safety photography and an overlapping dark HSE commitment card (`WHS 2015` compliance) linking to `/sustainability`.

### Section 07: Trust & Partnerships (`src/components/sections/trust-partnerships.tsx`)
- **Design Direction:** Crisp `#FFFFFF` bordered 4-column specification strip featuring verified alliances (**NIPCO PLC**, **Diatech Electrical Testing Solutions**, **Shah Engineers & Consultants Pvt. Ltd.**) + Joint Venture enquiry cell linking to `/contact`.

### Section 08: Leadership (`src/components/sections/leadership.tsx`)
- **Design Direction (Technip Energies):** Dark `Engineering_Steel_Dark` dossier featuring Managing Director **Engr. Lawal Jubril (MBA, MNSE, MNICE, PMP.)**, executive portrait framed against `#183B4B`, verified track record, and `COREN` / `MNSE` / `MNICE` / `PMP` stamp badges linking to `/who-we-are#leadership`.

### Section 09: Contact CTA (`src/components/sections/contact-cta.tsx`)
- **Design Direction:** Full-bleed `Primary / XII_Authority_Band` topped by a `3px` `Signature / Precision_Border_Gradient` rule, `PROJECT & TENDER ENQUIRIES` mono eyebrow, `Primary / Lime_Signal_Surface` button (`#20282D` Carbon ink) routing to `/contact`, and direct Port Harcourt / Lagos desk contact details.

### Section 10: Footer (`src/components/layout/site-footer.tsx` — Shipped)
- Covered in Section 2.2 above.
