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
      className="pt-[146px] pb-[72px] sm:pt-44 sm:pb-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <Eyebrow withRule>ERROR 404 • RESOURCE NOT FOUND</Eyebrow>
          <h1
            id="not-found-heading"
            className="mt-4 font-heading font-extrabold text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] tracking-[-0.025em] text-abyssal"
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xs bg-xii-green hover:bg-eng-green text-white font-semibold text-[15px] transition-colors min-h-12"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xs border border-carbon/25 hover:border-xii-green text-carbon hover:text-xii-green font-semibold text-[15px] bg-white transition-colors min-h-12"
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
                className="group surface-card-ambient surface-transition surface-interactive p-5 rounded-xs flex flex-col justify-between min-h-28"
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
