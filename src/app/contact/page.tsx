import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Briefcase, Handshake, MessageSquare } from "lucide-react";
import {
  getVerifiedEmail,
  getVerifiedOffices,
  getVerifiedPhones,
} from "@/data/site-config";
import { PageHero } from "@/components/ui/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ContactForm } from "@/components/contact/contact-form";
import { Surface } from "@/components/ui/surface";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Submit project, tender, strategic partnership, or general corporate enquiries to XII Energy and Resources Limited.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | XII Energy and Resources Limited",
    description:
      "Submit project, tender, partnership, or general enquiries to XII Energy and Resources Limited.",
    url: "/contact",
  },
};

const ENQUIRY_CHANNELS = [
  {
    type: "project",
    title: "Project & Tender Enquiries",
    description:
      "Request technical capabilities, EPC construction liaison, power systems, offshore engineering, inspection, or fabrication scopes.",
    icon: Briefcase,
  },
  {
    type: "partnership",
    title: "Partnership Enquiries",
    description:
      "Connect regarding local or international strategic alliances, sourcing agency relationships, or downstream distribution.",
    icon: Handshake,
  },
  {
    type: "general",
    title: "General Corporate Enquiries",
    description:
      "Direct corporate correspondence, QHSE policy documentation requests, and commercial information.",
    icon: MessageSquare,
  },
];

export default function ContactPage() {
  const verifiedEmail = getVerifiedEmail();
  const verifiedOffices = getVerifiedOffices();
  const verifiedPhones = getVerifiedPhones();
  const hasVerifiedContacts =
    Boolean(verifiedEmail) ||
    verifiedOffices.length > 0 ||
    verifiedPhones.length > 0;

  return (
    <>
      <PageHero
        eyebrow="CONTACT & ENQUIRY DESK"
        title="Connect with XII Energy and Resources Limited."
        description="Use our structured enquiry desk below for project and tender discussions, commercial partnerships, or corporate correspondence."
        breadcrumbs={[{ label: "Contact" }]}
        domain="Corporate Authority"
      />

      {/* Enquiry Channels */}
      <Surface
        treatment="technical-precision"
        aria-labelledby="enquiry-routing-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h2 id="enquiry-routing-heading" className="sr-only">
            Direct Enquiry Routing Categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENQUIRY_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <Link
                  key={channel.type}
                  href={`/contact?type=${channel.type}#enquiry-form`}
                  className="group ui-card-light m-press-card flex flex-col justify-between p-7"
                >
                  <div>
                    <div className="surface-glass-light w-10 h-10 rounded-xs text-xii-green flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-abyssal group-hover:text-xii-green transition-colors">
                      {channel.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-industrial-grey">
                      {channel.description}
                    </p>
                  </div>
                  <span className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Select Category &rarr;
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Surface>

      {/* Structured Enquiry Form & Verified Contact Details */}
      <Surface
        treatment="light-ambient"
        id="enquiry-form"
        aria-labelledby="contact-form-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <Eyebrow withRule>STRUCTURED ENQUIRY FORM</Eyebrow>
            <h2
              id="contact-form-heading"
              className="font-heading font-extrabold text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.15] text-abyssal"
            >
              Tell us about your project or commercial enquiry.
            </h2>
            <p className="text-[15px] leading-[1.68] text-industrial-grey">
              All fields marked with an asterisk are required so we can route
              your message to the appropriate division.
            </p>

            {hasVerifiedContacts && (
              <div className="surface-card-ambient rounded-xs p-6 space-y-5">
                <h3 className="font-heading font-bold text-base text-abyssal">
                  Verified Contact Channels
                </h3>

                {verifiedOffices.map((office) => (
                  <div key={office.id} className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-xii-green shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-[1.55] text-carbon">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-xii-green">
                        {office.label}
                      </p>
                      <p className="mt-0.5">{office.address}</p>
                    </div>
                  </div>
                ))}

                {verifiedEmail && (
                  <a
                    href={`mailto:${verifiedEmail}`}
                    className="flex items-center gap-3 text-sm font-medium text-carbon hover:text-xii-green transition-colors min-h-11"
                  >
                    <Mail className="w-4 h-4 text-xii-green shrink-0" aria-hidden="true" />
                    <span>{verifiedEmail}</span>
                  </a>
                )}

                {verifiedPhones.length > 0 && (
                  <div className="flex items-start gap-3 text-sm text-carbon">
                    <Phone
                      className="w-4 h-4 text-xii-green shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col space-y-1">
                      {verifiedPhones.map((phone) => (
                        <a
                          key={phone.value}
                          href={`tel:${phone.value.replace(/[^+\d]/g, "")}`}
                          className="hover:text-xii-green transition-colors min-h-11 inline-flex items-center"
                        >
                          {phone.value}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="surface-card-ambient rounded-xs p-10 text-industrial-grey">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm verifiedEmail={verifiedEmail} />
            </Suspense>
          </div>
        </div>
      </Surface>
    </>
  );
}
