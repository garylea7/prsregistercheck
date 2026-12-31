import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

export function PackOfferCard({ compact = false }: { compact?: boolean }) {
  const hasCheckout = Boolean(site.product.checkoutUrl);

  return (
    <section
      className={`rounded-2xl border-2 border-[#0F4C3A]/30 bg-gradient-to-br from-[#0A2E25] via-[#0F4C3A] to-[#0A2E25] text-white shadow-lg ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[#E8B931] px-3 py-1 text-xs font-extrabold text-[#0A2E25]">
          {site.product.launchBadge}
        </span>
        <span className="text-xs text-emerald-100/80">Offline HTML App (No Excel Needed) + Excel &amp; Google Sheets</span>
      </div>

      <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl">
        {site.product.name} — Now a 6-File Mega-Pack Including the Offline HTML Binder + 1-Click .ICS Alerts!
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
        Free deadline checkers tell you <em>when</em> your region closes. This 6-file UK landlord bundle works on any
        PC, Mac, or iPad (even without Excel) — organising your PRS Register deadlines, 28-day updates, certificate
        expiries, Form 4A rent increases, EPC C 2030 budget, and 9 tenant letters in one zero-subscription download.
      </p>

      <ul className="mt-4 grid gap-2 text-xs text-emerald-50 sm:grid-cols-2 sm:text-sm">
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span><strong>NEW Offline Single-File HTML Binder App:</strong> 28-day countdown, 1-click <code>.ics</code> calendar alerts (Apple/Google/Outlook) &amp; printable A4 handoff sheet (no Excel needed)</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span><strong>11-Tab Compliance Vault (3,734 formulas)</strong> + Quick 7-Tab PRS Tracker (Excel &amp; Google Sheets, zero macros)</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span><strong>10-Page Branded Compliance Playbook PDF</strong> (Section 8 grounds, Form 4A steps &amp; 20 FAQs)</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span><strong>9 Ready-to-Use Tenant Letters PDF</strong> + Awkward Edge-Case &amp; No-Scanner Phone PDF Guide</span>
        </li>
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {hasCheckout ? (
          <a
            href={site.product.checkoutUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-[#E8B931] px-6 text-sm font-extrabold text-[#0A2E25] hover:bg-[#f2ca52]"
          >
            Get Instant Download ({site.product.priceLabel}) →
          </a>
        ) : (
          <Link
            href="/register-ready-pack/"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-[#E8B931] px-6 text-sm font-extrabold text-[#0A2E25] hover:bg-[#f2ca52]"
          >
            See All 7 Tabs &amp; Handbook ({site.product.priceLabel}) →
          </Link>
        )}
        <Link
          href="/register-ready-pack/"
          className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/15"
        >
          Preview What&apos;s Included
        </Link>
      </div>
    </section>
  );
}
