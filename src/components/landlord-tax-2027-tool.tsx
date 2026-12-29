"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, AlertTriangle, ArrowRight } from "lucide-react";
import { calculatePropertyTax2027 } from "@/lib/property-tax-2027";
import { site } from "@/lib/site";

function gbp(n: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 2,
  }).format(n);
}

export function LandlordTax2027Tool() {
  const [otherIncome, setOtherIncome] = useState("42000");
  const [netRentalProfit, setNetRentalProfit] = useState("14000");
  const [mortgageInterest, setMortgageInterest] = useState("4000");
  const [propertyCount, setPropertyCount] = useState("1");

  const result = useMemo(() => {
    return calculatePropertyTax2027({
      otherIncome: Number(otherIncome) || 0,
      netRentalProfit: Number(netRentalProfit) || 0,
      mortgageInterest: Number(mortgageInterest) || 0,
      propertyCount: Number(propertyCount) || 0,
    });
  }, [otherIncome, netRentalProfit, mortgageInterest, propertyCount]);

  const estimatedGrossHint = (Number(netRentalProfit) || 0) + (Number(mortgageInterest) || 0);

  return (
    <section
      aria-label="2027/28 UK Landlord Property Tax Rise Calculator"
      className="rounded-2xl border-2 border-[#0F4C3A]/25 bg-white p-6 shadow-sm space-y-6"
    >
      <div className="flex items-center gap-2 text-[#0F4C3A]">
        <Calculator className="size-5" aria-hidden="true" />
        <h2 className="text-lg font-extrabold text-[#0A2E25]">
          Compare Your 2026/27 vs 2027/28 Property Tax Bill (England, Wales &amp; NI)
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            Other Taxable Income (£/year)
          </span>
          <input
            type="number"
            min={0}
            step={500}
            value={otherIncome}
            onChange={(e) => setOtherIncome(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#0A2E25] focus:border-[#0F4C3A] focus:outline-none"
          />
          <span className="block text-[11px] text-slate-500">
            PAYE salary, self-employment profit, or pension before tax.
          </span>
        </label>

        <label className="block space-y-1.5">
          <span className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            Net Rental Profit Before Mortgage Interest (£/year)
          </span>
          <input
            type="number"
            min={0}
            step={250}
            value={netRentalProfit}
            onChange={(e) => setNetRentalProfit(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#0A2E25] focus:border-[#0F4C3A] focus:outline-none"
          />
          <span className="block text-[11px] text-slate-500">
            Gross rent minus allowable costs (repairs, agent fees, insurance, £65 PRS fee).
          </span>
        </label>

        <label className="block space-y-1.5">
          <span className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            Annual Residential Mortgage Interest (£/year)
          </span>
          <input
            type="number"
            min={0}
            step={250}
            value={mortgageInterest}
            onChange={(e) => setMortgageInterest(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#0A2E25] focus:border-[#0F4C3A] focus:outline-none"
          />
          <span className="block text-[11px] text-slate-500">
            Section 24 tax credit aligns with property basic rate (20% → 24%). Enter 0 if unmortgaged.
          </span>
        </label>

        <label className="block space-y-1.5">
          <span className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            England Rental Properties (PRS Database £65/yr)
          </span>
          <input
            type="number"
            min={0}
            max={500}
            step={1}
            value={propertyCount}
            onChange={(e) => setPropertyCount(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#0A2E25] focus:border-[#0F4C3A] focus:outline-none"
          />
          <span className="block text-[11px] text-slate-500">
            Shows the new £65/property/year England Landlord Register fee alongside your tax rise.
          </span>
        </label>
      </div>

      {/* Headline Result Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
            2026/27 Property Tax
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0A2E25]">
            {gbp(result.year2026_27.netPropertyTax)}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            20% / 40% / 45% rates (20% Section 24 credit)
          </p>
        </div>

        <div className="rounded-xl border-2 border-[#0F4C3A]/35 bg-emerald-50/70 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#0F4C3A]">
            2027/28 Property Tax (From 6 Apr 2027)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0A2E25]">
            {gbp(result.year2027_28.netPropertyTax)}
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            24% / 44% / 49% rates (24% Section 24 credit)
          </p>
        </div>

        <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
            Extra Tax From April 2027
          </p>
          <p className="mt-1 text-2xl font-extrabold text-amber-950">
            +{gbp(result.extraTaxAnnual)}/yr
          </p>
          <p className="mt-1 text-[11px] font-semibold text-amber-900">
            +{gbp(result.extraTaxMonthly)}/month · Top rate: {result.effectiveMarginalRate2027}%
          </p>
        </div>
      </div>

      {/* Band-by-Band Breakdown Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#0A2E25] text-white">
            <tr>
              <th className="px-3.5 py-2.5 font-bold">Rental Profit Band</th>
              <th className="px-3.5 py-2.5 font-bold">Taxable Slice</th>
              <th className="px-3.5 py-2.5 font-bold">2026/27</th>
              <th className="px-3.5 py-2.5 font-bold">2027/28</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
            <tr>
              <td className="px-3.5 py-2.5 font-semibold">Basic Rate (20% → 24%)</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2027_28.basicSlice)}</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2026_27.basicSlice * 0.2)}</td>
              <td className="px-3.5 py-2.5 font-semibold text-[#0A2E25]">
                {gbp(result.year2027_28.basicSlice * 0.24)}
              </td>
            </tr>
            <tr>
              <td className="px-3.5 py-2.5 font-semibold">Higher Rate (40% → 44%)</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2027_28.higherSlice)}</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2026_27.higherSlice * 0.4)}</td>
              <td className="px-3.5 py-2.5 font-semibold text-[#0A2E25]">
                {gbp(result.year2027_28.higherSlice * 0.44)}
              </td>
            </tr>
            <tr>
              <td className="px-3.5 py-2.5 font-semibold">Additional Rate (45% → 49%)</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2027_28.additionalSlice)}</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2026_27.additionalSlice * 0.45)}</td>
              <td className="px-3.5 py-2.5 font-semibold text-[#0A2E25]">
                {gbp(result.year2027_28.additionalSlice * 0.49)}
              </td>
            </tr>
            <tr className="bg-slate-50">
              <td className="px-3.5 py-2.5 font-semibold">Less Section 24 Mortgage Credit (20% → 24%)</td>
              <td className="px-3.5 py-2.5">{gbp(Number(mortgageInterest) || 0)}</td>
              <td className="px-3.5 py-2.5 text-emerald-700">−{gbp(result.year2026_27.financeCostCredit)}</td>
              <td className="px-3.5 py-2.5 font-semibold text-emerald-700">
                −{gbp(result.year2027_28.financeCostCredit)}
              </td>
            </tr>
            <tr className="bg-emerald-50/50 font-bold text-[#0A2E25]">
              <td className="px-3.5 py-2.5">Estimated Net Property Income Tax</td>
              <td className="px-3.5 py-2.5">{gbp(result.taxableRentalProfit)}</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2026_27.netPropertyTax)}</td>
              <td className="px-3.5 py-2.5">{gbp(result.year2027_28.netPropertyTax)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Combined 2027 England Landlord Impact Box */}
      <div className="rounded-xl border border-[#0F4C3A]/20 bg-[#F8FAF9] p-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
        <p className="font-extrabold text-[#0A2E25]">
          Your Combined 2027 England Landlord Cost Check
        </p>
        <p>
          Extra 2027/28 property income tax (<strong>+{gbp(result.extraTaxAnnual)}</strong>) + England
          Landlord Register annual fee for {Math.max(0, Math.floor(Number(propertyCount) || 0))}{" "}
          {Math.floor(Number(propertyCount) || 0) === 1 ? "property" : "properties"} (
          <strong>{gbp(result.prsAnnualFeeGbp)}/year</strong>, tax-deductible allowable expense) ={" "}
          <strong className="text-[#0A2E25]">{gbp(result.combinedAnnualHit)}/year</strong>.
        </p>

        {estimatedGrossHint >= 25_000 && (
          <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-950">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              <strong>April 2027 Making Tax Digital check:</strong> HMRC tests your{" "}
              <strong>gross</strong> rental + self-employment income before expenses (over £30,000 from
              6 April 2027).{" "}
              <a
                href="https://mtdchecker.com/quick-check/"
                target="_blank"
                rel="noreferrer"
                className="font-bold underline"
              >
                Check your MTD date in 15 seconds →
              </a>
            </span>
          </p>
        )}

        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link
            href="/#postcode-check"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F4C3A] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#0A2E25]"
          >
            Check Your England Register Deadline <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/register-ready-pack/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F4C3A]/30 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0A2E25] hover:bg-emerald-50"
          >
            See the £27 Register-Ready Pack →
          </Link>
        </div>
      </div>

      <p className="text-[11px] text-slate-500">
        Runs 100% locally in your browser (zero cookies, zero login). Illustrative estimate for individuals in
        England, Wales &amp; Northern Ireland using £12,570 Personal Allowance (tapered above £100,000). Scotland
        sets devolved income tax rates; limited companies pay Corporation Tax. {site.disclaimer}
      </p>
    </section>
  );
}
