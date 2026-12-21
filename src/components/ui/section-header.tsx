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
        className={`mt-4 font-heading font-bold md:font-extrabold text-[2.3125rem] md:text-[clamp(2rem,3.6vw,3.15rem)] leading-[0.98] md:leading-[1.07] tracking-[-0.03em] md:tracking-[-0.035em] ${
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
          className={`mt-5 max-w-[39rem] text-[15.5px] sm:text-[17px] leading-[1.68] ${
            tone === "dark" ? "text-metallic" : "text-industrial-grey"
          } ${isCentered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
