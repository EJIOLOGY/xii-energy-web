import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSolutionBySlug } from "@/data/solutions";
import { SolutionDetailView } from "@/components/solutions/solution-detail-view";

const pillar = getSolutionBySlug("power-generation-distribution");

export const metadata: Metadata = pillar
  ? {
      title: pillar.title,
      description: pillar.summary,
      alternates: { canonical: pillar.href },
      openGraph: {
        title: `${pillar.title} | XII Energy`,
        description: pillar.summary,
        url: pillar.href,
      },
    }
  : {};

export default function PowerGenerationDistributionPage() {
  if (!pillar) notFound();
  return <SolutionDetailView pillar={pillar} />;
}
