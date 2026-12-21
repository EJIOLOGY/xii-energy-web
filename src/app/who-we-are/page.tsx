import type { Metadata } from "next";
import Image from "next/image";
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
import { Surface } from "@/components/ui/surface";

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
            className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
          >
            Vision, Mission &amp; Values
          </a>
          <a
            href="#leadership"
            className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
          >
            Leadership
          </a>
          <a
            href="#partnerships"
            className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
          >
            Alliances &amp; Footprint
          </a>
        </div>
      </PageHero>

      {/* Company Overview */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="company-overview-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Eyebrow withRule>COMPANY OVERVIEW</Eyebrow>
            <h2
              id="company-overview-heading"
              className="mt-4 type-h2 text-abyssal"
            >
              Built for energy delivery, strategic alliances, and operational confidence.
            </h2>
          </div>

          <div className="border-l-4 border-xii-green pl-6 lg:col-span-5 lg:mt-10">
            <p className="type-lead text-carbon">
              XII Energy and Resources Limited was incorporated in Nigeria on{" "}
              {incorporationDate.value}. The company operates across commercial
              petroleum products haulage and supply—covering Premium Motor
              Spirit (PMS), Automotive Gas Oil (AGO), Dual Purpose Kerosene
              (DPK), and LPFO across the south-west geo-political zone—alongside
              multidisciplinary energy and engineering delivery.
            </p>
          </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 text-[18px] leading-[1.65] text-industrial-grey lg:grid-cols-2 lg:gap-16">
            <p>
              Its broader capabilities encompass Power Generation and
              Distribution, Engineering, Procurement and Construction (EPC),
              Offshore Engineering, Haulage and Logistics Services, Project
              Planning and Management, supply and installation of transmission
              equipment for Base Transceiver Station (BTS) sites, asset
              inspection services, and industrial fabrication.
            </p>
            <div className="grid grid-cols-1 divide-y divide-light-steel/80 border-y border-light-steel/80">
              <div className="py-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Legal Entity
              </p>
              <p className="mt-1.5 font-heading font-bold text-lg text-abyssal">
                XII Energy and Resources Limited (Nigeria)
              </p>
            </div>
              <div className="py-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Incorporation Date
              </p>
              <p className="mt-1.5 font-heading font-bold text-lg text-abyssal">
                {incorporationDate.value}
              </p>
            </div>
              <div className="py-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                Core Disciplines
              </p>
              <p className="mt-1.5 font-heading font-bold text-lg text-abyssal">
                Seven Solution Pillars &bull; Strategic Partnerships
              </p>
            </div>
            </div>
          </div>
        </div>
      </Surface>

      {/* Vision, Mission & Operating Values */}
      <Surface
        treatment="technical-precision"
        id="values"
        aria-labelledby="values-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="STRATEGIC DIRECTION & VALUES"
            title="Sector ambition guided by governance, viable growth, and human dignity."
            accent="viable growth"
            headingId="values-heading"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="ui-story-card m-press-card p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4"><span className="font-heading text-5xl font-extrabold leading-none tracking-[-0.05em] text-xii-green">01</span><span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-industrial-grey">Vision</span></div>
              <span aria-hidden="true" className="mt-7 block h-0.5 w-10 bg-xii-green" />
              <blockquote className="mt-4 font-heading font-bold text-[20px] sm:text-[22px] leading-[1.38] text-abyssal">
                &ldquo;{visionAndMission.vision}&rdquo;
              </blockquote>
            </article>

            <article className="ui-card-dark m-press-card p-7 sm:p-9 text-white">
              <div className="flex items-start justify-between gap-4"><span className="font-heading text-5xl font-extrabold leading-none tracking-[-0.05em] text-growth-lime">02</span><span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-light-steel">Mission</span></div>
              <span aria-hidden="true" className="mt-7 block h-0.5 w-10 bg-growth-lime" />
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
                  className="ui-card-light m-press-card p-7 flex flex-col justify-between"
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
      </Surface>

      {/* Leadership — 46/54 Split Card (90svh on desktop) */}
      <Surface
        treatment="dark-authority"
        id="leadership"
        aria-labelledby="leadership-heading"
        className="rounded-t-[30px] py-[var(--space-section)] lg:rounded-t-[56px] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="LEADERSHIP & GOVERNANCE"
            title="Executive Leadership"
            headingId="leadership-heading"
            tone="dark"
          />

          <div className="ui-card-dark mt-10 grid grid-cols-1 lg:grid-cols-[46fr_54fr] lg:h-[90svh] lg:min-h-[520px] overflow-hidden">
            {/* Left (46%): Edge-to-Edge MD Portrait */}
            <div className="relative min-h-[380px] sm:min-h-[460px] lg:min-h-0 lg:h-full bg-carbon">
              <Image
                src="/images/md_profile1.png"
                alt={`${leadership.name}, ${leadership.role} at XII Energy`}
                fill
                quality={90}
                priority
                sizes="(max-width: 1023px) 100vw, 46vw"
                className="object-cover object-top"
              />
            </div>

            {/* Right (54%): Structured Editorial Bio Panel */}
            <div className="flex flex-col justify-between bg-[#062413] px-7 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-10 xl:px-14 xl:py-12">
              {/* 1. Identity Header */}
              <div className="pb-6 border-b border-white/12">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-growth-lime">
                  {leadership.role}
                </p>
                <h3 className="mt-2 font-heading font-bold text-[clamp(1.9rem,3vw,2.55rem)] leading-[1.06] tracking-[-0.025em] text-white">
                  {leadership.name}
                </h3>
              </div>

              {/* 2. Concise Narrative Bio */}
              <div className="my-auto py-7">
                <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Executive Background
                </h4>
                <p className="mt-3 max-w-[54ch] text-[15px] xl:text-[15.5px] leading-[1.68] text-white/88">
                  Engr. Lawal Jubril is the Managing Director of XII Energy and
                  Resources Limited, bringing strategic leadership in business
                  development, start-up governance, and commercial execution
                  across IT, agriculture, and oil servicing boards. Prior to
                  leading XII Energy, he served as Lead Bid Manager at Baklang
                  Group and held commercial and contract management roles at
                  B&amp;V Energy Offshore Services Limited.
                </p>
              </div>

              {/* 3. Scannable Credentials Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/12">
                <div>
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-growth-lime">
                    Education &amp; Training
                  </h4>
                  <div className="mt-2.5 space-y-1.5 text-[13px] leading-[1.45] text-white/80">
                    <p className="text-white/95 font-medium">
                      MBA, Obafemi Awolowo University
                    </p>
                    <p>
                      BSc Civil &amp; Environmental Eng., University of Lagos
                    </p>
                    <p className="text-white/60 text-[12px]">
                      City &amp; Guilds &middot; Lagos Business School &middot;
                      JK Michaels
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-growth-lime">
                    Registrations &amp; Bodies
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {["COREN", "NSE", "NICE", "NCS"].map((body) => (
                      <span
                        key={body}
                        className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-white/90"
                      >
                        {body}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[12px] leading-[1.4] text-white/60">
                    Registered Engineer &amp; affiliated member across
                    engineering and IT bodies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Surface>

      {/* Alliances & Operational Footprint */}
      <Surface
        treatment="light-ambient"
        hairline
        id="partnerships"
        aria-labelledby="partnerships-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="ALLIANCES & OPERATIONAL FOOTPRINT"
            title="Verified strategic partnerships and regional supply coverage."
            accent="regional supply coverage."
            description="XII Energy builds operational delivery around verified alliances with partners sharing technical and quality commitments."
            headingId="partnerships-heading"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              {verifiedPartnerships.map((partner) => (
                <article
                  key={partner.name}
                  className="ui-card-light m-press-card p-7"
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

            <div className="ui-card-light lg:col-span-5 flex flex-col justify-between p-7">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                  Operational Coverage
                </span>
                <h3 className="mt-3 font-heading font-bold text-xl text-abyssal">
                  Nigeria &amp; South-West Downstream Supply
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-industrial-grey">
                  {/* SOURCE-REF: https://www.petrofac.com/who-we-are/our-structure */}
                  Downstream fuel haulage serves commercial stations in
                  Nigeria&apos;s south-west geo-political zone. Separately,
                  engineering, inspection, and fabrication scopes are structured
                  around dedicated discipline leads, with shared QHSE and
                  commercial oversight guiding partner coordination and risk
                  review.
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
      </Surface>

      <ContactCta />
    </>
  );
}
