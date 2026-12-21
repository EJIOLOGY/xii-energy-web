"use client";

import React, { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SOLUTION_PILLARS, ALL_SOLUTION_SLUGS } from "@/data/solutions";
import { LEGAL_DOCUMENTS } from "@/data/legal";
import {
  ENQUIRY_TYPE_LABELS,
  validateContactInput,
  type ContactFieldErrors,
  type EnquiryType,
} from "@/lib/contact-validation";

const VALID_TYPES = new Set<string>(["project", "partnership", "general"]);
const VALID_TOPICS = new Set<string>(ALL_SOLUTION_SLUGS);

export function ContactForm({
  verifiedEmail,
}: {
  verifiedEmail: string | null;
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") ?? "";
  const topicParam = searchParams.get("topic") ?? "";

  const defaultType: EnquiryType = VALID_TYPES.has(typeParam)
    ? (typeParam as EnquiryType)
    : "project";
  const defaultTopic = VALID_TOPICS.has(topicParam) ? topicParam : "not-sure";

  const [enquiryTypeOverride, setEnquiryTypeOverride] =
    useState<EnquiryType | null>(null);
  const [solutionAreaOverride, setSolutionAreaOverride] = useState<
    string | null
  >(null);
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot
  const [formLoadedAt] = useState<number>(() => Date.now());

  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const hasApprovedPrivacy = LEGAL_DOCUMENTS.privacy.sections !== null;

  const enquiryType = enquiryTypeOverride ?? defaultType;
  const solutionArea = solutionAreaOverride ?? defaultTopic;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitResult(null);

    const payload = {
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
    };

    const validation = validateContactInput(payload);
    if (!validation.valid) {
      setFieldErrors(validation.fieldErrors);
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      };

      if (!response.ok || !body.ok) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
          requestAnimationFrame(() => errorSummaryRef.current?.focus());
        }
        setSubmitResult({
          kind: "error",
          text:
            body.error ||
            "Your enquiry could not be delivered right now. Please try again later.",
        });
        return;
      }

      setSubmitResult({
        kind: "success",
        text: body.message || "Your enquiry has been delivered to our team.",
      });
      setFullName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
      setConsent(false);
    } catch {
      setSubmitResult({
        kind: "error",
        text: "Network error while submitting your enquiry. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorEntries = Object.entries(fieldErrors) as [
    keyof ContactFieldErrors,
    string,
  ][];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-glass-light rounded-xs p-5 sm:p-7 lg:p-8 space-y-5 sm:space-y-6"
    >
      {/* Validation Error Summary */}
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="form-error-summary-title"
          className="p-4 rounded-xs border border-alert bg-alert/5 text-carbon focus:outline-2 focus:outline-alert"
        >
          <p
            id="form-error-summary-title"
            className="font-heading font-bold text-sm text-alert flex items-center gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Please correct {errorEntries.length}{" "}
              {errorEntries.length === 1 ? "field" : "fields"} below before
              submitting:
            </span>
          </p>
          <ul className="mt-2 list-disc list-inside text-sm space-y-1">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#contact-${field}`} className="underline hover:text-alert">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Enquiry Category & Solution Area */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="contact-enquiryType"
            className="block text-sm font-semibold text-abyssal mb-2"
          >
            Enquiry Type
          </label>
          <select
            id="contact-enquiryType"
            name="enquiryType"
            value={enquiryType}
            onChange={(e) =>
              setEnquiryTypeOverride(e.target.value as EnquiryType)
            }
            aria-invalid={Boolean(fieldErrors.enquiryType)}
            aria-describedby={
              fieldErrors.enquiryType ? "contact-enquiryType-error" : undefined
            }
            className="w-full min-h-12 px-3.5 py-2.5 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
          >
            {(Object.keys(ENQUIRY_TYPE_LABELS) as EnquiryType[]).map((key) => (
              <option key={key} value={key}>
                {ENQUIRY_TYPE_LABELS[key]}
              </option>
            ))}
          </select>
          {fieldErrors.enquiryType && (
            <p
              id="contact-enquiryType-error"
              className="mt-1.5 text-sm text-alert font-medium"
            >
              {fieldErrors.enquiryType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-solutionArea"
            className="block text-sm font-semibold text-abyssal mb-2"
          >
            Solution Pillar
          </label>
          <select
            id="contact-solutionArea"
            name="solutionArea"
            value={solutionArea}
            onChange={(e) => setSolutionAreaOverride(e.target.value)}
            aria-invalid={Boolean(fieldErrors.solutionArea)}
            aria-describedby={
              fieldErrors.solutionArea
                ? "contact-solutionArea-error"
                : undefined
            }
            className="w-full min-h-12 px-3.5 py-2.5 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
          >
            <option value="not-sure">Not sure / Multiple disciplines</option>
            {SOLUTION_PILLARS.map((pillar) => (
              <option key={pillar.slug} value={pillar.slug}>
                {pillar.title}
              </option>
            ))}
          </select>
          {fieldErrors.solutionArea && (
            <p
              id="contact-solutionArea-error"
              className="mt-1.5 text-sm text-alert font-medium"
            >
              {fieldErrors.solutionArea}
            </p>
          )}
        </div>
      </div>

      {/* Full Name & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-semibold text-abyssal mb-2"
          >
            Full Name <span className="text-alert">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "contact-fullName-error" : undefined
            }
            className="w-full min-h-12 px-3.5 py-2.5 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p
              id="contact-fullName-error"
              className="mt-1.5 text-sm text-alert font-medium"
            >
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-semibold text-abyssal mb-2"
          >
            Company / Organisation
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={
              fieldErrors.company ? "contact-company-error" : undefined
            }
            className="w-full min-h-12 px-3.5 py-2.5 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
          />
          {fieldErrors.company && (
            <p
              id="contact-company-error"
              className="mt-1.5 text-sm text-alert font-medium"
            >
              {fieldErrors.company}
            </p>
          )}
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-abyssal mb-2"
          >
            Work Email <span className="text-alert">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            className="w-full min-h-12 px-3.5 py-2.5 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-sm text-alert font-medium"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-abyssal mb-2"
          >
            Phone Number (Optional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={
              fieldErrors.phone ? "contact-phone-error" : undefined
            }
            className="w-full min-h-12 px-3.5 py-2.5 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
          />
          {fieldErrors.phone && (
            <p
              id="contact-phone-error"
              className="mt-1.5 text-sm text-alert font-medium"
            >
              {fieldErrors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-abyssal mb-2"
        >
          Enquiry Scope &amp; Details <span className="text-alert">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          className="w-full px-3.5 py-3 text-base bg-light border border-light-steel rounded-xs text-carbon focus:border-xii-green focus:bg-white focus:outline-none"
        />
        {fieldErrors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-sm text-alert font-medium"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Honeypot (off-screen trap for automated bots) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Consent Checkbox */}
      <div>
        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={
              fieldErrors.consent ? "contact-consent-error" : undefined
            }
            className="mt-1 w-5 h-5 rounded-xs border-light-steel text-xii-green focus:ring-xii-green cursor-pointer shrink-0"
          />
          <label
            htmlFor="contact-consent"
            className="text-sm leading-[1.55] text-industrial-grey cursor-pointer"
          >
            I confirm that XII Energy and Resources Limited may process these
            details to respond to my enquiry
            {hasApprovedPrivacy ? (
              <>
                {" "}
                in accordance with our{" "}
                <Link href="/privacy" className="text-xii-green underline">
                  Privacy Notice
                </Link>
              </>
            ) : null}
            .
          </label>
        </div>
        {fieldErrors.consent && (
          <p
            id="contact-consent-error"
            className="mt-1.5 text-sm text-alert font-medium"
          >
            {fieldErrors.consent}
          </p>
        )}
      </div>

      {/* Submit Action & Status */}
      <div className="pt-2 space-y-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xs bg-xii-green hover:bg-eng-green disabled:opacity-60 text-white font-semibold text-[15px] transition-colors cursor-pointer min-h-12"
        >
          <span>{isSubmitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
          {!isSubmitting && (
            <ArrowRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          )}
        </button>

        {submitResult?.kind === "success" && (
          <div
            role="status"
            className="p-4 rounded-xs border border-xii-green/40 bg-xii-green/5 text-abyssal flex items-start gap-3"
          >
            <CheckCircle2
              className="w-5 h-5 text-xii-green shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm leading-[1.6] font-medium">
              {submitResult.text}
            </p>
          </div>
        )}

        {submitResult?.kind === "error" && (
          <div
            role="alert"
            className="p-4 rounded-xs border border-alert bg-alert/5 text-abyssal flex items-start gap-3"
          >
            <AlertCircle
              className="w-5 h-5 text-alert shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-sm leading-[1.6]">
              <p className="font-medium text-alert">{submitResult.text}</p>
              {verifiedEmail && (
                <p className="mt-1 text-industrial-grey">
                  You can also email us directly at{" "}
                  <a
                    href={`mailto:${verifiedEmail}`}
                    className="text-xii-green underline font-semibold"
                  >
                    {verifiedEmail}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
