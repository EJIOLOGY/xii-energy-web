import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getVerifiedEmail } from "@/data/site-config";
import { Reveal } from "@/components/ui/reveal";

interface ContactCtaProps {
  eyebrow?: string;
  heading?: string;
  headingAccent?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function ContactCta({
  eyebrow = "PROJECT & TENDER ENQUIRIES",
  // OWNER: confirm heading
  heading = "Have a project to",
  headingAccent = "scope or tender?",
  // OWNER: confirm supporting copy
  description = "Tell us where the project stands, what you need delivered and what is in the way.",
  ctaHref = "/contact",
  ctaLabel = "Submit an Enquiry",
}: ContactCtaProps) {
  const verifiedEmail = getVerifiedEmail();

  return (
    <section
      data-surface="light"
      aria-labelledby="contact-cta-heading"
      className="relative flex w-full flex-col overflow-hidden surface-light-ambient-deep surface-light-ambient-cta text-carbon min-h-[425px] md:min-h-[460px] lg:min-h-[495px]"
    >
      {/* Precision Concentric Engineering Arcs — quiet behind copy, crisper outward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:radial-gradient(ellipse_48%_58%_at_50%_50%,transparent_25%,rgba(0,0,0,0.4)_58%,black_100%)]"
      >
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <g stroke="rgba(13, 122, 56, 0.24)" strokeWidth="1">
            <circle cx="600" cy="300" r="190" strokeOpacity="0.25" />
            <circle
              cx="600"
              cy="300"
              r="290"
              strokeDasharray="4 7"
              strokeOpacity="0.55"
            />
            <circle cx="600" cy="300" r="400" strokeOpacity="0.85" />
            <circle cx="600" cy="300" r="520" strokeOpacity="1" />
          </g>
          {/* Minimal horizontal axis hairline */}
          <line
            x1="80"
            y1="300"
            x2="1120"
            y2="300"
            stroke="rgba(13, 122, 56, 0.18)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Soft Top-Center Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 z-0 size-[560px] -translate-x-1/2 rounded-full bg-energy-green/12 blur-[140px]"
      />

      {/* Centered Content Block */}
      <div className="relative z-10 my-auto mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-12 text-center sm:px-8 md:py-16">
        <Reveal>
          <p className="font-mono text-[10.5px] md:text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-xii-green">
            {eyebrow}
          </p>
        </Reveal>

        <Reveal delayMs={60}>
          <h2
            id="contact-cta-heading"
            className="mt-4 max-w-[14ch] sm:max-w-[16ch] font-heading font-semibold text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-abyssal text-balance"
          >
            {heading}
            {headingAccent ? (
              <>
                {" "}
                <span className="text-xii-green">{headingAccent}</span>
              </>
            ) : null}
          </h2>
        </Reveal>

        <Reveal delayMs={120}>
          <p className="mt-4 max-w-[44ch] text-[15px] sm:text-[16px] leading-[1.6] tracking-[-0.01em] text-carbon/85 text-pretty">
            {description}
          </p>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-8 flex flex-col items-center gap-3.5">
            <Link
              href={ctaHref}
              className="group m-press-pill inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-xii-green px-7 py-3 font-sans text-[14.5px] font-semibold leading-none text-white shadow-[0_14px_30px_-12px_rgba(9,19,14,0.28)] transition-colors duration-200 hover:bg-eng-green focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-xii-green motion-reduce:transition-none"
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {verifiedEmail && (
              <a
                href={`mailto:${verifiedEmail}`}
                className="font-mono text-[13px] md:text-[13.5px] tracking-[0.04em] text-carbon transition-colors hover:text-xii-green py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xii-green"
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
