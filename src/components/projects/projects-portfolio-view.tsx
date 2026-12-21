"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { PROJECT_FILTERS } from "@/config/navigation";
import {
  getProjectsByPillar,
  type PillarFilterId,
} from "@/data/project";
import { ProjectCard } from "@/components/ui/project-card";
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
      className="py-[72px] sm:py-20 lg:py-24 border-b border-light-steel/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-steel">
          <div>
            <h2
              id="portfolio-filter-heading"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-abyssal"
            >
              Filter by Solution Pillar
            </h2>
            <p className="mt-2 text-[15px] text-industrial-grey max-w-2xl">
              Use these records during tender screening to review documented
              scopes by discipline. Named client case studies will be added only
              after formal approval for publication.
            </p>
          </div>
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
                className={`px-4 py-2.5 rounded-xs text-[13.5px] font-semibold transition-colors cursor-pointer border min-h-11 ${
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
          <div className="surface-card-ambient mt-10 p-10 rounded-xs text-center max-w-2xl mx-auto">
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
                className="px-5 py-2.5 rounded-xs bg-xii-green text-white text-sm font-semibold min-h-11 cursor-pointer"
              >
                Show All Capabilities
              </button>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xs border border-light-steel text-carbon text-sm font-semibold hover:border-xii-green min-h-11 inline-flex items-center"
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
