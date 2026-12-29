import type { MetadataRoute } from "next";
import { PRS_GUIDES } from "@/lib/guides-data";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/28-day-rule-calculator/",
    "/fee-calculator/",
    "/landlord-tax-calculator-2027/",
    "/do-i-need-to-register/",
    "/readiness-checklist/",
    "/register-ready-pack/",
    "/embed-widget/",
    "/guides/",
    "/faq/",
    "/about/",
    "/privacy/",
    "/terms/",
  ];

  const guideRoutes = PRS_GUIDES.map((g) => `/${g.slug}/`);
  const all = [...staticRoutes, ...guideRoutes];

  return all.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date("2026-12-29T12:00:00Z"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
