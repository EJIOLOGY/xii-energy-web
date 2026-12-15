import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SITE_CONFIG } from "@/data/site-config";

const PROFILE_HIGHLIGHTS = [
  {
    label: "Incorporated",
    value: `Nigeria — ${SITE_CONFIG.incorporationDate.value}`,
  },
  {
    label: "Downstream Supply",
    value: "Commercial haulage & storage across the south-west geo-political zone",
  },
  {
    label: "Service Scope",
    value: "Seven engineering, energy supply, inspection, and fabrication divisions",
  },
];

export function Intro() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="bg-white text-carbon py-20 sm:py-24 lg:py-28 border-b border-light-steel"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Eyebrow withRule>WHO WE ARE &bull; CORPORATE OVERVIEW</Eyebrow>

            <h2
              id="who-we-are-heading"
              className="mt-4 font-heading font-extrabold text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.16] tracking-[-0.025em] text-abyssal"
            >
              Advancing Nigerian oil, gas, and power delivery through strategic
              alliances and technical capability.
            </h2>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-industrial-grey max-w-2xl">
              Incorporated in Nigeria in October 2019, XII Energy and Resources
              Limited brings together downstream petroleum products supply,
              power generation and distribution, EPC contracting, offshore
              engineering disciplines, haulage and logistics, inspection
              services, and industrial fabrication.
            </p>

            <div className="mt-8">
              <Link
                href="/who-we-are"
                className="group inline-flex items-center gap-2 text-[15.5px] font-semibold text-xii-green hover:text-eng-green transition-colors py-2 min-h-11"
              >
                <span>Explore Who We Are</span>
                <ArrowRight
                  className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light border border-light-steel rounded-xs divide-y divide-light-steel">
            {PROFILE_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                  {item.label}
                </p>
                <p className="mt-1.5 font-heading font-bold text-[15.5px] leading-[1.45] text-abyssal">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
