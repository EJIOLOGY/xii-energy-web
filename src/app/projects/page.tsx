import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProjectsPortfolioView } from "@/components/projects/projects-portfolio-view";
import { ContactCta } from "@/components/sections/contact-cta";
import { Surface } from "@/components/ui/surface";

export const metadata: Metadata = {
  title: "Projects & Experience",
  description:
    "Explore XII Energy and Resources Limited's verified capability profiles across power, petroleum supply, EPC, offshore engineering, logistics, inspection, and fabrication.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Experience | XII Energy and Resources Limited",
    description:
      "Explore XII Energy and Resources Limited's verified capability profiles across all seven solution pillars.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero — Flush-left Renaissance structure, 90svh */}
      <Surface
        treatment="dark-authority"
        className="flex min-h-[90svh] flex-col justify-center overflow-hidden pb-14 pt-28 lg:pb-16 lg:pt-32"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="max-w-4xl text-left">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime">
              PORTFOLIO &amp; CAPABILITY EXPERIENCE
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Capability and operational <br className="hidden sm:block" />
              experience across seven pillars.
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
              Structured profiles outlining how XII Energy scopes, coordinates,
              and supports work across power, hydrocarbons, engineering,
              logistics, inspection, and fabrication.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#portfolio"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Capability Records
              </a>
              <Link
                href="/solutions"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Seven Solution Pillars
              </Link>
              <Link
                href="/contact"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Start an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </Surface>

      {/* Full-width gradient divider sitting flush on the section seam */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
      />

      {/* Portfolio & Filterable Capability Records */}
      <div id="portfolio">
        <Suspense
          fallback={
            <Surface
              treatment="technical-precision"
              className="py-16 sm:py-20 lg:py-24"
            >
              <div className="mx-auto max-w-7xl px-4 text-center text-industrial-grey sm:px-8 lg:px-10">
                Loading capability records...
              </div>
            </Surface>
          }
        >
          <ProjectsPortfolioView />
        </Suspense>
      </div>

      <ContactCta />
    </>
  );
}
