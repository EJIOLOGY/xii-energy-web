import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

const EXECUTION_PILLARS = [
  {
    code: "01",
    title: "Project Planning & Construction Liaison",
    description:
      "Acting as an independent EPC contractor and construction liaison representative for clients in the oil, gas, and power sectors to keep work coordinated across disciplines.",
  },
  {
    code: "02",
    title: "International & Inland Value Chains",
    description:
      "Engaging sourcing and consulting agencies across inland and international markets to identify viable, economical equipment and material supply sources.",
  },
  {
    code: "03",
    title: "Documentation & Traceability Packages",
    description:
      "Delivering fabrication and manufacturing contracts with material traceability, inspection reports, and associated client-required certification.",
  },
  {
    code: "04",
    title: "NIPCO PLC Strategic Partnership",
    description:
      "Maintaining a strategic supply partnership with NIPCO PLC for mono- to multi-grade lubricants supporting diesel generator reliability on short notice.",
  },
];

export function OperationalExcellence() {
  return (
    <section
      id="operational-excellence"
      aria-labelledby="opex-heading"
      className="relative w-full text-white overflow-hidden border-t border-white/10"
      style={{ background: "var(--gradient-offshore)" }}
    >
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-linear-to-r from-xii-green via-energy-green to-growth-lime"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark" withRule>
              OPERATIONAL DISCIPLINE
            </Eyebrow>

            <h2
              id="opex-heading"
              className="mt-4 font-heading font-extrabold text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.1] tracking-[-0.025em] text-white"
            >
              Disciplined planning, sourcing, and contract documentation.
            </h2>

            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-light-steel/90">
              XII Energy structures execution around minimizing project
              realization lead time, coordinating across technical disciplines,
              and backing delivery with clear material and inspection records.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/solutions/epc-services"
                className="group inline-flex items-center gap-2 text-[15px] font-semibold text-growth-lime hover:text-white transition-colors py-2 min-h-11"
              >
                <span>Explore EPC Methodology</span>
                <ArrowRight
                  className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/who-we-are#partnerships"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-light-steel hover:text-growth-lime transition-colors py-2 min-h-11"
              >
                <span>View Strategic Partnerships</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/15 border border-white/15 rounded-xs overflow-hidden">
            {EXECUTION_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="bg-abyssal/90 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-growth-lime">
                    EXECUTION / {pillar.code}
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-[18px] leading-[1.3] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-metallic">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-8 bg-energy-green" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
