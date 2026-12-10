import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Intro() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="bg-white text-[#20282D] py-20 sm:py-24 lg:py-32 border-b border-[#E5E9EB]/70"
    >
      <div className="container mx-auto px-6 text-center">
        {/* Eyebrow */}
        <p className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#13753C] mb-5 sm:mb-6">
          Mission
        </p>

        {/* Core Positioning Statement */}
        <h2
          id="Mission Heading"
          className="font-heading font-bold text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.22] tracking-[-0.025em] text-[#14221C] max-w-[940px] mx-auto"
        >
          Delivering integrated energy supply, engineering, and asset integrity
          solutions powering Africa&apos;s Industrial growth.
        </h2>

        {/* Inline Action Link */}
        <div className="mt-8 sm:mt-10">
          <Link
            href="/who-we-are"
            className="group inline-flex items-center gap-2 text-[15.5px] sm:text-[16.5px] font-semibold text-[#13753C] hover:text-[#2C8548] transition-colors"
          >
            <span>Learn more about us</span>
            <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
