import Image from "next/image";
import Link from "next/link";
import {
  ShieldAlert,
  Leaf,
  ClipboardCheck,
  Users,
  ArrowRight,
} from "lucide-react";

const SUSTAINABILITY_PILLARS = [
  {
    code: "01",
    title: "Workplace Health & Safety",
    description:
      "Committed to maintaining a safe, healthy workplace by eliminating hazards and providing training and PPE.",
    icon: ShieldAlert,
  },
  {
    code: "02",
    title: "Environmental Responsibility",
    description:
      "Dedicated to minimizing environmental impact on host communities across field regions in alignment with environmental laws.",
    icon: Leaf,
  },
  {
    code: "03",
    title: "QHSE Management System",
    description:
      "Maintaining structured standards, operating practices, safety audits, and continuous supervision.",
    icon: ClipboardCheck,
  },
  {
    code: "04",
    title: "CSR & Cultural Integration",
    description:
      "Guided by ethical investment, local community partnerships, human rights, and social development.",
    icon: Users,
  },
];

export function Sustainability() {
  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="relative overflow-hidden p-3 sm:p-4"
    >
      {/* Blurred Photographic Surround */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-deep-ocean"
      >
        <Image
          src="/images/sustainability-hero.jpeg"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="scale-110 object-cover object-center opacity-95 blur-2xl"
        />
        <div className="absolute inset-0 bg-abyssal/15" />
      </div>

      <div className="relative z-10 mx-auto w-full">
        <div className="relative flex min-h-[780px] flex-col justify-between overflow-hidden rounded-[24px] bg-abyssal shadow-[0_28px_72px_-28px_rgba(9,19,14,0.55)] sm:min-h-[calc(100svh-2rem)] lg:h-[calc(100svh-2rem)]">
          <Image
            src="/images/sustainability-hero.jpeg"
            alt="Lush green vegetation surrounding solar and energy infrastructure"
            fill
            priority={false}
            sizes="100vw"
            quality={90}
            className="object-cover object-center"
          />

          {/* Directional Abyssal Scrim (Eased) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(9,19,14,0.72)_0%,rgba(9,19,14,0.48)_34%,rgba(9,19,14,0.10)_65%,rgba(9,19,14,0.04)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(9,19,14,0.15)_0%,rgba(9,19,14,0.05)_45%,rgba(9,19,14,0.52)_100%)]"
          />

          {/* Foreground Content */}
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-10 px-5 pt-10 pb-6 sm:p-10 lg:flex-row lg:items-end lg:gap-7 lg:px-10 lg:py-11 xl:gap-8 xl:px-12 xl:py-12">
            {/* Editorial Stack */}
            <div className="max-w-[520px] shrink-0 lg:max-w-[390px] xl:max-w-[420px] lg:self-center">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 bg-growth-lime/90 lg:w-6"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime lg:text-[11px] lg:tracking-[0.16em]">
                  QHSE &amp; SUSTAINABILITY
                </span>
              </div>

              <h2
                id="sustainability-heading"
                className="mt-5 font-heading text-[clamp(2.2rem,5.2vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.032em] text-white lg:mt-4 lg:text-[2.25rem] xl:text-[2.45rem] lg:font-bold lg:leading-[1.12] lg:tracking-[-0.025em]"
              >
                Protecting people,
                <br />
                host communities,
                <br />
                <span className="text-energy-green">
                  and operational integrity.
                </span>
              </h2>

              {/* Slanted Paragraph Only */}
              <div className="mt-5 max-w-[42ch] lg:mt-4 lg:max-w-none">
                <span
                  aria-hidden="true"
                  className="hidden h-[120px] w-[140px] float-right lg:block"
                  style={{
                    shapeOutside: "polygon(100% 0%, 100% 100%, 0% 100%)",
                  }}
                />
                <p className="text-[15.5px] leading-[1.65] text-white/85 lg:text-[14.5px] lg:leading-[1.6]">
                  XII Energy&apos;s Quality, Health, Safety, and Environmental
                  approach centres on practical hazard prevention, workforce
                  consultation, environmental stewardship, and ethical corporate
                  social responsibility.
                </p>
              </div>

              <div className="clear-both mt-7 lg:mt-6">
                <Link
                  href="/sustainability"
                  className="group m-press-pill inline-flex min-h-12 w-full items-center justify-between gap-2.5 rounded-full bg-white px-7 py-3.5 text-[14.5px] font-semibold text-abyssal shadow-[0_12px_28px_-12px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-light-steel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-growth-lime sm:w-auto sm:justify-start lg:min-h-11 lg:px-6 lg:py-2.5 lg:text-[13.5px] lg:font-medium motion-reduce:transition-none"
                >
                  <span>View QHSE &amp; Sustainability Policy</span>
                  <ArrowRight
                    className="m-pill-arrow h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1 lg:h-3.5 lg:w-3.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* 4 Frosted-Glass QHSE Cards: 2x2 on Mobile/Tablet, 4-across on Desktop */}
            <div className="grid w-full grid-cols-2 gap-3 sm:gap-3.5 lg:flex-1 lg:grid-cols-4 lg:gap-3 xl:gap-3.5">
              {SUSTAINABILITY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.code}
                    className="group m-press-card flex min-h-[175px] flex-col rounded-xl border border-white/18 bg-[rgba(9,19,14,0.48)] p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-growth-lime/45 hover:bg-[rgba(9,19,14,0.62)] sm:min-h-[190px] sm:p-5 lg:min-h-[188px] lg:p-4 xl:p-5 motion-reduce:transition-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75">
                        QHSE / {item.code}
                      </span>
                      <Icon
                        className="h-4 w-4 shrink-0 text-white/80 transition-colors group-hover:text-growth-lime sm:h-[18px] sm:w-[18px]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3 font-heading text-[12px] font-bold uppercase leading-[1.3] tracking-[0.02em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[11.5px] leading-[1.52] text-white/78">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
