import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("joint-landlords-prs-database");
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
        videoId: "SBvXGRY9lTs",
        title: "England Landlord Register 2027: Is Your Home Address Public? + Joint Owners",
        description:
          "51-second British-voiced plain-English briefing answering the #1 and #2 England PRS Database questions: private home address, phone, email, and DOB are NOT published publicly, and silent joint owners/spouses must register individually while paying only ONE £65 property fee.",
        uploadDate: "2027-01-01T17:37:00Z",
        durationIso: "PT51S",
        heading: "Watch: 51-Second Answer — Privacy Rules & Joint Owners (One £65 Fee)",
      }}
    />
  );
}
