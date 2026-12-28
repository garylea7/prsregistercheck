import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("birmingham-landlord-register");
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
          "Complete 10-minute plain-English guide for Birmingham and West Midlands landlords ahead of the 14 March 2027 PRS Database deadline.",
        uploadDate: "2026-12-28T16:22:00Z",
        durationIso: "PT10M8S",
        heading: "Watch: Complete 10-Minute England Landlord Register Guide (Birmingham 14 Mar Deadline)",
      }}
    />
  );
}
