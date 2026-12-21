import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LegalDocument } from "@/data/legal";
import { PageHero } from "@/components/ui/page-hero";
import { Surface } from "@/components/ui/surface";

export function LegalPageView({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHero
        eyebrow={doc.eyebrow}
        title={doc.title}
        description={
          doc.sections
            ? `Last updated: ${doc.lastUpdated ?? "Current"}`
            : "Notice status: pending formal publication."
        }
        breadcrumbs={[{ label: doc.title }]}
        domain="Corporate Authority"
      />

      <Surface
        treatment="light-ambient"
        aria-labelledby="legal-content-heading"
        className="py-[72px] sm:py-20 lg:py-24"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-8 lg:px-10">
          {doc.sections ? (
            <div className="space-y-10">
              <h2 id="legal-content-heading" className="sr-only">
                {doc.title} Content
              </h2>
              {doc.sections.map((section) => (
                <article key={section.heading}>
                  <h3 className="font-heading font-bold text-xl text-abyssal">
                    {section.heading}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.7] text-industrial-grey whitespace-pre-line">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="surface-card-ambient p-8 rounded-xs">
              <h2
                id="legal-content-heading"
                className="font-heading font-bold text-2xl text-abyssal"
              >
                This page is being finalised.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.68] text-industrial-grey">
                Approved legal copy for {doc.title} will be published here
                shortly. If you have questions in the meantime, please contact
                our team directly.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xs bg-xii-green hover:bg-eng-green text-white text-sm font-semibold transition-colors min-h-11"
                >
                  <span>Contact XII Energy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </Surface>
    </>
  );
}
