import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SITE_CONFIG,
  getVerifiedOffices,
  getVerifiedPartnerships,
} from "@/data/site-config";
import { PageHero } from "@/components/ui/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Corporate overview, strategic vision and mission, Managing Director profile, and operational partnerships of XII Energy and Resources Limited.",
  alternates: { canonical: "/who-we-are" },
  openGraph: {
    title: "Who We Are | XII Energy and Resources Limited",
    description:
      "Corporate overview, strategic vision and mission, Managing Director profile, and operational partnerships of XII Energy and Resources Limited.",
    url: "/who-we-are",
  },
};

export default function WhoWeArePage() {
  const verifiedOffices = getVerifiedOffices();
  const verifiedPartnerships = getVerifiedPartnerships();
  const { leadership, visionAndMission, csrFocuses, incorporationDate } =
    SITE_CONFIG;

  return (
    <>
      <PageHero
        eyebrow="CORPORATE PROFILE"
        title="Engineering, energy supply, and asset support built on strategic alliances."
        description="Incorporated in Nigeria in October 2019, XII Energy and Resources Limited delivers petroleum supply, power infrastructure, EPC contracting, offshore engineering, haulage logistics, inspection, and fabrication services."
        breadcrumbs={[{ label: "Who We Are" }]}
        domain="Corporate Authority"
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#values"
            className="inline-flex items-center px-4 py-2.5 rounded-xs border border-white/25 hover:border-growth-lime text-sm font-semibold text-white hover:text-growth-lime transition-colors min-h-11"
          >
            Vision, Mission &amp; Values
          </a>
          <a
            href="#leadership"
            className="inline-flex items-center px-4 py-2.5 rounded-xs border border-white/25 hover:border-growth-lime text-sm font-semibold text-white hover:text-growth-lime transition-colors min-h-11"
          >
            Leadership
          </a>
          <a
            href="#partnerships"
            className="inline-flex items-center px-4 py-2.5 rounded-xs border border-white/25 hover:border-growth-lime text-sm font-semibold text-white hover:text-growth-lime transition-colors min-h-11"
          >
            Alliances &amp; Footprint
          </a>
        </div>
      </PageHero>

      {/* Company Overview */}
      <section
        aria-labelledby="company-overview-heading"
        className="bg-white text-carbon py-16 sm:py-20 lg:py-24 border-b border-light-steel"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Eyebrow withRule>COMPANY OVERVIEW</Eyebrow>
            <h2
              id="company-overview-heading"
              className="mt-4 font-heading font-extrabold text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.15] text-abyssal"
            >
              Positioned across downstream fuel supply, power, and oilfield
              engineering.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-industrial-grey">
              XII Energy and Resources Limited was incorporated in Nigeria on{" "}
              {incorporationDate.value}. The company operates across commercial
              petroleum products haulage and supply—covering Premium Motor
              Spirit (PMS), Automotive Gas Oil (AGO), Dual Purpose Kerosene
              (DPK), and LPFO across the south-west geo-political zone—alongside
              multidisciplinary energy and engineering delivery.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-industrial-grey">
              Its broader capabilities encompass Power Generation and
              Distribution, Engineering, Procurement and Construction (EPC),
              Offshore Engineering, Haulage and Logistics Services, Project
              Planning and Management, supply and installation of transmission
              equipment for Base Transceiver Station (BTS) sites, asset
              inspection services, and industrial fabrication.
            </p>
          </div>

          <div className="lg:col-span-5 bg-light border border-light-steel rounded-xs divide-y divide-light-steel">
            <div className="p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Legal Entity
              </p>
              <p className="mt-1.5 font-heading font-bold text-base text-abyssal">
                XII Energy and Resources Limited (Nigeria)
              </p>
            </div>
            <div className="p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Incorporation Date
              </p>
              <p className="mt-1.5 font-heading font-bold text-base text-abyssal">
                {incorporationDate.value}
              </p>
            </div>
            <div className="p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Core Disciplines
              </p>
              <p className="mt-1.5 font-heading font-bold text-base text-abyssal">
                Seven Solution Pillars &bull; Strategic Partnerships
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Operating Values */}
      <section
        id="values"
        aria-labelledby="values-heading"
        className="bg-light text-carbon py-16 sm:py-20 lg:py-24 border-b border-light-steel"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="STRATEGIC DIRECTION & VALUES"
            title="Sector ambition guided by governance, viable growth, and human dignity."
            headingId="values-heading"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="p-7 sm:p-8 bg-white border border-light-steel rounded-xs">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Vision Statement
              </span>
              <blockquote className="mt-4 font-heading font-bold text-[20px] sm:text-[22px] leading-[1.38] text-abyssal">
                &ldquo;{visionAndMission.vision}&rdquo;
              </blockquote>
            </article>

            <article className="p-7 sm:p-8 bg-abyssal text-white border border-metallic/20 rounded-xs">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-growth-lime">
                Mission Statement
              </span>
              <blockquote className="mt-4 font-heading font-bold text-[20px] sm:text-[22px] leading-[1.38] text-white">
                &ldquo;{visionAndMission.mission}&rdquo;
              </blockquote>
            </article>
          </div>

          <div className="mt-12">
            <h3 className="font-heading font-bold text-xl text-abyssal mb-6">
              Core Corporate Social Responsibility &amp; Operating Focuses
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {csrFocuses.map((focus) => (
                <article
                  key={focus.code}
                  className="p-6 bg-white border border-light-steel rounded-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-xii-green">
                      FOCUS {focus.code}
                    </span>
                    <h4 className="mt-3 font-heading font-bold text-lg text-abyssal">
                      {focus.title}
                    </h4>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-industrial-grey">
                      {focus.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="text-white py-16 sm:py-20 lg:py-24"
        style={{ background: "var(--gradient-steel)" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="LEADERSHIP & GOVERNANCE"
            title="Executive Leadership"
            headingId="leadership-heading"
            tone="dark"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-abyssal/90 border border-metallic/20 rounded-xs p-7 sm:p-10">
            <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
              <div>
                <div
                  aria-hidden="true"
                  className="w-20 h-20 rounded-xs bg-deep-ocean border border-growth-lime/40 flex items-center justify-center font-heading font-extrabold text-2xl text-growth-lime"
                >
                  LJ
                </div>
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-growth-lime">
                  {leadership.role}
                </p>
                <h3 className="mt-2 font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  {leadership.name}
                </h3>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-metallic">
                  Registered Engineering &amp; Management Profile
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-[16px] leading-[1.7] text-light-steel">
                {leadership.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-growth-lime mb-3">
                    Academic &amp; Professional Training
                  </h4>
                  <ul className="space-y-2.5 text-[14.5px] leading-[1.55] text-metallic">
                    {leadership.education.map((edu) => (
                      <li key={edu} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-growth-lime mt-2 shrink-0"
                        />
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-growth-lime mb-3">
                    Engineering Registration &amp; Memberships
                  </h4>
                  <ul className="space-y-2.5 text-[14.5px] leading-[1.55] text-metallic">
                    {leadership.affiliations.map((aff) => (
                      <li key={aff} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-growth-lime mt-2 shrink-0"
                        />
                        <span>{aff}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alliances & Operational Footprint */}
      <section
        id="partnerships"
        aria-labelledby="partnerships-heading"
        className="bg-white text-carbon py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="ALLIANCES & OPERATIONAL FOOTPRINT"
            title="Verified strategic partnerships and regional supply coverage."
            description="XII Energy builds operational delivery around verified alliances with partners sharing technical and quality commitments."
            headingId="partnerships-heading"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              {verifiedPartnerships.map((partner) => (
                <article
                  key={partner.name}
                  className="p-6 sm:p-7 bg-light border border-light-steel rounded-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                      Verified Strategic Partnership
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-industrial-grey">
                      {partner.sector}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading font-bold text-xl text-abyssal">
                    {partner.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-industrial-grey">
                    {partner.scope}
                  </p>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-7 bg-light border border-light-steel rounded-xs flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                  Operational Coverage
                </span>
                <h3 className="mt-3 font-heading font-bold text-xl text-abyssal">
                  Nigeria &amp; South-West Downstream Supply
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-industrial-grey">
                  Downstream petroleum haulage and commercial product supply
                  serve stations across Nigeria&apos;s south-west geo-political
                  zone, while engineering, inspection, and fabrication divisions
                  operate across the Nigerian oil, gas, and power sectors.
                </p>

                {verifiedOffices.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-light-steel space-y-3">
                    {verifiedOffices.map((office) => (
                      <div key={office.id}>
                        <p className="font-mono text-[11px] font-semibold uppercase text-xii-green">
                          {office.label}
                        </p>
                        <p className="text-sm text-carbon mt-0.5">
                          {office.address}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-light-steel">
                <Link
                  href="/solutions"
                  className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-xii-green hover:text-eng-green transition-colors py-1"
                >
                  <span>Browse All Seven Solutions</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
