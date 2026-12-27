import type { Metadata } from "next";
import Link from "next/link";
import { PackOfferCard } from "@/components/pack-offer-card";
import { PRS_GUIDES } from "@/lib/guides-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "England Landlord Register Guides (PRS Database 2027)" },
  description:
    "Plain-English GOV.UK guides to England's PRS Database: regional deadlines, 28-day rule, expired EPCs, joint landlords, annexes, and fines.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesHubPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="space-y-2">
        <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Plain-English UK Landlord Guides</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
          England PRS Database Guides &amp; Edge Cases
        </h1>
        <p className="text-sm text-slate-600">
          Every guide is verified against official GOV.UK guidance ({site.checkedDate}). {site.disclaimer}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {PRS_GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/${g.slug}/`}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0F4C3A] hover:shadow-sm"
          >
            <div>
              <p className="text-[11px] font-extrabold tracking-wider text-[#0F4C3A] uppercase">{g.eyebrow}</p>
              <h2 className="mt-1.5 text-lg font-extrabold text-[#0A2E25]">{g.h1}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{g.metaDescription}</p>
            </div>
            <p className="mt-4 text-xs font-bold text-[#0F4C3A]">Read guide →</p>
          </Link>
        ))}
      </div>

      <PackOfferCard compact />
    </article>
  );
}
