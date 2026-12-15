import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getRelatedSolutions,
  type SolutionPillar,
} from "@/data/solutions";
import { getProjectsByPillar } from "@/data/project";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { CapabilityList } from "@/components/ui/capability-list";
import { ProjectCard } from "@/components/ui/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import type { PillarFilterId } from "@/data/project";

export function SolutionDetailView({ pillar }: { pillar: SolutionPillar }) {
  const relatedSolutions = getRelatedSolutions(pillar);
  const relatedProjects = getProjectsByPillar(
    pillar.slug as Exclude<PillarFilterId, "all">,
  );

  return (
    <>
      <PageHero
        eyebrow={`${pillar.index} • ${pillar.gradientDomain}`}
        title={pillar.title}
        description={pillar.tagline}
        breadcrumbs={[
          { label: "Solutions", href: "/solutions" },
          { label: pillar.shortTitle },
        ]}
        domain={pillar.gradientDomain}
        image={pillar.image}
      >
        <div className="flex flex-wrap gap-4">
          <Link
            href={`/contact?topic=${pillar.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xs font-semibold text-[15px] text-carbon transition-transform duration-150 hover:-translate-y-0.5 min-h-12"
            style={{ background: "var(--gradient-lime-signal)" }}
          >
            <span>Enquire About {pillar.shortTitle}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </Link>
          <Link
            href="/solutions"
            className="inline-flex items-center px-5 py-3.5 rounded-xs border border-white/25 hover:border-growth-lime text-sm font-semibold text-white hover:text-growth-lime transition-colors min-h-12"
          >
            All Solutions
          </Link>
        </div>
      </PageHero>

      {/* Factual Overview & Core Capabilities */}
      <section
        aria-labelledby="solution-overview-heading"
        className="bg-white text-carbon py-16 sm:py-20 lg:py-24 border-b border-light-steel"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="CAPABILITY OVERVIEW"
              title="Scope & Technical Focus"
              headingId="solution-overview-heading"
            />
            <p className="mt-5 text-[16px] leading-[1.7] text-industrial-grey">
              {pillar.overview}
            </p>
          </div>

          <div className="lg:col-span-7 bg-light p-6 sm:p-8 border border-light-steel rounded-xs">
            <h3 className="font-heading font-bold text-xl text-abyssal mb-5">
              Supported Capabilities
            </h3>
            <CapabilityList items={pillar.capabilities} />
          </div>
        </div>
      </section>

      {/* Pillar-Specific Sub-Sections */}
      <section
        aria-labelledby="solution-breakdown-heading"
        className="bg-light text-carbon py-16 sm:py-20 lg:py-24 border-b border-light-steel"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="EXECUTION STRUCTURE"
            title={`${pillar.shortTitle} Disciplines & Delivery`}
            headingId="solution-breakdown-heading"
          />

          <div
            className={`mt-10 grid grid-cols-1 gap-6 ${
              pillar.sections.length === 2
                ? "lg:grid-cols-2"
                : "lg:grid-cols-3"
            }`}
          >
            {pillar.sections.map((section, idx) => (
              <article
                key={section.title}
                className="p-7 bg-white border border-light-steel rounded-xs flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-xii-green">
                    AREA / {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-heading font-bold text-xl text-abyssal">
                    {section.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-industrial-grey">
                    {section.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-light-steel space-y-2.5 text-[14.5px] text-carbon">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-xii-green mt-2 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Capability Records & Adjacent Pillars */}
      <section
        aria-labelledby="solution-related-heading"
        className="bg-white text-carbon py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          {relatedProjects.length > 0 && (
            <div>
              <SectionHeader
                eyebrow="PROFILE EXPERIENCE"
                title={`Related ${pillar.shortTitle} Capability Record`}
                headingId="solution-related-heading"
              />
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {relatedProjects.map((record) => (
                  <ProjectCard key={record.slug} project={record} />
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="font-heading font-bold text-xl text-abyssal mb-6">
              Related Solution Pillars
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedSolutions.map((rel) => (
                <Link
                  key={rel.slug}
                  href={rel.href}
                  className="group p-6 bg-light border border-light-steel hover:border-xii-green rounded-xs transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-xii-green">
                      {rel.index} &bull; {rel.gradientDomain}
                    </span>
                    <h4 className="mt-1.5 font-heading font-bold text-lg text-abyssal group-hover:text-xii-green transition-colors">
                      {rel.title}
                    </h4>
                    <p className="mt-1 text-sm text-industrial-grey">
                      {rel.tagline}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-xii-green shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        heading={`Discuss ${pillar.shortTitle} requirements with XII Energy.`}
        ctaHref={`/contact?topic=${pillar.slug}`}
        ctaLabel={`Enquire: ${pillar.shortTitle}`}
      />
    </>
  );
}
