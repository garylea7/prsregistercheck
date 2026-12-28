import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("east-of-england-landlord-register");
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
        videoId: "sMPZFoghfpM",
        title: "England Landlord Register 2027 (PRS Database): Complete Guide to Deadlines, £65 Fee & 28-Day Rule",
        description:
          "Complete 10-minute plain-English guide covering East of England opening 15 January 2027 (deadline 14 April 2027), pro-rated £65 fees, the strict 28-day rule, and hidden GOV.UK traps.",
        uploadDate: "2026-12-28T16:22:00Z",
        durationIso: "PT10M8S",
        heading: "Watch: Complete 10-Minute England Landlord Register Guide (East of England Opens 15 Jan)",
      }}
    />
  );
}
