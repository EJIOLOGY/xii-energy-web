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
          className="w-8 h-[3px] rounded-full bg-linear-to-r from-xii-green to-growth-lime shrink-0"
        />
      )}
      <p
        className={`font-mono text-xs font-semibold tracking-[0.16em] uppercase ${
          tone === "dark" ? "text-growth-lime" : "text-xii-green"
        }`}
      >
        {children}
      </p>
    </div>
  );
}
