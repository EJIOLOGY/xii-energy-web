export type PillarFilter =
  | "All"
  | "Power Generation & Distribution"
  | "Petroleum Products Supply"
  | "EPC Services"
  | "Offshore Engineering"
  | "Marine & Logistics"
  | "Inspection & Integrity"
  | "Fabrication & Industrial Manufacturing";

export const PROJECT_FILTERS: PillarFilter[] = [
  "All",
  "Power Generation & Distribution",
  "Petroleum Products Supply",
  "EPC Services",
  "Offshore Engineering",
  "Marine & Logistics",
  "Inspection & Integrity",
  "Fabrication & Industrial Manufacturing",
];

export interface ProjectRecord {
  slug: string;
  title: string;
  pillar: Exclude<PillarFilter, "All">;
  recordType: "Capability & Delivery Profile" | "Verified Case Study";
  sector: string;
  location: string;
  summary: string;
  challenge: string;
  executionScope: string[];
  outcomes: string[];
  image: string;
  fallbackGradient: string;
  relatedSolutionSlug: string;
}

export const PROJECTS: ProjectRecord[] = [
  {
    slug: "substation-captive-power-distribution-infrastructure",
    title:
      "Substation, Underground Distribution & Captive Power Infrastructure",
    pillar: "Power Generation & Distribution",
    recordType: "Capability & Delivery Profile",
    sector: "Industrial Power & Utility Infrastructure",
    location: "South-South & South-West Nigeria",
    summary:
      "End-to-end engineering, installation, protection testing, and commissioning of medium-voltage substations, underground cabling networks, and industrial captive power systems.",
    challenge:
      "Industrial and commercial energy facilities require uninterrupted power distribution with strict fault-protection coordination and minimal commissioning downtime.",
    executionScope: [
      "MV/LV switchgear installation, transformer termination, and earthing grid deployment",
      "Underground armoured cable trenching, jointing, and high-voltage insulation testing",
      "Protection relay calibration, load-bank testing, and generator synchronization",
    ],
    outcomes: [
      "Commissioned to IEC/IEEE electrical safety and testing standards",
      "Full Factory & Site Acceptance Test (FAT/SAT) documentation handed over",
      "Supported by strategic NIPCO diesel-generator lubricant supply for prime power reliability",
    ],
    image: "/images/projects/power-substation.jpg",
    fallbackGradient:
      "linear-gradient(125deg, #14221C 0%, #13753C 55%, #2C8548 100%)",
    relatedSolutionSlug: "power-generation-distribution",
  },
  {
    slug: "downstream-bulk-fuel-and-industrial-lubricant-logistics",
    title: "Downstream Bulk Petroleum Supply & NIPCO Lubricant Distribution",
    pillar: "Petroleum Products Supply",
    recordType: "Capability & Delivery Profile",
    sector: "Downstream Energy & Industrial Supply",
    location: "Port Harcourt & Lagos Corridors",
    summary:
      "Integrated sourcing, quality verification, and scheduled bulk delivery of AGO, PMS, DPK, LPFO, and NIPCO industrial diesel-generator lubricants.",
    challenge:
      "Continuous industrial and marine operations depend on verified fuel specifications, transparent custody transfer, and uninterrupted replenishment across regional depots.",
    executionScope: [
      "Bulk allocation and quality-certified haulage of AGO, PMS, DPK, and LPFO",
      "Strategic distribution of NIPCO PLC lubricants for heavy-duty industrial generators",
      "Metered discharge verification and batch Certificate of Analysis (CoA) tracking",
    ],
    outcomes: [
      "Consistent fuel and lubricant specification assurance across industrial client sites",
      "Streamlined inventory scheduling reducing emergency stock-out exposure",
      "Full regulatory compliance with downstream safety and haulage protocols",
    ],
    image: "/images/projects/petroleum-logistics.jpg",
    fallbackGradient:
      "linear-gradient(125deg, #20282D 0%, #13753C 65%, #78A94C 100%)",
    relatedSolutionSlug: "petroleum-products-supply",
  },
  {
    slug: "offshore-pipeline-process-and-metering-engineering",
    title: "Offshore Pipeline, Process & Fiscal Metering Engineering Support",
    pillar: "Offshore Engineering",
    recordType: "Capability & Delivery Profile",
    sector: "Upstream & Midstream Offshore Assets",
    location: "Niger Delta & Offshore Nigeria",
    summary:
      "Multidisciplinary offshore engineering covering pipeline tie-in design, process engineering, fiscal metering instrumentation, and mechanical/electrical topside integration.",
    challenge:
      "Brownfield offshore upgrades demand tight dimensional tolerance, rigorous technical safety reviews, and constructible workpacks aligned with marine campaign windows.",
    executionScope: [
      "Pipeline stress analysis, tie-in spool design, and mechanical/structural engineering",
      "Instrumentation, control loop verification, and custody-transfer metering packages",
      "Offshore electrical distribution and hazardous-area equipment integration",
    ],
    outcomes: [
      "Constructible engineering deliverables aligned with API, ASME, and DNV codes",
      "Integrated multidisciplinary clash resolution prior to offshore mobilization",
      "Comprehensive technical safety and commissioning documentation",
    ],
    image: "/images/projects/offshore-platform.jpg",
    fallbackGradient:
      "linear-gradient(125deg, #183B4B 0%, #20282D 65%, #2C8548 100%)",
    relatedSolutionSlug: "offshore-engineering",
  },
  {
    slug: "structural-steel-s355-316l-fabrication-and-ndt-assurance",
    title:
      "S355 / 316L Structural & Piping Fabrication with Full NDT Traceability",
    pillar: "Fabrication & Industrial Manufacturing",
    recordType: "Capability & Delivery Profile",
    sector: "Heavy Industrial & Oilfield Fabrication",
    location: "Port Harcourt Fabrication Yard",
    summary:
      "Code-compliant structural steel and stainless 316L piping fabrication supported by qualified WPS/PQR welding, protective coatings, and full NDT inspection.",
    challenge:
      "Critical process skids and structural assemblies require verifiable heat-number traceability, zero-defect weld integrity, and marine-grade corrosion protection.",
    executionScope: [
      "Structural S355 steelwork and 316L stainless steel process piping spool fabrication",
      "MPI, DPI, Ultrasonic Testing (UT), and hydrostatic pressure verification",
      "Surface preparation and multi-coat protective industrial painting systems",
    ],
    outcomes: [
      "Complete Mill Test Certificate (MTC) and weld-map traceability dossiers",
      "Verified dimensional accuracy and coating Dry Film Thickness (DFT) compliance",
      "Delivery-ready industrial assemblies engineered for harsh coastal service",
    ],
    image: "/images/projects/fabrication-yard.jpg",
    fallbackGradient:
      "linear-gradient(125deg, #20282D 0%, #39434A 55%, #183B4B 100%)",
    relatedSolutionSlug: "fabrication-industrial-manufacturing",
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
