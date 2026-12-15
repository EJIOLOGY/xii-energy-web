export function CapabilityList({
  items,
  tone = "light",
}: {
  items: string[];
  tone?: "light" | "dark";
}) {
  return (
    <ul
      className={`divide-y border-y ${
        tone === "dark"
          ? "divide-metallic/15 border-metallic/15 text-light-steel"
          : "divide-light-steel border-light-steel text-carbon"
      }`}
    >
      {items.map((item, idx) => (
        <li key={item} className="py-3.5 sm:py-4 flex items-start gap-4">
          <span
            className={`font-mono text-xs font-semibold pt-0.5 tabular-nums shrink-0 ${
              tone === "dark" ? "text-growth-lime" : "text-xii-green"
            }`}
          >
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span className="text-[15px] sm:text-[15.5px] leading-[1.55]">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
