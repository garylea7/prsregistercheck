"use client";

import { FormEvent, useState } from "react";
import { Mail } from "lucide-react";
import { PRS_REGIONS } from "@/lib/prs-rules";

export function CheatSheetSignupBox({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("West Midlands");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const body = new URLSearchParams({
        "form-name": "prs-cheat-sheet",
        email: email.trim(),
        region,
      });
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      window.location.href = "/cheat-sheet-ready/";
    } catch {
      window.location.href = "/cheat-sheet-ready/";
    }
  }

  return (
    <section
      className={`rounded-2xl border-2 border-[#0F4C3A]/25 bg-emerald-50/70 ${
        compact ? "p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-[#0F4C3A] uppercase">
          <Mail className="size-3.5" aria-hidden="true" />
          Free Printable A4 PDF · Instant Unlock · Zero Spam
        </p>
        <h2 className="text-xl font-extrabold tracking-tight text-[#0A2E25] sm:text-2xl">
          Get the Free 1-Page 2027 England Landlord Register Cheat Sheet (PDF)
        </h2>
        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
          All 9 regional GOV.UK deadlines, the 28-day rule, 6 hidden edge-case traps, MHCLG paper helpline (`030 3444
          7000`), and the 8-item pre-registration checklist on one printable page — plus a calm reminder before your
          region closes.
        </p>
      </div>

      <form
        name="prs-cheat-sheet"
        method="POST"
        action="/cheat-sheet-ready/"
        onSubmit={handleSubmit}
        className="mt-4 grid gap-2.5 sm:grid-cols-[1fr_190px_auto]"
      >
        <input type="hidden" name="form-name" value="prs-cheat-sheet" />
        <p className="hidden">
          <label>
            Do not fill this out: <input name="bot-field" />
          </label>
        </p>
        <label htmlFor="prs-email-input" className="sr-only">
          Your email address
        </label>
        <input
          id="prs-email-input"
          type="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email for instant PDF access"
          className="h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none focus:border-[#0F4C3A]"
        />
        <label htmlFor="prs-region-select" className="sr-only">
          Your property region
        </label>
        <select
          id="prs-region-select"
          name="region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-[#0F4C3A]"
        >
          {PRS_REGIONS.map((r) => (
            <option key={r.id} value={r.name}>
              {r.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-[#0A2E25] px-5 text-sm font-extrabold text-[#E8B931] transition-colors hover:bg-[#0F4C3A] disabled:opacity-60"
        >
          {submitting ? "Unlocking..." : "Unlock Free PDF →"}
        </button>
      </form>
      {error && <p className="mt-2 text-xs font-semibold text-red-700">{error}</p>}
      <p className="mt-2.5 text-[11px] text-slate-500">
        100% free · Zero cookies · Unsubscribe anytime · Independent guide, not GOV.UK.
      </p>
    </section>
  );
}
