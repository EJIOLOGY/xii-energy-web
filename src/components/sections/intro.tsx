import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Surface } from "@/components/ui/surface";

const INTRO_COPY = {
  eyebrow: "WHO WE ARE",
  headlineLead: "A leading",
  headlineAccent: "African service provider",
  headlineEnd: "to the energy industry.",
  paragraphs: [
    "XII Energy and Resources Limited is a Nigerian energy and engineering services company driven by the ambition to advance Africa's energy future.",
    "We bring together engineering expertise, innovative thinking, and strategic partnerships to address complex energy challenges, supporting the development of reliable, efficient, and sustainable infrastructure.",
  ],
} as const;

function AfricaNetwork() {
  const hubs = [
    { id: "lagos", x: 92, y: 95, primary: true },
    { id: "dakar", x: 40, y: 74, primary: false },
    { id: "algiers", x: 92, y: 31, primary: false },
    { id: "cairo", x: 148, y: 36, primary: false },
    { id: "horn", x: 184, y: 74, primary: false },
    { id: "nairobi", x: 162, y: 108, primary: false },
    { id: "luanda", x: 108, y: 132, primary: false },
    { id: "joburg", x: 136, y: 170, primary: false },
  ] as const;

  const arcs = [
    // Primary corridors radiating from Nigeria hub
    "M92 95 Q64 70 40 74",
    "M92 95 Q76 60 92 31",
    "M92 95 Q114 54 148 36",
    "M92 95 Q140 70 184 74",
    "M92 95 Q130 92 162 108",
    "M92 95 Q94 118 108 132",
    "M92 95 Q106 144 136 170",
    // Secondary continental interconnects
    "M40 74 Q58 40 92 31",
    "M92 31 Q120 20 148 36",
    "M148 36 Q174 48 184 74",
    "M184 74 Q180 94 162 108",
    "M162 108 Q160 144 136 170",
    "M108 132 Q118 158 136 170",
    "M40 74 Q64 118 108 132",
  ];

  const continentPath =
    "M68 24 C82 20, 102 22, 114 26 C122 29, 134 24, 150 28 C156 30, 158 40, 166 54 C174 62, 186 64, 194 70 C192 80, 180 92, 174 106 C170 120, 168 132, 160 146 C152 160, 146 176, 136 186 C126 196, 114 196, 110 184 C106 170, 102 152, 98 136 C94 122, 94 110, 92 102 C86 96, 74 98, 60 94 C44 90, 32 82, 34 68 C36 56, 46 44, 56 32 C60 28, 64 25, 68 24 Z";

  const madagascarPath =
    "M176 146 C182 142, 188 148, 186 158 C184 168, 180 176, 174 178 C170 172, 172 156, 176 146 Z";

  return (
    <svg
      viewBox="26 16 174 184"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
      className="h-[85%] w-[85%] select-none"
    >
      <defs>
        {/* Subtle dot-matrix grid clipped inside Africa */}
        <pattern
          id="xii-africa-dots"
          width="5.5"
          height="5.5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.6" cy="1.6" r="0.85" fill="rgba(255,255,255,0.28)" />
        </pattern>

        <clipPath id="xii-africa-clip">
          <path d={continentPath} />
          <path d={madagascarPath} />
        </clipPath>

        {/* Soft hub glow */}
        <radialGradient id="xii-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#4ade80" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#064e23" stopOpacity="0" />
        </radialGradient>

        {/* Arc line gradient */}
        <linearGradient id="xii-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.62)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
        </linearGradient>
      </defs>

      {/* Subtle architectural range rings centered on Nigeria */}
      <circle
        cx="92"
        cy="95"
        r="34"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="0.6"
        strokeDasharray="2 3"
      />
      <circle
        cx="92"
        cy="95"
        r="64"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="0.6"
      />
      <circle
        cx="92"
        cy="95"
        r="92"
        stroke="rgba(255,255,255,0.04)"
        strokeWidth="0.6"
      />

      {/* Base continent fill */}
      <path
        d={continentPath}
        fill="rgba(16, 86, 46, 0.28)"
        stroke="rgba(255,255,255,0.24)"
        strokeWidth="0.85"
      />
      <path
        d={madagascarPath}
        fill="rgba(16, 86, 46, 0.28)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.8"
      />

      {/* Dot-matrix texture clipped cleanly to Africa */}
      <rect
        x="26"
        y="16"
        width="174"
        height="184"
        fill="url(#xii-africa-dots)"
        clipPath="url(#xii-africa-clip)"
      />

      {/* Curved interconnectivity arcs */}
      <g>
        {arcs.map((d) => (
          <path
            key={d}
            d={d}
            stroke="url(#xii-arc-grad)"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Interconnectivity hub nodes */}
      {hubs.map((hub) =>
        hub.primary ? (
          <g key={hub.id}>
            <circle cx={hub.x} cy={hub.y} r="14" fill="url(#xii-hub-glow)" />
            <circle
              cx={hub.x}
              cy={hub.y}
              r="6"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="0.8"
            />
            <circle cx={hub.x} cy={hub.y} r="2.6" fill="#ffffff" />
          </g>
        ) : (
          <g key={hub.id}>
            <circle cx={hub.x} cy={hub.y} r="7" fill="url(#xii-hub-glow)" />
            <circle cx={hub.x} cy={hub.y} r="1.75" fill="#ffffff" />
          </g>
        ),
      )}
    </svg>
  );
}

export function Intro() {
  return (
    <Surface
      treatment="light-ambient"
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="relative overflow-hidden border-b border-light-steel/70"
    >
      {/* Subtle architectural arcs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1672 941"
        fill="none"
      >
        <path
          d="M430 -80C520 120 536 320 641 570"
          stroke="rgba(14,21,26,0.045)"
          strokeWidth="1"
        />
        <path
          d="M520 -90C610 120 630 336 742 585"
          stroke="rgba(14,21,26,0.035)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-[72px] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow withRule>{INTRO_COPY.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal delayMs={60}>
              <h2
                id="who-we-are-heading"
                className="mt-4 max-w-[520px] font-heading text-[2.3125rem] leading-[0.98] tracking-[-0.03em] sm:text-[clamp(2rem,3.35vw,3.15rem)] font-bold sm:font-extrabold sm:leading-[1.06] sm:tracking-[-0.025em] text-carbon"
              >
                {INTRO_COPY.headlineLead}{" "}
                <span className="text-xii-green">
                  {INTRO_COPY.headlineAccent}
                </span>{" "}
                {INTRO_COPY.headlineEnd}
              </h2>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="mt-5 max-w-[480px] space-y-3.5 text-[15px] leading-[1.6] text-carbon/80">
                {INTRO_COPY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <Link
                href="/who-we-are"
                className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-xii-green px-6 py-2.5 text-[14.5px] font-semibold text-forest transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-xii-green motion-reduce:transition-none"
              >
                <span>About Our Company</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          {/* Right Slanted Collage — Parallel Diagonal Seams via skewX */}
          <div className="lg:col-span-7 overflow-hidden sm:overflow-visible">
            <div className="relative mx-auto flex h-[300px] w-full max-w-[680px] -skew-x-[11deg] gap-2.5 px-3 sm:h-[380px] sm:gap-3 lg:h-[430px] lg:max-w-none lg:px-6 xl:h-[465px]">
              {/* Strip 1: Refinery / EPC Infrastructure */}
              <div className="relative my-5 w-[24%] shrink-0 overflow-hidden rounded-[6px] bg-carbon shadow-[0_18px_40px_-20px_rgba(9,19,14,0.35)]">
                <div className="absolute -inset-x-[38%] inset-y-0 skew-x-[11deg]">
                  <Image
                    src="/images/hero/slide-01-epc.webp"
                    alt="Refinery process units and industrial infrastructure"
                    fill
                    sizes="(max-width: 1023px) 28vw, 18vw"
                    quality={85}
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Strip 2: Primary Engineer / Inspection Portrait */}
              <div className="relative w-[41%] shrink-0 overflow-hidden rounded-[6px] bg-carbon shadow-[0_24px_56px_-20px_rgba(9,19,14,0.45)]">
                <div className="absolute -inset-x-[30%] inset-y-0 skew-x-[11deg]">
                  <Image
                    src="/images/hero/jjc.jpg"
                    alt="Industrial personnel in protective workwear inspecting pipeline equipment"
                    fill
                    sizes="(max-width: 1023px) 44vw, 26vw"
                    quality={85}
                    className="object-cover object-[66%_center]"
                  />
                </div>
              </div>

              {/* Strip 3: Africa Network Emerald Tile + Offshore Platform */}
              <div className="flex w-[35%] flex-col gap-2.5 sm:gap-3 py-3">
                <div className="relative flex h-[38%] items-center justify-center overflow-hidden rounded-[6px] bg-[linear-gradient(155deg,var(--color-forest)_0%,var(--color-abyssal)_100%)] p-1">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 right-0 h-28 w-28 rounded-full bg-eng-green/25 blur-2xl"
                  />
                  <div className="relative z-10 flex h-full w-full items-center justify-center skew-x-[11deg]">
                    <AfricaNetwork />
                  </div>
                </div>

                <div className="relative h-[62%] w-full overflow-hidden rounded-[6px] bg-deep-ocean shadow-[0_18px_40px_-20px_rgba(9,19,14,0.4)]">
                  <div className="absolute -inset-x-[30%] inset-y-0 skew-x-[11deg]">
                    <Image
                      src="/images/hero/slide-02-offshore.avif"
                      alt="Offshore energy infrastructure at sea"
                      fill
                      sizes="(max-width: 1023px) 38vw, 22vw"
                      quality={85}
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}
