import { Layers, Leaf, Target } from "lucide-react";

// OWNER: confirm Our Expertise wording summarizes the approved seven service areas.
const INTRO_PILLARS = [
  {
    title: "Our Purpose",
    description:
      "We believe energy has the power to transform industries, strengthen economies, and improve lives.",
    Icon: Leaf,
  },
  {
    title: "Our Approach",
    description:
      "We approach every challenge with a commitment to safety, operational efficiency, innovation, and engineering excellence.",
    Icon: Layers,
  },
  {
    title: "Our Expertise",
    description:
      "Offshore engineering, power generation and distribution, EPC, inspection and integrity, fabrication, marine logistics, and downstream petroleum supply.",
    Icon: Target,
  },
] as const;

export function IntroPillars() {
  return (
    <ul className="mt-12 grid grid-cols-1 divide-y divide-light-steel/90 border-y border-light-steel/90 py-2 sm:mt-14 lg:mt-0 lg:grid-cols-3 lg:divide-y-0 lg:border-0 lg:py-[calc(var(--intro-u)*40)]">
      {INTRO_PILLARS.map(({ title, description, Icon }) => (
        <li key={title} className="relative flex items-start gap-5 py-7 first:lg:pl-0 lg:px-[calc(var(--intro-u)*28)] lg:py-0 after:absolute after:right-0 after:top-1/2 after:hidden after:h-[calc(var(--intro-u)*125)] after:w-px after:-translate-y-1/2 after:bg-light-steel last:after:hidden lg:after:block">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[16px] bg-xii-green/[0.08] text-xii-green sm:h-[72px] sm:w-[72px] lg:h-[calc(var(--intro-u)*80)] lg:w-[calc(var(--intro-u)*80)]">
            <Icon className="h-9 w-9" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="max-w-[17rem]">
            <h3 className="font-heading text-[clamp(1.375rem,calc(var(--intro-u)*28),1.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-carbon">
              {title}
            </h3>
            <p className="mt-3 max-w-[calc(var(--intro-u)*285)] text-[15px] leading-[1.47] text-carbon/85 sm:text-base lg:text-[clamp(0.9375rem,calc(var(--intro-u)*17),1.0625rem)]">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
