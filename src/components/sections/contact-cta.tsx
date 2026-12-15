import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getVerifiedEmail } from "@/data/site-config";

interface ContactCtaProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function ContactCta({
  eyebrow = "PROJECT & TENDER ENQUIRIES",
  heading = "Discuss a project, scope, or technical enquiry with XII Energy.",
  description = "Reach our engineering and commercial desk directly for turnkey EPC, offshore engineering, power infrastructure, petroleum supply, or inspection enquiries.",
  ctaHref = "/contact",
  ctaLabel = "Submit an Enquiry",
}: ContactCtaProps) {
  const verifiedEmail = getVerifiedEmail();

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative w-full text-white overflow-hidden"
      style={{ background: "var(--gradient-authority)" }}
    >
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          <div className="max-w-2xl">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>

            <h2
              id="contact-cta-heading"
              className="mt-3 font-heading font-extrabold text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-white"
            >
              {heading}
            </h2>

            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-light-steel/90 max-w-xl">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
            <Link
              href={ctaHref}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xs font-semibold text-[15px] text-carbon transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.985] min-h-12"
              style={{ background: "var(--gradient-lime-signal)" }}
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-1" />
            </Link>

            {verifiedEmail && (
              <a
                href={`mailto:${verifiedEmail}`}
                className="font-mono text-xs tracking-[0.08em] text-light-steel hover:text-growth-lime transition-colors py-1"
              >
                {verifiedEmail}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
