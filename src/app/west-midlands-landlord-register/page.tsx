import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("west-midlands-landlord-register");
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
          "Complete 10-minute plain-English guide covering West Midlands' 14 March 2027 deadline, all 9 England regions, pro-rated £65 fees, the strict 28-day rule, silent joint owners, and paper certificates.",
        uploadDate: "2026-12-28T16:22:00Z",
        durationIso: "PT10M8S",
        heading: "Watch: Complete 10-Minute England Landlord Register Guide (West Midlands & All 9 Regions)",
      }}
    />
  );
}
