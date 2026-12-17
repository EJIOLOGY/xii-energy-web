import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Surface } from "@/components/ui/surface";
import { Reveal } from "@/components/ui/reveal";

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
    <Surface
      treatment="dark-authority"
      vignette
      hairline
      id="operational-excellence"
      aria-labelledby="opex-heading"
      className="w-full border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark" withRule>
              OPERATIONAL DISCIPLINE
            </Eyebrow>

            <h2
              id="opex-heading"
              className="mt-5 max-w-[31rem] font-heading text-[clamp(2rem,3.8vw,3.2rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white"
            >
              Disciplined planning, sourcing, and contract documentation.
            </h2>

            <p className="mt-6 max-w-[34rem] text-[15.5px] leading-[1.7] text-light-steel/90 sm:text-[16.5px]">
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

          <div className="relative space-y-4 pl-8 sm:pl-10 lg:col-span-7">
            <Reveal className="opex-rail absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-growth-lime/45">
              <span aria-hidden="true" />
            </Reveal>
            {EXECUTION_PILLARS.map((pillar, index) => (
              <article
                key={pillar.code}
                className="surface-card-authority surface-transition surface-interactive relative flex min-h-[13.5rem] flex-col justify-between rounded-xs p-6 sm:p-8"
              >
                <span className="absolute -left-[2.55rem] sm:-left-[3.05rem] top-7 flex h-6 w-6 items-center justify-center rounded-xs border border-growth-lime/60 bg-abyssal font-mono text-[10px] text-growth-lime">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-growth-lime">
                    EXECUTION / {pillar.code}
                  </span>
                  <h3 className="mt-4 max-w-[38rem] font-heading text-[clamp(1.15rem,1.8vw,1.35rem)] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-[43rem] text-[14.5px] leading-[1.65] text-metallic">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-8 bg-energy-green" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}
