import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectRecord } from "@/data/project";
import { VisualFrame } from "@/components/ui/visual-frame";
import { BlueprintVisual, inferBlueprintVariant } from "@/components/ui/blueprint-visual";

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
      className={`group m-press-card flex flex-col rounded-[30px] md:rounded-xs overflow-hidden isolate surface-transition surface-interactive ${
        highlighted
          ? "surface-card-authority text-white"
          : "surface-card-precision text-carbon"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          highlighted ? "h-60 sm:h-64" : "h-48 sm:h-52"
        }`}
      >
        {project.image ? (
          <VisualFrame
            image={project.image}
            fallbackGradient={project.fallbackGradient}
            sizes={highlighted ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 40vw"}
            className="w-full h-full"
            imgClassName="transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.035]"
          />
        ) : (
          <BlueprintVisual
            domain="Precision Engineering"
            variant={inferBlueprintVariant(project.pillarSlug)}
            className="h-full w-full"
          />
        )}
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

      <div className="flex flex-1 flex-col justify-between p-8 md:p-6 lg:p-7">
        <div>
          <p
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.13em] ${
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
            className={`mt-2.5 font-heading text-[34px] leading-[1.05] tracking-[-0.02em] md:text-[clamp(1.15rem,1.7vw,1.4rem)] font-bold md:leading-[1.2] md:tracking-[-0.02em] transition-colors ${
              highlighted
                ? "text-white group-hover:text-growth-lime"
                : "text-carbon group-hover:text-xii-green"
            }`}
          >
            <Link href={href}>{project.title}</Link>
          </h3>

          <p
            className={`mt-3 max-w-[35ch] text-[18px] leading-[1.35] md:text-[14.5px] md:leading-[1.65] ${
              highlighted ? "text-light-steel/90" : "text-industrial-grey"
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div
          className={`mt-7 flex items-center justify-between gap-3 border-t pt-4 ${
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
            className={`m-press-pill shrink-0 inline-flex min-h-11 items-center gap-1.5 text-[15px] md:text-[14px] font-semibold py-1 transition-colors ${
              highlighted
                ? "text-growth-lime hover:text-white"
                : "text-xii-green hover:text-carbon"
            }`}
          >
            <span>View Scope</span>
            <ArrowRight className="m-pill-arrow w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
