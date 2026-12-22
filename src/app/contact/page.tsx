import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  getVerifiedEmail,
  getVerifiedOffices,
  getVerifiedPhones,
} from "@/data/site-config";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Surface } from "@/components/ui/surface";
import { ContactForm } from "@/components/contact/contact-form";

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
      {/* Hero — Original gradient & split-column structure, Renaissance type scale, 90svh desktop */}
      <section
        data-surface="dark"
        aria-labelledby="contact-page-heading"
        className="surface-dark-authority relative isolate flex min-h-[80svh] flex-col justify-center overflow-hidden border-b border-white/10 py-24 sm:py-28 lg:min-h-[90svh] lg:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(44,133,72,0.25),transparent_38%),linear-gradient(118deg,#14221c_0%,#183b4b_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute right-[-8rem] top-8 -z-10 h-[22rem] w-[22rem] rounded-full border border-white/10 sm:right-[-3rem] sm:h-[30rem] sm:w-[30rem]"
        />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime">
                CONTACT &amp; ENQUIRY DESK
              </p>
              <h1
                id="contact-page-heading"
                className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
              >
                Let&apos;s move your next <br className="hidden sm:block" />
                project forward.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
                From project and tender discussions to commercial partnerships
                and corporate correspondence, connect with the right team at XII
                Energy.
              </p>
              <a
                href="#enquiry-form"
                className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-growth-lime/70 pb-2 text-sm font-semibold text-white transition-colors hover:text-growth-lime"
              >
                Start an enquiry
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
        />
      </section>

      {/* Enquiry Form & Direct Contact */}
      <Surface
        treatment="light-ambient"
        id="enquiry-form"
        aria-labelledby="contact-form-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Section Header — Lifted above the grid so both cards align flush at the top */}
          <div className="mb-10 max-w-2xl">
            <Eyebrow>LET&apos;S TALK</Eyebrow>
            <h2 id="contact-form-heading" className="mt-4 type-h2 text-abyssal">
              Tell us what you&apos;re{" "}
              <span className="text-xii-green">working on.</span>
            </h2>
            <div className="relative mt-5 pl-6">
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-gradient-to-b from-growth-lime via-xii-green to-eng-green"
              />
              <p className="max-w-xl text-[15.5px] leading-[1.65] text-industrial-grey">
                Share a few details and we&apos;ll direct your enquiry to the
                appropriate team. Fields marked with an asterisk are required.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="ui-card-light rounded-2xl border border-light-steel/70 p-6 text-industrial-grey sm:p-8">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm verifiedEmail={verifiedEmail} />
              </Suspense>
            </div>

            {/* Right: Sticky Direct Contact Panel */}
            <aside
              id="direct-contact"
              className="lg:sticky lg:top-28 lg:col-span-5"
              aria-label="XII Energy contact information"
            >
              <div className="rounded-2xl border border-white/10 bg-[#062413] p-6 text-white transition-all duration-300 ease-[var(--ease-hydraulic)] hover:border-growth-lime/60 hover:shadow-[0_14px_34px_rgba(6,36,19,0.28)] sm:p-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-growth-lime">
                  DIRECT CONTACT
                </p>
                <h3 className="mt-3 font-heading text-2xl font-bold tracking-[-0.025em] text-white">
                  Prefer a direct conversation?
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/75">
                  Reach our corporate team through the verified channels below.
                </p>

                {hasVerifiedContacts && (
                  <div className="mt-7 space-y-5">
                    {verifiedEmail && (
                      <div className="flex items-start gap-3">
                        <Mail
                          className="mt-1 h-4 w-4 shrink-0 text-growth-lime"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                            Email
                          </p>
                          <a
                            href={`mailto:${verifiedEmail}`}
                            className="mt-1 inline-block break-all text-sm font-semibold text-white transition-colors hover:text-growth-lime"
                          >
                            {verifiedEmail}
                          </a>
                        </div>
                      </div>
                    )}

                    {verifiedPhones.length > 0 && (
                      <div className="flex items-start gap-3">
                        <Phone
                          className="mt-1 h-4 w-4 shrink-0 text-growth-lime"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                            Telephone
                          </p>
                          <div className="mt-1 flex flex-col gap-1.5">
                            {verifiedPhones.map((phone) => (
                              <a
                                key={phone.value}
                                href={`tel:${phone.value.replace(/[^+0-9]/g, "")}`}
                                className="text-sm font-semibold text-white transition-colors hover:text-growth-lime"
                              >
                                {phone.value}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {verifiedOffices.length > 0 && (
                  <div className="mt-7 border-t border-white/12 pt-6">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                      Office locations
                    </p>
                    <div className="mt-4 space-y-5">
                      {verifiedOffices.map((office) => (
                        <div key={office.id} className="flex items-start gap-3">
                          <MapPin
                            className="mt-1 h-4 w-4 shrink-0 text-growth-lime"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-bold text-white">
                              {office.label}
                            </p>
                            <p className="mt-1 text-sm leading-[1.6] text-white/75">
                              {office.address}
                            </p>
                            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/50">
                              {office.hours}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-7 border-t border-white/12 pt-5">
                  <p className="text-xs leading-[1.6] text-white/55">
                    XII Energy and Resources Limited
                    <span className="mx-2 text-growth-lime">/</span>
                    Engineering Confidence. Powering Progress.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Surface>
    </>
  );
}
