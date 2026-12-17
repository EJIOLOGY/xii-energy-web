import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { SectionHeader } from "@/components/ui/section-header";
import { PillarCard } from "@/components/ui/pillar-card";
import { Surface } from "@/components/ui/surface";

export function Solutions() {
  const topRow = SOLUTION_PILLARS.slice(0, 3);
  const bottomRow = SOLUTION_PILLARS.slice(3, 7);

  return (
    <Surface
      treatment="dark-authority"
      vignette
      hairline
      id="solutions"
      aria-labelledby="solutions-heading"
      className="w-full py-20 sm:py-24 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="SOLUTIONS OVERVIEW • SEVEN PILLARS"
            title="Integrated engineering, supply, and integrity solutions."
            description="Every capability below links directly to its dedicated discipline page across power, downstream petroleum supply, EPC, offshore engineering, logistics, inspection, and fabrication."
            headingId="solutions-heading"
            tone="dark"
          />

          <Link
            href="/solutions"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xs border border-growth-lime/60 px-6 py-3.5 text-[14.5px] font-semibold text-growth-lime transition-[background-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-growth-lime hover:text-carbon hover:shadow-[0_12px_24px_rgb(0_0_0_/_0.18)] lg:self-end motion-reduce:transition-none"
          >
            <span>View All Solutions</span>
            <ArrowRight
              className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 3 + 4 Architectural Service Matrix */}
        <div className="mt-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {topRow.map((pillar) => (
              <PillarCard key={pillar.slug} pillar={pillar} featured />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bottomRow.map((pillar) => (
              <PillarCard key={pillar.slug} pillar={pillar} />
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}
