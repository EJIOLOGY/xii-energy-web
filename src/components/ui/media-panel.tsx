import type { ReactNode } from "react";

export function MediaPanel({
  children,
  className = "",
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light" | "glass";
}) {
  const toneClass =
    tone === "light" ? "ui-card-light" : tone === "glass" ? "ui-card-glass" : "ui-card-dark";

  return <div className={`relative isolate overflow-hidden ${toneClass} ${className}`}>{children}</div>;
}
