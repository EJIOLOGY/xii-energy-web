import { SOLUTION_PILLARS, type GradientDomain } from "@/data/solutions";
import type { PillarFilterId } from "@/data/project";

export interface SolutionNavItem {
  code: string;
  title: string;
  shortTitle: string;
  slug: string;
  href: string;
  summary: string;
  domain: GradientDomain;
}

export interface HeaderLink {
  label: string;
  href: string;
  hasSubmenu?: boolean;
}

export interface ProjectFilterOption {
  id: PillarFilterId;
  label: string;
}

/**
 * Derived exclusively from SOLUTION_PILLARS to ensure a single source of truth
 * across mega-menu, mobile drawer, homepage overview, solutions gateway, and footer.
 */
export const SOLUTIONS_NAV: SolutionNavItem[] = SOLUTION_PILLARS.map((item) => ({
  code: item.index,
  title: item.title,
  shortTitle: item.shortTitle,
  slug: item.slug,
  href: item.href,
  summary: item.tagline,
  domain: item.gradientDomain,
}));

export const PROJECT_FILTERS: ProjectFilterOption[] = [
  { id: "all", label: "All Capabilities" },
  ...SOLUTION_PILLARS.map((item) => ({
    id: item.slug as Exclude<PillarFilterId, "all">,
    label: item.shortTitle,
  })),
];

export const WHO_WE_ARE_NAV = [
  {
    id: "overview",
    title: "Company Overview",
    summary:
      "Nigerian energy and engineering contractor incorporated in October 2019.",
    href: "/who-we-are",
  },
  {
    id: "vision-mission",
    title: "Vision, Mission & Values",
    summary:
      "Strategic sector positioning, alliance model, and CSR operating principles.",
    href: "/who-we-are#values",
  },
  {
    id: "leadership",
    title: "Leadership & Governance",
    summary:
      "Managing Director profile and executive governance structure.",
    href: "/who-we-are#leadership",
  },
  {
    id: "partnerships",
    title: "Alliances & Footprint",
    summary:
      "Verified NIPCO PLC strategic partnership and south-west supply operations.",
    href: "/who-we-are#partnerships",
  },
] as const;

export const LEFT_NAV: HeaderLink[] = [
  { label: "Who we are", href: "/who-we-are", hasSubmenu: true },
  { label: "Solutions", href: "/solutions", hasSubmenu: true },
  { label: "Sustainability", href: "/sustainability" },
];

export const RIGHT_NAV: HeaderLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Contact us", href: "/contact" },
];

export const QUICK_SEARCH_LINKS: { label: string; href: string }[] = [
  ...SOLUTION_PILLARS.map((item) => ({
    label: item.title,
    href: item.href,
  })),
  { label: "Who We Are & Leadership", href: "/who-we-are" },
  { label: "Capabilities & Project Experience", href: "/projects" },
  { label: "QHSE & Sustainability", href: "/sustainability" },
  { label: "Submit a Project Enquiry", href: "/contact" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Who We Are", href: "/who-we-are" },
  { label: "Solutions Overview", href: "/solutions" },
  { label: "Projects & Experience", href: "/projects" },
  { label: "Sustainability & QHSE", href: "/sustainability" },
  { label: "Leadership", href: "/who-we-are#leadership" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
] as const;
