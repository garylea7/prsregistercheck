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
        <span className="text-xs text-emerald-100/80">Excel &amp; Free Google Sheets · Zero Macros</span>
      </div>

      <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl">
        {site.product.name} — Stay Inside the 28-Day Rule Without Missing a Certificate
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
        Free deadline checkers tell you <em>when</em> your region closes. This 7-tab UK landlord workbook and handbook
        organises every Gas Safety, EICR, EPC, HMO licence, joint-owner invite, pro-rated £65 fee, and 28-day update
        cut-off in one calm, zero-subscription place.
      </p>

      <ul className="mt-4 grid gap-2 text-xs text-emerald-50 sm:grid-cols-2 sm:text-sm">
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span>Up to 25 England properties with auto-calculated regional deadlines &amp; £65 budget</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span>Live 28-Day Rule Cut-Off Tracker (RED/AMBER/GREEN countdowns)</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span>Gas Safety, EICR, EPC &amp; HMO expiry tracker + silent joint-owner log</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#E8B931]" aria-hidden="true" />
          <span>Plain-English Edge-Case &amp; Smartphone Paper-Scan PDF Handbook included</span>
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
