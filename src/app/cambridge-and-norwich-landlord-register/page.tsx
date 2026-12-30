import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("cambridge-and-norwich-landlord-register");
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
        videoId: "PaIHn6dYY1Q",
        title: "East of England Landlords: New GOV.UK Register Opens 15 Jan 2027 (£7k Fines)",
        description:
          "77-second British-voiced plain-English briefing for Cambridgeshire, Norfolk, and Suffolk landlords ahead of the 15 January 2027 GOV.UK PRS Database opening (legal deadline 14 April 2027), £65 pro-rated fee, strict 28-day rule, and April 2027 property tax rise.",
        uploadDate: "2026-12-30T09:35:00Z",
        durationIso: "PT1M17S",
        heading: "Watch: 77-Second Briefing for Cambridge & Norwich Landlords (Opens 15 Jan 2027)",
      }}
    />
  );
}
