import type { Metadata } from "next";
import { FeeCalculatorTool } from "@/components/fee-calculator-tool";
import { PackOfferCard } from "@/components/pack-offer-card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Landlord Registration Fee England (£65 Tax Deductible?)" },
  description:
    "Calculate your exact GOV.UK pro-rated £65 Register your rental property fee for 2027 — 0% VAT and tax deductible. Free UK calculator.",
  alternates: { canonical: "/fee-calculator/" },
};

export default function FeeCalculatorPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Free GOV.UK Rollout Formula</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
        England Landlord Register Pro-Rated £65 Fee Calculator
      </h1>
      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
        The annual PRS Database fee is <strong>£65 per property</strong> (0% VAT and tax-deductible), with{" "}
        <strong>£0</strong> charged for landlord registration or updates. During the 15 December 2026 – 14 November 2027
        rollout, GOV.UK pro-rates your first year by deducting every day before <strong>15 November 2027</strong>.
      </p>

      <FeeCalculatorTool />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 space-y-2">
        <h2 className="text-lg font-bold text-[#0A2E25]">Is the £65 landlord registration fee tax deductible?</h2>
        <p>
          <strong>Yes.</strong> GOV.UK&apos;s official <em>Register your rental property</em> guidance explicitly
          confirms that the £65 annual property fee is <strong>not subject to VAT</strong> and{" "}
          <strong>is tax-deductible</strong> as an allowable property expense when you complete your UK Self Assessment
          or Making Tax Digital tax return.
        </p>

        <h2 className="pt-2 text-lg font-bold text-[#0A2E25]">Verified GOV.UK Worked Examples</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>15 December 2026:</strong> 335 free days → <code>(£65 / 365) × 30</code> = <strong>£5.34</strong> (rounded down)</li>
          <li><strong>25 June 2027:</strong> 143 free days (366-day leap span) → <code>(£65 / 366) × 223</code> = <strong>£39.60</strong></li>
          <li><strong>15 November 2027 onwards:</strong> Full annual rate of <strong>£65.00 per property</strong></li>
        </ul>
        <p className="pt-1 text-xs text-slate-500">
          Remember: you pay for each property separately (Card, Apple Pay, Google Pay) and{" "}
          <strong>cannot delegate payment to a letting agent</strong>. {site.disclaimer}
        </p>
      </div>

      <PackOfferCard compact />
    </article>
  );
}
