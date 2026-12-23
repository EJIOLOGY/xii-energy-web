import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getRelatedSolutions, type SolutionPillar } from "@/data/solutions";
import { getProjectsByPillar, type PillarFilterId } from "@/data/project";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CapabilityList } from "@/components/ui/capability-list";
import { ProjectCard } from "@/components/ui/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { CardRail } from "@/components/ui/card-rail";
import { PillarCard } from "@/components/ui/pillar-card";
import { Surface } from "@/components/ui/surface";

export function SolutionDetailView({ pillar }: { pillar: SolutionPillar }) {
  const relatedSolutions = getRelatedSolutions(pillar);
  const relatedProjects = getProjectsByPillar(
    pillar.slug as Exclude<PillarFilterId, "all">,
  );

  return (
    <>
      {/* Hero — Full-bleed image, flush-left Renaissance structure, 90svh */}
      <section
        data-surface="dark"
        className="relative min-h-[90svh] overflow-hidden bg-abyssal text-white"
      >
        {pillar.image && (
          <>
            <Image
              src={pillar.image.src}
              alt={pillar.image.alt ?? ""}
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
              style={{
                objectPosition: pillar.heroObjectPosition ?? "center",
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-r from-abyssal/95 via-abyssal/72 to-abyssal/24"
            />
          </>
        )}

        <div className="relative mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-center px-4 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-16 lg:pt-32">
          <div className="max-w-3xl text-left">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime">
              {pillar.index} &bull; {pillar.gradientDomain}
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {pillar.title}
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
              {pillar.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?topic=${pillar.slug}`}
                className="m-press-pill ui-pill gap-2 px-6 text-[15px] font-semibold text-carbon transition-transform duration-150 hover:-translate-y-0.5"
                style={{ background: "var(--gradient-lime-signal)" }}
              >
                <span>Enquire About {pillar.shortTitle}</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/solutions"
                className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
              >
                All Solutions
              </Link>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
        />
      </section>

      {/* Factual Overview & Core Capabilities */}
      <Surface
        treatment="light-ambient"
        aria-labelledby="solution-overview-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-5">
            <Eyebrow>CAPABILITY OVERVIEW</Eyebrow>
            <h2
              id="solution-overview-heading"
              className="mt-4 max-w-[16ch] type-h2 text-abyssal"
            >
              Scope and <span className="text-xii-green">technical focus</span>
            </h2>
            <div className="relative mt-6 pl-6">
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-gradient-to-b from-growth-lime via-xii-green to-eng-green"
              />
              <p className="text-[16px] leading-[1.7] text-industrial-grey">
                {pillar.overview}
              </p>
            </div>
          </div>

          <div className="ui-card-light rounded-2xl border border-light-steel/70 p-7 sm:p-8 lg:col-span-7">
            <h3 className="mb-5 font-heading text-xl font-bold text-abyssal">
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
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          {/* Centered Chapter Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              EXECUTION STRUCTURE
            </p>
            <h2
              id="solution-breakdown-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              {pillar.shortTitle}{" "}
              <span className="text-xii-green">disciplines and delivery</span>
            </h2>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-5 lg:gap-6 ${
              pillar.sections.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
            }`}
          >
            {pillar.sections.map((section, idx) => (
              <article
                key={section.title}
                className="group ui-card-light m-press-card flex flex-col justify-between rounded-2xl border border-light-steel/70 p-6 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-xii-green">
                      AREA / {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-6 bg-light-steel/80 transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-10 group-hover:bg-xii-green"
                    />
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-abyssal">
                    {section.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-industrial-grey">
                    {section.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-light-steel pt-5 text-[14.5px] text-carbon">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-xii-green"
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
        className="rounded-t-[30px] py-16 sm:py-20 lg:rounded-t-[56px] lg:py-24"
      >
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-8 lg:px-10">
          {relatedProjects.length > 0 && (
            <div>
              {/* Centered Chapter Header */}
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
                  PROFILE EXPERIENCE
                </p>
                <h2
                  id="solution-related-heading"
                  className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
                >
                  Related {pillar.shortTitle}{" "}
                  <span className="text-xii-green">capability record</span>
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {relatedProjects.map((record) => (
                  <ProjectCard key={record.slug} project={record} />
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-6 font-heading text-xl font-bold text-abyssal">
              Explore other solutions
            </h3>
            <CardRail label="Other solution pillars" tone="dark">
              {relatedSolutions.map((rel) => (
                <PillarCard key={rel.slug} pillar={rel} />
              ))}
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
