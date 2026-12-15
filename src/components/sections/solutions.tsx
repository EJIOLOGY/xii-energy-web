import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { SectionHeader } from "@/components/ui/section-header";
import { PillarCard } from "@/components/ui/pillar-card";

export function Solutions() {
  const topRow = SOLUTION_PILLARS.slice(0, 3);
  const bottomRow = SOLUTION_PILLARS.slice(3, 7);

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="w-full text-white py-20 sm:py-24 lg:py-28 border-t border-white/10"
      style={{ background: "var(--gradient-steel)" }}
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
            className="group self-start lg:self-end inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xs border border-growth-lime/60 hover:bg-growth-lime text-growth-lime hover:text-carbon font-semibold text-[14.5px] transition-colors shrink-0 min-h-12"
          >
            <span>View All Solutions</span>
            <ArrowRight
              className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 3 + 4 Architectural Service Matrix */}
        <div className="mt-12 space-y-5">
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
    </section>
  );
}
