import Link from "next/link";
import { getVerifiedEmail } from "@/data/site-config";
import { Reveal } from "@/components/ui/reveal";

interface ContactCtaProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function ContactCta({
  eyebrow = "PROJECT & TENDER ENQUIRIES",
  // OWNER: confirm heading
  heading = "Have a project to scope or tender?",
  // OWNER: confirm supporting copy
  description = "Tell us where the project stands, what you need delivered and what is in the way.",
  ctaHref = "/contact",
  ctaLabel = "Submit an Enquiry",
}: ContactCtaProps) {
  const verifiedEmail = getVerifiedEmail();

  return (
    <section
      data-surface="dark"
      aria-labelledby="contact-cta-heading"
      className="relative flex w-full flex-col overflow-hidden text-white min-h-[425px] md:min-h-[460px] lg:min-h-[495px]"
      style={{ background: "var(--gradient-cta-dusk)" }}
    >
      {/* Three Nested Pyramid Chevrons Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient
              id="cta-pyramid-fill-1"
              x1="720"
              y1="20"
              x2="720"
              y2="700"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(150, 214, 69, 0.05)" />
              <stop offset="100%" stopColor="rgba(13, 122, 56, 0)" />
            </linearGradient>
            <linearGradient
              id="cta-pyramid-fill-2"
              x1="720"
              y1="210"
              x2="720"
              y2="700"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(150, 214, 69, 0.06)" />
              <stop offset="100%" stopColor="rgba(13, 122, 56, 0)" />
            </linearGradient>
            <linearGradient
              id="cta-pyramid-fill-3"
              x1="720"
              y1="400"
              x2="720"
              y2="700"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(150, 214, 69, 0.08)" />
              <stop offset="100%" stopColor="rgba(13, 122, 56, 0)" />
            </linearGradient>
          </defs>

          {/* Outer chevron */}
          <path
            d="M40 700 L720 20 L1400 700"
            fill="url(#cta-pyramid-fill-1)"
            stroke="rgba(150, 214, 69, 0.16)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {/* Middle chevron */}
          <path
            d="M230 700 L720 210 L1210 700"
            fill="url(#cta-pyramid-fill-2)"
            stroke="rgba(150, 214, 69, 0.22)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {/* Inner chevron */}
          <path
            d="M420 700 L720 400 L1020 700"
            fill="url(#cta-pyramid-fill-3)"
            stroke="rgba(150, 214, 69, 0.28)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Faint radial glow behind the CTA button */}
        <div
          className="absolute left-1/2 bottom-[20%] h-[280px] w-[480px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(150, 214, 69, 0.10) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Centered Content Block */}
      <div className="relative z-10 my-auto mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-12 text-center sm:px-8 md:py-14">
        <Reveal>
          <p className="font-mono text-[10.5px] md:text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-growth-lime">
            {eyebrow}
          </p>
        </Reveal>

        <Reveal delayMs={60}>
          <h2
            id="contact-cta-heading"
            className="mt-4 max-w-[14ch] sm:max-w-[16ch] font-heading font-semibold text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-white text-balance"
          >
            {heading}
          </h2>
        </Reveal>

        <Reveal delayMs={120}>
          <p className="mt-4 max-w-[44ch] text-[15px] sm:text-[16px] leading-[1.55] tracking-[-0.01em] text-white/85 text-pretty">
            {description}
          </p>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-7 flex flex-col items-center gap-3.5">
            <Link
              href={ctaHref}
              className="m-press-pill inline-flex min-h-11 items-center justify-center rounded-full bg-white px-7 py-3 font-sans text-[14.5px] font-semibold leading-none text-carbon shadow-[0_14px_32px_-12px_rgba(0,0,0,0.45)] transition-colors duration-200 hover:bg-light-steel focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-growth-lime motion-reduce:transition-none"
            >
              {ctaLabel}
            </Link>

            {verifiedEmail && (
              <a
                href={`mailto:${verifiedEmail}`}
                className="font-mono text-[13px] md:text-[13.5px] tracking-[0.04em] text-light-steel/90 transition-colors hover:text-growth-lime py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-growth-lime"
              >
                {verifiedEmail}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
