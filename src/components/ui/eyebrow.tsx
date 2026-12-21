export function Eyebrow({
  children,
  tone = "light",
  withRule = false,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  withRule?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      {withRule && (
        <span
          aria-hidden="true"
          className="h-[2px] w-9 rounded-full bg-xii-green shrink-0"
        />
      )}
      <p
        className={`font-mono text-[11px] sm:text-xs font-bold leading-none tracking-[0.18em] uppercase ${
          tone === "dark" ? "text-growth-lime" : "text-xii-green"
        }`}
      >
        {children}
      </p>
    </div>
  );
}
