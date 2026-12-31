"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Calendar, CheckCircle2, ExternalLink, Search } from "lucide-react";
import {
  buildPrsRegionIcs,
  calculatePrsProRataFee,
  getRegionDaysRemaining,
  lookupPostcodeRegion,
  PRS_REGIONS,
  type PostcodeLookupResult,
  type PrsRegion,
} from "@/lib/prs-rules";
import { site } from "@/lib/site";

export function PostcodeCheckerTool({ compact = false }: { compact?: boolean }) {
  const [postcode, setPostcode] = useState("");
  const [result, setResult] = useState<PostcodeLookupResult | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<PrsRegion | null>(null);
  const [icsSaved, setIcsSaved] = useState(false);

  const activeRegion =
    result?.kind === "england" ? result.region : selectedRegion;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIcsSaved(false);
    const res = lookupPostcodeRegion(postcode);
    setResult(res);
    setSelectedRegion(res.kind === "england" ? res.region : null);
  }

  function handlePickRegion(region: PrsRegion) {
    setIcsSaved(false);
    setResult(null);
    setSelectedRegion(region);
  }

  function downloadIcs(region: PrsRegion) {
    const ics = buildPrsRegionIcs(region);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prs-landlord-register-${region.id}-2027.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setIcsSaved(true);
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const regionTiming = activeRegion ? getRegionDaysRemaining(activeRegion) : null;
  const feeToday = activeRegion ? calculatePrsProRataFee(todayIso, 1) : null;

  return (
    <div id="postcode-check" className="space-y-4">
      <form onSubmit={handleSubmit} className="w-full">
        <label htmlFor="prs-postcode-input" className="sr-only">
          Enter your rental property postcode (e.g. B1 1AA, CB1, M1, SW1A)
        </label>
        <div className="flex flex-col gap-2 rounded-2xl border border-slate-300 bg-white p-2 shadow-lg sm:flex-row sm:items-center">
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-3.5 size-5 text-slate-400" aria-hidden="true" />
            <input
              id="prs-postcode-input"
              type="text"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              placeholder='Property postcode (e.g. "B1 1AA", "CB1", "WN5")'
              className="h-12 w-full rounded-xl bg-transparent pr-3 pl-11 text-base text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-[#E8B931] px-6 text-sm font-extrabold text-[#0A2E25] shadow-sm transition-colors hover:bg-[#f2ca52]"
          >
            Check Deadline →
          </button>
        </div>
      </form>

      {!compact && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
          <span className="text-emerald-100/80">Or tap property region:</span>
          {PRS_REGIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => handlePickRegion(r)}
              className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-semibold text-white transition-colors hover:border-[#E8B931] hover:bg-[#E8B931] hover:text-[#0A2E25]"
            >
              {r.name}
            </button>
          ))}
        </div>
      )}

      {result?.kind === "outside-england" && (
        <div aria-live="polite" className="rounded-2xl border border-emerald-300 bg-white p-5 text-left text-slate-900 shadow-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-950">
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            OUTSIDE ENGLAND ({result.nation.toUpperCase()})
          </span>
          <h2 className="mt-2.5 text-xl font-extrabold text-[#0A2E25]">
            England&apos;s PRS Database does not apply to properties in {result.nation}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            Postcode area <strong>{result.area}</strong> is in <strong>{result.nation}</strong>. The GOV.UK Register
            your rental property service applies only to privately let properties located in <strong>England</strong>.
            ({result.nation} operates its own separate landlord registration rules — e.g. Rent Smart Wales, Scottish
            Landlord Register, or NI Landlord Registration.)
          </p>
        </div>
      )}

      {result?.kind === "invalid" && (
        <div aria-live="polite" className="rounded-2xl border border-amber-300 bg-white p-4 text-left text-sm text-slate-800 shadow-lg">
          Enter the start of your rental property&apos;s UK postcode (like <strong>B1 1AA</strong>,{" "}
          <strong>CB2</strong>, <strong>M4</strong>, or <strong>SW1</strong>), or tap your England region button above.
        </div>
      )}

      {activeRegion && regionTiming && feeToday && (
        <div aria-live="polite" className="rounded-2xl border border-slate-200 bg-white p-5 text-left text-slate-900 shadow-2xl sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase ${
                regionTiming.status === "open"
                  ? "bg-amber-100 text-amber-950"
                  : regionTiming.status === "closed"
                    ? "bg-red-100 text-red-950"
                    : "bg-emerald-100 text-emerald-950"
              }`}
            >
              {regionTiming.status === "open"
                ? `OPEN NOW · ${regionTiming.daysToDeadline} DAYS LEFT`
                : regionTiming.status === "upcoming"
                  ? `OPENS IN ${regionTiming.daysToStart} DAYS`
                  : "DEADLINE PASSED — REGISTER IMMEDIATELY"}
            </span>
            <span className="text-xs font-semibold text-slate-500">Property location: {activeRegion.name}</span>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0A2E25]">
            {activeRegion.name}: Register by {activeRegion.endLabel} (midnight)
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Window Opens</p>
              <p className="mt-1 text-base font-extrabold text-[#0A2E25]">{activeRegion.startLabel}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">You can also register early</p>
            </div>
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5">
              <p className="text-[11px] font-bold tracking-wider text-amber-900 uppercase">Legal Deadline</p>
              <p className="mt-1 text-base font-extrabold text-amber-950">{activeRegion.endLabel}</p>
              <p className="mt-0.5 text-[11px] text-amber-900">Fines up to £7,000 if missed</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
              <p className="text-[11px] font-bold tracking-wider text-emerald-900 uppercase">Pro-Rated Fee Today</p>
              <p className="mt-1 text-base font-extrabold text-emerald-950">£{feeToday.perPropertyGbp.toFixed(2)} / prop</p>
              <p className="mt-0.5 text-[11px] text-emerald-800">Then £65/yr (0% VAT, tax-deductible)</p>
            </div>
          </div>

          {result?.kind === "england" && result.isBorderArea && (
            <p className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span>
                Postcode area <strong>{result.area}</strong> straddles a regional/council boundary. Always confirm your
                exact local council on{" "}
                <a
                  href={site.govSources.councilFinder.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline"
                >
                  GOV.UK&apos;s local council finder
                </a>
                .
              </span>
            </p>
          )}

          <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <li>• <strong>28-day rule:</strong> You have 28 days after registering to upload Gas Safety, EICR, EPC &amp; tenancy details — and 28 days to report any future change.</li>
            <li>• <strong>Silent joint owners:</strong> Every co-owner entitled to possession must register, even if not named on the tenancy agreement.</li>
            <li>• <strong>Letting agents:</strong> Agents can help upload certs, but <strong>cannot pay the registration fee</strong> for you.</li>
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => downloadIcs(activeRegion)}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0F4C3A] px-4 text-xs font-bold text-white hover:bg-[#0A2E25] sm:text-sm"
            >
              <Calendar className="size-4 text-[#E8B931]" aria-hidden="true" />
              {icsSaved ? "Calendar Saved (.ics)!" : "Save Deadline Reminder (.ics)"}
            </button>
            <a
              href={site.govSources.service.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Official GOV.UK Service <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 rounded-xl border-2 border-[#0F4C3A]/25 bg-emerald-50/60 p-4 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#0F4C3A]">
              Get Ready Before {activeRegion.endLabel} (Zero Monthly Subscriptions)
            </p>
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
              Want every {activeRegion.name} deadline, certificate expiry, 28-day clock, 1-click calendar alerts, Form 4A
              check, EPC C 2030 cap, and 9 tenant letters organised in 10 minutes — with an{" "}
              <strong>offline HTML binder (no Excel needed)</strong> plus full Excel workbooks?
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <Link
                href="/register-ready-pack/"
                className="inline-flex h-11 items-center rounded-xl bg-[#E8B931] px-4 text-xs font-extrabold text-[#0A2E25] shadow-sm hover:bg-[#f2ca52] sm:text-sm"
              >
                See £27 6-File Compliance Mega-Pack →
              </Link>
              <a
                href="#cheat-sheet"
                className="inline-flex h-11 items-center rounded-xl border border-[#0F4C3A]/30 bg-white px-4 text-xs font-bold text-[#0A2E25] hover:bg-emerald-50"
              >
                Or Grab Free 1-Page Printable PDF ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
