export interface VerifiableField<T> {
  value: T;
  verified: boolean;
  note?: string;
}

export interface OfficeLocationRecord {
  id: "head-office" | "lagos-office";
  label: string;
  city: string;
  address: string;
  phones: string[];
  email: string;
  hours: string;
  verified: boolean;
  conflictNote?: string;
}

export interface StrategicPartnerRecord {
  name: string;
  sector: string;
  scope: string;
  verified: boolean;
  sourceNote?: string;
}

export interface SocialProfileSlot {
  name: "Facebook" | "Instagram" | "X" | "LinkedIn" | "YouTube";
  href: string;
}

export const SITE_CONFIG = {
  name: "XII Energy and Resources Limited",
  shortName: "XII Energy",
  tagline: "Engineering Confidence. Powering Progress.",
  description:
    "Nigerian energy, engineering, and infrastructure company delivering power generation and distribution, petroleum products supply, EPC, offshore engineering, marine haulage & logistics, inspection and integrity services, and fabrication.",
  incorporationDate: {
    value: "16 October 2019",
    verified: true,
    note: "Company profile p.3 text is garbled ('X16th of October 2019'); confirm exact certificate wording if needed.",
  } satisfies VerifiableField<string>,
  rcNumber: {
    value: "RC 1624918",
    verified: false,
    note: "Appeared in prior site-header.tsx and projects.tsx; not confirmed in supplied company profile PDF.",
  } satisfies VerifiableField<string>,
  // Domain from environment when configured; unverified placeholder in dev only
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://xiienergy.example",
  domainVerified: false,
  email: {
    value: "info@xiienergy.com",
    verified: false,
    note: "Appears in prior code and profile back cover visual; listed in owner blockers for canonical confirmation.",
  } satisfies VerifiableField<string>,
  phones: [
    {
      value: "+234 (0) 803 915 5744",
      verified: false,
      note: "From site-footer.tsx / PDF visual; conflicts with +234 704 496 5784 in prior site-config.ts.",
    },
    {
      value: "+234 (0) 802 333 2818",
      verified: false,
      note: "From site-footer.tsx / PDF visual; conflicts with +234 704 496 5784 in prior site-config.ts.",
    },
  ] satisfies VerifiableField<string>[],
  offices: [
    {
      id: "head-office",
      label: "Head Office — Port Harcourt",
      city: "Port Harcourt, Rivers State",
      address: "1A Evo Crescent, G.R.A Phase 2, Port Harcourt, Rivers State, Nigeria",
      phones: ["+234 (0) 803 915 5744", "+234 (0) 802 333 2818"],
      email: "info@xiienergy.com",
      hours: "Mon – Fri: 08:00 – 17:00 WAT",
      verified: false,
      conflictNote:
        "Prior site-config.ts used generic 'Port Harcourt Operational Hub'; Abuja mention in prior mobile drawer was unverified.",
    },
    {
      id: "lagos-office",
      label: "Lagos Office — Victoria Island",
      city: "Victoria Island, Lagos",
      address:
        "3rd Floor, Fortune Towers, No. 27/29, Adeyemo Alakija Street, Victoria Island, Lagos, Nigeria",
      phones: ["+234 (0) 803 915 5744", "+234 (0) 802 333 2818"],
      email: "info@xiienergy.com",
      hours: "Mon – Fri: 08:00 – 17:00 WAT",
      verified: false,
      conflictNote:
        "Prior site-config.ts used generic 'Victoria Island Commercial District'.",
    },
  ] satisfies OfficeLocationRecord[],
  // Owner adds official URLs manually before launch; footer hides unset slots
  socials: [
    { name: "Facebook", href: "" },
    { name: "Instagram", href: "" },
    { name: "X", href: "" },
    { name: "LinkedIn", href: "" },
    { name: "YouTube", href: "" },
  ] satisfies SocialProfileSlot[],
  visionAndMission: {
    labelsVerified: false,
    vision:
      "To be a leading player in the downstream, midstream and upstream sectors of the Nigerian Oil & Gas Industry.",
    mission:
      "To take advantage of the emerging opportunities in the Sector by forming strategic alliances with potential partners (local & foreign) in order to identify the untapped areas of investment and transform them into viable business models.",
    note: "Company profile presents these two statements without explicit 'Vision'/'Mission' headings; confirm label assignment.",
  },
  partnerships: [
    {
      name: "NIPCO PLC",
      sector: "Diesel Generator Lubricants Supply",
      scope:
        "Strategic partnership for the supply and delivery of mono-grade to multi-grade lubricants for diesel generators to client locations within short notice.",
      verified: true,
    },
    {
      name: "Diatech Electrical Testing Solutions",
      sector: "Electrical Testing Solutions",
      scope: "Technical partner listing pending owner scope confirmation.",
      verified: false,
      sourceNote:
        "Appears in repo architecture docs and profile partners visual without substantiated current contract scope.",
    },
    {
      name: "Shah Engineers & Consultants Pvt. Ltd.",
      sector: "Engineering Consultancy",
      scope: "Technical partner listing pending owner scope confirmation.",
      verified: false,
      sourceNote:
        "Appears in repo architecture docs and profile partners visual without substantiated current contract scope.",
    },
  ] satisfies StrategicPartnerRecord[],
  leadership: {
    name: "Engr. Lawal Jubril",
    role: "Managing Director",
    credentialsVerified: false,
    credentialsPrinted: "MBA, MNSE, MNICE, PMP (profile also prints MINCE)",
    education: [
      "MBA in Management and Accounting, Obafemi Awolowo University",
      "BSc in Civil and Environmental Engineering, University of Lagos (Second Class Upper)",
      "Certifications across City & Guilds, Lagos Business School, and JK Michaels Project Management",
    ],
    affiliations: [
      "Registered Engineer with the Council for the Regulation of Engineering in Nigeria (COREN)",
      "Nigerian Society of Engineers (profile references both Graduate/Prospecting Corporate Member and Corporate Member MNSE — pending confirmation)",
      "Member, Nigerian Institute of Civil Engineers (profile prints both MINCE and MNICE — pending confirmation)",
      "Affiliate Member, Nigerian Computer Society",
    ],
    summary:
      "Business development and start-up strategist serving across IT, agriculture, and oil servicing boards. Previously served as Lead Bid Manager at Baklang Group and held commercial and contract management roles at B&V Energy Offshore Services Limited.",
    portrait: null as string | null, // TODO_OWNER: supply verified executive portrait if approved for publication
  },
  qhse: {
    safetyCommitments: [
      "Provide and maintain a safe and healthy workplace for employees, contractors, volunteers, clients, visitors, and the public.",
      "Identify, eliminate, or minimise workplace hazards and risks so far as is reasonably practicable.",
      "Provide safety information, instruction, training, and supervision across operational activities.",
      "Consult and involve workers in safety matters alongside appropriate safety equipment and personal protective equipment (PPE).",
      "Maintain injury management and return-to-work support systems.",
    ],
    workerResponsibilities: [
      "Take reasonable care for personal health and safety and that of colleagues.",
      "Follow established safety procedures and wear supplied personal protective equipment.",
      "Participate in safety training and report all workplace hazards, injuries, and incidents promptly.",
    ],
    environmentalResponsibility: [
      "Committed to ensuring minimal crude oil environmental impact on communities in oil and gas field regions.",
      "Operate alignment with the Environmental Laws of the Federal Republic of Nigeria and the United Nations Environment Programme (UNEP) Charter on the Environment.",
      "Continuous improvement of products and delivery practices to protect lives and local environments.",
    ],
    managementSystem: [
      "Established QHSE standards, operating practices, and structured work processes.",
      "Dedicated training programme building competence and hazard awareness.",
      "Performance measurement and continuous improvement goals reviewed across operations.",
      "Prioritising partnerships with organisations that share equivalent QHSE standards.",
    ],
    legalQualificationNote:
      "The company profile references the 'Work Health and Safety Act 2015' and 'Work Health and Safety Regulation 2015' alongside Nigerian Environmental Laws. Neutral policy wording is published here until legal counsel confirms applicable Nigerian statutory citations.",
  },
  csrFocuses: [
    {
      code: "01",
      title: "Assured Performance",
      description:
        "Corporate governance, transparent business conduct, and ethical accountability across commercial engagements.",
    },
    {
      code: "02",
      title: "Inter-connected Management",
      description:
        "Integrating operational decision-making with long-term community, environmental, and partner interests.",
    },
    {
      code: "03",
      title: "Viable Growth",
      description:
        "Sustainable operations aligned with the Environmental Laws of the Federal Republic of Nigeria and the UNEP Charter on the Environment.",
    },
    {
      code: "04",
      title: "Human Rights",
      description:
        "Decent, non-discriminatory labour practices and active opposition to degrading, child, or forced labour.",
    },
    {
      code: "05",
      title: "Cultural Integration",
      description:
        "Respecting human, tribal, and cultural diversity across every community and region where XII Energy operates.",
    },
  ],
} as const;

export function getVerifiedOffices(): OfficeLocationRecord[] {
  return SITE_CONFIG.offices.filter((office) => office.verified);
}

export function getVerifiedPhones(): VerifiableField<string>[] {
  return SITE_CONFIG.phones.filter((phone) => phone.verified);
}

export function getVerifiedEmail(): string | null {
  return SITE_CONFIG.email.verified ? SITE_CONFIG.email.value : null;
}

export function getVerifiedPartnerships(): StrategicPartnerRecord[] {
  return SITE_CONFIG.partnerships.filter((partner) => partner.verified);
}

export function getActiveSocials(): SocialProfileSlot[] {
  return SITE_CONFIG.socials.filter((social) => Boolean(social.href.trim()));
}
