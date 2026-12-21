import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectsPortfolioView } from "@/components/projects/projects-portfolio-view";
import { ContactCta } from "@/components/sections/contact-cta";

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
      <PageHero
        eyebrow="PORTFOLIO & CAPABILITY EXPERIENCE"
        title="Capability and operational experience across seven pillars."
        // SOURCE-REF: https://www.ten.com/en/overview/solutions
        description="Structured profiles outlining how XII Energy scopes, coordinates, and supports work across power, hydrocarbons, engineering, logistics, inspection, and fabrication."
        breadcrumbs={[{ label: "Projects" }]}
        domain="Precision Engineering"
      />

      <Suspense
        fallback={
          <div className="surface-technical-precision py-20 text-center text-industrial-grey">
            Loading capability records...
          </div>
        }
      >
        <ProjectsPortfolioView />
      </Suspense>

      <ContactCta />
    </>
  );
}
