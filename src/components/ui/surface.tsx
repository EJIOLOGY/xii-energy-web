import React from "react";

export type SurfaceTone =
  | "emerald"
  | "authority"
  | "ocean"
  | "action"
  | "light";
export type SurfaceTreatment =
  | "light-ambient"
  | "light-ambient-deep"
  | "dark-authority"
  | "technical-precision";

interface SurfaceProps {
  /** Legacy surface selection retained for existing callers. */
  tone?: SurfaceTone;
  /** Preferred semantic selection for all new surface compositions. */
  treatment?: SurfaceTreatment;
  grid?: boolean;
  vignette?: boolean;
  hairline?: boolean;
  as?: "section" | "div" | "article";
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<SurfaceTone, string> = {
  emerald: "surface-atmospheric-emerald text-white",
  authority: "bg-abyssal text-white",
  ocean: "bg-abyssal text-white",
  action: "bg-forest text-white",
  light: "surface-atmospheric-light text-carbon",
};

const TONE_STYLES: Partial<Record<SurfaceTone, React.CSSProperties>> = {
  authority: { background: "var(--gradient-authority)" },
  ocean: { background: "var(--gradient-offshore)" },
  action: { background: "var(--gradient-action)" },
};

const TREATMENT_CLASSES: Record<SurfaceTreatment, string> = {
  "light-ambient": "surface-light-ambient text-carbon",
  "light-ambient-deep": "surface-light-ambient-deep text-carbon",
  "dark-authority": "surface-dark-authority text-white",
  "technical-precision": "surface-technical-precision text-carbon",
};

/**
 * Composes atmospheric background, optional 48px coordinate grid, radial vignette,
 * and top hairline as independent layers so multiple `background-image` utilities
 * never collide on one DOM node.
 */
export function Surface({
  tone = "light",
  treatment,
  grid = false,
  vignette = false,
  hairline = false,
  as = "section",
  id,
  "aria-labelledby": ariaLabelledBy,
  "aria-label": ariaLabel,
  className = "",
  style,
  children,
}: SurfaceProps) {
  const Tag = as;
  const isDark = treatment ? treatment === "dark-authority" : tone !== "light";
  const surfaceClass = treatment
    ? TREATMENT_CLASSES[treatment]
    : TONE_CLASSES[tone];
  const surfaceStyle = treatment ? undefined : TONE_STYLES[tone];

  return (
    <Tag
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      data-surface={isDark ? "dark" : "light"}
      className={`relative overflow-hidden ${surfaceClass} ${className}`}
      style={{ ...surfaceStyle, ...style }}
    >
      {grid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 surface-atmospheric-grid"
        />
      )}
      {vignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 surface-vignette"
        />
      )}
      {hairline && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 surface-hairline-top"
        />
      )}
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}
