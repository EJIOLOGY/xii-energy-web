import type { GradientDomain } from "@/data/solutions";

export type BlueprintVariant = "power" | "marine" | "fabrication" | "generic";

interface BlueprintVisualProps {
  domain: GradientDomain;
  numeral?: string;
  variant?: BlueprintVariant;
  className?: string;
}

const DOMAIN_GRADIENTS: Record<GradientDomain, string> = {
  "Energy Flow": "var(--gradient-energy-flow)",
  "Offshore Horizon": "var(--gradient-offshore)",
  "Precision Engineering": "var(--gradient-steel)",
};

export function inferBlueprintVariant(slug?: string): BlueprintVariant {
  if (!slug) return "generic";
  if (slug.includes("power")) return "power";
  if (slug.includes("marine") || slug.includes("offshore")) return "marine";
  if (slug.includes("fabrication")) return "fabrication";
  return "generic";
}

function BlueprintMotif({ variant }: { variant: BlueprintVariant }) {
  const stroke = "rgba(184, 224, 90, 0.35)";

  switch (variant) {
    case "power":
      return (
        <svg
          viewBox="0 0 180 140"
          fill="none"
          className="w-40 h-32 sm:w-44 sm:h-36"
          aria-hidden="true"
        >
          {/* Transmission Pylon */}
          <path
            d="M90 14 L74 52 L60 124 M90 14 L106 52 L120 124"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 40 L136 40 M36 66 L144 66 M66 94 L114 94 M56 124 L124 124"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M44 40 L74 52 M136 40 L106 52 M36 66 L70 76 M144 66 L110 76 M70 76 L110 76 M74 52 L106 94 M106 52 L74 94 M66 94 L118 124 M114 94 L62 124"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="40" r="2.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="136" cy="40" r="2.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="36" cy="66" r="2.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="144" cy="66" r="2.5" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );

    case "marine":
      return (
        <svg
          viewBox="0 0 200 130"
          fill="none"
          className="w-44 h-28 sm:w-48 sm:h-32"
          aria-hidden="true"
        >
          {/* Vessel Hull & Superstructure on Waterline */}
          <path
            d="M26 78 L164 78 L148 100 L42 100 Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M48 78 L48 54 L88 54 L96 78 M62 54 L62 36 L82 36 L82 54 M72 36 L72 22"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M112 78 L112 64 L144 64 L144 78"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Waterline & swell */}
          <path
            d="M16 104 Q 40 98, 64 104 T 112 104 T 160 104 T 188 104"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M28 115 Q 60 110, 92 115 T 156 115"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "fabrication":
      return (
        <svg
          viewBox="0 0 180 140"
          fill="none"
          className="w-40 h-32 sm:w-44 sm:h-36"
          aria-hidden="true"
        >
          {/* I-beam Cross-Section */}
          <path
            d="M42 26 H138 V44 H102 V96 H138 V114 H42 V96 H78 V44 H42 Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Weld Fillet & Callout Leader */}
          <path
            d="M78 44 L68 54 M102 96 L112 86"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M102 44 L126 30 H154 M114 37 L120 44 H110 Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dimension Lines */}
          <path
            d="M26 26 V114 M22 26 H30 M22 114 H30"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "generic":
    default:
      return (
        <svg
          viewBox="0 0 180 140"
          fill="none"
          className="w-40 h-32 sm:w-44 sm:h-36"
          aria-hidden="true"
        >
          <circle cx="90" cy="70" r="52" stroke={stroke} strokeWidth="1.5" />
          <circle
            cx="90"
            cy="70"
            r="36"
            stroke={stroke}
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <circle cx="90" cy="70" r="18" stroke={stroke} strokeWidth="1.5" />
          <path
            d="M26 70 H154 M90 12 V128"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Decorative engineering schematic placeholder for pillar/project frames
 * without verified site photography (`image: null`).
 */
export function BlueprintVisual({
  domain,
  numeral,
  variant = "generic",
  className = "",
}: BlueprintVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden select-none pointer-events-none ${className}`}
      style={{ background: DOMAIN_GRADIENTS[domain] }}
    >
      <div
        className="absolute inset-0 surface-atmospheric-grid"
        style={{ backgroundSize: "24px 24px" }}
      />
      <div className="relative h-full w-full flex items-center justify-center p-6">
        {numeral && (
          <span className="absolute right-5 bottom-2 font-mono font-bold text-[5.25rem] sm:text-[6.25rem] leading-none tracking-tight text-white/[0.08]">
            {numeral}
          </span>
        )}
        <BlueprintMotif variant={variant} />
      </div>
    </div>
  );
}
