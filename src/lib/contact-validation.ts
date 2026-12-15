import { ALL_SOLUTION_SLUGS } from "@/data/solutions";

export type EnquiryType = "project" | "partnership" | "general";

export interface ContactSubmissionInput {
  enquiryType: EnquiryType;
  solutionArea: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  website?: string; // Honeypot field (must remain empty)
  formLoadedAt?: number;
  captchaToken?: string;
}

export type ContactFieldErrors = Partial<
  Record<keyof ContactSubmissionInput, string>
>;

export const ENQUIRY_TYPE_LABELS: Record<EnquiryType, string> = {
  project: "Project & Tender Enquiry",
  partnership: "Partnership Enquiry",
  general: "General Enquiry",
};

const VALID_ENQUIRY_TYPES = new Set<string>([
  "project",
  "partnership",
  "general",
]);

const VALID_SOLUTIONS = new Set<string>(["not-sure", ...ALL_SOLUTION_SLUGS]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function validateContactInput(raw: unknown): {
  valid: boolean;
  data?: ContactSubmissionInput;
  fieldErrors: ContactFieldErrors;
} {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;

  const fieldErrors: ContactFieldErrors = {};

  const enquiryTypeRaw =
    typeof input.enquiryType === "string" ? input.enquiryType.trim() : "";
  const enquiryType: EnquiryType = VALID_ENQUIRY_TYPES.has(enquiryTypeRaw)
    ? (enquiryTypeRaw as EnquiryType)
    : "project";

  if (!VALID_ENQUIRY_TYPES.has(enquiryTypeRaw)) {
    fieldErrors.enquiryType = "Select an enquiry category.";
  }

  const solutionRaw =
    typeof input.solutionArea === "string"
      ? input.solutionArea.trim()
      : "not-sure";
  const solutionArea = VALID_SOLUTIONS.has(solutionRaw)
    ? solutionRaw
    : "not-sure";
  if (!VALID_SOLUTIONS.has(solutionRaw)) {
    fieldErrors.solutionArea = "Select a valid solution area.";
  }

  const fullName =
    typeof input.fullName === "string"
      ? stripHeaderControls(input.fullName)
      : "";
  if (fullName.length < 2) {
    fieldErrors.fullName = "Enter your full name (at least 2 characters).";
  } else if (fullName.length > 120) {
    fieldErrors.fullName = "Full name must be 120 characters or fewer.";
  }

  const company =
    typeof input.company === "string"
      ? stripHeaderControls(input.company)
      : "";
  if (company.length > 160) {
    fieldErrors.company = "Company or organisation name must be 160 characters or fewer.";
  }

  const email =
    typeof input.email === "string"
      ? stripHeaderControls(input.email).toLowerCase()
      : "";
  if (!email) {
    fieldErrors.email = "Enter a work or contact email address.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Enter a valid email address (for example, name@company.com).";
  }

  const phone =
    typeof input.phone === "string" ? stripHeaderControls(input.phone) : "";
  if (phone.length > 40) {
    fieldErrors.phone = "Phone number must be 40 characters or fewer.";
  }

  const message =
    typeof input.message === "string" ? input.message.trim() : "";
  if (message.length < 15) {
    fieldErrors.message =
      "Provide brief details of your enquiry (at least 15 characters).";
  } else if (message.length > 4000) {
    fieldErrors.message = "Enquiry message must be 4,000 characters or fewer.";
  }

  const consent = input.consent === true;
  if (!consent) {
    fieldErrors.consent =
      "Confirm permission for XII Energy to process this enquiry.";
  }

  const website = typeof input.website === "string" ? input.website.trim() : "";
  const formLoadedAt =
    typeof input.formLoadedAt === "number" && Number.isFinite(input.formLoadedAt)
      ? input.formLoadedAt
      : undefined;
  const captchaToken =
    typeof input.captchaToken === "string" ? input.captchaToken.trim() : "";

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    fieldErrors: {},
    data: {
      enquiryType,
      solutionArea,
      fullName,
      company,
      email,
      phone,
      message,
      consent,
      website,
      formLoadedAt,
      captchaToken,
    },
  };
}
