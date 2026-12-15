import {
  ENQUIRY_TYPE_LABELS,
  escapeHtml,
  stripHeaderControls,
  type ContactSubmissionInput,
} from "@/lib/contact-validation";
import { getSolutionBySlug } from "@/data/solutions";
import { getContactEnvConfig } from "@/lib/env";

export type SendEnquiryResult =
  | {
      ok: true;
      mode: "resend" | "dev-log";
      id?: string;
      message: string;
    }
  | {
      ok: false;
      configured: boolean;
      status: number;
      error: string;
    };

export async function sendEnquiry(
  data: ContactSubmissionInput,
): Promise<SendEnquiryResult> {
  const config = getContactEnvConfig();
  const typeLabel = ENQUIRY_TYPE_LABELS[data.enquiryType];
  const solutionTitle =
    data.solutionArea === "not-sure"
      ? "Not specified"
      : (getSolutionBySlug(data.solutionArea)?.title ?? data.solutionArea);

  const safeSubject = stripHeaderControls(
    `[${typeLabel}] Website enquiry from ${data.fullName}${
      data.company ? ` (${data.company})` : ""
    }`,
  );

  const plainTextBody = [
    `Enquiry Type: ${typeLabel}`,
    `Solution Area: ${solutionTitle}`,
    `Full Name: ${data.fullName}`,
    `Company / Organisation: ${data.company || "Not provided"}`,
    `Work Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #20282D; line-height: 1.6;">
      <h2 style="margin-bottom: 12px; color: #14221C;">${escapeHtml(typeLabel)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
        <tbody>
          <tr><td style="padding: 6px 8px; font-weight: 600;">Solution Area</td><td style="padding: 6px 8px;">${escapeHtml(solutionTitle)}</td></tr>
          <tr><td style="padding: 6px 8px; font-weight: 600;">Full Name</td><td style="padding: 6px 8px;">${escapeHtml(data.fullName)}</td></tr>
          <tr><td style="padding: 6px 8px; font-weight: 600;">Company</td><td style="padding: 6px 8px;">${escapeHtml(data.company || "Not provided")}</td></tr>
          <tr><td style="padding: 6px 8px; font-weight: 600;">Email</td><td style="padding: 6px 8px;">${escapeHtml(data.email)}</td></tr>
          <tr><td style="padding: 6px 8px; font-weight: 600;">Phone</td><td style="padding: 6px 8px;">${escapeHtml(data.phone || "Not provided")}</td></tr>
        </tbody>
      </table>
      <h3 style="margin-top: 18px; margin-bottom: 6px; color: #14221C;">Message</h3>
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `.trim();

  if (!config.configured) {
    if (config.devLogEnabled) {
      console.info("[XII_CONTACT_DEV_CAPTURE]", {
        enquiryType: data.enquiryType,
        solutionArea: solutionTitle,
        fullName: data.fullName,
        email: data.email,
        receivedAt: new Date().toISOString(),
      });
      return {
        ok: true,
        mode: "dev-log",
        message:
          "Development mode capture only (CONTACT_DEV_LOG=1): logged to the server console without sending external email.",
      };
    }

    return {
      ok: false,
      configured: false,
      status: 503,
      error:
        "Online enquiry delivery is not enabled yet because email delivery credentials are not configured.",
    };
  }

  const recipient =
    config.recipients[data.enquiryType] ??
    config.recipients.general ??
    config.recipients.project ??
    config.recipients.partnership;

  if (!config.resendApiKey || !config.fromAddress || !recipient) {
    return {
      ok: false,
      configured: false,
      status: 503,
      error:
        "Online enquiry delivery is not configured for this enquiry category yet.",
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.fromAddress,
        to: [recipient],
        reply_to: data.email,
        subject: safeSubject,
        text: plainTextBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("[XII_CONTACT_RESEND_ERROR]", response.status, errorText);
      return {
        ok: false,
        configured: true,
        status: 502,
        error:
          "We could not deliver your enquiry at this moment. Please try again later.",
      };
    }

    const result = (await response.json().catch(() => ({}))) as {
      id?: string;
    };

    return {
      ok: true,
      mode: "resend",
      id: result.id,
      message: "Your enquiry has been delivered to our team.",
    };
  } catch (err) {
    console.error("[XII_CONTACT_NETWORK_ERROR]", err);
    return {
      ok: false,
      configured: true,
      status: 502,
      error:
        "We could not reach our enquiry delivery service. Please try again later.",
    };
  }
}
