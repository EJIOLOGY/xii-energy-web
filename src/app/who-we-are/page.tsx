import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SITE_CONFIG,
  getVerifiedOffices,
  getVerifiedPartnerships,
} from "@/data/site-config";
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
      {/* Hero — Full-bleed image, flush-left Renaissance structure, 90svh */}
      <section
        data-surface="dark"
        className="relative min-h-[90svh] overflow-hidden bg-abyssal text-white"
      >
        <Image
          src="/images/XI_Energy_personnel.jpeg"
          alt="Engineering personnel inspecting industrial pipeline equipment"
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
              CORPORATE PROFILE
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Energy delivery built on strategic alliances.
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
              Incorporated in Nigeria in October 2019, XII Energy and Resources
              Limited delivers petroleum supply, power infrastructure, EPC
              contracting, offshore engineering, haulage logistics, inspection,
              and fabrication services.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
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
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
        />
      </section>

      {/* Company Overview */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="company-overview-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <Eyebrow>COMPANY OVERVIEW</Eyebrow>
              <h2
                id="company-overview-heading"
                className="mt-4 max-w-[16ch] type-h2 text-abyssal"
              >
                Built for energy delivery, strategic alliances,{" "}
                <span className="text-xii-green">
                  and operational confidence.
                </span>
              </h2>
            </div>

            {/* Gradient Vertical Bar + Narrative */}
            <div className="relative space-y-5 pl-6 lg:col-span-7 lg:mt-7 lg:pl-8">
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-gradient-to-b from-growth-lime via-xii-green to-eng-green"
              />
              <p className="max-w-[60ch] text-[17px] leading-[1.65] text-carbon sm:text-[18px]">
                XII Energy and Resources Limited was incorporated in Nigeria on{" "}
                {incorporationDate.value}. The company operates across
                commercial petroleum products haulage and supply—covering
                Premium Motor Spirit (PMS), Automotive Gas Oil (AGO), Dual
                Purpose Kerosene (DPK), and LPFO across the south-west
                geo-political zone—alongside multidisciplinary energy and
                engineering delivery.
              </p>

              <p className="max-w-[60ch] text-[15.5px] leading-[1.7] text-industrial-grey sm:text-[16px]">
                Its broader capabilities encompass Power Generation and
                Distribution, Engineering, Procurement and Construction (EPC),
                Offshore Engineering, Haulage and Logistics Services, Project
                Planning and Management, supply and installation of transmission
                equipment for Base Transceiver Station (BTS) sites, asset
                inspection services, and industrial fabrication.
              </p>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-light-steel/80 pt-8 sm:grid-cols-3 sm:gap-8 lg:mt-14 lg:pt-9">
            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                Legal Entity
              </dt>
              <dd className="mt-1.5 font-heading text-[17px] font-bold leading-snug text-abyssal">
                XII Energy and Resources Limited (Nigeria)
              </dd>
            </div>

            <div className="sm:border-l sm:border-light-steel/80 sm:pl-8">
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                Incorporation Date
              </dt>
              <dd className="mt-1.5 font-heading text-[17px] font-bold leading-snug text-abyssal">
                {incorporationDate.value}
              </dd>
            </div>

            <div className="sm:border-l sm:border-light-steel/80 sm:pl-8">
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                Core Disciplines
              </dt>
              <dd className="mt-1.5 font-heading text-[17px] font-bold leading-snug text-abyssal">
                Seven Solution Pillars &bull; Strategic Partnerships
              </dd>
            </div>
          </dl>
        </div>
      </Surface>

      {/* Vision, Mission & Operating Values */}
      <Surface
        treatment="technical-precision"
        id="values"
        aria-labelledby="values-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Centered Header — larger & higher contrast */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              STRATEGIC DIRECTION &amp; VALUES
            </p>
            <h2
              id="values-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              Sector ambition guided by governance,{" "}
              <span className="text-xii-green">viable growth</span>, and human
              dignity.
            </h2>
          </div>

          {/* Vision / Mission Cards with hover highlight */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            <article className="group ui-story-card m-press-card rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_32px_rgba(13,122,56,0.08)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="font-heading text-4xl font-bold leading-none tracking-[-0.04em] text-xii-green">
                  01
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-industrial-grey">
                  Vision
                </span>
              </div>
              <span
                aria-hidden="true"
                className="mt-5 block h-[2px] w-10 bg-xii-green transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-16"
              />
              <blockquote className="mt-4 font-heading text-[17px] font-semibold leading-[1.52] text-abyssal sm:text-[18px]">
                &ldquo;{visionAndMission.vision}&rdquo;
              </blockquote>
            </article>

            <article className="group ui-card-dark m-press-card rounded-2xl border border-white/10 p-6 text-white transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-growth-lime/70 hover:shadow-[0_14px_34px_rgba(6,36,19,0.28)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="font-heading text-4xl font-bold leading-none tracking-[-0.04em] text-growth-lime">
                  02
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-light-steel">
                  Mission
                </span>
              </div>
              <span
                aria-hidden="true"
                className="mt-5 block h-[2px] w-10 bg-growth-lime transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-16"
              />
              <blockquote className="mt-4 font-heading text-[17px] font-semibold leading-[1.52] text-white sm:text-[18px]">
                &ldquo;{visionAndMission.mission}&rdquo;
              </blockquote>
            </article>
          </div>

          {/* Core CSR Cards — Original 3-col structure & sizing + hover */}
          <div className="mt-12">
            <h3 className="mb-6 font-heading text-xl font-bold text-abyssal">
              Core Corporate Social Responsibility &amp; Operating Focuses
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {csrFocuses.map((focus) => (
                <article
                  key={focus.code}
                  className="ui-card-light m-press-card flex flex-col justify-between border border-light-steel/70 p-7 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)]"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-xii-green">
                      FOCUS {focus.code}
                    </span>
                    <h4 className="mt-3 font-heading text-lg font-bold text-abyssal">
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
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="LEADERSHIP & GOVERNANCE"
            title="Executive Leadership"
            headingId="leadership-heading"
            tone="dark"
          />

          <div className="ui-card-dark mt-10 grid grid-cols-1 overflow-hidden lg:h-[90svh] lg:min-h-[540px] lg:grid-cols-[46fr_54fr]">
            {/* Left (46%): Edge-to-Edge MD Portrait */}
            <div className="relative min-h-[380px] bg-carbon sm:min-h-[460px] lg:h-full lg:min-h-0">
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

            {/* Right (54%): Structured Editorial Bio Panel with safe bottom padding */}
            <div className="flex flex-col justify-between bg-[#062413] px-7 py-7 sm:px-10 sm:py-8 lg:px-12 lg:py-8 xl:px-14 xl:py-10">
              {/* 1. Identity Header */}
              <div className="border-b border-white/12 pb-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-growth-lime">
                  {leadership.role}
                </p>
                <h3 className="mt-1.5 font-heading text-[clamp(1.85rem,2.8vw,2.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
                  {leadership.name}
                </h3>
              </div>

              {/* 2. Concise Narrative Bio */}
              <div className="my-auto py-5">
                <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Executive Background
                </h4>
                <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-[1.64] text-white/88 xl:text-[15px]">
                  Engr. Lawal Jubril is the Managing Director of XII Energy and
                  Resources Limited, bringing strategic leadership in business
                  development, start-up governance, and commercial execution
                  across IT, agriculture, and oil servicing boards. Prior to
                  leading XII Energy, he served as Lead Bid Manager at Baklang
                  Group and held commercial and contract management roles at
                  B&amp;V Energy Offshore Services Limited.
                </p>
              </div>

              {/* 3. Credentials Strip */}
              <div className="grid grid-cols-1 gap-5 border-t border-white/12 pt-4 sm:grid-cols-2 sm:gap-0">
                <div className="sm:pr-6">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-growth-lime">
                    Education &amp; Training
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-[12.5px] leading-[1.4]">
                    <li>
                      <p className="font-medium text-white/95">MBA</p>
                      <p className="text-[11.5px] text-white/60">
                        Obafemi Awolowo University
                      </p>
                    </li>
                    <li>
                      <p className="font-medium text-white/95">
                        BSc Civil &amp; Environmental Eng.
                      </p>
                      <p className="text-[11.5px] text-white/60">
                        University of Lagos
                      </p>
                    </li>
                    <li className="text-[11px] leading-[1.45] text-white/55">
                      City &amp; Guilds &middot; Lagos Business School &middot;
                      JK Michaels
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col justify-between border-t border-white/10 pt-4 sm:border-l sm:border-t-0 sm:border-white/12 sm:pl-6 sm:pt-0">
                  <div>
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-growth-lime">
                      Registrations &amp; Bodies
                    </h4>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {["COREN", "NSE", "NICE", "NCS"].map((body) => (
                        <span
                          key={body}
                          className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-white/90"
                        >
                          {body}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2.5 text-[11px] leading-[1.4] text-white/55">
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
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Centered Header — larger & higher contrast */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              ALLIANCES &amp; OPERATIONAL FOOTPRINT
            </p>
            <h2
              id="partnerships-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              Verified strategic partnerships and regional supply coverage.
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-carbon/80 sm:text-[16.5px]">
              XII Energy builds operational delivery around verified alliances
              with partners sharing technical and quality commitments.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {verifiedPartnerships.map((partner) => (
                <article
                  key={partner.name}
                  className="ui-card-light m-press-card rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 hover:border-xii-green/70 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                      Verified Strategic Partnership
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-industrial-grey">
                      {partner.sector}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-[18px] font-bold leading-snug text-abyssal sm:text-[19px]">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-industrial-grey">
                    {partner.scope}
                  </p>
                </article>
              ))}
            </div>

            <div className="ui-card-light flex flex-col justify-between rounded-2xl border border-light-steel/70 p-6 sm:p-7 lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                  Operational Coverage
                </span>
                <h3 className="mt-2.5 font-heading text-[18px] font-bold leading-snug text-abyssal sm:text-[19px]">
                  Nigeria &amp; South-West Downstream Supply
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-industrial-grey">
                  Downstream fuel haulage serves commercial stations in
                  Nigeria&apos;s south-west geo-political zone. Separately,
                  engineering, inspection, and fabrication scopes are structured
                  around dedicated discipline leads, with shared QHSE and
                  commercial oversight guiding partner coordination and risk
                  review.
                </p>

                {verifiedOffices.length > 0 && (
                  <div className="mt-5 space-y-3 border-t border-light-steel pt-5">
                    {verifiedOffices.map((office) => (
                      <div key={office.id}>
                        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-xii-green">
                          {office.label}
                        </p>
                        <p className="mt-0.5 text-[13.5px] leading-snug text-carbon">
                          {office.address}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-light-steel pt-5">
                <Link
                  href="/solutions"
                  className="group inline-flex items-center gap-2 py-1 text-[14px] font-semibold text-xii-green transition-colors hover:text-eng-green"
                >
                  <span>Browse All Seven Solutions</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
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
