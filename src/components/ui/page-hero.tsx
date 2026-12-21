import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";
import { Eyebrow } from "@/components/ui/eyebrow";
import { VisualFrame } from "@/components/ui/visual-frame";
import type { GradientDomain } from "@/data/solutions";

const DOMAIN_BACKGROUNDS: Record<GradientDomain | "Corporate Authority", string> = {
  "Corporate Authority": "var(--gradient-corporate-authority)",
  "Energy Flow": "var(--gradient-energy-flow)",
  "Precision Engineering": "var(--gradient-steel)",
  "Offshore Horizon": "var(--gradient-offshore)",
};

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  domain?: GradientDomain | "Corporate Authority";
  image?: { src: string; alt: string } | null;
  imagePosition?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  domain = "Corporate Authority",
  image = null,
  imagePosition,
  children,
}: PageHeroProps) {
  const background = DOMAIN_BACKGROUNDS[domain];

  return (
    <section
      data-surface="dark"
      aria-labelledby="page-hero-heading"
      className="surface-dark-authority relative w-full overflow-hidden pt-[146px] pb-[72px] text-white md:pt-36 md:pb-20 lg:pt-40 lg:pb-24"
    >
      {image && (
        <>
          <VisualFrame
            image={image}
            fallbackGradient={background}
            sizes="100vw"
            priority
            quality={90}
            objectPosition={imagePosition}
            className="absolute inset-0 z-0"
            imgClassName="opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-linear-to-r from-abyssal/95 via-abyssal/80 to-deep-ocean/65"
          />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-[48rem]">
          <Eyebrow tone="dark" withRule>
            {eyebrow}
          </Eyebrow>

          <h1
            id="page-hero-heading"
            className="mt-5 font-heading font-bold md:font-extrabold text-[clamp(2.75rem,11vw,3rem)] md:text-[clamp(2.5rem,4.6vw,3.75rem)] leading-[0.98] md:leading-[1.04] tracking-[-0.03em] md:tracking-[-0.04em] text-white"
          >
            {title}
          </h1>

          <p className="mt-6 max-w-[40rem] text-[20px] sm:text-[22px] md:text-[18px] leading-[1.23] md:leading-[1.7] tracking-[-0.01em] md:tracking-normal text-light-steel/95">
            {description}
          </p>

          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>

      {/* Bottom Precision Accent Hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
      />
    </section>
  );
}
