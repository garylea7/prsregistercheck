"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { AccessibilityToolbar } from "@/components/accessibility-toolbar";
import { site } from "@/lib/site";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isEmbed = pathname.startsWith("/embed/") || pathname === "/embed";

  if (isEmbed) {
    return <main className="min-h-screen bg-white p-3">{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#E8B931] focus:px-4 focus:py-2 focus:text-sm focus:font-extrabold focus:text-[#0A2E25]"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-emerald-950/15 bg-[#0A2E25] text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-white">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#E8B931] text-[#0A2E25]">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <span className="text-base sm:text-lg">
              PRS Register <span className="text-[#E8B931]">Check</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold sm:text-sm">
            <Link href="/#postcode-check" className="text-emerald-100 hover:text-[#E8B931]">
              Postcode Check
            </Link>
            <Link href="/28-day-rule-calculator/" className="text-emerald-100 hover:text-[#E8B931]">
              28-Day Calc
            </Link>
            <Link href="/fee-calculator/" className="text-emerald-100 hover:text-[#E8B931]">
              £65 Fee Calc
            </Link>
            <Link href="/landlord-tax-calculator-2027/" className="text-emerald-100 hover:text-[#E8B931]">
              2027 Tax Calc
            </Link>
            <Link href="/do-i-need-to-register/" className="text-emerald-100 hover:text-[#E8B931]">
              Edge Cases
            </Link>
            <Link href="/guides/" className="text-emerald-100 hover:text-[#E8B931]">
              Guides
            </Link>
            <Link
              href="/register-ready-pack/"
              className="rounded-lg bg-[#E8B931] px-3 py-1.5 text-xs font-extrabold text-[#0A2E25] hover:bg-[#f2ca52]"
            >
              £27 Pack
            </Link>
            <AccessibilityToolbar />
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-slate-200 bg-[#0A2E25] text-emerald-100/90">
        <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 text-xs sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm font-bold text-white">{site.name} ({site.domain})</p>
              <p className="leading-relaxed text-emerald-100/80">
                Free, browser-private tools and plain-English guides helping private landlords in England navigate the
                new Register your rental property (PRS Database) rollout under the Renters&apos; Rights Act.
              </p>
              <p className="font-semibold text-[#E8B931]">{site.disclaimer}</p>
            </div>

            <div className="space-y-2">
              <p className="font-bold tracking-wider text-white uppercase">Free Landlord Tools</p>
              <ul className="space-y-1.5">
                <li><Link href="/" className="hover:text-[#E8B931]">England Postcode Deadline Lookup</Link></li>
                <li><Link href="/28-day-rule-calculator/" className="hover:text-[#E8B931]">28-Day Rule Cut-Off Calculator</Link></li>
                <li><Link href="/fee-calculator/" className="hover:text-[#E8B931]">GOV.UK Pro-Rated £65 Fee Calculator</Link></li>
                <li><Link href="/landlord-tax-calculator-2027/" className="hover:text-[#E8B931]">2027/28 Landlord Tax Rise Calculator (24%/44%/49%)</Link></li>
                <li><Link href="/do-i-need-to-register/" className="hover:text-[#E8B931]">Awkward Edge-Case Checker</Link></li>
                <li><Link href="/readiness-checklist/" className="hover:text-[#E8B931]">Interactive Readiness Checklist</Link></li>
                <li><Link href="/embed-widget/" className="hover:text-[#E8B931]">Free Embeddable Widget</Link></li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-bold tracking-wider text-white uppercase">Key Guides &amp; Pack</p>
              <ul className="space-y-1.5">
                <li><Link href="/west-midlands-landlord-register/" className="hover:text-[#E8B931]">West Midlands (Open Now — 14 Mar 2027)</Link></li>
                <li><Link href="/east-of-england-landlord-register/" className="hover:text-[#E8B931]">East of England (Opens 15 Jan 2027)</Link></li>
                <li><Link href="/prs-database-28-day-rule/" className="hover:text-[#E8B931]">The 28-Day Rule Explained</Link></li>
                <li><Link href="/joint-landlords-prs-database/" className="hover:text-[#E8B931]">Silent Joint Owners &amp; Spouses</Link></li>
                <li><Link href="/register-ready-pack/" className="font-semibold text-[#E8B931] hover:underline">England Register-Ready Pack (£27)</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-[11px] text-emerald-100/70">
            <span>Operated by {site.operator} · {site.location} · Contact: {site.email}</span>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/faq/" className="underline underline-offset-4 hover:text-[#E8B931]">FAQ</Link>
              <Link href="/about/" className="underline underline-offset-4 hover:text-[#E8B931]">About</Link>
              <Link href="/privacy/" className="underline underline-offset-4 hover:text-[#E8B931]">Privacy</Link>
              <Link href="/terms/" className="underline underline-offset-4 hover:text-[#E8B931]">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
