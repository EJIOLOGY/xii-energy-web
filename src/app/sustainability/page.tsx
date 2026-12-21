import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, ClipboardCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { CapabilityList } from "@/components/ui/capability-list";
import { ContactCta } from "@/components/sections/contact-cta";
import { Surface } from "@/components/ui/surface";

export const metadata: Metadata = {
  title: "Sustainability & QHSE",
  description:
    "Health, safety, environmental responsibility, QHSE management approach, and five CSR core focuses of XII Energy and Resources Limited.",
  alternates: { canonical: "/sustainability" },
  openGraph: {
    title: "Sustainability & QHSE | XII Energy and Resources Limited",
    description:
      "Health, safety, environmental responsibility, QHSE management approach, and five CSR core focuses of XII Energy and Resources Limited.",
    url: "/sustainability",
  },
};

export default function SustainabilityPage() {
  const { qhse, csrFocuses } = SITE_CONFIG;

  return (
    <>
      <PageHero
        eyebrow="QHSE & SUSTAINABILITY"
        title="Health, safety, environmental protection, and social responsibility."
        description="XII Energy's sustainability and QHSE commitments focus on maintaining safe workplaces, minimising crude oil environmental impact, and upholding ethical standards across host communities."
        breadcrumbs={[{ label: "Sustainability" }]}
        domain="Energy Flow"
      />

      {/* HSE Policy & Safety Commitments */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="hse-policy-heading"
        className="py-[72px] sm:py-20 lg:py-24 border-b border-light-steel/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="HEALTH & SAFETY COMMITMENT"
            title="Shared workplace safety responsibilities across management and personnel."
            description="XII Energy is committed to complying with applicable health and safety legislation while eliminating or minimising hazards so far as reasonably practicable."
            headingId="hse-policy-heading"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 surface-card-ambient p-6 sm:p-8 rounded-xs">
              <div className="flex items-center gap-3 mb-5">
                <ShieldCheck className="w-5 h-5 text-xii-green" aria-hidden="true" />
                <h3 className="font-heading font-bold text-xl text-abyssal">
                  Company Safety Commitments
                </h3>
              </div>
              <CapabilityList items={[...qhse.safetyCommitments]} />
            </div>

            <div className="lg:col-span-5 surface-card-ambient p-6 sm:p-8 rounded-xs">
              <div className="flex items-center gap-3 mb-5">
                <Users className="w-5 h-5 text-xii-green" aria-hidden="true" />
                <h3 className="font-heading font-bold text-xl text-abyssal">
                  Worker Safety Responsibilities
                </h3>
              </div>
              <CapabilityList items={[...qhse.workerResponsibilities]} />
            </div>
          </div>
        </div>
      </Surface>

      {/* Environmental Responsibility & QHSE Management */}
      <Surface
        treatment="dark-authority"
        aria-labelledby="env-qhse-heading"
        className="py-[72px] sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="ENVIRONMENT & QHSE SYSTEM"
            title="Environmental stewardship and continuous QHSE improvement."
            headingId="env-qhse-heading"
            tone="dark"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="surface-card-authority p-7 sm:p-8 rounded-xs">
              <div className="flex items-center gap-3 mb-5">
                <Leaf className="w-5 h-5 text-growth-lime" aria-hidden="true" />
                <h3 className="font-heading font-bold text-xl text-white">
                  Environmental Responsibility
                </h3>
              </div>
              <CapabilityList
                items={[...qhse.environmentalResponsibility]}
                tone="dark"
              />
            </article>

            <article className="surface-card-authority p-7 sm:p-8 rounded-xs">
              <div className="flex items-center gap-3 mb-5">
                <ClipboardCheck
                  className="w-5 h-5 text-growth-lime"
                  aria-hidden="true"
                />
                <h3 className="font-heading font-bold text-xl text-white">
                  QHSE Management Approach
                </h3>
              </div>
              <CapabilityList items={[...qhse.managementSystem]} tone="dark" />
            </article>
          </div>
        </div>
      </Surface>

      {/* CSR Core Focuses */}
      <Surface
        treatment="technical-precision"
        aria-labelledby="csr-heading"
        className="py-[72px] sm:py-20 lg:py-24 border-b border-light-steel/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="CORPORATE SOCIAL RESPONSIBILITY"
            title="Five CSR core focuses guiding community and business conduct."
            description="Alongside our core CSR framework, XII Energy upholds respect for human and cultural diversity and works to eradicate discrimination, degrading labour, child labour, and forced labour."
            headingId="csr-heading"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-light-steel/80 border border-light-steel/80 rounded-xs overflow-hidden shadow-[var(--shadow-ambient)]">
            {csrFocuses.map((item) => (
              <article
                key={item.code}
                className="surface-card-precision p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-xii-green">
                    CSR / {item.code}
                  </span>
                  <h3 className="mt-3 font-heading font-bold text-lg text-abyssal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-industrial-grey">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-8 bg-xii-green" />
              </article>
            ))}

            <div className="surface-card-authority text-white p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-semibold text-growth-lime">
                  DOCUMENTATION REQUESTS
                </span>
                <h3 className="mt-3 font-heading font-bold text-lg text-white">
                  Contract &amp; QHSE Records
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-metallic">
                  Project-specific QHSE documentation and inspection records can
                  be requested through our commercial team during tender review.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact?type=project"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-growth-lime hover:text-white transition-colors py-1"
                >
                  <span>Request Documentation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Surface>

      <ContactCta />
    </>
  );
}
