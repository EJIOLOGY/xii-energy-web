export interface HeroSlide {
  id: string;
  code: string;
  domain: string;
  subHeadline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export const HERO_CONSTANT_HEADLINE = {
  lead: "Engineering Confidence.",
  highlight: "Powering Progress.",
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "epc-power",
    code: "01",
    domain: "EPC & Power Infrastructure",
    subHeadline: "Turnkey power, EPC delivery, and energy infrastructure in Nigeria.",
    description:
      "Incorporated in Nigeria in October 2019, XII Energy delivers multidisciplinary EPC services, construction liaison, and concept-to-commissioning power generation and distribution systems.",
    ctaLabel: "Explore our solutions",
    ctaHref: "/solutions",
    imageSrc: "/images/hero/slide-01-epc.webp",
    imageAlt:
      "Offshore production and energy engineering infrastructure at golden hour",
  },
  {
    id: "offshore-marine",
    code: "02",
    domain: "Offshore Engineering & Haulage Logistics",
    subHeadline: "Integrated engineering disciplines and dependable logistics handling.",
    description:
      "Coordinating pipeline engineering and management, metering, process, construction, mechanical, and electrical engineering alongside commercial haulage and marine support contracts.",
    ctaLabel: "View offshore engineering",
    ctaHref: "/solutions/offshore-engineering",
    imageSrc: "/images/hero/slide-02-offshore.avif",
    imageAlt:
      "Offshore vessel operating beside deepwater production facility",
  },
  {
    id: "petroleum-supply",
    code: "03",
    domain: "Petroleum Products & NIPCO Lubricants",
    subHeadline: "Commercial refined fuel supply and diesel generator lubricants.",
    description:
      "Bulk storage and scheduled commercial delivery of PMS, AGO, DPK, and LPFO across Nigeria's south-west geo-political zone, backed by NIPCO PLC diesel generator lubricants.",
    ctaLabel: "View petroleum supply",
    ctaHref: "/solutions/petroleum-products-supply",
    imageSrc: "/images/hero/slide-03-petroleum.webp",
    imageAlt:
      "Commercial fuel haulage tanker and petroleum storage distribution terminal",
  },
  {
    id: "integrity-fabrication",
    code: "04",
    domain: "Inspection, Integrity & Fabrication",
    subHeadline: "NDT inspection methods and S355 / 316L fabrication to specification.",
    description:
      "Providing NDT, DPI, MPI, UTM, pressure testing, and rope access inspection support alongside custom-to-batch fabrication with full material traceability documentation.",
    ctaLabel: "Discover integrity services",
    ctaHref: "/solutions/inspection-integrity",
    imageSrc: "/images/hero/slide-04-integrity.jpg",
    imageAlt:
      "Industrial steel structure and asset integrity inspection setting",
  },
];
