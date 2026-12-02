export const navigation = [
  {
    title: "Who We Are",
    href: "/who-we-are",
  },

  {
    title: "Solutions",
    href: "/solutions",
    children: [
      {
        title: "Power Generation & Distribution",
        href: "/solutions/power-generation-distribution",
      },
      {
        title: "Petroleum Products Supply",
        href: "/solutions/petroleum-products-supply",
      },
      {
        title: "Engineering, Procurement & Construction",
        href: "/solutions/epc",
      },
      {
        title: "Offshore Engineering",
        href: "/solutions/offshore-engineering",
      },
      {
        title: "Marine & Logistics",
        href: "/solutions/marine-logistics",
      },
      {
        title: "Inspection & Integrity Services",
        href: "/solutions/inspection-integrity",
      },
      {
        title: "Fabrication & Industrial Manufacturing",
        href: "/solutions/fabrication-manufacturing",
      },
    ],
  },

  {
    title: "Projects",
    href: "/projects",
  },

  {
    title: "Sustainability",
    href: "/sustainability",
  },
];
export const solutions = [
  {
    label: "Power Generation & Distribution",
    slug: "power-generation-distribution",
  },
  { label: "Petroleum Products Supply", slug: "petroleum-products-supply" },
  {
    label: "Engineering, Procurement & Construction",
    slug: "engineering-procurement-construction",
  },
  { label: "Offshore Engineering", slug: "offshore-engineering" },
  { label: "Marine & Logistics", slug: "marine-logistics" },
  {
    label: "Inspection & Integrity Services",
    slug: "inspection-integrity-services",
  },
  {
    label: "Fabrication & Industrial Manufacturing",
    slug: "fabrication-industrial-manufacturing",
  },
] as const;
