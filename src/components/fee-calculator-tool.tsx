"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { calculatePrsProRataFee } from "@/lib/prs-rules";

export function FeeCalculatorTool() {
  const [regDate, setRegDate] = useState("2027-01-15");
  const [count, setCount] = useState(1);

  const res = calculatePrsProRataFee(regDate, count);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="fee-date" className="block text-xs font-bold tracking-wider text-slate-700 uppercase">
            1. Planned first registration date
          </label>
          <input
            id="fee-date"
            type="date"
            value={regDate}
            min="2026-12-15"
            max="2028-12-31"
            onChange={(e) => setRegDate(e.target.value)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="prop-count" className="block text-xs font-bold tracking-wider text-slate-700 uppercase">
            2. Number of occupied England rental properties
          </label>
          <input
            id="prop-count"
            type="number"
            min={1}
            max={200}
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-[11px] font-bold tracking-wider text-emerald-900 uppercase">Year-1 Fee Per Property</p>
          <p className="mt-1 text-2xl font-extrabold text-[#0A2E25]">£{res.perPropertyGbp.toFixed(2)}</p>
          <p className="mt-0.5 text-xs text-emerald-800">
            {res.isProRated ? `${res.freeDays} free rollout days deducted` : "Full £65 annual rate"}
          </p>
        </div>

        <div className="rounded-xl border border-[#0F4C3A]/30 bg-[#0A2E25] p-4 text-white">
          <p className="text-[11px] font-bold tracking-wider text-[#E8B931] uppercase">
            Total Payable ({count} {count === 1 ? "Property" : "Properties"})
          </p>
          <p className="mt-1 text-2xl font-extrabold text-white">£{res.totalGbp.toFixed(2)}</p>
          <p className="mt-0.5 text-xs text-emerald-100/80">0% VAT · Tax-deductible expense</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">Annual Renewal Date</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">{res.renewalDateIso}</p>
          <p className="mt-0.5 text-xs text-slate-600">All properties share this renewal date</p>
        </div>
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
        <Calculator className="mt-0.5 size-4 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
        <span>
          Uses GOV.UK&apos;s exact published rollout formula: <code>(£65 / {res.yearLength}) × ({res.yearLength} − {res.freeDays})</code>,
          always rounded down to 2 decimal places. Days before <strong>15 November 2027</strong> are disregarded. You
          must pay for each property separately (letting agents cannot pay on your behalf).
        </span>
      </p>
    </div>
  );
}
