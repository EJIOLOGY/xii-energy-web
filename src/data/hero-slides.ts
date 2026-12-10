export interface HeroSlide {
  id: string;
  code: string;
  domain: string;
  headline: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "epc-authority",
    code: "01",
    domain: "Engineering, Procurement & Construction",
    headline: "Engineering Confidence.",
    highlight: "Powering Progress.",
    description:
      "Delivering turnkey multidisciplinary EPC, offshore engineering, power infrastructure, and statutory asset integrity across Nigeria and West Africa.",
    ctaLabel: "Explore our solutions",
    ctaHref: "/solutions",
    imageSrc: "/images/hero/slide-01-epc.png",
    imageAlt:
      "Offshore production platform and energy infrastructure at golden hour",
  },
  {
    id: "offshore-marine",
    code: "02",
    domain: "Offshore & Marine Logistics",
    headline: "Precision execution",
    highlight: "from shore to deepwater",
    description:
      "Subsea pipeline engineering, offshore vessel support, marine base operations, and heavy industrial logistics engineered for zero-downtime reliability.",
    ctaLabel: "Offshore & marine capabilities",
    ctaHref: "/solutions/offshore-engineering",
    imageSrc: "/images/hero/slide-02-offshore.avif",
    imageAlt:
      "Offshore supply vessel operating alongside deepwater energy facility",
  },
  {
    id: "petroleum-supply",
    code: "03",
    domain: "Petroleum Products & Power",
    headline: "Keeping industry",
    highlight: "fueled and energized",
    description:
      "Bulk refined petroleum supply, depot storage logistics, and high-voltage power generation and distribution systems powering industrial growth.",
    ctaLabel: "View energy & power solutions",
    ctaHref: "/solutions/petroleum-products-supply",
    imageSrc: "/images/hero/slide-03-petroleum.png",
    imageAlt:
      "Industrial fuel tanker and refined petroleum distribution terminal",
  },
  {
    id: "asset-integrity",
    code: "04",
    domain: "Inspection, Integrity & Fabrication",
    headline: "Certified integrity",
    highlight: "for critical assets",
    description:
      "Advanced NDT, DPI, MPI, UTM, pressure testing, and heavy structural fabrication protecting high-consequence energy assets throughout their lifecycle.",
    ctaLabel: "Discover integrity services",
    ctaHref: "/solutions/inspection-integrity-services",
    imageSrc: "/images/hero/slide-04-integrity.jpg",
    imageAlt:
      "Structural steel fabrication and non-destructive pipeline inspection",
  },
];
