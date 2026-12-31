import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("prs-database-28-day-rule");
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
          "85-second British-voiced plain-English briefing covering the strict 28-day certificate upload rule, silent joint owners, GOV.UK Form 4A rent increases, and the 3-month regional PRS Database windows carrying civil penalties up to £7,000.",
        uploadDate: "2026-12-31T11:00:00Z",
        durationIso: "PT1M25S",
        heading: "Watch: 6 Rules Carrying £7,000 Fines (Including the 28-Day Certificate Rule)",
      }}
    />
  );
}
