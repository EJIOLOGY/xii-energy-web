import type { Metadata } from "next";
import Image from "next/image";
import { ClipboardCheck, Leaf, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { ContactCta } from "@/components/sections/contact-cta";
import { SectionHeader } from "@/components/ui/section-header";
import { Surface } from "@/components/ui/surface";

export const metadata: Metadata = {
  title: "Sustainability & QHSE",
  description: "Health, safety, environmental responsibility, QHSE management approach, and five CSR core focuses of XII Energy and Resources Limited.",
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
    <details className={`group ui-card-${dark ? "dark" : "light"} m-press-card h-full p-7 sm:p-8`}>
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <div className="flex items-start justify-between gap-5">
          <div>
            <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${dark ? "border-growth-lime/40 text-growth-lime" : "border-xii-green/25 text-xii-green"}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className={`mt-5 type-eyebrow ${dark ? "text-growth-lime" : "text-xii-green"}`}>{label}</p>
            <h3 className={`mt-3 type-card-title ${dark ? "text-white" : "text-carbon"}`}>{title}</h3>
          </div>
          <span className={`mt-1 text-xl transition-transform duration-200 group-open:rotate-45 ${dark ? "text-growth-lime" : "text-xii-green"}`} aria-hidden="true">+</span>
        </div>
      </summary>
      <ul className={`mt-7 space-y-4 border-t pt-6 ${dark ? "border-white/15 text-light-steel" : "border-light-steel text-industrial-grey"}`}>
        {items.map((item) => <li key={item} className="flex gap-3 text-[15px] leading-[1.6]"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-growth-lime" : "bg-xii-green"}`} aria-hidden="true" />{item}</li>)}
      </ul>
    </details>
  );
}

export default function SustainabilityPage() {
  const { qhse, csrFocuses } = SITE_CONFIG;
  return (
    <>
      <section data-surface="dark" className="relative min-h-[92svh] overflow-hidden bg-abyssal text-white">
        <Image src="/images/sustainability-hero.jpeg" alt="Lush green vegetation surrounding solar and energy infrastructure" fill priority quality={90} sizes="100vw" className="object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-abyssal/95 via-abyssal/72 to-abyssal/24" />
        <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-end px-4 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
          <p className="type-eyebrow flex items-center gap-3 text-growth-lime"><span className="h-[2px] w-9 bg-growth-lime" />QHSE &amp; Sustainability</p>
          <h1 className="mt-6 max-w-[13ch] type-hero text-white">Protecting people, <span className="text-growth-lime">communities,</span> and operational integrity.</h1>
          <p className="mt-6 max-w-[49ch] text-[18px] leading-[1.55] text-light-steel sm:text-[20px]">XII Energy&apos;s Quality, Health, Safety, and Environmental approach centres on practical hazard prevention, workforce consultation, environmental stewardship, and ethical corporate social responsibility.</p>
          <nav aria-label="Sustainability sections" className="mt-9 flex flex-wrap gap-2.5">{anchors.map(([href, label]) => <a key={href} href={`#${href}`} className="ui-pill border border-white/25 px-5 text-[14px] font-semibold text-white transition-colors hover:border-growth-lime hover:text-growth-lime">{label}</a>)}</nav>
        </div>
      </section>

      <Surface treatment="light-ambient" id="safety" aria-labelledby="safety-heading" className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10"><SectionHeader eyebrow="HEALTH & SAFETY" title="Shared safety starts with clear responsibilities." accent="clear responsibilities." headingId="safety-heading" description="XII Energy is committed to complying with applicable health and safety legislation while eliminating or minimising hazards so far as reasonably practicable." align="center" />
          <div className="mt-10 grid gap-5 lg:grid-cols-2"><DisclosureCard icon={ShieldCheck} label="Company commitment" title="A safe and healthy workplace" items={[...qhse.safetyCommitments]} /><DisclosureCard icon={Users} label="Worker responsibility" title="Care, procedure, and participation" items={[...qhse.workerResponsibilities]} /></div>
        </div>
      </Surface>

      <Surface treatment="dark-authority" id="environment" grid hairline aria-labelledby="environment-heading" className="rounded-t-[30px] py-[var(--space-section)] lg:rounded-t-[56px] lg:py-[var(--space-section-desktop)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10"><SectionHeader eyebrow="ENVIRONMENT & QHSE SYSTEM" title="Environmental care and continuous improvement." accent="continuous improvement." headingId="environment-heading" tone="dark" />
          <div className="mt-10 grid gap-5 lg:grid-cols-2"><DisclosureCard dark icon={Leaf} label="Environmental responsibility" title="Protecting lives and local environments" items={[...qhse.environmentalResponsibility]} /><DisclosureCard dark icon={ClipboardCheck} label="QHSE management" title="Standards, competence, and review" items={[...qhse.managementSystem]} /></div>
        </div>
      </Surface>

      <Surface treatment="technical-precision" id="csr" aria-labelledby="csr-heading" className="py-[var(--space-section)] lg:py-[var(--space-section-desktop)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10"><SectionHeader eyebrow="CORPORATE SOCIAL RESPONSIBILITY" title="Focuses for responsible business conduct." accent="responsible business conduct." headingId="csr-heading" description="XII Energy upholds respect for human and cultural diversity and works to eradicate discrimination, degrading labour, child labour, and forced labour." align="center" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{csrFocuses.map((item) => <article key={item.code} className="ui-card-light m-press-card flex min-h-[220px] flex-col justify-between p-7"><p className="type-eyebrow text-xii-green">CSR / {item.code}</p><div><h3 className="type-card-title text-carbon">{item.title}</h3><p className="mt-3 type-card-body text-industrial-grey">{item.description}</p></div><span className="mt-6 h-0.5 w-9 bg-xii-green" aria-hidden="true" /></article>)}</div>
        </div>
      </Surface>
      <ContactCta />
    </>
  );
}
