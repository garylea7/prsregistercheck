"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Printer } from "lucide-react";
import { PRS_REGIONS } from "@/lib/prs-rules";
import { site } from "@/lib/site";

const CHECK_ITEMS = [
  { id: "onelogin", label: "GOV.UK One Login ready (separate One Login per Limited Company / SPV)" },
  { id: "joint", label: "All co-owners / spouses entitled to possession ready to register (even if not on AST)" },
  { id: "details", label: "Property address, bedroom count, occupancy & England/Wales correspondence address" },
  { id: "contacts", label: "Contact details for managing agents, superior landlords & freeholders" },
  { id: "gas", label: "Current Gas Safety Certificate (CP12) saved as a clean PDF (or confirmed no gas)" },
  { id: "eicr", label: "Valid 5-Year Electrical Installation Condition Report (EICR) saved as a clean PDF" },
  { id: "epc", label: "Most recent EPC details (+ HMO or selective council licence details if applicable)" },
  { id: "tenancy", label: "Current tenancy start date, rent figure & personal card ready for £65 pro-rata fee" },
];

export function ReadinessChecklistTool() {
  const [regionId, setRegionId] = useState(PRS_REGIONS[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const region = PRS_REGIONS.find((r) => r.id === regionId) ?? PRS_REGIONS[0];
  const doneCount = CHECK_ITEMS.filter((c) => checked[c.id]).length;
  const pct = Math.round((doneCount / CHECK_ITEMS.length) * 100);

  function toggle(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <label htmlFor="rc-region" className="block text-xs font-bold tracking-wider text-slate-600 uppercase">
              Select Property Region
            </label>
            <select
              id="rc-region"
              value={regionId}
              onChange={(e) => setRegionId(e.target.value as typeof regionId)}
              className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900"
            >
              {PRS_REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} (Deadline: {r.endLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="text-right">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">Register-Ready Score</p>
            <p className="text-2xl font-extrabold text-[#0A2E25]">
              {pct}% <span className="text-sm font-semibold text-[#0F4C3A]">({doneCount}/{CHECK_ITEMS.length})</span>
            </p>
          </div>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#0F4C3A] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="space-y-2.5">
          {CHECK_ITEMS.map((item) => {
            const isOn = Boolean(checked[item.id]);
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
                  isOn ? "border-emerald-300 bg-emerald-50/70 text-[#0A2E25]" : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isOn}
                  onChange={() => toggle(item.id)}
                  className="mt-1 size-4 accent-[#0F4C3A]"
                />
                <span className={isOn ? "line-through opacity-80" : undefined}>{item.label}</span>
              </label>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold text-slate-700">
            {region.name} deadline: <strong className="text-amber-900">{region.endLabel}</strong> (remember the strict
            28-day rule if any item is missing!)
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-800 hover:bg-slate-50"
            >
              <Printer className="size-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <a
              href={site.product.checkoutUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#E8B931] px-4 text-xs font-extrabold text-[#0A2E25] hover:bg-[#f2ca52]"
            >
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              Track Portfolio in Excel/Sheets (£27) →
            </a>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Need help scanning paper certificates?{" "}
        <Link href="/paper-certificates-no-scanner-prs-database/" className="font-semibold text-[#0F4C3A] underline">
          Read our 60-second smartphone PDF guide →
        </Link>
      </p>
    </div>
  );
}
