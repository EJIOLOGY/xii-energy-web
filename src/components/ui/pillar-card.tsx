import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SolutionPillar } from "@/data/solutions";
import { VisualFrame } from "@/components/ui/visual-frame";
import {
  BlueprintVisual,
  inferBlueprintVariant,
} from "@/components/ui/blueprint-visual";

export function PillarCard({
  pillar,
}: {
  pillar: SolutionPillar;
  featured?: boolean;
}) {
  return (
    <article className="group m-press-card flex h-full w-full flex-col surface-card-authority surface-transition surface-interactive rounded-[30px] md:rounded-xs overflow-hidden isolate">
      <div className="relative h-48 sm:h-52 w-full shrink-0 overflow-hidden border-b border-metallic/15">
        {pillar.image ? (
          <VisualFrame
            image={pillar.image}
            fallbackGradient={pillar.fallbackGradient}
            sizes="(max-width: 640px) 86vw, (max-width: 1024px) 62vw, 33vw"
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
          className="absolute inset-0 bg-linear-to-t from-abyssal/85 via-abyssal/25 to-transparent"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-forest/95 border border-xii-green/40 text-white font-mono text-[11px] font-bold tracking-[0.08em]">
            {pillar.index}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-abyssal/85 border border-white/15 font-mono text-[10px] uppercase tracking-[0.12em] text-light-steel">
            {pillar.gradientDomain}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-8 md:p-6 lg:p-7">
        <div>
          <h3 className="font-heading text-[34px] leading-[1.05] tracking-[-0.02em] md:text-[clamp(1.15rem,1.45vw,1.3rem)] font-bold md:leading-[1.25] md:tracking-[-0.02em] text-white transition-colors group-hover:text-light-steel">
            <Link href={pillar.href} className="focus:outline-none">
              {pillar.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 text-[18px] leading-[1.35] md:text-[14.5px] md:leading-[1.6] text-metallic">
            {pillar.summary}
          </p>
        </div>

        <div className="mt-7 border-t border-metallic/15 pt-4">
          <Link
            href={pillar.href}
            className="m-press-pill inline-flex min-h-11 items-center gap-2 text-[15px] md:text-[14px] font-semibold text-white/90 hover:text-white transition-colors py-1"
          >
            <span className="truncate">View {pillar.shortTitle}</span>
            <ArrowRight
              className="m-pill-arrow w-4 h-4 shrink-0 stroke-[2.25] text-growth-lime md:text-xii-green transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
