import type { Metadata } from "next";
import Image from "next/image";
import { ClipboardCheck, Leaf, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { ContactCta } from "@/components/sections/contact-cta";
import { Surface } from "@/components/ui/surface";

export const metadata: Metadata = {
  title: "Sustainability & QHSE",
  description:
    "Health, safety, environmental responsibility, QHSE management approach, and five CSR core focuses of XII Energy and Resources Limited.",
  alternates: { canonical: "/sustainability" },
};

const anchors = [
  ["safety", "Safety"],
  ["environment", "Environment"],
  ["csr", "CSR"],
] as const;

function DisclosureCard({
  icon: Icon,
  label,
  title,
  items,
  dark = false,
}: {
  icon: typeof ShieldCheck;
  label: string;
  title: string;
  items: string[];
  dark?: boolean;
}) {
  return (
    <details
      className={`group ui-card-${dark ? "dark" : "light"} m-press-card h-full rounded-2xl border p-7 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 sm:p-8 ${
        dark
          ? "border-white/10 hover:border-growth-lime/70 hover:shadow-[0_14px_34px_rgba(6,36,19,0.28)]"
          : "border-light-steel/70 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)]"
      }`}
    >
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <div className="flex items-start justify-between gap-5">
          <div>
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full border ${
                dark
                  ? "border-growth-lime/40 text-growth-lime"
                  : "border-xii-green/25 text-xii-green"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <p
              className={`mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                dark ? "text-growth-lime" : "text-xii-green"
              }`}
            >
              {label}
            </p>
            <h3
              className={`mt-2.5 font-heading text-xl font-bold leading-snug ${
                dark ? "text-white" : "text-abyssal"
              }`}
            >
              {title}
            </h3>
          </div>
          <span
            className={`mt-1 text-xl transition-transform duration-200 group-open:rotate-45 ${
              dark ? "text-growth-lime" : "text-xii-green"
            }`}
            aria-hidden="true"
          >
            +
          </span>
        </div>
      </summary>
      <ul
        className={`mt-6 space-y-3.5 border-t pt-6 ${
          dark
            ? "border-white/15 text-white/80"
            : "border-light-steel text-industrial-grey"
        }`}
      >
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-[1.6]">
            <span
              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                dark ? "bg-growth-lime" : "bg-xii-green"
              }`}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function SustainabilityPage() {
  const { qhse, csrFocuses } = SITE_CONFIG;

  return (
    <>
      {/* Hero — Full-bleed image, flush-left Renaissance structure, 90svh */}
      <section
        data-surface="dark"
        className="relative min-h-[90svh] overflow-hidden bg-abyssal text-white"
      >
        <Image
          src="/images/sustainability-hero.jpeg"
          alt="Lush green vegetation surrounding solar and energy infrastructure"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-abyssal/95 via-abyssal/72 to-abyssal/24"
        />

        <div className="relative mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-center px-4 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-16 lg:pt-32">
          <div className="max-w-3xl text-left">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-growth-lime">
              QHSE &amp; SUSTAINABILITY
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Protecting people,{" "}
              <span className="text-growth-lime">communities,</span>{" "}
              <br className="hidden sm:block" />
              and operational integrity.
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/75 sm:text-[16.5px]">
              XII Energy&apos;s Quality, Health, Safety, and Environmental
              approach centres on practical hazard prevention, workforce
              consultation, environmental stewardship, and ethical corporate
              social responsibility.
            </p>

            <nav
              aria-label="Sustainability sections"
              className="mt-8 flex flex-wrap gap-3"
            >
              {anchors.map(([href, label]) => (
                <a
                  key={href}
                  href={`#${href}`}
                  className="ui-pill border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-linear-to-r from-xii-green via-eng-green to-growth-lime"
        />
      </section>

      {/* Health & Safety */}
      <Surface
        treatment="light-ambient"
        id="safety"
        aria-labelledby="safety-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              HEALTH &amp; SAFETY
            </p>
            <h2
              id="safety-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              Shared safety starts with{" "}
              <span className="text-xii-green">clear responsibilities.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-carbon/80 sm:text-[16.5px]">
              XII Energy is committed to complying with applicable health and
              safety legislation while eliminating or minimising hazards so far
              as reasonably practicable.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <DisclosureCard
              icon={ShieldCheck}
              label="Company commitment"
              title="A safe and healthy workplace"
              items={[...qhse.safetyCommitments]}
            />
            <DisclosureCard
              icon={Users}
              label="Worker responsibility"
              title="Care, procedure, and participation"
              items={[...qhse.workerResponsibilities]}
            />
          </div>
        </div>
      </Surface>

      {/* Environment & QHSE Management */}
      <Surface
        treatment="dark-authority"
        id="environment"
        grid
        hairline
        aria-labelledby="environment-heading"
        className="rounded-t-[30px] py-16 sm:py-20 lg:rounded-t-[56px] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-growth-lime">
              ENVIRONMENT &amp; QHSE SYSTEM
            </p>
            <h2
              id="environment-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white"
            >
              Environmental care and{" "}
              <span className="text-growth-lime">continuous improvement.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <DisclosureCard
              dark
              icon={Leaf}
              label="Environmental responsibility"
              title="Protecting lives and local environments"
              items={[...qhse.environmentalResponsibility]}
            />
            <DisclosureCard
              dark
              icon={ClipboardCheck}
              label="QHSE management"
              title="Standards, competence, and review"
              items={[...qhse.managementSystem]}
            />
          </div>
        </div>
      </Surface>

      {/* Corporate Social Responsibility */}
      <Surface
        treatment="technical-precision"
        id="csr"
        aria-labelledby="csr-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-eng-green">
              CORPORATE SOCIAL RESPONSIBILITY
            </p>
            <h2
              id="csr-heading"
              className="mt-3 font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-abyssal"
            >
              Focuses for{" "}
              <span className="text-xii-green">
                responsible business conduct.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-carbon/80 sm:text-[16.5px]">
              XII Energy upholds respect for human and cultural diversity and
              works to eradicate discrimination, degrading labour, child labour,
              and forced labour.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {csrFocuses.map((item) => (
              <article
                key={item.code}
                className="group ui-card-light m-press-card flex flex-col justify-between rounded-2xl border border-light-steel/70 p-7 transition-all duration-300 ease-[var(--ease-hydraulic)] hover:-translate-y-0.5 hover:border-xii-green/80 hover:shadow-[0_12px_28px_rgba(13,122,56,0.08)]"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-xii-green">
                    CSR / {item.code}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-abyssal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-industrial-grey">
                    {item.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-6 h-[2px] w-9 bg-xii-green transition-all duration-300 ease-[var(--ease-hydraulic)] group-hover:w-14"
                />
              </article>
            ))}
          </div>
        </div>
      </Surface>

      <ContactCta />
    </>
  );
}
