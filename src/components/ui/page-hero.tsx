import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";
import { Eyebrow } from "@/components/ui/eyebrow";
import { VisualFrame } from "@/components/ui/visual-frame";
import type { GradientDomain } from "@/data/solutions";

const DOMAIN_BACKGROUNDS: Record<GradientDomain | "Corporate Authority", string> = {
  "Corporate Authority": "var(--gradient-corporate-authority)",
  "Energy Flow":
    "radial-gradient(110% 130% at 92% 8%, rgba(185,213,106,0.22) 0%, transparent 56%), linear-gradient(120deg, #14221C 0%, #13753C 52%, #2C8548 100%)",
  "Precision Engineering":
    "radial-gradient(80% 70% at 85% 10%, rgba(24,59,75,0.52) 0%, transparent 75%), linear-gradient(135deg, #20282D 0%, #2A343B 62%, #14221C 100%)",
  "Offshore Horizon":
    "radial-gradient(90% 90% at 100% 100%, rgba(44,133,72,0.34) 0%, transparent 65%), linear-gradient(135deg, #183B4B 0%, #20282D 72%, #14221C 100%)",
};

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  domain?: GradientDomain | "Corporate Authority";
  image?: { src: string; alt: string } | null;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  domain = "Corporate Authority",
  image = null,
  children,
}: PageHeroProps) {
  const background = DOMAIN_BACKGROUNDS[domain];

  return (
    <section
      aria-labelledby="page-hero-heading"
      className="relative w-full bg-abyssal text-white pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 overflow-hidden"
      style={{ background }}
    >
      {image && (
        <>
          <VisualFrame
            image={image}
            fallbackGradient={background}
            sizes="100vw"
            priority
            className="absolute inset-0 z-0"
            imgClassName="opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-linear-to-r from-abyssal/95 via-abyssal/80 to-deep-ocean/65"
          />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-3xl">
          <Eyebrow tone="dark" withRule>
            {eyebrow}
          </Eyebrow>

          <h1
            id="page-hero-heading"
            className="mt-4 font-heading font-extrabold text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-white"
          >
            {title}
          </h1>

          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-light-steel/95 max-w-2xl">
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
