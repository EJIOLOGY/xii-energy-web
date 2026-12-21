import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getPublishedProjects } from "@/data/project";

type ProjectRecord = ReturnType<typeof getPublishedProjects>[number];

/** Tighter portrait ratios that start staggered and reconcile by the bottom row */
const DESKTOP_ASPECTS = {
  left: ["lg:aspect-[4/5]", "lg:aspect-[4/5]", "lg:aspect-[1/1.08]"],
  right: ["lg:aspect-[1/1.02]", "lg:aspect-[1/1.0]", "lg:aspect-[4/5]"],
} as const;

function ScopeCard({
  project,
  desktopAspect,
}: {
  project: ProjectRecord;
  desktopAspect: string;
}) {
  return (
    <article className="group m-press-card w-full">
      <Link
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-none"
      >
        <div
          className={`relative w-full aspect-[1/1.05] ${desktopAspect} overflow-hidden isolate rounded-[30px] lg:rounded-[28px] bg-carbon`}
          style={
            !project.image
              ? { background: project.fallbackGradient }
              : undefined
          }
        >
          {project.image && (
            <Image
              src={project.image.src}
              alt={project.image.alt || project.title}
              fill
              quality={90}
              sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 50vw, 800px"
              className="object-cover object-center transition-transform duration-700 ease-[var(--ease-hydraulic)] group-hover:scale-[1.035]"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-abyssal/0 transition-colors duration-500 group-hover:bg-abyssal/15"
          />
        </div>

        <div className="mt-4 lg:mt-5 flex items-start justify-between gap-4">
          <p className="text-[18px] lg:text-[19px] leading-[1.35] font-normal tracking-[-0.01em] text-white/95 transition-colors group-hover:text-white max-w-[38ch]">
            {project.caption}
          </p>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-5 w-5 shrink-0 text-growth-lime opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </div>
      </Link>
    </article>
  );
}

export function FeaturedProjects() {
  const featured = getPublishedProjects().slice(0, 6);
  const leftColumn = featured.filter((_, i) => i % 2 === 0);
  const rightColumn = featured.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="relative text-white overflow-hidden"
    >
      {/* Quiet masked 48px coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 surface-atmospheric-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black_20%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-[72px] sm:py-20 lg:pt-28 lg:pb-32">
        {/* Header */}
        <div className="mb-10 sm:mb-14 lg:mb-16">
          <h2
            id="featured-projects-heading"
            className="font-heading font-semibold text-[42px] sm:text-5xl lg:text-[64px] leading-[1.05] tracking-[-0.03em] text-white"
          >
            Selected scopes
          </h2>

          <p className="mt-4 lg:mt-5 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.08em] text-light-steel/65 max-w-[60ch]">
            Key energy, power, and industrial engagements delivered by XII
            Energy and Resources Limited. Verified engagements are published
            only with approved project records.
          </p>
        </div>

        {/* Mobile: single-column natural order */}
        <div className="flex flex-col gap-12 lg:hidden">
          {featured.map((record) => (
            <ScopeCard
              key={record.slug}
              project={record}
              desktopAspect="lg:aspect-[1/1.05]"
            />
          ))}
        </div>

        {/* Desktop: narrower Cuberto-proportioned reconciling stagger */}
        <div className="hidden lg:flex items-start gap-16 xl:gap-20">
          <div className="flex-1 flex flex-col gap-20 xl:gap-24">
            {leftColumn.map((record, i) => (
              <ScopeCard
                key={record.slug}
                project={record}
                desktopAspect={DESKTOP_ASPECTS.left[i] ?? "lg:aspect-[4/5]"}
              />
            ))}
          </div>

          <div className="flex-1 flex flex-col gap-20 xl:gap-24 mt-[140px]">
            {rightColumn.map((record, i) => (
              <ScopeCard
                key={record.slug}
                project={record}
                desktopAspect={DESKTOP_ASPECTS.right[i] ?? "lg:aspect-[1/1.02]"}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 sm:mt-20 lg:mt-24 flex justify-start lg:justify-center">
          <Link
            href="/projects"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-[14.5px] font-medium text-white transition-all duration-300 hover:border-growth-lime/70 hover:bg-growth-lime hover:text-abyssal motion-reduce:transition-none"
          >
            <span>Explore Portfolio &amp; Experience</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 stroke-[2.25] text-growth-lime transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-abyssal"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
