import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
} from "@/data/project";
import { getSolutionBySlug } from "@/data/solutions";
import { CapabilityList } from "@/components/ui/capability-list";
import { ProjectCard } from "@/components/ui/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { Surface } from "@/components/ui/surface";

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

  const heroImage = project.image ?? parentSolution?.image ?? null;

  return (
    <>
      {/* Hero — Full-bleed image, flush-left Renaissance structure, 90svh */}
      <section
        data-surface="dark"
        className="relative min-h-[90svh] overflow-hidden bg-abyssal text-white"
      >
        {heroImage && (
          <>
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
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
          </>
        )}

        <div className="relative mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-center px-4 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-16 lg:pt-32">
          <div className="max-w-3xl text-left">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/projects"
                className="transition-colors hover:text-white"
              >
                Projects
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/90">{project.pillarLabel}</span>
            </nav>

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime">
              {isVerifiedCaseStudy ? "CASE STUDY" : "CAPABILITY OVERVIEW"}{" "}
              &bull; {project.pillarLabel}
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#scope"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                Scope &amp; Facts
              </a>
              {relatedRecords.length > 0 && (
                <a
                  href="#related"
                  className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
                >
                  Related Profiles
                </a>
              )}
              {parentSolution && (
                <Link
                  href={parentSolution.href}
                  className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
                >
                  View {parentSolution.shortTitle} Pillar
                </Link>
              )}
              <Link
                href={`/contact?topic=${project.pillarSlug}`}
                className="m-press-pill ui-pill gap-2 px-6 text-sm font-semibold text-carbon transition-transform duration-150 hover:-translate-y-0.5"
                style={{ background: "var(--gradient-lime-signal)" }}
              >
                <span>Discuss a Similar Requirement</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
        />
      </section>

      {/* Evidence Context & Scope */}
      <Surface
        treatment="light-ambient"
        id="scope"
        aria-labelledby="record-scope-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Centered Chapter Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              {isVerifiedCaseStudy ? "PROJECT FACTS" : "PROFILE BASIS"}
            </p>
            <h2
              id="record-scope-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              {isVerifiedCaseStudy ? (
                <>
                  Verified{" "}
                  <span className="text-xii-green">project record</span>
                </>
              ) : (
                <>
                  Capability &amp;{" "}
                  <span className="text-xii-green">service record</span>
                </>
              )}
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-carbon/80 sm:text-[16.5px]">
              Structured evidence summary, documented service scope, and
              technical specifications for this division.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Metadata Card */}
            <dl className="ui-card-light m-press-card divide-y divide-light-steel/80 rounded-2xl border border-light-steel/70 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)] lg:sticky lg:top-28 lg:col-span-5">
              <div className="p-5 sm:p-6">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                  Classification
                </dt>
                <dd className="mt-1 font-heading text-[15.5px] font-bold text-abyssal">
                  {isVerifiedCaseStudy
                    ? "Verified Project Case Study"
                    : "Capability Overview (Drawn from company profile; not a named project)"}
                </dd>
              </div>
              <div className="p-5 sm:p-6">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                  Solution Pillar
                </dt>
                <dd className="mt-1 font-heading text-[15.5px] font-bold text-abyssal">
                  {project.pillarLabel}
                </dd>
              </div>
              {project.sector && (
                <div className="p-5 sm:p-6">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Sector Focus
                  </dt>
                  <dd className="mt-1 font-heading text-[15.5px] font-bold text-abyssal">
                    {project.sector}
                  </dd>
                </div>
              )}
              {isVerifiedCaseStudy && project.client && (
                <div className="p-5 sm:p-6">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Client
                  </dt>
                  <dd className="mt-1 font-heading text-[15.5px] font-bold text-abyssal">
                    {project.client}
                  </dd>
                </div>
              )}
              {isVerifiedCaseStudy && project.location && (
                <div className="p-5 sm:p-6">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Location
                  </dt>
                  <dd className="mt-1 font-heading text-[15.5px] font-bold text-abyssal">
                    {project.location}
                  </dd>
                </div>
              )}
              {isVerifiedCaseStudy && project.dateRange && (
                <div className="p-5 sm:p-6">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-xii-green">
                    Period
                  </dt>
                  <dd className="mt-1 font-heading text-[15.5px] font-bold text-abyssal">
                    {project.dateRange}
                  </dd>
                </div>
              )}
            </dl>

            {/* Scope & Context Cards */}
            <div className="space-y-5 lg:col-span-7 lg:space-y-6">
              <article className="group ui-card-light m-press-card rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)] sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                    SCOPE / 01
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-6 bg-light-steel/80 transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-10 group-hover:bg-xii-green"
                  />
                </div>
                <h3 className="mt-3.5 mb-5 font-heading text-[19px] font-bold leading-snug text-abyssal">
                  Documented Scope of Services
                </h3>
                <CapabilityList items={project.scope} />
              </article>

              {isVerifiedCaseStudy && project.challenge && (
                <article className="group ui-card-light m-press-card rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)] sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                      CONTEXT / 02
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-6 bg-light-steel/80 transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-10 group-hover:bg-xii-green"
                    />
                  </div>
                  <h3 className="mt-3.5 font-heading text-[19px] font-bold leading-snug text-abyssal">
                    Operational Context &amp; Challenge
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-industrial-grey">
                    {project.challenge}
                  </p>
                </article>
              )}

              {isVerifiedCaseStudy &&
                project.outcomes &&
                project.outcomes.length > 0 && (
                  <article className="group ui-card-light m-press-card rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)] sm:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                        OUTCOMES / 03
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-6 bg-light-steel/80 transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-10 group-hover:bg-xii-green"
                      />
                    </div>
                    <h3 className="mt-3.5 mb-4 font-heading text-[19px] font-bold leading-snug text-abyssal">
                      Verified Outcomes
                    </h3>
                    <CapabilityList items={project.outcomes} />
                  </article>
                )}
            </div>
          </div>
        </div>
      </Surface>

      {/* Related Records */}
      {relatedRecords.length > 0 && (
        <Surface
          treatment="technical-precision"
          id="related"
          aria-labelledby="related-records-heading"
          className="rounded-t-[30px] py-16 sm:py-20 lg:rounded-t-[56px] lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
            {/* Centered Chapter Header */}
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
                CONTINUE EXPLORING
              </p>
              <h2
                id="related-records-heading"
                className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
              >
                Related{" "}
                <span className="text-xii-green">capability profiles</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {relatedRecords.map((rel) => (
                <ProjectCard key={rel.slug} project={rel} />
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
      )}

      <ContactCta
        heading="Request capability documentation or tender discussion."
        ctaHref={`/contact?topic=${project.pillarSlug}`}
      />
    </>
  );
}
