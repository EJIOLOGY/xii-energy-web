import { Eyebrow } from "@/components/ui/eyebrow";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  headingId,
  tone = "light",
  align = "left",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      <div className={isCentered ? "flex justify-center" : ""}>
        <Eyebrow tone={tone} withRule={!isCentered}>
          {eyebrow}
        </Eyebrow>
      </div>

      <h2
        id={headingId}
        className={`mt-3 font-heading font-extrabold text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.025em] ${
          tone === "dark" ? "text-white" : "text-abyssal"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[15.5px] sm:text-[17px] leading-[1.65] ${
            tone === "dark" ? "text-metallic" : "text-industrial-grey"
          } ${isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
