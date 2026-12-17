import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SITE_CONFIG } from "@/data/site-config";
import { Surface } from "@/components/ui/surface";

const PROFILE_HIGHLIGHTS = [
  {
    label: "Incorporated",
    value: `Nigeria — ${SITE_CONFIG.incorporationDate.value}`,
  },
  {
    label: "Downstream Supply",
    value:
      "Commercial haulage & storage across the south-west geo-political zone",
  },
  {
    label: "Service Scope",
    value:
      "Seven engineering, energy supply, inspection, and fabrication divisions",
  },
];

export function Intro() {
  return (
    <Surface
      treatment="light-ambient"
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="border-b border-light-steel/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Eyebrow withRule>WHO WE ARE &bull; CORPORATE OVERVIEW</Eyebrow>

            <h2
              id="who-we-are-heading"
              className="mt-5 max-w-[44rem] font-heading text-[clamp(2rem,3.5vw,3.15rem)] font-extrabold leading-[1.07] tracking-[-0.035em] text-abyssal"
            >
              Advancing Nigerian oil, gas, and power delivery through strategic
              alliances and technical capability.
            </h2>

            <p className="mt-6 max-w-[39rem] text-[16px] leading-[1.7] text-industrial-grey sm:text-[17px]">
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

          <div className="lg:col-span-5 self-stretch overflow-hidden rounded-xs divide-y divide-light-steel/80 surface-card-ambient shadow-[var(--shadow-floating)]">
            {PROFILE_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-xii-green">
                  {item.label}
                </p>
                <p className="mt-2 font-heading text-[16px] font-bold leading-[1.45] tracking-[-0.015em] text-abyssal">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}
