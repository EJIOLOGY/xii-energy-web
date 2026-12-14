export type GradientDomain =
  | "Energy Flow"
  | "Precision Engineering"
  | "Offshore Horizon";

export interface SolutionPillar {
  id: string;
  index: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  gradientDomain: GradientDomain;
  image: string;
  fallbackGradient: string;
  capabilities: string[];
  standardsAndDeliverables: string[];
  deliveryContext: string;
}

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: "power",
    index: "01",
    slug: "power-generation-distribution",
    href: "/solutions/power-generation-distribution",
    title: "Power Generation & Distribution",
    shortTitle: "Power & Distribution",
    tagline: "Reliable grid, substation, and captive power infrastructure.",
    summary:
      "Design, installation, testing, and maintenance of transmission networks, distribution substations, and industrial captive power systems across West Africa.",
    gradientDomain: "Energy Flow",
    image: "/images/solutions/power-generation.jpg",
    fallbackGradient:
      "radial-gradient(120% 140% at 92% 8%, rgba(185,213,106,0.28) 0%, transparent 58%), linear-gradient(118deg, #183B4B 0%, #13753C 45%, #2C8548 100%)",
    capabilities: [
      "HV/MV/LV Substation Engineering & Installation",
      "Overhead & Underground Power Distribution Networks",
      "Captive & Off-Grid Industrial Power Generation",
      "Protection Relay Testing, Commissioning & Diagnostics",
      "Generator Fleet Support & Preventive Maintenance",
    ],
    standardsAndDeliverables: [
      "IEC & IEEE Electrical Design Standards",
      "Load Flow, Short-Circuit & Protection Coordination Studies",
      "Factory Acceptance Testing (FAT) & Site Commissioning (SAT)",
    ],
    deliveryContext:
      "Supporting industrial estates, energy facilities, and utility corridors with resilient power generation and distribution systems.",
  },
  {
    id: "petroleum",
    index: "02",
    slug: "petroleum-products-supply",
    href: "/solutions/petroleum-products-supply",
    title: "Petroleum Products Supply",
    shortTitle: "Petroleum Supply",
    tagline:
      "Assured downstream fuel logistics and industrial lubricant supply.",
    summary:
      "Bulk procurement, quality-verified storage, and scheduled haulage of refined petroleum products alongside strategic NIPCO industrial lubricants.",
    gradientDomain: "Energy Flow",
    image: "/images/solutions/petroleum-supply.jpg",
    fallbackGradient:
      "radial-gradient(90% 100% at 85% 15%, rgba(120,169,76,0.3) 0%, transparent 65%), linear-gradient(135deg, #14221C 0%, #13753C 65%, #2C8548 100%)",
    capabilities: [
      "Bulk Supply of PMS, AGO, DPK & LPFO",
      "Terminal Storage Management & Inventory Allocation",
      "Dedicated Fleet Distribution & Site Fueling Operations",
      "Strategic NIPCO Diesel-Generator & Industrial Lubricants",
      "Product Quality Sampling & Custody-Transfer Verification",
    ],
    standardsAndDeliverables: [
      "NMDPRA Regulatory & Safety Compliance",
      "Batch Certificate of Analysis (CoA) Verification",
      "Tracked Haulage & Automated Fuel Reconciliation",
    ],
    deliveryContext:
      "Delivering uninterrupted energy feedstock and industrial lubrication to marine operators, power plants, and manufacturing facilities.",
  },
  {
    id: "epc",
    index: "03",
    slug: "epc-services",
    href: "/solutions/epc-services",
    title: "Engineering, Procurement & Construction (EPC)",
    shortTitle: "EPC Services",
    tagline:
      "Integrated turnkey delivery from front-end engineering to handover.",
    summary:
      "Single-point accountability across multidisciplinary engineering design, global OEM procurement, civil/structural construction, and plant commissioning.",
    gradientDomain: "Precision Engineering",
    image: "/images/solutions/epc-services.jpg",
    fallbackGradient:
      "radial-gradient(80% 70% at 85% 10%, rgba(24,59,75,0.55) 0%, transparent 75%), linear-gradient(160deg, #20282D 0%, #39434A 100%)",
    capabilities: [
      "Conceptual, FEED & Detailed Multidisciplinary Engineering",
      "Global OEM Equipment Sourcing & Expediting",
      "Civil, Structural, Mechanical & Piping Construction",
      "Pre-Commissioning, Commissioning & Start-Up Support",
      "Turnkey Brownfield Upgrades & Facility Debottlenecking",
    ],
    standardsAndDeliverables: [
      "ASME, API & BS EN Engineering Codes",
      "Integrated Project Controls, Scheduling & Cost Governance",
      "As-Built Documentation & Operations Handover Dossiers",
    ],
    deliveryContext:
      "Executing complex onshore and coastal energy infrastructure projects on schedule with disciplined QHSE governance.",
  },
  {
    id: "offshore",
    index: "04",
    slug: "offshore-engineering",
    href: "/solutions/offshore-engineering",
    title: "Offshore Engineering",
    shortTitle: "Offshore Engineering",
    tagline: "Multidisciplinary topside, subsea, and pipeline engineering.",
    summary:
      "Specialized engineering across offshore pipelines, process systems, instrumentation & metering, mechanical/structural assets, and electrical systems.",
    gradientDomain: "Offshore Horizon",
    image: "/images/solutions/offshore-engineering.jpg",
    fallbackGradient:
      "radial-gradient(90% 90% at 100% 100%, rgba(44,133,72,0.34) 0%, transparent 65%), linear-gradient(135deg, #183B4B 0%, #20282D 72%, #183B4B 100%)",
    capabilities: [
      "Offshore & Swamp Pipeline Engineering & Tie-Ins",
      "Process Engineering & Flow Assurance Support",
      "Instrumentation, Control & Fiscal Metering Systems",
      "Mechanical & Structural Topside Engineering",
      "Offshore Electrical & Electronics Systems Integration",
    ],
    standardsAndDeliverables: [
      "API RP 2A, DNV & ASME B31.4 / B31.8 Compliance",
      "HAZOP, HAZID & Technical Safety Reviews",
      "Offshore Construction & Hook-Up Workpacks",
    ],
    deliveryContext:
      "Supporting upstream and midstream operators across the Niger Delta and Gulf of Guinea offshore basins.",
  },
  {
    id: "marine",
    index: "05",
    slug: "marine-logistics",
    href: "/solutions/marine-logistics",
    title: "Marine & Logistics",
    shortTitle: "Marine & Logistics",
    tagline:
      "Coordinated offshore marine support, supply bases, and heavy haulage.",
    summary:
      "End-to-end marine vessel coordination, coastal supply base management, customs clearance, and oversized heavy-lift project logistics.",
    gradientDomain: "Offshore Horizon",
    image: "/images/solutions/marine-logistics.jpg",
    fallbackGradient:
      "linear-gradient(125deg, #183B4B 0%, #2A4B5C 52%, #2C8548 100%)",
    capabilities: [
      "Offshore Marine Vessel Charter & Support Operations",
      "Coastal Supply Base & Quayside Cargo Management",
      "Heavy Haulage & Oversized Project Cargo Transport",
      "Marine Material Handling, Preservation & Warehousing",
      "Crew Change & Offshore Logistics Coordination",
    ],
    standardsAndDeliverables: [
      "NIMASA & International Maritime Safety Compliance",
      "Journey Management & Rigging/Lifting Plans",
      "Real-Time Cargo Manifest & Fleet Tracking",
    ],
    deliveryContext:
      "Connecting inland fabrication yards and ports with offshore installations through reliable marine and heavy-transport corridors.",
  },
  {
    id: "inspection",
    index: "06",
    slug: "inspection-integrity",
    href: "/solutions/inspection-integrity",
    title: "Inspection & Integrity Services",
    shortTitle: "Inspection & Integrity",
    tagline: "Non-destructive testing and asset integrity assurance.",
    summary:
      "Comprehensive NDT, ultrasonic thickness measurement, pressure testing, rope access inspection, and asset integrity verification for critical plant.",
    gradientDomain: "Precision Engineering",
    image: "/images/solutions/inspection-integrity.jpg",
    fallbackGradient:
      "linear-gradient(110deg, #20282D 0%, #39434A 58%, #13753C 100%)",
    capabilities: [
      "Non-Destructive Testing (NDT) — MPI, DPI, Ultrasonic & Radiographic",
      "Ultrasonic Thickness Measurement (UTM) & Corrosion Mapping",
      "Hydrostatic & Pneumatic Pressure Testing",
      "Certified Rope Access Inspection & Vacuum Box Testing",
      "Corrosion & Integrity Technical Inspection (CITI) & Statutory Support",
    ],
    standardsAndDeliverables: [
      "ASNT / PCN Certified Inspection Personnel",
      "API 510, API 570 & API 653 Asset Integrity Reporting",
      "Digital Inspection Logs & Weld Traceability Matrices",
    ],
    deliveryContext:
      "Extending asset life and preventing unplanned shutdowns across refineries, pipelines, storage tanks, and offshore structures.",
  },
  {
    id: "fabrication",
    index: "07",
    slug: "fabrication-industrial-manufacturing",
    href: "/solutions/fabrication-industrial-manufacturing",
    title: "Fabrication & Industrial Manufacturing",
    shortTitle: "Fabrication & Manufacturing",
    tagline:
      "Precision structural steel, piping spools, and industrial manufacturing.",
    summary:
      "Certified welding, CNC/precision machining, structural steel fabrication, and protective industrial coating backed by full material traceability.",
    gradientDomain: "Precision Engineering",
    image: "/images/solutions/fabrication-manufacturing.jpg",
    fallbackGradient:
      "radial-gradient(85% 85% at 90% 15%, rgba(185,213,106,0.2) 0%, transparent 60%), linear-gradient(135deg, #20282D 0%, #2A343B 55%, #183B4B 100%)",
    capabilities: [
      "Heavy Structural Steel & Skid Package Fabrication",
      "Process Piping Spooling (Carbon Steel S355 & Stainless 316L)",
      "Precision Machining & Custom Mechanical Components",
      "Qualified Welding Procedures (WPS/PQR) & Certified Welders",
      "Abrasive Blasting & Multi-Coat Marine/Industrial Protective Coatings",
    ],
    standardsAndDeliverables: [
      "Full Mill Test Certificate (MTC) & Heat-Number Traceability",
      "AWS D1.1 & ASME Section IX Welding Governance",
      "Dimensional Control, NDT Clearance & Coating DFT Reports",
    ],
    deliveryContext:
      "Fabricating code-compliant steel structures, pressure piping, and industrial assemblies built for harsh operating environments.",
  },
];

export function getSolutionBySlug(slug: string): SolutionPillar | undefined {
  return SOLUTION_PILLARS.find((item) => item.slug === slug);
}
