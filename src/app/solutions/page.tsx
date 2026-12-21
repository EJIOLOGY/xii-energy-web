import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { PillarCard } from "@/components/ui/pillar-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { Surface } from "@/components/ui/surface";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore all seven engineering, energy supply, marine logistics, inspection, and industrial fabrication pillars offered by XII Energy and Resources Limited.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "Solutions | XII Energy and Resources Limited",
    description:
      "Explore all seven engineering, energy supply, marine logistics, inspection, and industrial fabrication pillars offered by XII Energy and Resources Limited.",
    url: "/solutions",
  },
};

const INTEGRATED_DELIVERY_STEPS = [
  {
    code: "01",
    title: "Concept & Technical Liaison",
    // SOURCE-REF: https://www.ten.com/offering/project-management-consultancy
    body: "Approach covers early scope definition, discipline interfaces, and site representation across power networks, oil and gas liaison work, and offshore engineering teams. Clear accountability is established before procurement or fabrication begins.",
  },
  {
    code: "02",
    title: "Value-Chain Sourcing & Logistics",
    // SOURCE-REF: https://www.petrofac.com/who-we-are/what-we-do/
    body: "Work connects international and inland procurement with storage reserves, commercial fuel haulage, and NIPCO lubricant delivery. Material movement and dispatch are sequenced around site readiness and client demand.",
  },
  {
    code: "03",
    title: "Fabrication, Testing & Handover",
    // SOURCE-REF: https://www.petrofac.com/services/project-execution/construction/
    body: "Scope pairs specification welding, machining, and coating in S355 and 316L with physical inspection methods and organised handover records. Traceability files are checked continuously so close-out packages remain clear and complete.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS GATEWAY • 07 PILLARS"
        title="Multidisciplinary capabilities across power, hydrocarbons, engineering, and asset integrity."
        description="XII Energy structures its services across seven distinct capability divisions—each accessible below with detailed sub-capabilities and project experience."
        breadcrumbs={[{ label: "Solutions" }]}
        domain="Precision Engineering"
      />

      {/* Seven-Pillar Service Matrix */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="solutions-matrix-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="SERVICE ARCHITECTURE"
            title="Seven core solution pillars"
            accent="solution pillars"
            description="Select any division to review supported technical scopes, physical testing or material specifications, and related capabilities."
            headingId="solutions-matrix-heading"
            tone="light"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTION_PILLARS.map((pillar) => (
              <PillarCard key={pillar.slug} pillar={pillar} />
            ))}
          </div>
        </div>
      </Surface>

      {/* Integrated Delivery Approach */}
      <Surface
        treatment="technical-precision"
        aria-labelledby="delivery-methodology-heading"
        className="rounded-t-[30px] py-[var(--space-section)] lg:rounded-t-[56px] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="INTEGRATED DELIVERY"
            title="Connecting coordination, sourcing, and verification."
            accent="sourcing, and verification."
            headingId="delivery-methodology-heading"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INTEGRATED_DELIVERY_STEPS.map((step) => (
              <article
                key={step.code}
                className="ui-card-light m-press-card p-7"
              >
                <span className="font-mono text-xs font-semibold text-xii-green">
                  STAGE / {step.code}
                </span>
                <h3 className="mt-3 font-heading font-bold text-xl text-abyssal">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.62] text-industrial-grey">
                  {step.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-light-steel pt-8">
            <p className="text-[15.5px] text-industrial-grey">
              Looking for capability profiles across all seven pillars?
            </p>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-semibold text-xii-green hover:text-eng-green transition-colors py-1"
            >
              <span>View Portfolio &amp; Capability Experience</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Surface>

      <ContactCta />
    </>
  );
}
