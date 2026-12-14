export interface OfficeLocation {
  id: "head-office" | "lagos-office";
  label: string;
  city: string;
  address: string;
  phones: string[];
  email: string;
  hours: string;
}

export interface StrategicPartner {
  name: string;
  sector: string;
  scope: string;
}

export const SITE_CONFIG = {
  name: "XII Energy and Resources Limited",
  shortName: "XII Energy",
  tagline: "Engineering Confidence. Powering Progress.",
  description:
    "Premier African energy, engineering, and infrastructure company delivering EPC, Offshore Engineering, Marine & Logistics, Power Generation & Distribution, Petroleum Products Supply, Inspection & Integrity, and Fabrication & Industrial Manufacturing.",
  domain: "https://xiienergy.com",
  email: "info@xiienergy.com",
  primaryPhone: "+234 704 496 5784",
  offices: [
    {
      id: "head-office",
      label: "Head Office — Port Harcourt",
      city: "Port Harcourt, Rivers State",
      address: "Port Harcourt Operational Hub, Rivers State, Nigeria",
      phones: ["+234 704 496 5784"],
      email: "info@xiienergy.com",
      hours: "Mon – Fri: 08:00 – 17:00 WAT",
    },
    {
      id: "lagos-office",
      label: "Lagos Office — Victoria Island",
      city: "Victoria Island, Lagos",
      address: "Victoria Island Commercial District, Lagos, Nigeria",
      phones: ["+234 704 496 5784"],
      email: "info@xiienergy.com",
      hours: "Mon – Fri: 08:00 – 17:00 WAT",
    },
  ] satisfies OfficeLocation[],
  // Left ready for your official profile URLs before launch
  socials: [
    { name: "LinkedIn", href: "", handle: "XII Energy and Resources Limited" },
    { name: "X", href: "", handle: "@xiienergy" },
    { name: "Instagram", href: "", handle: "@xiienergy" },
  ],
  partnerships: [
    {
      name: "NIPCO PLC",
      sector: "Downstream & Industrial Lubricants",
      scope:
        "Strategic lubricant supply partnership supporting heavy-duty diesel generator reliability and industrial power operations.",
    },
    {
      name: "Diatech Electrical Testing Solutions",
      sector: "High-Voltage Testing & Diagnostics",
      scope:
        "Technical collaboration for specialized electrical testing, commissioning diagnostics, and power infrastructure integrity.",
    },
    {
      name: "Shah Engineers & Consultants Pvt. Ltd.",
      sector: "Multidisciplinary Engineering Design",
      scope:
        "Engineering consultancy alliance supporting detailed design, process engineering, and technical project execution.",
    },
  ] satisfies StrategicPartner[],
} as const;
