import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  getVerifiedEmail,
  getVerifiedOffices,
  getVerifiedPhones,
} from "@/data/site-config";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Eyebrow } from "@/components/ui/eyebrow";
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
      <section
        data-surface="dark"
        aria-labelledby="contact-page-heading"
        className="surface-dark-authority relative isolate overflow-hidden border-b border-white/10 pt-[126px] pb-12 sm:pt-[138px] sm:pb-16 lg:pt-[150px] lg:pb-[72px]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(44,133,72,0.25),transparent_38%),linear-gradient(118deg,#14221c_0%,#183b4b_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute right-[-8rem] top-8 -z-10 h-[22rem] w-[22rem] rounded-full border border-white/10 sm:right-[-3rem] sm:h-[30rem] sm:w-[30rem]"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <div className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <Eyebrow tone="dark" withRule>
                CONTACT &amp; ENQUIRY DESK
              </Eyebrow>
              <h1
                id="contact-page-heading"
                className="mt-5 max-w-[850px] font-heading text-[clamp(2.8rem,7.2vw,6.2rem)] font-extrabold leading-[0.94] tracking-[-0.055em] text-white"
              >
                Let&apos;s move
                <br className="hidden sm:block" /> your next project forward.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-1">
              <p className="max-w-[28rem] text-base leading-[1.75] text-light-steel sm:text-lg">
                From project and tender discussions to commercial partnerships
                and corporate correspondence, connect with the right team at
                XII Energy.
              </p>
              <a
                href="#enquiry-form"
                className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-growth-lime/70 pb-2 text-sm font-semibold text-white transition-colors hover:text-growth-lime"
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

      <section
        id="enquiry-form"
        aria-labelledby="contact-form-heading"
        className="surface-light-ambient text-carbon py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-7">
            <div className="mb-7 max-w-2xl sm:mb-9">
              <Eyebrow withRule>LET&apos;S TALK</Eyebrow>
              <h2
                id="contact-form-heading"
                className="mt-4 font-heading text-[clamp(1.8rem,3vw,2.65rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-abyssal"
              >
                Tell us what you&apos;re working on.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-industrial-grey">
                Share a few details and we&apos;ll direct your enquiry to the
                appropriate team. Fields marked with an asterisk are required.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="surface-card-ambient rounded-xs p-6 text-industrial-grey sm:p-8">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm verifiedEmail={verifiedEmail} />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 lg:pt-1" aria-label="XII Energy contact information">
            <div className="rounded-xs bg-abyssal p-6 text-white sm:p-8 lg:p-9">
              <Eyebrow tone="dark" withRule>DIRECT CONTACT</Eyebrow>
              <h3 className="mt-4 font-heading text-2xl font-bold tracking-[-0.025em]">
                Prefer a direct conversation?
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-light-steel">
                Reach our corporate team through the verified channels below.
              </p>

              {hasVerifiedContacts && (
                <div className="mt-8 space-y-7">
                  {verifiedEmail && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-1 h-4 w-4 shrink-0 text-growth-lime" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-steel/70">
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
                      <Phone className="mt-1 h-4 w-4 shrink-0 text-growth-lime" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-steel/70">
                          Telephone
                        </p>
                        <div className="mt-1 flex flex-col gap-2">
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
                <div className="mt-9 border-t border-white/15 pt-7">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-light-steel/70">
                    Office locations
                  </p>
                  <div className="mt-5 space-y-6">
                    {verifiedOffices.map((office) => (
                      <div key={office.id} className="flex items-start gap-3">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-growth-lime" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-bold text-white">{office.label}</p>
                          <p className="mt-1 text-sm leading-[1.65] text-light-steel">
                            {office.address}
                          </p>
                          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-light-steel/60">
                            {office.hours}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <p className="mt-5 px-1 text-xs leading-[1.65] text-industrial-grey">
              XII Energy and Resources Limited
              <span className="mx-2 text-xii-green">/</span>
              Engineering Confidence. Powering Progress.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
