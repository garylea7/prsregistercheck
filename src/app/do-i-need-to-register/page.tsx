import type { Metadata } from "next";
import { EdgeCaseCheckerTool } from "@/components/edge-case-checker-tool";
import { PackOfferCard } from "@/components/pack-offer-card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Do I Need to Register? England PRS Edge-Case Checker" },
  description:
    "Check awkward England landlord register edge cases: silent joint owners, expired EPCs, granny annexes, lodgers, paper certs, and HMOs.",
  alternates: { canonical: "/do-i-need-to-register/" },
};

export default function DoINeedToRegisterPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">60-Second Awkward Edge-Case Checker</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
        Do I Have to Register? Check Awkward Landlord Edge Cases
      </h1>
      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
        Tap the situation that matches yours below to see the verified GOV.UK position — from spouses not listed on the
        tenancy agreement to expired EPCs, granny annexes, lodgers, Limited Companies, and paper certificates.
      </p>

      <EdgeCaseCheckerTool />

      <p className="text-xs text-slate-500">
        Verified against{" "}
        <a href={site.govSources.guidance.href} target="_blank" rel="noreferrer" className="underline">
          {site.govSources.guidance.title}
        </a>
        . {site.disclaimer}
      </p>

      <PackOfferCard compact />
    </article>
  );
}
