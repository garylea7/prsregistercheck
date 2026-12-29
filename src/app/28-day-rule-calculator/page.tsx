import type { Metadata } from "next";
import Link from "next/link";
import { PackOfferCard } from "@/components/pack-offer-card";
import { TwentyEightDayTool } from "@/components/twenty-eight-day-tool";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "PRS Database 28-Day Rule Calculator (Free UK Alert)" },
  description:
    "Calculate your exact 28-day GOV.UK landlord register cut-off for missing certificates or tenancy changes and save a free .ics alert.",
  alternates: { canonical: "/28-day-rule-calculator/" },
};

export default function TwentyEightDayCalculatorPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Free Landlord Tool · 28-Day Rule</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
        England PRS Database 28-Day Rule Cut-Off Calculator
      </h1>
      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
        Under GOV.UK&apos;s Register your rental property rules, you have strictly <strong>28 days</strong> to upload
        outstanding Gas Safety, EICR, EPC, or tenancy records after initial registration — and <strong>28 days</strong>{" "}
        to report any future change or expiry. Pick your date below to see your exact cut-off and save a free calendar
        alert.
      </p>

      <TwentyEightDayTool />

      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/prs-phone-scan-3step-proof.png"
          alt="How England landlords with paper Gas Safety and EICR certificates scan multi-page documents into GOV.UK upload-ready PDFs in 60 seconds using iPhone Notes or Android Google Drive"
          width={1280}
          height={720}
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          Have paper Gas Safety or EICR certificates and no scanner? Scan all pages into one crisp PDF on your phone
          in 60 seconds before Day 28 — or call MHCLG&apos;s paper support line on 030 3444 7000.
        </figcaption>
      </figure>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 space-y-2">
        <h2 className="text-lg font-bold text-[#0A2E25]">Why missing Day 28 is dangerous</h2>
        <p>
          GOV.UK warns that if outstanding documents are not supplied within 28 days, your property registration{" "}
          <strong>may be deactivated</strong> — leaving a tenanted property unregistered (risking civil penalties up to{" "}
          <strong>£7,000</strong>). Even if a letting agent is uploading records for you, the landlord stays legally
          responsible for meeting the 28-day deadline.
        </p>
        <p className="text-xs text-slate-500">
          Source:{" "}
          <a href={site.govSources.guidance.href} target="_blank" rel="noreferrer" className="underline">
            {site.govSources.guidance.title}
          </a>{" "}
          · <Link href="/prs-database-28-day-rule/" className="underline">Read full 28-day guide</Link>
        </p>
      </div>

      <YouTubeEmbed
        videoId="fRumyai80TQ"
        title="England Landlord Register 2027 (PRS Database): Deadlines, 28-Day Rule & £65 Fee"
        description="83-second plain-English summary covering England's strict 28-day PRS Database rule, regional deadlines, silent joint owners, and £65 pro-rated fees."
        uploadDate="2026-12-28T13:00:00Z"
        durationIso="PT1M23S"
        heading="Watch: The 28-Day Rule & Regional Deadlines in 83 Seconds"
      />

      <PackOfferCard compact />
    </article>
  );
}
