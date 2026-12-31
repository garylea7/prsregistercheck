import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("prs-database-fines-and-fees");
export const metadata: Metadata = {
  title: { absolute: guide.metaTitle },
  description: guide.metaDescription,
  alternates: { canonical: `/${guide.slug}/` },
};

export default function Page() {
  return (
    <GuidePageView
      guide={guide}
      video={{
        videoId: "PdFRMEWYWwg",
        title: "6 Things Now Illegal for England Landlords in 2027 (Up to £7,000 Fines)",
        description:
          "85-second British-voiced plain-English briefing on the 6 rules that can now trigger civil penalties up to £7,000 each for private landlords in England under the Renters' Rights Act 2025 and the new GOV.UK Register your rental property service (PRS Database).",
        uploadDate: "2026-12-31T11:00:00Z",
        durationIso: "PT1M25S",
        heading: "Watch: 6 Things Now Illegal for England Landlords in 2027 (Up to £7,000 Fines)",
      }}
    />
  );
}
