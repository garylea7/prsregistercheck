"use client";

import { useState } from "react";

interface SampleTab {
  id: string;
  label: string;
  note: string;
  headers: string[];
  rows: string[][];
}

const SAMPLE_TABS: SampleTab[] = [
  {
    id: "01_Portfolio",
    label: "01_Portfolio_Rollout",
    note: "Pick the property's England region -> GOV.UK opening date, legal deadline, days left & £65 budget calculate automatically.",
    headers: ["ID", "Property", "Region", "Legal Deadline", "Annual Fee", "Status"],
    rows: [
      ["P01", "14 Oak St, Birmingham (B1)", "West Midlands", "14 Mar 2027", "£65.00", "In Progress"],
      ["P02", "Flat 2, Mill Rd, Cambridge (CB1)", "East of England", "14 Apr 2027", "£65.00", "Not Started"],
      ["P03", "8 King St, Wigan (WN5)", "North West", "14 Aug 2027", "£65.00", "Not Started"],
    ],
  },
  {
    id: "02_Docs",
    label: "02_Document_Checklist",
    note: "Spot missing certificates BEFORE opening GOV.UK One Login so you avoid triggering a 28-day incomplete clock.",
    headers: ["Property", "Gas (CP12)", "EICR", "EPC", "Tenancy/Rent", "% Ready"],
    rows: [
      ["14 Oak St, Birmingham", "Ready", "Ready", "Missing", "Ready", "86%"],
      ["Flat 2, Cambridge", "N/A", "Ready", "Ready", "Ready", "100%"],
    ],
  },
  {
    id: "03_28Day",
    label: "03_28_Day_Rule_Tracker",
    note: "Enter any missing-doc upload or tenancy/certificate change date -> exact +28 day GOV.UK cut-off & status update live.",
    headers: ["Property", "Trigger Event", "Event Date", "28-Day Cut-Off", "Updated?", "Alert Status"],
    rows: [
      ["14 Oak St", "Initial reg — EICR pending", "10 Jan 2027", "07 Feb 2027", "No", "ON TRACK"],
      ["Flat 2, CB1", "Gas Safety CP12 renewed", "02 Feb 2027", "02 Mar 2027", "Yes", "COMPLETE"],
    ],
  },
  {
    id: "04_Expiries",
    label: "04_Certificate_Expiries",
    note: "Never miss a 12-month Gas Safety, 5-year EICR, 10-year EPC (+ Band E flag), or HMO licence renewal.",
    headers: ["Property", "Gas Expiry", "EICR Expiry", "EPC Expiry", "Band", "Alert"],
    rows: [
      ["14 Oak St", "01 May 2027", "15 Sep 2029", "10 Mar 2028", "C", "OK"],
      ["8 King St", "18 Jan 2027", "04 Nov 2028", "Expired (ongoing)", "D", "RENEW <=45d"],
    ],
  },
  {
    id: "05_Joint",
    label: "05_Joint_Owners_&_Agents",
    note: "Logs silent spouses/co-owners (required even if not on AST) + separate GOV.UK One Logins for Ltd Co (SPV) portfolios.",
    headers: ["Name / Entity", "Role", "Properties", "One Login Account", "Status"],
    rows: [
      ["Co-Owner / Spouse", "Joint Individual", "P01 (Oak St)", "Personal One Login #2", "Pending Invite"],
      ["Oak Lettings Ltd", "Ltd Co (SPV)", "P02 (Cambridge)", "Company One Login", "Active"],
    ],
  },
  {
    id: "06_Audit",
    label: "06_Audit_&_Summary",
    note: "Live weekly portfolio summary pulling automatic counts and annual £65 fee totals across all tabs.",
    headers: ["Portfolio Metric", "Live Figure", "Target"],
    rows: [
      ["Total England Properties Tracked", "3", "Match all occupied lets"],
      ["Estimated Full Annual £65 Fee Budget", "£195.00", "0% VAT · Tax-deductible"],
      ["OVERDUE 28-Day Rule Items", "0", "Always keep at 0!"],
    ],
  },
];

export function PackTabPreview() {
  const [activeId, setActiveId] = useState(SAMPLE_TABS[0].id);
  const tab = SAMPLE_TABS.find((t) => t.id === activeId) ?? SAMPLE_TABS[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-extrabold tracking-wider text-[#0F4C3A] uppercase">
          Interactive Sample Preview — Click Inside All 7 Tabs
        </p>
        <span className="text-[11px] font-medium text-slate-500">Zero macros · Excel &amp; Google Sheets</span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Sample workbook tabs">
        {SAMPLE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === tab.id}
            onClick={() => setActiveId(t.id)}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
              t.id === tab.id
                ? "bg-[#0A2E25] text-[#E8B931]"
                : "border border-slate-200 bg-white text-slate-700 hover:border-[#0F4C3A]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-600">{tab.note}</p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
          <thead>
            <tr className="bg-[#0A2E25] text-white">
              {tab.headers.map((h) => (
                <th key={h} className="px-3 py-2 font-bold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {tab.rows.map((r, i) => (
              <tr key={i} className={i % 2 === 1 ? "bg-slate-50/70" : undefined}>
                {r.map((cell, ci) => (
                  <td key={ci} className="px-3 py-2 text-slate-800">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
