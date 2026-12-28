import type { Metadata } from "next";
import { CheatSheetSignupBox } from "@/components/cheat-sheet-signup-box";
import { PackOfferCard } from "@/components/pack-offer-card";
import { ReadinessChecklistTool } from "@/components/readiness-checklist-tool";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "England Landlord Register Readiness Score Checklist (2027)" },
  description:
    "Interactive 8-point GOV.UK PRS Database readiness checklist for English landlords. Score your preparedness and print a clean PDF.",
  alternates: { canonical: "/readiness-checklist/" },
};

export default function ReadinessChecklistPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <header className="space-y-2">
        <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Free Interactive Tool · Zero Login</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
          England PRS Database Readiness Score Checklist (2027)
        </h1>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          Tick off what you already have ready before opening GOV.UK One Login. Getting all 8 items lined up upfront
          prevents triggering a stressful 28-day incomplete-registration clock.
        </p>
      </header>

      <ReadinessChecklistTool />

      <CheatSheetSignupBox compact />
      <PackOfferCard compact />
      <p className="text-xs text-slate-500">{site.disclaimer}</p>
    </article>
  );
}
