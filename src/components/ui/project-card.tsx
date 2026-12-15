import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectRecord } from "@/data/project";
import { VisualFrame } from "@/components/ui/visual-frame";

export function ProjectCard({
  project,
  highlighted = false,
}: {
  project: ProjectRecord;
  highlighted?: boolean;
}) {
  const isVerifiedCaseStudy =
    project.recordType === "case-study" && project.evidence.verified;
  const href = `/projects/${project.slug}`;

  return (
    <article
      className={`group flex flex-col rounded-xs overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 ${
        highlighted
          ? "bg-abyssal text-white border-metallic/20 shadow-[0_14px_38px_rgba(17,32,25,0.12)]"
          : "bg-white text-carbon border-light-steel hover:border-xii-green"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          highlighted ? "h-56 sm:h-64" : "h-44 sm:h-48"
        }`}
      >
        <VisualFrame
          image={project.image}
          fallbackGradient={project.fallbackGradient}
          sizes={
            highlighted
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 1024px) 100vw, 40vw"
          }
          className="w-full h-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-abyssal/80 via-abyssal/25 to-transparent"
        />
        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-xs bg-xii-green text-white font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
            {project.pillarLabel}
          </span>
          <span className="px-2.5 py-1 rounded-xs bg-abyssal/90 border border-white/15 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-growth-lime">
            {isVerifiedCaseStudy ? "Case Study" : "Capability Overview"}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.1em] ${
              highlighted ? "text-growth-lime" : "text-industrial-grey"
            }`}
          >
            {isVerifiedCaseStudy
              ? [project.client, project.location, project.dateRange]
                  .filter(Boolean)
                  .join(" • ")
              : "Drawn from company profile — not a named project"}
          </p>

          <h3
            className={`mt-2 font-heading font-bold text-[19px] sm:text-[21px] leading-[1.25] transition-colors ${
              highlighted
                ? "text-white group-hover:text-growth-lime"
                : "text-carbon group-hover:text-xii-green"
            }`}
          >
            <Link href={href}>{project.title}</Link>
          </h3>

          <p
            className={`mt-2.5 text-[14.5px] leading-[1.6] ${
              highlighted ? "text-light-steel/90" : "text-industrial-grey"
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div
          className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 ${
            highlighted ? "border-white/15" : "border-light-steel"
          }`}
        >
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.08em] ${
              highlighted ? "text-metallic" : "text-industrial-grey"
            }`}
          >
            {project.sector ?? project.pillarLabel}
          </span>

          <Link
            href={href}
            className={`shrink-0 inline-flex items-center gap-1.5 text-[14px] font-semibold py-1 transition-colors ${
              highlighted
                ? "text-growth-lime hover:text-white"
                : "text-xii-green hover:text-carbon"
            }`}
          >
            <span>View Scope</span>
            <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
