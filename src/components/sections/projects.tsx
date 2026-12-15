import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/project";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectCard } from "@/components/ui/project-card";

export function FeaturedProjects() {
  const featured = getFeaturedProjects(3);
  const primaryRecord = featured[0];
  const secondaryRecords = featured.slice(1, 3);

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="bg-light text-carbon py-20 sm:py-24 lg:py-28 border-t border-light-steel"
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
            className="group self-start lg:self-end inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xs bg-abyssal hover:bg-xii-green text-white text-[14.5px] font-semibold transition-colors shrink-0 min-h-12"
          >
            <span>Explore Portfolio &amp; Experience</span>
            <ArrowUpRight
              className="w-4 h-4 stroke-[2.25] text-growth-lime group-hover:text-white transition-colors"
              aria-hidden="true"
            />
          </Link>
        </div>

        {primaryRecord && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex">
              <div className="w-full flex [&>article]:w-full">
                <ProjectCard project={primaryRecord} highlighted />
              </div>
            </div>

            {secondaryRecords.length > 0 && (
              <div className="lg:col-span-5 flex flex-col gap-6">
                {secondaryRecords.map((record) => (
                  <ProjectCard key={record.slug} project={record} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
