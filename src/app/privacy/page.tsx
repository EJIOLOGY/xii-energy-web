import type { Metadata } from "next";
import { LEGAL_DOCUMENTS } from "@/data/legal";
import { LegalPageView } from "@/components/legal/legal-page-view";

const doc = LEGAL_DOCUMENTS.privacy;

export const metadata: Metadata = {
  title: doc.title,
  description: `XII Energy and Resources Limited — ${doc.title}.`,
  alternates: { canonical: "/privacy" },
  robots: doc.sections
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function PrivacyPage() {
  return <LegalPageView doc={doc} />;
}
