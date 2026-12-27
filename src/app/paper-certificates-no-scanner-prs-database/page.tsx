import type { Metadata } from "next";
import { GuidePageView } from "@/components/guide-page-view";
import { getGuideBySlug } from "@/lib/guides-data";

const guide = getGuideBySlug("paper-certificates-no-scanner-prs-database");
export const metadata: Metadata = {
  title: { absolute: guide.metaTitle },
  description: guide.metaDescription,
  alternates: { canonical: `/${guide.slug}/` },
};

export default function Page() {
  return <GuidePageView guide={guide} />;
}
