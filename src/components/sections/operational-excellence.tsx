import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const SAFETY_PILLARS = ["THINK SAFE", "WORK SAFE", "HOME SAFE"];

const COMMITMENT_CARDS = [
  {
    value: "0",
    label: "HARM.\nALWAYS.",
  },
  {
    value: "1",
    label: "SHARED\nRESPONSIBILITY",
  },
  {
    value: "100%",
    label: "QA/QC &\nTRACEABILITY",
  },
];

export function OperationalExcellence() {
  return (
    <section
      id="operational-excellence"
      aria-labelledby="opex-heading"
      className="relative w-full bg-[#14221C] text-white overflow-hidden border-t border-white/10"
    >
      {/* Top Signature Energy Flow Hairline */}
      <div
        aria-hidden="true"
        className="relative z-20 h-[3px] w-full bg-linear-to-r from-[#13753C] via-[#78A94C] to-[#B9D56A]"
      />

      {/* Full-Bleed Industrial Operational Background Photography */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <Image
          src="/images/sections/hse-operational-rig.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        {/* Left-to-Right Directional Scrim for High-Contrast Readability */}
        <div className="absolute inset-0 bg-linear-to-r from-[#14221C]/96 via-[#14221C]/82 to-[#14221C]/45" />
        <div className="absolute inset-0 bg-linear-to-t from-[#14221C]/90 via-transparent to-[#14221C]/40" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 py-14 sm:py-18 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Column: Editorial Statement + Bottom Safety Markers */}
          <div className="lg:col-span-7">
            {/* Gradient Rule + Tracked Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-8 h-[3px] rounded-full bg-linear-to-r from-[#13753C] to-[#B9D56A]"
              />
              <p className="font-mono text-[11.5px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#E5E9EB]">
                Safety &amp; Operational Excellence
              </p>
            </div>

            {/* Two-Line High-Impact Headline */}
            <h2
              id="opex-heading"
              className="font-heading font-extrabold text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.025em] text-white"
            >
              Safe Execution.
              <span className="block text-[#78A94C] mt-1">
                Engineered for Zero Harm.
              </span>
            </h2>

            {/* Concise Operational & Sustainability Copy */}
            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] leading-[1.65] text-[#E5E9EB]/90 max-w-[560px]">
              At XII Energy And Resources Limited, operational excellence is
              anchored in proactive hazard elimination, disciplined project
              controls, and full S355/316L material traceability—backed by
              technical alliances with NIPCO PLC, Diatech, and Shah Engineers.
            </p>

            {/* Bottom Row: Safety Dot Markers + Sustainability Gateway Link */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {SAFETY_PILLARS.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#78A94C]"
                    />
                    {label}
                  </span>
                ))}
              </div>

              <Link
                href="/sustainability"
                className="group inline-flex items-center gap-2 text-[13.5px] font-bold text-[#B9D56A] hover:text-white transition-colors"
              >
                <span>HSE &amp; Sustainability</span>
                <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: 3 Frosted-Glass Commitment Cards */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4">
            {COMMITMENT_CARDS.map((card) => (
              <div
                key={card.label}
                className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-xl p-4 sm:p-5 flex flex-col justify-between min-h-[132px] sm:min-h-[148px] transition-colors duration-300 hover:bg-white/[0.1] hover:border-[#78A94C]/50"
              >
                <span className="font-heading font-extrabold text-[clamp(1.65rem,3vw,2.35rem)] leading-none tracking-[-0.02em] text-white tabular-nums">
                  {card.value}
                </span>

                <p className="mt-4 font-mono text-[10px] sm:text-[11px] font-medium leading-[1.4] tracking-[0.08em] uppercase text-[#E5E9EB]/85 whitespace-pre-line">
                  {card.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
