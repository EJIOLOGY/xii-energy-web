export interface SolutionNavItem {
  code: string;
  title: string;
  href: string;
  summary: string;
  domain: "Energy Flow" | "Precision Engineering" | "Offshore Horizon";
}

export interface HeaderLink {
  label: string;
  href: string;
  hasSubmenu?: boolean;
}

export const SOLUTIONS_NAV: SolutionNavItem[] = [
  {
    code: "01",
    title: "Power Generation & Distribution",
    href: "/solutions/power-generation-distribution",
    summary:
      "Grid infrastructure, substations, transmission & captive off-grid systems.",
    domain: "Energy Flow",
  },
  {
    code: "02",
    title: "Petroleum Products Supply",
    href: "/solutions/petroleum-products-supply",
    summary:
      "Bulk refined products, depot storage, lubricants & downstream supply.",
    domain: "Energy Flow",
  },
  {
    code: "03",
    title: "Engineering, Procurement & Construction",
    href: "/solutions/engineering-procurement-construction",
    summary:
      "Turnkey multidisciplinary EPC delivery from FEED to commissioning.",
    domain: "Precision Engineering",
  },
  {
    code: "04",
    title: "Offshore Engineering",
    href: "/solutions/offshore-engineering",
    summary:
      "Subsea pipelines, metering, process, mechanical & electrical systems.",
    domain: "Offshore Horizon",
  },
  {
    code: "05",
    title: "Marine & Logistics",
    href: "/solutions/marine-logistics",
    summary: "Offshore vessel support, marine base operations & heavy haulage.",
    domain: "Offshore Horizon",
  },
  {
    code: "06",
    title: "Inspection & Integrity Services",
    href: "/solutions/inspection-integrity-services",
    summary:
      "NDT, DPI, MPI, UTM, pressure testing & statutory asset certification.",
    domain: "Precision Engineering",
  },
  {
    code: "07",
    title: "Fabrication & Industrial Manufacturing",
    href: "/solutions/fabrication-industrial-manufacturing",
    summary:
      "Heavy structural steelwork, pressure vessels & modular skid fabrication.",
    domain: "Precision Engineering",
  },
];

export const LEFT_NAV: HeaderLink[] = [
  { label: "Who we are", href: "/who-we-are" },
  { label: "Solutions", href: "/solutions", hasSubmenu: true },
  { label: "Sustainability", href: "/sustainability" },
];

export const RIGHT_NAV: HeaderLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Contact us", href: "/contact" },
];

export const QUICK_SEARCH_LINKS = [
  {
    label: "EPC Services & Turnkey Delivery",
    href: "/solutions/engineering-procurement-construction",
  },
  {
    label: "Offshore & Subsea Engineering",
    href: "/solutions/offshore-engineering",
  },
  {
    label: "NDT & Asset Integrity Inspection",
    href: "/solutions/inspection-integrity-services",
  },
  {
    label: "Power Generation & Distribution",
    href: "/solutions/power-generation-distribution",
  },
  {
    label: "Marine & Heavy Logistics",
    href: "/solutions/marine-logistics",
  },
  {
    label: "Fabrication & Industrial Manufacturing",
    href: "/solutions/fabrication-industrial-manufacturing",
  },
  {
    label: "Project Delivery Portfolio",
    href: "/projects",
  },
  {
    label: "HSE Policy & ISO Compliance",
    href: "/sustainability",
  },
];

// Backward-compatible aliases for site-footer.tsx & sections
export const navigation = [...LEFT_NAV, ...RIGHT_NAV];
export const solutions = SOLUTIONS_NAV;
