export type GradientDomain =
  | "Energy Flow"
  | "Precision Engineering"
  | "Offshore Horizon";

export interface SolutionSubSection {
  title: string;
  description: string;
  items: string[];
}

export interface SolutionImage {
  src: string;
  alt: string;
  creditLabel?: string;
}

export interface SolutionPillar {
  id: string;
  index: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  gradientDomain: GradientDomain;
  image: SolutionImage | null;
  /** Deliberately differs from the solution-card crop used on the homepage. */
  heroObjectPosition?: string;
  fallbackGradient: string;
  capabilities: string[];
  sections: SolutionSubSection[];
  relatedSlugs: [string, string];
  evidenceNote?: string;
}

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: "power",
    index: "01",
    slug: "power-generation-distribution",
    href: "/solutions/power-generation-distribution",
    title: "Power Generation & Distribution",
    shortTitle: "Power & Distribution",
    tagline:
      "Turnkey small-to-medium power generation, transmission, and distribution infrastructure.",
    summary:
      "Customised turnkey power solutions, engineering consulting, and concept-to-commissioning transmission and distribution networks across mini-grids, substations, and off-grid systems.",
    overview:
      // SOURCE-REF: https://www.ten.com/en/overview/solutions
      "XII Energy provides customised turnkey power solutions for small-to-medium scale power plants alongside consulting services for power generation facilities of varied types and sizes. From initial concept through commissioning, our engineering and delivery scope spans mini-grids, substations, extra-high-voltage transmission infrastructure, and off-grid overhead and underground distribution, with early attention to load interfaces and safe operational readiness.",
    gradientDomain: "Energy Flow",
    image: {
      src: "/images/solutions/power_generation/power-generation-02.avif",
      alt: "Fuel tanker and downstream petroleum distribution logistics",
    },
    heroObjectPosition: "62% center",
    fallbackGradient:
      "radial-gradient(120% 140% at 92% 8%, rgba(28,148,72,0.24) 0%, transparent 58%), linear-gradient(118deg, #102E3D 0%, #0D7A38 45%, #1C9448 100%)",
    capabilities: [
      "Customised turnkey power solutions for small-to-medium scale power plants",
      "Consulting services for power generation facilities of varied types and sizes",
      "Concept-to-commissioning transmission and distribution planning and engineering",
      "Mini-grids, substations, and extra-high-voltage transmission backbone engineering",
      "Off-grid EPC and O&M for overhead and underground electrical distribution systems",
    ],
    sections: [
      {
        title: "Power Generation & Advisory",
        description:
          "Delivery and technical advisory for small-to-medium scale generation installations aligned with facility load requirements.",
        items: [
          "Turnkey power solutions tailored for small-to-medium scale power plants",
          "Engineering consulting for power generation facilities of any type and size",
          "Integration with diesel-generator lubricant supply through our NIPCO PLC partnership",
        ],
      },
      {
        title: "Transmission & Distribution Infrastructure",
        description:
          "End-to-end engineering coordination taking electrical network infrastructure from early planning through commissioning.",
        items: [
          "Initial concept planning and transmission/distribution network engineering",
          "Mini-grid and substation infrastructure development",
          "Extra-high-voltage transmission backbone support",
        ],
      },
      {
        title: "Off-Grid Overhead & Underground Systems",
        description:
          "Complete lifecycle support for off-grid distribution assets serving commercial and industrial sites.",
        items: [
          "Engineering, procurement, and construction of off-grid distribution networks",
          "Overhead and underground electrical distribution installation",
          "Ongoing operations and maintenance (O&M) support",
        ],
      },
    ],
    relatedSlugs: ["epc-services", "petroleum-products-supply"],
  },
  {
    id: "petroleum",
    index: "02",
    slug: "petroleum-products-supply",
    href: "/solutions/petroleum-products-supply",
    title: "Petroleum Products Supply",
    shortTitle: "Petroleum Supply",
    tagline:
      "Commercial downstream fuel haulage, storage, and diesel generator lubricants.",
    summary:
      "Haulage, storage, and scheduled commercial supply of PMS, AGO, DPK, and LPFO across Nigeria's south-west geo-political zone, supported by diesel generator lubricant distribution with NIPCO PLC.",
    overview:
      "Operating in the downstream sector, XII Energy manages the sales, storage, haulage, and commercial distribution of refined petroleum products to stations across the south-west geo-political zone of Nigeria. Product availability is backed by storage tank reserves and logistics handling, complemented by a strategic partnership with NIPCO PLC for industrial diesel-generator lubricants.",
    gradientDomain: "Energy Flow",
    image: {
      src: "/images/solutions/petroleum_haulage/haulage.jpg",
      alt: "Fuel tanker and downstream petroleum distribution logistics",
    },
    heroObjectPosition: "45% center",
    fallbackGradient:
      "radial-gradient(90% 100% at 85% 15%, rgba(28,148,72,0.28) 0%, transparent 65%), linear-gradient(135deg, #09130E 0%, #0D7A38 65%, #1C9448 100%)",
    capabilities: [
      "Commercial haulage and supply of Premium Motor Spirit (PMS)",
      "Commercial supply of Automotive Gas Oil (AGO)",
      "Supply of Dual Purpose Kerosene (DPK) and LPFO (Low Power Fuel Oil)",
      "Storage tank inventory management and logistics handling",
      "Strategic partnership with NIPCO PLC for mono- to multi-grade diesel generator lubricants",
    ],
    sections: [
      {
        title: "Refined Petroleum Products",
        description:
          "Commercial-quantity product supply supporting retail stations and energy consumers within the south-west geo-political zone.",
        items: [
          "Premium Motor Spirit (PMS)",
          "Automotive Gas Oil (AGO)",
          "Dual Purpose Kerosene (DPK)",
          "LPFO (expanded in company profile records as Low Power Fuel Oil)",
        ],
      },
      {
        title: "Storage & Logistics Handling",
        description:
          "Structured inventory stocking and haulage coordination built to deliver product consistently when and where required.",
        items: [
          "Dedicated product stocking in storage tanks",
          "Commercial-scale station haulage and scheduled dispatch",
          "Responsive logistics handling for dependable supply continuity",
        ],
      },
      {
        title: "Industrial Generator Lubricants (NIPCO PLC Partnership)",
        description:
          "Through our strategic partnership with NIPCO PLC, XII Energy distributes lubricants dedicated to diesel generator operations.",
        items: [
          "Mono-grade and multi-grade diesel generator lubricants",
          "Short-notice delivery to client-designated locations",
        ],
      },
    ],
    relatedSlugs: ["marine-logistics", "power-generation-distribution"],
    evidenceNote:
      "Note: Company profile expands LPFO as 'Low Power Fuel Oil' — confirm whether 'Low Pour Fuel Oil' is preferred.",
  },
  {
    id: "epc",
    index: "03",
    slug: "epc-services",
    href: "/solutions/epc-services",
    title: "Engineering, Procurement & Construction (EPC)",
    shortTitle: "EPC Services",
    tagline:
      "Independent EPC delivery, construction liaison, and inland/international procurement.",
    summary:
      "Multidisciplinary EPC execution, oil and power construction liaison representation, international and inland procurement sourcing, and BTS transmission equipment supply and installation.",
    overview:
      // SOURCE-REF: https://www.ten.com/en/from-concept-to-delivery/construction-management
      "XII Energy operates as an independent contractor for Engineering, Procurement and Construction Services and serves as construction liaison representative for clients developing facilities in the oil, gas, and power sectors. Work covers multidisciplinary interface coordination, schedule tracking, and site supervision to keep sourcing, fabrication, and field activities aligned with client specifications.",
    gradientDomain: "Precision Engineering",
    image: {
      src: "/images/solutions/epc/epc2.avif",
      alt: "Energy infrastructure and engineering construction environment",
    },
    heroObjectPosition: "60% center",
    fallbackGradient:
      "radial-gradient(80% 70% at 85% 10%, rgba(16,46,61,0.55) 0%, transparent 75%), linear-gradient(160deg, #0E151A 0%, #172128 100%)",
    capabilities: [
      "Independent contractor execution for Engineering, Procurement & Construction",
      "Construction liaison representation for oil, gas, and power infrastructure clients",
      "Multidisciplinary coordination focused on reducing project realization lead time",
      "Procurement across international and inland supply value chains",
      "Project planning, management, and BTS site transmission equipment supply & installation",
    ],
    sections: [
      {
        title: "Multidisciplinary EPC & Construction Liaison",
        description:
          "Coordinated delivery spanning engineering oversight, site representation, and construction execution.",
        items: [
          "Independent EPC contract delivery across core disciplines",
          "Owner/client construction liaison representation in oil & gas and power projects",
          "Integrated project planning and management controls",
        ],
      },
      {
        title: "International & Inland Procurement",
        description:
          "Sourcing value-chain coordination designed to secure viable, economical equipment and material supply.",
        items: [
          "Procurement engagement across both international and inland markets",
          "Collaboration with vetted sourcing and consulting agencies",
          "Focus on lead-time reduction and service quality improvement",
        ],
      },
      {
        title: "BTS Transmission Infrastructure",
        description:
          "Dedicated capability in telecommunications power and transmission support infrastructure.",
        items: [
          "Supply of transmission equipment for Base Transceiver Station (BTS) sites",
          "Site installation and commissioning coordination",
        ],
      },
    ],
    relatedSlugs: [
      "offshore-engineering",
      "fabrication-industrial-manufacturing",
    ],
  },
  {
    id: "offshore",
    index: "04",
    slug: "offshore-engineering",
    href: "/solutions/offshore-engineering",
    title: "Offshore Engineering",
    shortTitle: "Offshore Engineering",
    tagline:
      "Integrated offshore engineering across six core technical disciplines.",
    summary:
      "Dedicated division integrating pipeline engineering and management, instrumentation and metering, process, construction, mechanical and structural, and electrical and electronics engineering.",
    overview:
      // SOURCE-REF: https://www.petrofac.com/who-we-are/what-we-do/
      "XII Energy's Offshore Engineering division brings six specialist disciplines into one coordinated technical function supporting field infrastructure and plant requirements. Keeping pipeline, instrumentation, process, construction, mechanical, structural, and electrical teams aligned helps resolve constructability questions early and maintain consistent technical handoffs across design stages.",
    gradientDomain: "Offshore Horizon",
    image: {
      src: "/images/solutions/offshore/offshore1.jpg",
      alt: "Offshore energy facility and marine engineering horizon",
    },
    heroObjectPosition: "55% center",
    fallbackGradient:
      "radial-gradient(90% 90% at 100% 100%, rgba(28,148,72,0.34) 0%, transparent 65%), linear-gradient(135deg, #102E3D 0%, #0E151A 72%, #102E3D 100%)",
    capabilities: [
      "Pipeline Engineering and Management",
      "Instrumentation Engineering and Metering",
      "Process Engineering",
      "Construction Engineering",
      "Mechanical and Structural Engineering",
      "Electrical & Electronics Engineering",
    ],
    sections: [
      {
        title: "Process, Pipeline & Metering Disciplines",
        description:
          "Frontline hydrocarbon transport, flow control, and measurement engineering capabilities.",
        items: [
          "Pipeline Engineering and Management",
          "Instrumentation Engineering and Metering",
          "Process Engineering",
        ],
      },
      {
        title: "Construction, Structural & Electrical Disciplines",
        description:
          "Constructability, structural integrity, and electrical systems integration across energy assets.",
        items: [
          "Construction Engineering",
          "Mechanical and Structural Engineering",
          "Electrical & Electronics Engineering",
        ],
      },
    ],
    relatedSlugs: ["epc-services", "inspection-integrity"],
  },
  {
    id: "marine",
    index: "05",
    slug: "marine-logistics",
    href: "/solutions/marine-logistics",
    title: "Marine & Logistics",
    shortTitle: "Marine & Logistics",
    tagline:
      "Commercial haulage, logistics handling, and marine-sector manufacturing support.",
    summary:
      "Haulage and logistics services supporting refined petroleum distribution, coordinated material handling, and contract manufacturing for marine and engineering clients.",
    overview:
      // SOURCE-REF: https://www.petrofac.com/services/project-execution/construction/
      // OWNER-CONFIRM: generic dispatch/coordination phrasing added while keeping scope strictly to haulage, logistics handling, and marine-sector manufacturing contracts
      "XII Energy delivers haulage and logistics services supporting commercial petroleum distribution to stations in Nigeria's south-west geo-political zone, alongside logistics handling and custom-to-batch component manufacturing contracts serving the marine and engineering industries. Work focuses on consignment scheduling, loading and dispatch coordination, and timely communication across storage points and client destinations.",
    gradientDomain: "Offshore Horizon",
    image: {
      src: "/images/solutions/marine_logistics/marine_logistics2.png",
      alt: "Fabrication - Industrial manufacturing and welding environment",
    },
    fallbackGradient:
      "linear-gradient(125deg, #102E3D 0%, #172128 52%, #1C9448 100%)",
    capabilities: [
      "Commercial haulage and logistics services",
      "Scheduled refined petroleum delivery to stations in south-west Nigeria",
      "Coordinated logistics handling and dispatch management",
      "Component manufacturing support contracts for the marine and engineering sector",
    ],
    sections: [
      {
        title: "Haulage & Distribution Logistics",
        description:
          "Reliable inland logistics operations connecting storage reserves with commercial client stations and operational sites.",
        items: [
          "Commercial petroleum haulage (PMS, AGO, DPK, LPFO)",
          "Consignment scheduling and responsive logistics handling",
          "Short-notice delivery of NIPCO PLC diesel generator lubricants",
        ],
      },
      {
        title: "Marine & Engineering Supply Support",
        description:
          "Targeted manufacturing and statutory support services tailored to marine operators, ship owners, and port stakeholders.",
        items: [
          "Custom single and batch component manufacturing contracts for marine and engineering clients",
          "Statutory asset inspection, safety, and procurement support for marine and port authorities",
        ],
      },
    ],
    relatedSlugs: ["petroleum-products-supply", "offshore-engineering"],
    evidenceNote:
      "OWNER NOTE: Company profile evidences haulage, logistics handling, and marine-industry manufacturing contracts only. Vessel charter, fleet size, supply bases, and heavy-lift operations await owner evidence.",
  },
  {
    id: "inspection",
    index: "06",
    slug: "inspection-integrity",
    href: "/solutions/inspection-integrity",
    title: "Inspection & Integrity Services",
    shortTitle: "Inspection & Integrity",
    tagline:
      "Non-destructive testing, integrity inspection, and safety supervision support.",
    summary:
      "Asset inspection, safety supervision, maintenance solutions, and statutory certification support for oil and gas, marine, port, and equipment owners.",
    overview:
      // SOURCE-REF: https://www.ten.com/en/about/qhses
      "XII Energy provides assets statutory inspection, certification support, safety and maintenance solutions, and procurement support for Oil & Gas, Energy, Marine, Ship Owners, Port Authorities, and Asset/Equipment owners. Our practice pairs nine physical testing and examination methods with structured reporting, safety supervision, and clear records to support informed maintenance decisions.",
    gradientDomain: "Precision Engineering",
    image: {
      src: "/images/hero/slide-04-integrity.jpg",
      alt: "Industrial structural steelwork and inspection engineering environment",
    },
    heroObjectPosition: "50% 38%",
    fallbackGradient:
      "linear-gradient(110deg, #0E151A 0%, #172128 58%, #0D7A38 100%)",
    capabilities: [
      "Non-Destructive Testing (NDT)",
      "Dye Penetration Inspection (DPI) & Magnetic Particle Inspection (MPI)",
      "Pressure testing of pipelines and pressure vessels",
      "Concrete Integrity Test Inspection (CITI) & Rope Access Inspection (RAI)",
      "Vacuum Test (VT), Radiographic Inspection (RT) & Ultrasonic Thickness Measurement (UTM)",
      "Safety operations supervision, maintenance advisory, and statutory certification support",
    ],
    sections: [
      {
        title: "Non-Destructive & Structural Testing Methods",
        description:
          "Comprehensive inspection methods covering surface, volumetric, thickness, and concrete integrity diagnostics.",
        items: [
          "Non-Destructive Testing (NDT)",
          "Dye Penetration Inspection (DPI)",
          "Magnetic Particle Inspection (MPI)",
          "Concrete Integrity Test Inspection (CITI)",
          "Ultrasonic Thickness Measurement (UTM)",
        ],
      },
      {
        title: "Pressure, Radiographic & Rope Access Inspection",
        description:
          "Specialized testing and access techniques for pipelines, vessels, and elevated or confined plant infrastructure.",
        items: [
          "Pressure testing of pipelines and pressure vessels",
          "Radiographic Inspection (RT)",
          "Vacuum Test (VT)",
          "Rope Access Inspection (RAI)",
        ],
      },
      {
        title: "Statutory Support & Maintenance Solutions",
        description:
          "Ongoing advisory, supervision, and documentation support enabling operators to maintain asset readiness.",
        items: [
          "Asset statutory inspection and certification coordination support",
          "Supervision of safety operations and professional engineering advice",
          "Asset maintenance solutions and procurement support",
        ],
      },
    ],
    relatedSlugs: [
      "fabrication-industrial-manufacturing",
      "offshore-engineering",
    ],
    evidenceNote:
      "Note: Company profile prints CITI as 'Concrete Integrity Test Inspection'. Do not imply regulatory accreditation of XII itself without documentary evidence.",
  },
  {
    id: "fabrication",
    index: "07",
    slug: "fabrication-industrial-manufacturing",
    href: "/solutions/fabrication-industrial-manufacturing",
    title: "Fabrication & Industrial Manufacturing",
    shortTitle: "Fabrication & Manufacturing",
    tagline:
      "Specification fabrication, machining, welding, and coating across S355 and 316L.",
    summary:
      "Integrated fabrication, machining, welding, and protective coating from quotation to delivery, producing custom components and batches for marine and engineering sectors with full documentation packages.",
    overview:
      // SOURCE-REF: https://www.petrofac.com/services/project-execution/construction/
      "XII Energy operates as a coordinated source from quotation through delivery for fabrication, machining, welding, and coating to specification. Working across grades ranging from structural S355 steel to stainless alloys such as 316L, scope covers custom components and batch manufacturing contracts with progressive inspection checks and client-specified traceability documentation compiled through completion.",
    gradientDomain: "Precision Engineering",
    image: {
      src: "/projects/fabrication-yard.jpg",
      alt: "Fabrication - Industrial manufacturing and welding environment",
    },
    fallbackGradient:
      "radial-gradient(85% 85% at 90% 15%, rgba(28,148,72,0.2) 0%, transparent 60%), linear-gradient(135deg, #0E151A 0%, #172128 55%, #102E3D 100%)",
    capabilities: [
      "End-to-end fabrication, machining, welding, and coating to client specification",
      "Workmanship across material grades from structural S355 to stainless steel 316L",
      "Custom single items and production batches for marine and engineering applications",
      "Responsive quotation-to-delivery coordination",
      "Contract documentation packages with material traceability, inspection reports, and associated certification",
    ],
    sections: [
      {
        title: "Core Manufacturing Processes",
        description:
          "Coordinated workshop and contract delivery uniting fabrication, machining, joining, and surface protection.",
        items: [
          "Structural and component fabrication to engineering specification",
          "Precision machining and component finishing",
          "Welding and protective coating application",
        ],
      },
      {
        title: "Materials & Sector Applications",
        description:
          "Proven handling of structural steels and corrosion-resistant alloys for demanding industrial environments.",
        items: [
          "Structural steel grade S355",
          "Corrosion-resistant exotic alloys including 316L stainless steel",
          "Custom single items and component batches for marine and engineering industries",
        ],
      },
      {
        title: "Quality Documentation Packages",
        description:
          "Structured handover records compiled in accordance with client contract requirements.",
        items: [
          "Material traceability records",
          "Inspection reports",
          "Associated certification compiled to client specification",
        ],
      },
    ],
    relatedSlugs: ["inspection-integrity", "epc-services"],
  },
];

export const ALL_SOLUTION_SLUGS = SOLUTION_PILLARS.map((item) => item.slug);

export function getSolutionBySlug(slug: string): SolutionPillar | undefined {
  return SOLUTION_PILLARS.find((item) => item.slug === slug);
}

export function getRelatedSolutions(pillar: SolutionPillar): SolutionPillar[] {
  return pillar.relatedSlugs
    .map((slug) => getSolutionBySlug(slug))
    .filter((item): item is SolutionPillar => Boolean(item));
}
