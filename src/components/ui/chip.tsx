import type { ReactNode } from "react";

export function Chip({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const toneClass =
    tone === "dark"
      ? "border-white/20 bg-white/5 text-light-steel"
      : "border-light-steel bg-white/70 text-carbon";

  return (
    <span className={`ui-pill border px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${toneClass} ${className}`}>
      {children}
    </span>
  );
}
