export type PillarFilterId =
  | "all"
  | "power-generation-distribution"
  | "petroleum-products-supply"
  | "epc-services"
  | "offshore-engineering"
  | "marine-logistics"
  | "inspection-integrity"
  | "fabrication-industrial-manufacturing";

export interface ProjectEvidence {
  source: "company-profile" | "owner-supplied";
  reference: string;
  verified: boolean;
  clientPermission?: boolean;
}

export interface ProjectRecord {
  slug: string;
  title: string;
  pillarSlug: Exclude<PillarFilterId, "all">;
  pillarLabel: string;
  recordType: "capability" | "case-study";
  sector?: string;
  client?: string;
  dateRange?: string;
  location?: string;
  caption: string;
  summary: string;
  scope: string[];
  challenge?: string;
  executionApproach?: string;
  outcomes?: string[];
  image: {
    src: string;
    alt: string;
  } | null;
  fallbackGradient: string;
  relatedSolutionSlug: Exclude<PillarFilterId, "all">;
  evidence: ProjectEvidence;
}

/**
 * Capability records drawn directly from XII Energy's Company Profile.
 * No fabricated project names, clients, locations, dates, contract values,
 * or performance outcomes are included. Verified case studies (recordType: "case-study"
 * with evidence.verified === true) can be appended here once owner-approved.
 */
export const PROJECTS: ProjectRecord[] = [
  {
    slug: "power-generation-and-distribution-capability",
    title:
      "Turnkey Small-to-Medium Power Generation, Mini-Grids & Distribution Systems",
    pillarSlug: "power-generation-distribution",
    pillarLabel: "Power Generation & Distribution",
    recordType: "capability",
    sector: "Power Generation, Transmission & Distribution",
    caption:
      "Turnkey small-to-medium power, mini-grids, and distribution networks",
    summary:
      "Customised turnkey power solutions, engineering consulting, concept-to-commissioning transmission planning, and EPC/O&M across overhead and underground distribution networks.",
    scope: [
      "Customised turnkey power solutions for small-to-medium scale power plants",
      "Engineering consulting services for power generation facilities of varied types and sizes",
      "Concept-to-commissioning transmission and distribution engineering from mini-grids and substations to extra-high-voltage backbone",
      "Off-grid EPC and operations & maintenance (O&M) for overhead and underground distribution systems",
    ],
    image: {
      src: "/projects/power-generation-01.avif",
      alt: "Industrial power generation turbine hall and distribution facility",
    },
    fallbackGradient:
      "linear-gradient(135deg, #060D09 0%, #102E3D 55%, #0D7A38 100%)",
    relatedSolutionSlug: "power-generation-distribution",
    evidence: {
      source: "company-profile",
      reference: "XII Energy Company Profile — Power Generation & Distribution",
      verified: true,
    },
  },
  {
    slug: "downstream-petroleum-supply-and-nipco-lubricants",
    title:
      "Commercial Petroleum Supply (PMS, AGO, DPK, LPFO) & NIPCO Lubricant Logistics",
    pillarSlug: "petroleum-products-supply",
    pillarLabel: "Petroleum Products Supply",
    recordType: "capability",
    sector: "Downstream Supply & Haulage",
    caption: "Commercial AGO Supply & Storage Dispatch — Southwest Nigeria",
    summary:
      "Commercial-quantity haulage and supply of PMS, AGO, DPK, and LPFO across the south-west geo-political zone, supported by storage tank reserves and diesel generator lubricants via NIPCO PLC.",
    scope: [
      "Commercial supply and haulage of PMS, AGO, DPK, and LPFO to stations across the south-west geo-political zone",
      "Storage tank reserves maintaining consistent product availability and scheduled dispatch",
      "Strategic partnership with NIPCO PLC supplying mono-grade and multi-grade diesel generator lubricants on short notice",
    ],
    image: {
      src: "/projects/petroleum_haulage.avif",
      alt: "Fuel distribution tanker and downstream haulage logistics",
    },
    fallbackGradient:
      "linear-gradient(135deg, #09130E 0%, #0E151A 55%, #1C9448 100%)",
    relatedSolutionSlug: "petroleum-products-supply",
    evidence: {
      source: "company-profile",
      reference:
        "XII Energy Company Profile — Petroleum Products Marketing & Supply",
      verified: true,
    },
  },
  {
    slug: "epc-construction-liaison-and-bts-transmission-delivery",
    title:
      "Multidisciplinary EPC Contracting, Construction Liaison & BTS Transmission Supply",
    pillarSlug: "epc-services",
    pillarLabel: "Engineering, Procurement & Construction (EPC)",
    recordType: "capability",
    sector: "Oil, Gas, Power & Telecommunications Infrastructure",
    caption:
      "Multidisciplinary EPC, construction liaison, and BTS transmission",
    summary:
      "Independent EPC execution and client construction liaison representation in oil, gas, and power, alongside inland/international procurement and BTS transmission equipment supply and installation.",
    scope: [
      "Independent Engineering, Procurement and Construction Services across core disciplines",
      "Construction liaison representation for clients developing oil & gas and power facilities",
      "Procurement across international and inland value chains with sourcing and consulting agencies",
      "Supply and installation of transmission equipment for Base Transceiver Station (BTS) sites",
    ],
    image: {
      src: "/projects/epc-3.avif",
      alt: "Energy and infrastructure engineering installation environment",
    },
    fallbackGradient:
      "linear-gradient(135deg, #09130E 0%, #064E23 60%, #82BC24 100%)",
    relatedSolutionSlug: "epc-services",
    evidence: {
      source: "company-profile",
      reference:
        "XII Energy Company Profile — Engineering, Procurement & Construction",
      verified: true,
    },
  },
  {
    slug: "offshore-multidisciplinary-engineering-integration",
    title:
      "Offshore Pipeline, Metering, Process, Construction, Structural & Electrical Engineering",
    pillarSlug: "offshore-engineering",
    pillarLabel: "Offshore Engineering",
    recordType: "capability",
    sector: "Offshore & Hydrocarbon Engineering",
    caption:
      "Integrated offshore pipeline, process, structural, and electrical work",
    summary:
      "Integrated offshore engineering capabilities uniting pipeline management, instrumentation and metering, process, construction, mechanical and structural, and electrical engineering.",
    scope: [
      "Pipeline Engineering and Management",
      "Instrumentation Engineering and Metering",
      "Process Engineering",
      "Construction Engineering",
      "Mechanical and Structural Engineering",
      "Electrical & Electronics Engineering",
    ],
    image: {
      src: "/images/solutions/offshore/offshore-structures.avif",
      alt: "Offshore energy facility and coastal horizon",
    },
    fallbackGradient:
      "linear-gradient(135deg, #102E3D 0%, #09130E 58%, #0D7A38 100%)",
    relatedSolutionSlug: "offshore-engineering",
    evidence: {
      source: "company-profile",
      reference: "XII Energy Company Profile — Offshore Engineering Services",
      verified: true,
    },
  },
  {
    slug: "Concrete, rebar, and civil foundation engineering — Onshore Site",
    title: "Reinforced concrete substructure, formwork, and foundation works",
    pillarSlug: "epc-services",
    pillarLabel: "Construction & Civil Engineering",
    recordType: "capability",
    sector: "Construction & Civil Engineering",
    caption: "Concrete, rebar, and civil foundation engineering — Onshore Site",
    summary:
      "Commercial fuel haulage, coordinated logistics handling, and component manufacturing support contracts serving the marine and engineering industries.",
    scope: [
      "Commercial haulage and logistics services across refined petroleum distribution",
      "Responsive logistics handling and dispatch management to client locations",
      "Manufacturing contracts for custom items and component batches serving the marine and engineering sector",
    ],
    image: {
      src: "/projects/Substructural_work.jpeg",
      alt: "Energy and infrastructure engineering installation environment",
    },
    fallbackGradient:
      "linear-gradient(125deg, #102E3D 0%, #172128 52%, #1C9448 100%)",
    relatedSolutionSlug: "marine-logistics",
    evidence: {
      source: "company-profile",
      reference:
        "XII Energy Company Profile — Overview, Haulage & Fabrication Sections",
      verified: true,
    },
  },
  {
    slug: "ndt-and-asset-integrity-inspection-suite",
    title:
      "NDT, Pressure Testing, Ultrasonic Thickness & Statutory Inspection Support",
    pillarSlug: "inspection-integrity",
    pillarLabel: "Inspection & Integrity Services",
    recordType: "capability",
    sector: "Oil & Gas, Marine, Ports & Industrial Assets",
    caption: "NDT, pressure testing, and statutory asset integrity inspections",
    summary:
      "Asset statutory inspection support, safety operations supervision, maintenance solutions, and nine inspection methods covering NDT, DPI, MPI, RT, UTM, VT, CITI, RAI, and pressure testing.",
    scope: [
      "Non-Destructive Testing (NDT), Dye Penetration Inspection (DPI), and Magnetic Particle Inspection (MPI)",
      "Pressure testing of pipelines and pressure vessels alongside Vacuum Test (VT)",
      "Concrete Integrity Test Inspection (CITI), Rope Access Inspection (RAI), Radiographic Inspection (RT), and Ultrasonic Thickness Measurement (UTM)",
      "Statutory inspection and certification support, safety supervision, and procurement advisory for Oil & Gas, Marine, Ship Owners, Port Authorities, and Asset owners",
    ],
    image: {
      src: "/projects/NDT.jpeg",
      alt: "Structural steel and engineering integrity inspection",
    },
    fallbackGradient:
      "linear-gradient(110deg, #0E151A 0%, #172128 58%, #0D7A38 100%)",
    relatedSolutionSlug: "inspection-integrity",
    evidence: {
      source: "company-profile",
      reference:
        "XII Energy Company Profile — Inspection, Maintenance & Reliability Testing",
      verified: true,
    },
  },
  {
    slug: "fabrication-machining-and-traceability",
    title:
      "S355 & 316L Fabrication, Machining, Welding & Documentation Delivery",
    pillarSlug: "fabrication-industrial-manufacturing",
    pillarLabel: "Fabrication & Industrial Manufacturing",
    recordType: "capability",
    sector: "Marine & Engineering Manufacturing",
    caption: "S355 and 316L fabrication, welding, and traceable documentation",
    summary:
      "Specification fabrication, machining, welding, and coating from structural S355 to 316L alloys across custom single items and component batches with client-ready documentation packages.",
    scope: [
      "Fabrication, machining, welding, and protective coating from quotation through delivery",
      "Component execution across material grades from structural S355 to exotics such as 316L",
      "Custom single components and production batches for the marine and engineering industries",
      "Full contract documentation package containing material traceability, inspection reports, and associated certification to client requirements",
    ],
    image: null,
    fallbackGradient:
      "linear-gradient(125deg, #0E151A 0%, #172128 55%, #102E3D 100%)",
    relatedSolutionSlug: "fabrication-industrial-manufacturing",
    evidence: {
      source: "company-profile",
      reference: "XII Energy Company Profile — Manufacturing & Fabrication",
      verified: true,
    },
  },
];

export function getPublishedProjects(): ProjectRecord[] {
  return PROJECTS.filter((item) => item.evidence.verified);
}

export function getFeaturedProjects(limit = 3): ProjectRecord[] {
  return getPublishedProjects().slice(0, limit);
}

export function getProjectsByPillar(
  pillarSlug: PillarFilterId,
): ProjectRecord[] {
  const published = getPublishedProjects();
  if (pillarSlug === "all") return published;
  return published.filter((item) => item.pillarSlug === pillarSlug);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return getPublishedProjects().find((item) => item.slug === slug);
}

export function getRelatedProjects(
  current: ProjectRecord,
  limit = 2,
): ProjectRecord[] {
  return getPublishedProjects()
    .filter((item) => item.slug !== current.slug)
    .slice(0, limit);
}
