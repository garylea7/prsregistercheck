import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileDown } from "lucide-react";
import { PackOfferCard } from "@/components/pack-offer-card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Your Free 1-Page PRS Cheat Sheet PDF Is Ready" },
  description: "Download your free 1-page printable 2027 England Landlord Register Cheat Sheet PDF.",
  robots: { index: false, follow: false },
};

export default function CheatSheetReadyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 p-6 space-y-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2E25] px-3 py-1 text-xs font-extrabold text-[#E8B931]">
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          Unlocked · Instant Printable PDF
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0A2E25] sm:text-3xl">
          Your 1-Page 2027 England Landlord Register Cheat Sheet Is Ready
        </h1>
        <p className="text-sm leading-relaxed text-slate-700">
          Click the button below to download or print your 1-page A4 reference covering all 9 England regional
          deadlines, the strict 28-day rule, 6 hidden GOV.UK traps, and the official MHCLG paper helpline (`030 3444
          7000`).
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="/downloads/england-prs-database-cheat-sheet-2027.pdf"
            download="England-Landlord-Register-Cheat-Sheet-2027-PRSRegisterCheck.pdf"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0F4C3A] px-6 text-sm font-extrabold text-white hover:bg-[#0A2E25]"
          >
            <FileDown className="size-4 text-[#E8B931]" aria-hidden="true" />
            Download 1-Page Cheat Sheet (PDF) →
          </a>
          <Link href="/" className="text-xs font-semibold text-[#0F4C3A] underline underline-offset-4">
            Back to Postcode Checker
          </Link>
        </div>
      </div>

      <PackOfferCard />

      <p className="text-center text-xs text-slate-500">{site.disclaimer}</p>
    </article>
  );
}
