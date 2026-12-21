import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Surface } from "@/components/ui/surface";

export default function NotFound() {
  return (
    <Surface
      treatment="light-ambient"
      aria-labelledby="not-found-heading"
      className="min-h-screen pt-[146px] pb-[var(--space-section)] sm:pt-44 lg:pb-[var(--space-section-desktop)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <Eyebrow withRule>ERROR 404 • RESOURCE NOT FOUND</Eyebrow>
          <h1
            id="not-found-heading"
            className="mt-4 type-h2 text-abyssal"
          >
            The page you requested could not be found.
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-industrial-grey">
            The URL may have changed or been mistyped. Return to the XII Energy
            homepage, contact our team, or select a capability pillar below.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="m-press-pill ui-pill gap-2 bg-xii-green px-6 text-[15px] font-semibold text-white transition-colors hover:bg-eng-green"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="ui-pill gap-2 border border-carbon/25 bg-white px-6 text-[15px] font-semibold text-carbon transition-colors hover:border-xii-green hover:text-xii-green"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-light-steel">
          <h2 className="font-heading font-bold text-lg text-abyssal mb-6">
            Explore Solution Pillars
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLUTION_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={pillar.href}
                className="group ui-card-light m-press-card flex min-h-28 flex-col justify-between p-6"
              >
                <span className="font-mono text-xs font-semibold text-xii-green">
                  {pillar.index}
                </span>
                <span className="mt-2 font-heading font-bold text-[15px] text-carbon group-hover:text-xii-green transition-colors">
                  {pillar.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}
