export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalDocument {
  slug: "privacy" | "terms" | "cookies";
  title: string;
  eyebrow: string;
  lastUpdated: string | null;
  // OWNER: replace `null` with an array of `{ heading, body }` sections when approved legal copy is ready
  sections: LegalSection[] | null;
}

export const LEGAL_DOCUMENTS: Record<LegalDocument["slug"], LegalDocument> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Notice",
    eyebrow: "LEGAL & GOVERNANCE",
    // OWNER: replace with approved effective date
    lastUpdated: null,
    // OWNER: replace with approved Nigerian NDPA-compliant privacy notice sections
    sections: null,
  },
  terms: {
    slug: "terms",
    title: "Terms of Use",
    eyebrow: "LEGAL & GOVERNANCE",
    // OWNER: replace with approved effective date
    lastUpdated: null,
    // OWNER: replace with approved website terms of use sections
    sections: null,
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Notice",
    eyebrow: "LEGAL & GOVERNANCE",
    // OWNER: replace with approved effective date
    lastUpdated: null,
    // OWNER: replace with approved cookie notice matching zero non-essential cookies
    sections: null,
  },
};
