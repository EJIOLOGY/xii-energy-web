"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { PROJECT_FILTERS } from "@/config/navigation";
import {
  getProjectsByPillar,
  type PillarFilterId,
} from "@/data/project";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Surface } from "@/components/ui/surface";

const VALID_FILTERS = new Set<string>(PROJECT_FILTERS.map((f) => f.id));

export function ProjectsPortfolioView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawPillar = searchParams.get("pillar") ?? "all";
  const activeFilter: PillarFilterId = VALID_FILTERS.has(rawPillar)
    ? (rawPillar as PillarFilterId)
    : "all";

  const records = getProjectsByPillar(activeFilter);

  const handleFilterChange = (filterId: PillarFilterId) => {
    const nextUrl =
      filterId === "all" ? "/projects" : `/projects?pillar=${filterId}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <Surface
      treatment="technical-precision"
      aria-labelledby="portfolio-filter-heading"
      className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 border-b border-light-steel pb-7 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="CAPABILITY EXPERIENCE" title="Capability records by solution pillar" accent="solution pillar" headingId="portfolio-filter-heading" description="Use these records during tender screening to review documented scopes by discipline. Named client case studies will be added only after formal approval for publication." />
          <p
            aria-live="polite"
            className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-xii-green shrink-0"
          >
            Showing {records.length} {records.length === 1 ? "record" : "records"}
          </p>
        </div>

        {/* Seven-Pillar Filter Bar */}
        <div
          role="group"
          aria-label="Filter portfolio records by solution pillar"
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          {PROJECT_FILTERS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterChange(tab.id)}
                className={`ui-pill cursor-pointer border px-4 text-[13.5px] font-semibold transition-colors ${
                  active
                    ? "bg-xii-green text-white border-xii-green"
                    : "surface-glass-light text-carbon border-light-steel hover:border-xii-green hover:text-xii-green"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Records Grid or Honest Empty State */}
        {records.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {records.map((record) => (
              <ProjectCard key={record.slug} project={record} />
            ))}
          </div>
        ) : (
          <div className="ui-card-light mx-auto mt-10 max-w-2xl p-10 text-center">
            <h3 className="font-heading font-bold text-xl text-abyssal">
              No published case studies in this filter yet
            </h3>
            <p className="mt-2.5 text-[15px] text-industrial-grey">
              Verified client case studies for this category are pending approval.
              You can reset the filter or contact us directly for capability
              statements.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="ui-pill cursor-pointer bg-xii-green px-5 text-sm font-semibold text-white"
              >
                Show All Capabilities
              </button>
              <Link
                href="/contact"
                className="ui-pill border border-light-steel px-5 text-sm font-semibold text-carbon hover:border-xii-green"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        )}
      </div>
    </Surface>
  );
}
