import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
} from "@/data/project";
import { getSolutionBySlug } from "@/data/solutions";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { CapabilityList } from "@/components/ui/capability-list";
import { ProjectCard } from "@/components/ui/project-card";
import { ContactCta } from "@/components/sections/contact-cta";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedProjects().map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Record Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | XII Energy`,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const isVerifiedCaseStudy =
    project.recordType === "case-study" && project.evidence.verified;
  const parentSolution = getSolutionBySlug(project.relatedSolutionSlug);
  const relatedRecords = getRelatedProjects(project, 2);

  return (
    <>
      <PageHero
        eyebrow={`${
          isVerifiedCaseStudy ? "CASE STUDY" : "CAPABILITY OVERVIEW"
        } • ${project.pillarLabel}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.pillarLabel },
        ]}
        domain={parentSolution?.gradientDomain ?? "Precision Engineering"}
        image={project.image}
      >
        <div className="flex flex-wrap gap-4">
          <Link
            href={`/contact?topic=${project.pillarSlug}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xs font-semibold text-[15px] text-carbon transition-transform duration-150 hover:-translate-y-0.5 min-h-12"
            style={{ background: "var(--gradient-lime-signal)" }}
          >
            <span>Discuss a Similar Requirement</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </Link>
          {parentSolution && (
            <Link
              href={parentSolution.href}
              className="inline-flex items-center px-5 py-3.5 rounded-xs border border-white/25 hover:border-growth-lime text-sm font-semibold text-white hover:text-growth-lime transition-colors min-h-12"
            >
              View {parentSolution.shortTitle} Pillar
            </Link>
          )}
        </div>
      </PageHero>

      {/* Evidence Context & Scope */}
      <section
        aria-labelledby="record-scope-heading"
        className="bg-white text-carbon py-16 sm:py-20 lg:py-24 border-b border-light-steel"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow={isVerifiedCaseStudy ? "PROJECT FACTS" : "PROFILE BASIS"}
              title={
                isVerifiedCaseStudy
                  ? "Verified Project Record"
                  : "Capability & Service Record"
              }
              headingId="record-scope-heading"
            />

            <dl className="bg-light border border-light-steel rounded-xs divide-y divide-light-steel">
              <div className="p-5">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                  Classification
                </dt>
                <dd className="mt-1 font-heading font-bold text-[15.5px] text-abyssal">
                  {isVerifiedCaseStudy
                    ? "Verified Project Case Study"
                    : "Capability Overview (Drawn from company profile; not a named project)"}
                </dd>
              </div>
              <div className="p-5">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                  Solution Pillar
                </dt>
                <dd className="mt-1 font-heading font-bold text-[15.5px] text-abyssal">
                  {project.pillarLabel}
                </dd>
              </div>
              {project.sector && (
                <div className="p-5">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Sector Focus
                  </dt>
                  <dd className="mt-1 font-heading font-bold text-[15.5px] text-abyssal">
                    {project.sector}
                  </dd>
                </div>
              )}
              {isVerifiedCaseStudy && project.client && (
                <div className="p-5">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Client
                  </dt>
                  <dd className="mt-1 font-heading font-bold text-[15.5px] text-abyssal">
                    {project.client}
                  </dd>
                </div>
              )}
              {isVerifiedCaseStudy && project.location && (
                <div className="p-5">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Location
                  </dt>
                  <dd className="mt-1 font-heading font-bold text-[15.5px] text-abyssal">
                    {project.location}
                  </dd>
                </div>
              )}
              {isVerifiedCaseStudy && project.dateRange && (
                <div className="p-5">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Period
                  </dt>
                  <dd className="mt-1 font-heading font-bold text-[15.5px] text-abyssal">
                    {project.dateRange}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="bg-light p-6 sm:p-8 border border-light-steel rounded-xs">
              <h3 className="font-heading font-bold text-xl text-abyssal mb-5">
                Documented Scope of Services
              </h3>
              <CapabilityList items={project.scope} />
            </div>

            {isVerifiedCaseStudy && project.challenge && (
              <div className="p-6 sm:p-8 bg-white border border-light-steel rounded-xs">
                <h3 className="font-heading font-bold text-xl text-abyssal">
                  Operational Context &amp; Challenge
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-industrial-grey">
                  {project.challenge}
                </p>
              </div>
            )}

            {isVerifiedCaseStudy &&
              project.outcomes &&
              project.outcomes.length > 0 && (
                <div className="p-6 sm:p-8 bg-white border border-light-steel rounded-xs">
                  <h3 className="font-heading font-bold text-xl text-abyssal mb-4">
                    Verified Outcomes
                  </h3>
                  <CapabilityList items={project.outcomes} />
                </div>
              )}
          </div>
        </div>
      </section>

      {/* Related Records */}
      {relatedRecords.length > 0 && (
        <section
          aria-labelledby="related-records-heading"
          className="bg-light text-carbon py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <SectionHeader
                eyebrow="CONTINUE EXPLORING"
                title="Related Capability Profiles"
                headingId="related-records-heading"
              />
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-semibold text-xii-green hover:text-eng-green transition-colors py-1"
              >
                <span>All Capability Records</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedRecords.map((rel) => (
                <ProjectCard key={rel.slug} project={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta
        heading="Request capability documentation or tender discussion."
        ctaHref={`/contact?topic=${project.pillarSlug}`}
      />
    </>
  );
}
