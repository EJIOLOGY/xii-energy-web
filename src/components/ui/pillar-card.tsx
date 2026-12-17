import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SolutionPillar } from "@/data/solutions";
import { VisualFrame } from "@/components/ui/visual-frame";
import { BlueprintVisual, inferBlueprintVariant } from "@/components/ui/blueprint-visual";

export function PillarCard({
  pillar,
  featured = false,
}: {
  pillar: SolutionPillar;
  featured?: boolean;
}) {
  return (
    <article
      className={`group flex flex-col surface-card-authority surface-transition surface-interactive rounded-xs overflow-hidden ${
        featured ? "lg:min-h-[390px]" : "min-h-[350px]"
      }`}
    >
      <div className="relative h-48 sm:h-52 w-full overflow-hidden border-b border-metallic/15">
        {pillar.image ? (
          <VisualFrame
            image={pillar.image}
            fallbackGradient={pillar.fallbackGradient}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="w-full h-full"
            imgClassName="transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.035]"
          />
        ) : (
          <BlueprintVisual
            domain={pillar.gradientDomain}
            numeral={pillar.index}
            variant={inferBlueprintVariant(pillar.slug)}
            className="h-full w-full"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-abyssal/80 via-abyssal/20 to-transparent"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-growth-lime text-carbon font-mono text-[11px] font-bold tracking-[0.08em]">
            {pillar.index}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-abyssal/85 border border-white/15 font-mono text-[10px] uppercase tracking-[0.12em] text-light-steel">
            {pillar.gradientDomain}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-heading text-[clamp(1.15rem,1.5vw,1.35rem)] font-bold leading-[1.2] tracking-[-0.02em] text-white transition-colors group-hover:text-growth-lime">
            <Link href={pillar.href} className="focus:outline-none">
              {pillar.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-[34ch] text-[14.5px] leading-[1.65] text-metallic">
            {pillar.summary}
          </p>
        </div>

        <div className="mt-7 border-t border-metallic/15 pt-4">
          <Link
            href={pillar.href}
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-growth-lime hover:text-white transition-colors py-1"
          >
            <span>View {pillar.shortTitle}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
