import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getVerifiedEmail } from "@/data/site-config";
import { Surface } from "@/components/ui/surface";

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
    <Surface
      treatment="dark-authority"
      vignette
      hairline
      aria-labelledby="contact-cta-heading"
      className="w-full border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[5.5rem]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-[43rem]">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>

            <h2
              id="contact-cta-heading"
              className="mt-4 font-heading text-[clamp(2rem,3.7vw,3.15rem)] font-extrabold leading-[1.07] tracking-[-0.035em] text-white"
            >
              {heading}
            </h2>

            <p className="mt-5 max-w-[38rem] text-[15.5px] leading-[1.7] text-light-steel/90 sm:text-[16.5px]">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
            <Link
              href={ctaHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xs px-7 py-3.5 text-[15px] font-semibold text-carbon shadow-[0_10px_24px_rgb(0_0_0_/_0.16)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgb(0_0_0_/_0.22)] active:scale-[0.985] motion-reduce:transition-none"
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
    </Surface>
  );
}
