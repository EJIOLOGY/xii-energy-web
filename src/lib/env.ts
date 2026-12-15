import type { EnquiryType } from "@/lib/contact-validation";

export interface EmailDeliveryConfig {
  configured: boolean;
  resendApiKey: string | null;
  fromAddress: string | null;
  recipients: Record<EnquiryType, string | null>;
  devLogEnabled: boolean;
  turnstileSecret: string | null;
  hcaptchaSecret: string | null;
}

function readOptionalEnv(key: string): string | null {
  const val = process.env[key]?.trim();
  return val && val.length > 0 ? val : null;
}

export function getContactEnvConfig(): EmailDeliveryConfig {
  const resendApiKey = readOptionalEnv("RESEND_API_KEY");
  const fromAddress = readOptionalEnv("CONTACT_FROM");
  const generalInbox = readOptionalEnv("CONTACT_TO_GENERAL");
  const projectInbox = readOptionalEnv("CONTACT_TO_PROJECT") ?? generalInbox;
  const partnershipInbox =
    readOptionalEnv("CONTACT_TO_PARTNERSHIP") ?? generalInbox;

  const hasRecipient = Boolean(projectInbox || partnershipInbox || generalInbox);
  const configured = Boolean(resendApiKey && fromAddress && hasRecipient);

  return {
    configured,
    resendApiKey,
    fromAddress,
    recipients: {
      project: projectInbox,
      partnership: partnershipInbox,
      general: generalInbox,
    },
    devLogEnabled:
      process.env.NODE_ENV === "development" &&
      readOptionalEnv("CONTACT_DEV_LOG") === "1",
    turnstileSecret: readOptionalEnv("TURNSTILE_SECRET_KEY"),
    hcaptchaSecret: readOptionalEnv("HCAPTCHA_SECRET_KEY"),
  };
}
