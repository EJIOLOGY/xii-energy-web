# XII Energy and Resources Limited — Sitemap (v2.6)

**Document Status:** Approved sitemap aligned with Master Brand & Site Architecture v2.6, Revision 2 Master Build Prompt, and shipped foundation components.  
**Architecture Basis:** Seven approved solution pillars; canonical contact route `/contact`; seven-module homepage; evidence-first project model and placeholder legal routes.  
**Creative North Star:** *Engineering Confidence. Powering Progress.*

---

## 1. Sitemap Decision Record

This version supersedes the previous v2.1 and v2.4 sitemaps.

The approved information architecture contains:

- **6 root pages:** Home, Who We Are, Solutions, Projects, Sustainability and Contact.
- **7 solution detail pages** under `/solutions/*`.
- **1 dynamic project case-study template** at `/projects/[slug]`.
- **13 core pages in total**, plus the dynamic project template.

### Approved seven solution pillars

1. Power Generation & Distribution
2. Petroleum Products Supply
3. Engineering, Procurement & Construction (EPC)
4. Offshore Engineering
5. Marine & Logistics
6. Inspection & Integrity Services
7. Fabrication & Industrial Manufacturing

Fabrication & Industrial Manufacturing is a full, first-class solution pillar. It must appear consistently in the Solutions gateway, desktop and mobile navigation, footer, homepage solutions overview, solution taxonomy and project filters.

### Canonical route decision

The Contact page route is **`/contact`**. Do not create or use `/contact-us` as a parallel canonical route.

---

## 2. Visual Sitemap Hierarchy

```mermaid
graph TD
    Home["Home (/)"]

    Home --> WhoWeAre["Who We Are (/who-we-are)"]
    Home --> Solutions["Solutions (/solutions)"]
    Home --> Projects["Projects (/projects)"]
    Home --> Sustainability["Sustainability (/sustainability)"]
    Home --> Contact["Contact (/contact)"]

    WhoWeAre --- WWA["Sections: Company Overview | Vision & Mission | Leadership & Governance | Operational Footprint | Trust & Partnerships"]

    Solutions --> Power["Power Generation & Distribution<br/>(/solutions/power-generation-distribution)"]
    Solutions --> Petroleum["Petroleum Products Supply<br/>(/solutions/petroleum-products-supply)"]
    Solutions --> EPC["Engineering, Procurement & Construction<br/>(/solutions/epc-services)"]
    Solutions --> Offshore["Offshore Engineering<br/>(/solutions/offshore-engineering)"]
    Solutions --> Marine["Marine & Logistics<br/>(/solutions/marine-logistics)"]
    Solutions --> Inspection["Inspection & Integrity Services<br/>(/solutions/inspection-integrity)"]
    Solutions --> Fabrication["Fabrication & Industrial Manufacturing<br/>(/solutions/fabrication-industrial-manufacturing)"]

    Projects --> ProjectDetail["Project Case Study Template<br/>(/projects/[slug])"]
    Projects --- Filters["Filters: Power | Petroleum | EPC | Offshore | Marine | Inspection | Fabrication"]

    Sustainability --- Sust["Sections: HSE & Safety Culture | Environmental Responsibility | Quality Assurance | CSR | Certifications & Regulatory Compliance"]

    Contact --- ContactSections["Sections: Office Locations | Project & Tender Enquiries | Partnership Enquiries | General Enquiries | Structured Enquiry Form"]

    classDef root fill:#14221C,stroke:#13753C,stroke-width:2px,color:#F7F9F7,font-weight:bold;
    classDef primary fill:#20282D,stroke:#2C8548,stroke-width:1.5px,color:#F7F9F7,font-weight:bold;
    classDef solution fill:#183B4B,stroke:#78A94C,stroke-width:1.5px,color:#F7F9F7;
    classDef cms fill:#13753C,stroke:#B9D56A,stroke-width:1.5px,color:#F7F9F7;
    classDef meta fill:#F7F9F7,stroke:#68737A,stroke-width:1px,stroke-dasharray:4 4,color:#20282D;

    class Home root;
    class WhoWeAre,Solutions,Projects,Sustainability,Contact primary;
    class Power,Petroleum,EPC,Offshore,Marine,Inspection,Fabrication solution;
    class ProjectDetail cms;
    class WWA,Filters,Sust,ContactSections meta;
```

---

## 3. Directory Tree

```text
XII Energy and Resources Limited
├── 01. Home (/)
├── 02. Who We Are (/who-we-are)
│   ├── Company Overview
│   ├── Vision & Mission
│   ├── Leadership & Governance
│   ├── Operational Footprint (Nigeria & West Africa)
│   └── Trust & Partnerships
├── 03. Solutions (/solutions)
│   ├── 04. Power Generation & Distribution
│   │   └── /solutions/power-generation-distribution
│   ├── 05. Petroleum Products Supply
│   │   └── /solutions/petroleum-products-supply
│   ├── 06. Engineering, Procurement & Construction (EPC)
│   │   └── /solutions/epc-services
│   ├── 07. Offshore Engineering
│   │   └── /solutions/offshore-engineering
│   ├── 08. Marine & Logistics
│   │   └── /solutions/marine-logistics
│   ├── 09. Inspection & Integrity Services
│   │   └── /solutions/inspection-integrity
│   └── 10. Fabrication & Industrial Manufacturing
│       └── /solutions/fabrication-industrial-manufacturing
├── 11. Projects (/projects)
│   └── Dynamic Project Case Study (/projects/[slug])
├── 12. Sustainability (/sustainability)
└── 13. Contact (/contact)
```

---

## 4. Page Inventory & Canonical Route Reference

| # | Section | Page | Route | Navigation / Discovery Placement | Gradient Domain |
|---:|---|---|---|---|---|
| 01 | Root | Home | `/` | Logo, footer | Corporate Authority |
| 02 | Corporate | Who We Are | `/who-we-are` | Primary navigation, footer | Industrial Depth |
| 03 | Solutions | Solutions Overview | `/solutions` | Primary navigation, footer | Precision Engineering |
| 04 | Solutions | Power Generation & Distribution | `/solutions/power-generation-distribution` | Solutions menu, homepage grid | Energy Flow |
| 05 | Solutions | Petroleum Products Supply | `/solutions/petroleum-products-supply` | Solutions menu, homepage grid | Energy Flow |
| 06 | Solutions | Engineering, Procurement & Construction | `/solutions/epc-services` | Solutions menu, homepage grid | Precision Engineering |
| 07 | Solutions | Offshore Engineering | `/solutions/offshore-engineering` | Solutions menu, homepage grid | Offshore Horizon |
| 08 | Solutions | Marine & Logistics | `/solutions/marine-logistics` | Solutions menu, homepage grid | Offshore Horizon |
| 09 | Solutions | Inspection & Integrity Services | `/solutions/inspection-integrity` | Solutions menu, homepage grid | Precision Engineering |
| 10 | Solutions | Fabrication & Industrial Manufacturing | `/solutions/fabrication-industrial-manufacturing` | Solutions menu, homepage grid | Precision Engineering |
| 11 | Portfolio | Projects | `/projects` | Primary navigation, footer, homepage CTA | Industrial Depth |
| CMS | Portfolio | Project Case Study Template | `/projects/[slug]` | Project cards, related-project links | Precision Engineering |
| 12 | Corporate | Sustainability | `/sustainability` | Primary navigation, footer, homepage CTA | Energy Flow |
| 13 | Conversion | Contact | `/contact` | Primary navigation, footer, all relevant CTAs | Corporate Authority |

---

## 5. Root Page Content Architecture

### 5.1 Home (`/`)

**Purpose:** Establish immediate corporate credibility, technical scale and project-delivery confidence.

**Hero (`src/components/sections/hero.tsx`):**
- Interactive multi-slide storyboard glider (`HERO_SLIDES`) with a single stable `<h1>` (**Engineering Confidence. Powering Progress.**) and user-controlled domain tabs + Play/Pause toggle (honouring `prefers-reduced-motion`).
- Full-bleed industrial photography (`h-[100svh]` across mobile and desktop) paired with a frosted glass storyboard card (`hero-glider-card`).
- Direct slide CTAs linking into core capabilities and `/contact`.

**Homepage module order (Locked at 7 content modules):**

1. Hero
2. Intro / Who We Are (`intro.tsx` — Mission positioning, incorporation context & `/who-we-are` link)
3. Solutions Overview (`solutions.tsx` — all seven solution pillars in an accessible 3+4 architectural grid)
4. Operational Excellence (`operational-excellence.tsx` — planning & management, procurement value chain, fabrication documentation traceability, NIPCO strategic partnership)
5. Featured Projects (`projects.tsx` — capability overview records from `src/data/project.ts`, linking to `/projects/[slug]`)
6. Sustainability (`sustainability.tsx` — QHSE commitment, environmental responsibility, management system, CSR core focuses, linking to `/sustainability`)
7. Contact CTA (`contact-cta.tsx` — links to `/contact`)

Header and Footer remain shared global chrome and do not count as content modules. Trust & Partnerships and Leadership belong on `/who-we-are`.

### 5.2 Who We Are (`/who-we-are`)
**Sections:** Hero -> Company Overview -> Vision & Mission -> Leadership & Governance -> Operational Footprint (Nigeria & West Africa) -> Trust & Partnerships -> Contact CTA -> Footer.

### 5.3 Solutions Gateway (`/solutions`)
**Sections:** Hero -> Solutions Overview -> Seven-Pillar Service Matrix -> Integrated Delivery Methodology -> Operational Excellence -> Contact CTA -> Footer.

### 5.4 Projects (`/projects`)
**Sections:** Hero -> Portfolio & Capability Overview -> Filterable Grid -> Contact CTA.  
**Filter taxonomy:** `All` | `Power & Distribution` | `Petroleum Supply` | `EPC Services` | `Offshore Engineering` | `Marine & Logistics` | `Inspection & Integrity` | `Fabrication & Manufacturing` (derived centrally from `src/data/solutions.ts`).  
**Dynamic project template (`/projects/[slug]`):** Capability / Case Study Hero -> Scope & Technical Context -> Related Solution -> Related Records -> Contact CTA. Unknown slugs return `notFound()`.

### 5.5 Sustainability (`/sustainability`)
**Sections:** Hero -> HSE Policy & Commitments -> Environmental Responsibility -> QHSE Management Approach -> Corporate Social Responsibility (5 Core Focuses) -> Contact CTA.

### 5.6 Contact (`/contact`)
**Sections:** Hero -> Enquiry Routing (Project & Tender / Partnership / General) -> Accessible Structured Enquiry Form (`sendEnquiry()` Resend boundary) -> Verified Contact Details (when owner-verified) -> Footer.

### 5.7 Legal Placeholder Routes (`/privacy`, `/terms`, `/cookies`)
Placeholder routes driven by `src/data/legal.ts`, marked `noindex` and omitted from `sitemap.xml` until approved legal text is added.

---

## 6. Solution Detail Page Architecture

| Solution | Canonical Route | Gradient Domain | Core Content |
|---|---|---|---|
| Power Generation & Distribution | `/solutions/power-generation-distribution` | Energy Flow | Overview; Core Capabilities; Transmission & Distribution; Off-Grid & Captive Power Systems; Related Power Projects |
| Petroleum Products Supply | `/solutions/petroleum-products-supply` | Energy Flow | Overview; Refined Petroleum Products; Bulk Storage & Distribution Logistics; Industrial Lubricants; Related Supply Projects |
| Engineering, Procurement & Construction (EPC) | `/solutions/epc-services` | Precision Engineering | Overview; Engineering Design; Procurement; Construction & Commissioning; EPC Delivery Methodology; Related EPC Projects |
| Offshore Engineering | `/solutions/offshore-engineering` | Offshore Horizon | Overview; Pipeline Engineering; Instrumentation & Metering; Process Engineering; Mechanical Engineering; Electrical Engineering; Related Offshore Projects |
| Marine & Logistics | `/solutions/marine-logistics` | Offshore Horizon | Overview; Offshore Marine Operations; Supply Base & Logistics Management; Heavy Haulage Services; Related Marine Projects |
| Inspection & Integrity Services | `/solutions/inspection-integrity` | Precision Engineering | Overview; NDT; DPI; MPI; Pressure Testing; UTM; Rope Access Inspection; Statutory Certification Support where substantiated; Related Projects |
| Fabrication & Industrial Manufacturing | `/solutions/fabrication-industrial-manufacturing` | Precision Engineering | Overview; Fabrication; Machining; Welding; Coating; Material Traceability; Industrial Manufacturing; Related Projects |

---

## 7. Global Navigation & Footer (Implemented Foundation)

### Desktop navigation (`src/components/layout/site-header.tsx`)
- **3-Column Split Architecture:** Left (`Who we are` mega-menu, `Solutions` 7-pillar mega-menu, `Sustainability`), Center (`XII Energy` emblem), Right (`Projects`, `Contact us` -> `/contact`, Search trigger).
- **Dynamic Scroll & Surface States:** Transparent over dark hero photography (`XII-Energy-Logo-White-Transparent.png`); transitions on scroll or on light inner pages into a floating frosted-glass pill (`bg-white/75 backdrop-blur-xl rounded-full`) with the full-color emblem (`xii-energy-transparent.png`).

### Mobile header (`src/components/layout/site-header.tsx`)
- Menu icon on the left; XII Energy logo centered independently (`1fr auto 1fr`); Search icon on the right.
- Menu opens a full-screen overlay exposing all root destinations and the 7 solution pillars.

### Global footer (`src/components/layout/site-footer.tsx`)
- Top `3px` brand gradient hairline (`#13753C` -> `#78A94C` -> `#B9D56A`) over `#112019` atmospheric topographic contours.
- **Desktop 3-6-3 Grid / Mobile Stacked Hierarchy:**
  - Center/Top Brand Block: XII Energy emblem, tagline (*Engineering Confidence. Powering Progress.*), company overview, and social media strip.
  - Left/Middle Quick Links: Always visible on both mobile and desktop (`Who We Are`, `Solutions Overview`, `Projects`, `Sustainability & HSE`, `Leadership`, `Contact Us`).
  - Right/Bottom Get in Touch: Always visible on desktop, collapsible accordion on mobile (`Port Harcourt Head Office`, `Victoria Island Lagos Office`, `info@xiienergy.com`, phone lines).
  - Darkened bottom legal bar (`#0A140F/85`) with copyright and `Privacy` | `Terms` | `Cookies`.

---

## 8. Route & Content Governance

1. Use the canonical routes in this document. Do not introduce duplicate routes for the same page.
2. Keep the seven solution pillars consistent across navigation, homepage, Solutions gateway, project taxonomy and internal links.
3. Use `/contact` for all contact and conversion links.
4. Do not publish placeholder projects, invented leadership profiles, unverified partner relationships, unsupported performance metrics or unverified certification claims.

---

## 9. Version History

| Version | Status | Summary |
|---|---|---|
| v2.1 | Superseded | Six-pillar sitemap; Contact route `/contact-us`. |
| v2.4 | Superseded | Seven-pillar architecture alignment and canonical `/contact` route. |
| v2.5 | Superseded | Initial navigation, hero glider, and footer documentation. |
| v2.6 | Current | Locked 7-module homepage, 3+4 Solutions grid, `100svh` hero, evidence-first project records, verified-flag contact/partnerships, and `/privacy`, `/terms`, `/cookies` placeholders. |
