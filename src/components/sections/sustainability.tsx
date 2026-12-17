import Link from "next/link";
import { ShieldAlert, Leaf, ClipboardCheck, Users, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Surface } from "@/components/ui/surface";

const SUSTAINABILITY_PILLARS = [
  {
    code: "01",
    title: "Workplace Health & Safety Commitment",
    description:
      "Committed to maintaining a safe, healthy workplace for employees, contractors, clients, and visitors by eliminating or minimising hazards and providing supervision, training, and PPE.",
    icon: ShieldAlert,
  },
  {
    code: "02",
    title: "Environmental Responsibility",
    description:
      "Dedicated to ensuring minimal crude oil environmental impact on host communities across oil and gas field regions while improving services in alignment with Nigerian environmental laws.",
    icon: Leaf,
  },
  {
    code: "03",
    title: "QHSE Management System",
    description:
      "Maintaining structured standards, operating practices, safety training programmes, and continuous performance improvement reviewed across operational partnerships.",
    icon: ClipboardCheck,
  },
  {
    code: "04",
    title: "CSR, Human Rights & Cultural Integration",
    description:
      "Guided by five CSR focuses: Assured Performance, Inter-connected Management, Viable Growth, Human Rights, and Cultural Integration across every community we serve.",
    icon: Users,
  },
];

export function Sustainability() {
  return (
    <Surface
      treatment="light-ambient"
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="border-t border-light-steel/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow withRule>QHSE &amp; SUSTAINABILITY</Eyebrow>

            <h2
              id="sustainability-heading"
              className="mt-5 max-w-[34rem] font-heading text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.07] tracking-[-0.035em] text-abyssal"
            >
              Protecting people, host communities, and operational integrity.
            </h2>

            <p className="mt-5 max-w-[34rem] text-[16px] leading-[1.7] text-industrial-grey">
              XII Energy&apos;s Quality, Health, Safety, and Environmental approach
              centres on practical hazard prevention, workforce consultation,
              environmental stewardship, and ethical corporate social
              responsibility.
            </p>

            <div className="mt-7">
              <Link
                href="/sustainability"
                className="inline-flex min-h-12 items-center gap-2 rounded-xs bg-xii-green px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[var(--shadow-ambient)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-eng-green hover:shadow-[var(--shadow-floating)] active:translate-y-0 motion-reduce:transition-none"
              >
                <span>View QHSE &amp; Sustainability Policy</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div
              className="surface-card-authority mt-10 max-w-[34rem] rounded-xs border border-white/15 bg-abyssal/95 p-6 text-white shadow-[var(--shadow-ambient)] sm:p-7"
            >
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-growth-lime uppercase">
                ENVIRONMENTAL &amp; SOCIAL CHARTER
              </p>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-light-steel">
                Viable Growth grounded in the Environmental Laws of the Federal
                Republic of Nigeria and the United Nations Environment Programme
                Charter on the Environment.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px border border-light-steel/80 bg-light-steel/80 sm:grid-cols-2 rounded-xs overflow-hidden shadow-[var(--shadow-ambient)]">
              {SUSTAINABILITY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.code}
                    className="surface-card-ambient flex min-h-[19rem] flex-col justify-between p-7 transition-[background-color,box-shadow] duration-200 hover:bg-white/90 hover:shadow-[var(--shadow-ambient)] sm:p-8 motion-reduce:transition-none"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold tracking-[0.14em] text-industrial-grey">
                          QHSE / {item.code}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xs border border-light-steel bg-white/80 text-xii-green shadow-[inset_0_1px_0_rgb(255_255_255_/_0.8)]">
                          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-7 max-w-[17rem] font-heading text-[clamp(1.1rem,1.5vw,1.3rem)] font-bold leading-[1.25] tracking-[-0.02em] text-carbon">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-[32ch] text-[14.5px] leading-[1.65] text-industrial-grey">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8 h-0.5 w-10 bg-xii-green" />
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}
