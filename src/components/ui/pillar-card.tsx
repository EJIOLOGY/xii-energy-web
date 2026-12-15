import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SolutionPillar } from "@/data/solutions";
import { VisualFrame } from "@/components/ui/visual-frame";

export function PillarCard({
  pillar,
  featured = false,
}: {
  pillar: SolutionPillar;
  featured?: boolean;
}) {
  return (
    <article
      className={`group flex flex-col bg-carbon-elevated/80 border border-metallic/20 hover:border-growth-lime/70 rounded-xs overflow-hidden transition-all duration-200 hover:-translate-y-0.5 ${
        featured ? "lg:min-h-[380px]" : "min-h-[340px]"
      }`}
    >
      <div className="relative h-44 sm:h-48 w-full overflow-hidden border-b border-metallic/15">
        <VisualFrame
          image={pillar.image}
          fallbackGradient={pillar.fallbackGradient}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full h-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-abyssal/80 via-abyssal/20 to-transparent"
        />
        <div className="absolute top-3.5 left-4 flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-growth-lime text-carbon font-mono text-[11px] font-bold tracking-[0.08em]">
            {pillar.index}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-abyssal/85 border border-white/15 font-mono text-[10px] uppercase tracking-[0.12em] text-light-steel">
            {pillar.gradientDomain}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-heading font-bold text-[19px] leading-[1.25] text-white group-hover:text-growth-lime transition-colors">
            <Link href={pillar.href} className="focus:outline-none">
              {pillar.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-metallic">
            {pillar.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-metallic/15">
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
