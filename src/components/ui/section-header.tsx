import { Eyebrow } from "@/components/ui/eyebrow";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  headingId?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  headingId,
  tone = "light",
  align = "left",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "max-w-[46rem] mx-auto text-center" : "max-w-[46rem]"}>
      <div className={isCentered ? "flex justify-center" : ""}>
        <Eyebrow tone={tone} withRule={!isCentered}>
          {eyebrow}
        </Eyebrow>
      </div>

      <h2
        id={headingId}
        className={`mt-5 type-h2 ${
          tone === "dark" ? "text-white" : "text-abyssal"
        }`}
      >
        {accent && title.includes(accent) ? (
          <>
            {title.slice(0, title.indexOf(accent))}
            <span className={tone === "dark" ? "text-growth-lime" : "text-xii-green"}>
              {accent}
            </span>
            {title.slice(title.indexOf(accent) + accent.length)}
          </>
        ) : (
          title
        )}
      </h2>

      {description && (
        <p
          className={`mt-6 max-w-[45rem] type-lead ${
            tone === "dark" ? "text-metallic" : "text-industrial-grey"
          } ${isCentered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
