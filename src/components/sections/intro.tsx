import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { IntroPillars } from "@/components/sections/intro-pillars";
import { Surface } from "@/components/ui/surface";

// OWNER: headline and supporting copy supplied for this homepage redesign.
const INTRO_COPY = {
  eyebrow: "WHO WE ARE / CORPORATE OVERVIEW",
  headlineLead: "A leading",
  headlineAccent: "African service provider",
  headlineEnd: "to the energy industry.",
  paragraphs: [
    "XII Energy and Resources Limited is a Nigerian energy and engineering services company driven by the ambition to advance Africa's energy future.",
    "We bring together engineering expertise, innovative thinking, and strategic partnerships to address complex energy challenges, supporting the development of reliable, efficient, and sustainable infrastructure.",
  ],
  tagline: "BUILDING A MORE SECURE ENERGY FUTURE TOGETHER",
  caption: "XII ENERGY & RESOURCES LIMITED",
} as const;

// OWNER: simplified Africa outline and network motif; confirm use.
function AfricaNetwork() {
  return (
    <svg
      viewBox="0 0 110 120"
      fill="none"
      aria-hidden="true"
      className="h-[78%] max-h-64 w-auto"
    >
      <path
        d="M30 10 40 6 52 7 60 10 67 9 72 14 80 16 88 15 91 20 94 28 98 36 104 46 106 52 98 56 94 64 91 72 87 82 82 92 76 102 68 110 62 112 56 106 52 98 50 90 47 82 45 72 47 64 42 62 34 64 26 63 18 60 10 58 4 52 2 44 3 36 6 28 11 22 18 17 24 13Z"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M99 80 102 84 101 94 97 98 95 90Z" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
      <path d="m17 39 24 2 21-20m-21 20 20 24 25-26m-25 26 10 23 7 22m-42-45 32 23" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
      {[
        [17, 39], [41, 41], [62, 21], [62, 65], [71, 88], [94, 53],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" fill="var(--color-growth-lime)" />
      ))}
    </svg>
  );
}

export function Intro() {
  return (
    <Surface
      treatment="light-ambient"
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="border-b border-light-steel/70"
      style={{ "--intro-u": "min(calc(100vw / 1672), calc(1920px / 1672))" } as CSSProperties}
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1672 941" fill="none">
        <path d="M430 -80C520 120 536 320 641 570" stroke="rgba(14,21,26,0.05)" strokeWidth="1" />
        <path d="M520 -90C610 120 630 336 742 585" stroke="rgba(14,21,26,0.04)" strokeWidth="1" />
        <path d="M965 1010C1110 835 1285 790 1678 820" stroke="rgba(14,21,26,0.05)" strokeWidth="1" />
      </svg>
      <div className="relative mx-auto min-h-[100svh] max-w-[1672px] px-5 pt-16 sm:px-8 sm:pt-20 lg:min-h-[min(100svh,calc(var(--intro-u)*941))] lg:px-[calc(var(--intro-u)*97)] lg:pt-[calc(var(--intro-u)*73)]">
        <div className="grid grid-cols-1 items-start lg:grid-cols-12 lg:gap-x-8">
          <div className="relative z-10 lg:col-span-5">
            <Reveal>
              <Eyebrow withRule>{INTRO_COPY.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delayMs={60}>
              <h2
                id="who-we-are-heading"
                className="mt-[calc(var(--intro-u,1px)*34)] max-w-[calc(var(--intro-u,1px)*640)] font-heading text-[clamp(2rem,4vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-carbon sm:text-[clamp(2.25rem,3.95vw,4.5rem)] lg:text-[clamp(2.25rem,calc(var(--intro-u)*66),4.5rem)]"
              >
                {INTRO_COPY.headlineLead}{" "}
                <span className="text-xii-green">{INTRO_COPY.headlineAccent}</span>{" "}
                {INTRO_COPY.headlineEnd}
              </h2>
            </Reveal>
            <Reveal delayMs={120}>
              <div className="mt-[calc(var(--intro-u,1px)*26)] max-w-[calc(var(--intro-u,1px)*560)] space-y-[calc(var(--intro-u,1px)*18)] text-[16px] leading-[1.45] text-carbon/85 sm:text-[17px] lg:text-[clamp(0.9375rem,calc(var(--intro-u)*17),1.0625rem)] lg:leading-[1.37]">
                {INTRO_COPY.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <Link
                href="/who-we-are"
                className="group mt-[calc(var(--intro-u,1px)*24)] inline-flex min-h-11 items-center gap-2 rounded-full border border-xii-green px-5 py-2.5 text-[15px] font-semibold text-xii-green transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-energy-green hover:text-energy-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-xii-green motion-reduce:transition-none lg:h-[calc(var(--intro-u)*42)] lg:px-[calc(var(--intro-u)*20)]"
              >
                <span>About Our Company</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[59.3%]">
            <div className="relative mx-auto mt-10 h-[320px] w-full max-w-[620px] sm:h-[420px] lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:h-[calc(var(--intro-u)*599)] lg:w-full lg:max-w-none">
              {/* Portrait polygon: broad left panel with softened top-left and angled right edge. */}
              <Reveal className="absolute inset-y-0 left-0 w-[68%] overflow-hidden rounded-tl-[min(8.4vw,140px)] [clip-path:polygon(0%_14%,62%_0%,44%_100%,4%_83%)]">
                {/* Placeholder stand-in: replace with owner-approved public/images/intro/intro-portrait.webp. */}
                <Image
                  src="/images/hero/jjc.jpg"
                  alt="Industrial personnel in protective workwear inspecting pipeline equipment"
                  fill
                  sizes="(max-width: 767px) 75vw, (max-width: 1023px) 70vw, 38vw"
                  className="object-cover object-[72%_center]"
                />
              </Reveal>

              {/* Green polygon: angled top-right field with original decorative Africa network. */}
              <Reveal delayMs={60} className="absolute right-0 top-0 flex h-[56%] w-[48%] items-start justify-center overflow-hidden bg-[linear-gradient(160deg,var(--color-forest),var(--color-xii-green))] pt-[4%] [clip-path:polygon(53%_0,100%_0,100%_56%,47%_49%)]">
                <AfricaNetwork />
              </Reveal>

              {/* Offshore polygon: existing offshore slide fallback until an approved asset is supplied. */}
              <Reveal delayMs={120} className="absolute right-0 top-[54%] hidden h-[41%] w-[45%] overflow-hidden [clip-path:polygon(22%_0,100%_0,100%_98%,28%_100%)] md:block">
                <Image
                  src="/images/hero/slide-02-offshore.avif"
                  alt="Offshore vessel beside an energy production facility"
                  fill
                  sizes="(max-width: 767px) 40vw, (max-width: 1023px) 42vw, 24vw"
                  className="object-cover object-center"
                />
              </Reveal>

              {/* Lower green polygon: tagline is intentionally integrated into the collage. */}
              <div className="absolute bottom-0 right-0 flex h-[20%] w-full flex-row items-center justify-center gap-3 bg-[linear-gradient(160deg,var(--color-forest),var(--color-xii-green))] px-5 text-center text-white sm:h-[19%] lg:top-[95%] lg:h-[45%] lg:w-[35%] lg:flex-col lg:items-center lg:bg-[linear-gradient(160deg,var(--color-forest),var(--color-xii-green))] lg:[clip-path:polygon(65%_0,100%_0,100%_100%,48%_100%)]">
                <p className="max-w-[13rem] font-mono text-[10px] leading-[1.7] tracking-[0.28em] sm:text-xs lg:[writing-mode:vertical-rl]">
                  {INTRO_COPY.tagline}
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-white/80" />
              </div>

              <p className="absolute -bottom-7 right-0 font-mono text-[9px] tracking-[0.2em] text-industrial-grey sm:text-[10px] lg:-bottom-[calc(var(--intro-u)*300)]">
                {INTRO_COPY.caption}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 sm:mt-14 lg:absolute lg:left-[calc(var(--intro-u)*97)] lg:top-[calc(var(--intro-u)*605)] lg:mt-0 lg:w-[76%] lg:pt-0">
          <IntroPillars />
        </div>
      </div>
    </Surface>
  );
}
