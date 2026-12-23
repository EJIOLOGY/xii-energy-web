import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PILLARS } from "@/data/solutions";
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
      {/* Hero — Full-bleed image, flush-left Renaissance structure, 90svh */}
      <section
        data-surface="dark"
        className="relative min-h-[90svh] overflow-hidden bg-abyssal text-white"
      >
        <Image
          src="/images/refinery.avif"
          alt="Power generation and industrial energy infrastructure"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-abyssal/95 via-abyssal/72 to-abyssal/24"
        />

        <div className="relative mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-center px-4 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-16 lg:pt-32">
          <div className="max-w-3xl text-left">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime">
              SOLUTIONS GATEWAY &bull; 07 PILLARS
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Integrated capabilities across energy and asset integrity.
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
              XII Energy structures its services across seven distinct
              capability divisions—each accessible below with detailed
              sub-capabilities and project experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pillars"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Solution Pillars
              </a>
              <a
                href="#delivery"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Delivery Approach
              </a>
              <Link
                href="/projects"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Portfolio &amp; Experience
              </Link>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
        />
      </section>

      {/* Seven-Pillar Service Matrix */}
      <Surface
        treatment="light-ambient"
        id="pillars"
        aria-labelledby="solutions-matrix-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Centered Chapter Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              SERVICE ARCHITECTURE
            </p>
            <h2
              id="solutions-matrix-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              Seven core{" "}
              <span className="text-xii-green">solution pillars</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-carbon/80 sm:text-[16.5px]">
              Select any division to review supported technical scopes, physical
              testing or material specifications, and related capabilities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTION_PILLARS.map((pillar) => (
              <PillarCard key={pillar.slug} pillar={pillar} />
            ))}
          </div>
        </div>
      </Surface>

      {/* Integrated Delivery Approach */}
      <Surface
        treatment="technical-precision"
        id="delivery"
        aria-labelledby="delivery-methodology-heading"
        className="rounded-t-[30px] py-16 sm:py-20 lg:rounded-t-[56px] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Centered Chapter Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              INTEGRATED DELIVERY
            </p>
            <h2
              id="delivery-methodology-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              Connecting coordination,{" "}
              <span className="text-xii-green">
                sourcing, and verification.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {INTEGRATED_DELIVERY_STEPS.map((step) => (
              <article
                key={step.code}
                className="group ui-card-light m-press-card flex flex-col justify-between rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                      STAGE / {step.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-6 bg-light-steel/80 transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-10 group-hover:bg-xii-green"
                    />
                  </div>
                  <h3 className="mt-3.5 font-heading text-[19px] font-bold leading-snug text-abyssal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-industrial-grey">
                    {step.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-light-steel/80 pt-8">
            <p className="text-[15.5px] text-carbon/80">
              Looking for capability profiles across all seven pillars?
            </p>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 py-1 text-[14.5px] font-semibold text-xii-green transition-colors hover:text-eng-green"
            >
              <span>View Portfolio &amp; Capability Experience</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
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
