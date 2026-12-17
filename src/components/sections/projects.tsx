import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedProjects } from "@/data/project";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectCard } from "@/components/ui/project-card";
import { CardRail } from "@/components/ui/card-rail";
import { Surface } from "@/components/ui/surface";

export function FeaturedProjects() {
  const featured = getPublishedProjects();

  return (
    <Surface
      treatment="technical-precision"
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="py-20 sm:py-24 lg:py-28 border-t border-light-steel/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="CAPABILITIES & EXPERIENCE PROFILE"
            title="Operational scopes across energy supply, power, and EPC."
            description="Capability records below summarize services documented in XII Energy's company profile. Verified client case studies are published only with approved project records."
            headingId="featured-projects-heading"
          />

          <Link
            href="/projects"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xs bg-abyssal px-5 py-3.5 text-[14.5px] font-semibold text-white shadow-[var(--shadow-ambient)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-xii-green hover:shadow-[var(--shadow-floating)] lg:self-end motion-reduce:transition-none"
          >
            <span>Explore Portfolio &amp; Experience</span>
            <ArrowUpRight
              className="w-4 h-4 stroke-[2.25] text-growth-lime group-hover:text-white transition-colors"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12">
          <CardRail label="Featured project capability records">
            {featured.map((record) => <ProjectCard key={record.slug} project={record} />)}
          </CardRail>
        </div>
      </div>
    </Surface>
  );
}
