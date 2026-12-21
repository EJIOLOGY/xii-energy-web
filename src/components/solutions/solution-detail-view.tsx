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
import { CardRail } from "@/components/ui/card-rail";
import { PillarCard } from "@/components/ui/pillar-card";
import { Surface } from "@/components/ui/surface";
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
        imagePosition={pillar.heroObjectPosition}
      >
        <div className="flex flex-wrap gap-4">
          <Link
            href={`/contact?topic=${pillar.slug}`}
            className="m-press-pill ui-pill gap-2 px-6 font-semibold text-[15px] text-carbon transition-transform duration-150 hover:-translate-y-0.5"
            style={{ background: "var(--gradient-lime-signal)" }}
          >
            <span>Enquire About {pillar.shortTitle}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </Link>
          <Link
            href="/solutions"
            className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
          >
            All Solutions
          </Link>
        </div>
      </PageHero>

      {/* Factual Overview & Core Capabilities */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="solution-overview-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="CAPABILITY OVERVIEW"
            title="Scope and technical focus"
            accent="technical focus"
              headingId="solution-overview-heading"
            />
            <p className="mt-5 text-[16px] leading-[1.7] text-industrial-grey">
              {pillar.overview}
            </p>
          </div>

          <div className="ui-card-light lg:col-span-7 p-7 sm:p-8">
            <h3 className="font-heading font-bold text-xl text-abyssal mb-5">
              Supported Capabilities
            </h3>
            <CapabilityList items={pillar.capabilities} />
          </div>
        </div>
      </Surface>

      {/* Pillar-Specific Sub-Sections */}
      <Surface
        treatment="technical-precision"
        aria-labelledby="solution-breakdown-heading"
        className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="EXECUTION STRUCTURE"
              title={`${pillar.shortTitle} disciplines and delivery`}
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
                className="ui-card-light m-press-card flex flex-col justify-between p-7"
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
      </Surface>

      {/* Related Capability Records & Adjacent Pillars */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="solution-related-heading"
        className="rounded-t-[30px] py-[var(--space-section)] lg:rounded-t-[56px] lg:py-[var(--space-section-desktop)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 space-y-14">
          {relatedProjects.length > 0 && (
            <div>
              <SectionHeader
                eyebrow="PROFILE EXPERIENCE"
                title={`Related ${pillar.shortTitle} capability record`}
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
              Explore other solutions
            </h3>
            <CardRail label="Other solution pillars" tone="dark">
              {relatedSolutions.map((rel) => <PillarCard key={rel.slug} pillar={rel} />)}
            </CardRail>
          </div>
        </div>
      </Surface>

      <ContactCta
        heading={`Discuss ${pillar.shortTitle} requirements with XII Energy.`}
        ctaHref={`/contact?topic=${pillar.slug}`}
        ctaLabel={`Enquire: ${pillar.shortTitle}`}
      />
    </>
  );
}
