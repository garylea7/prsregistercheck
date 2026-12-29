import type { Metadata } from "next";
import Link from "next/link";
import { CheatSheetSignupBox } from "@/components/cheat-sheet-signup-box";
import { LandlordTax2027Tool } from "@/components/landlord-tax-2027-tool";
import { PackOfferCard } from "@/components/pack-offer-card";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Landlord Tax Calculator 2027/28 (24%, 44%, 49%)" },
  description:
    "Free 2027/28 UK landlord property tax rise calculator: compare 2026/27 (20%/40%/45%) vs April 2027 (24%/44%/49%) rates, Section 24 relief, and £65 PRS fees.",
  alternates: { canonical: "/landlord-tax-calculator-2027/" },
};

const FAQS = [
  {
    q: "What are the UK property income tax rates from 6 April 2027?",
    a: "Under Budget 2026 (Finance Bill 2026–27, published on GOV.UK on 29 October 2026), separate property income tax rates in England, Wales, and Northern Ireland take effect from 6 April 2027 at 24% (property basic rate), 44% (property higher rate), and 49% (property additional and trust rate) — 4 percentage points above 2026/27's 20%, 40%, and 45% rates.",
  },
  {
    q: "How does Section 24 mortgage interest relief change in 2027/28?",
    a: "Individual landlords still cannot deduct residential mortgage interest directly from rental income. Instead, the Section 24 finance cost tax credit aligns with the new property basic rate — increasing from 20% in 2026/27 to 24% in 2027/28 on the lower of eligible finance costs, property profit, or adjusted total taxable income.",
  },
  {
    q: "Does this affect Scottish landlords or limited company (SPV) landlords?",
    a: "No. Limited company landlords pay Corporation Tax rather than personal property income tax. Scotland and Wales have devolved powers to set their own property income tax rates under their fiscal frameworks.",
  },
  {
    q: "Is the £65 England Landlord Register (PRS Database) fee tax deductible?",
    a: "Yes. Standard property registration and compliance fees paid for an existing letting business are allowable revenue expenses deducted from gross rent when working out your net rental profit (always confirm unusual situations with a qualified UK accountant).",
  },
  {
    q: "How does the 6 April 2027 Personal Allowance ordering rule work?",
    a: "Per GOV.UK's property rates policy paper, from 6 April 2027 general reliefs and the £12,570 Personal Allowance apply to other income (such as PAYE salary or self-employment profit) first before property, savings, and dividend income.",
  },
];

export default function LandlordTaxCalculator2027Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F4C3A]">
          Free 2027/28 UK Landlord Tax Tool · Verified Against GOV.UK ({site.checkedDate})
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
          UK Landlord Property Tax Rise Calculator (2027/28: 24% / 44% / 49%)
        </h1>
        <p className="text-base leading-relaxed text-slate-700">
          From <strong>6 April 2027</strong>, individual landlords in England, Wales, and Northern Ireland face
          separate higher property income tax rates of <strong>24% basic, 44% higher, and 49% additional</strong>{" "}
          (up from 20%, 40%, and 45% in 2026/27). Enter your numbers below to see your exact extra tax bill —
          plus how the new <strong>£65/property England Landlord Register fee</strong> stacks alongside it.
        </p>
      </header>

      <LandlordTax2027Tool />

      <YouTubeEmbed
        videoId="EJ1Qv_T1k84"
        title="England Landlords: £7,000 Register Fine + 24%/44%/49% Tax Rise (2027)"
        description="84-second plain-English UK landlord briefing on the two April 2027 changes colliding for England landlords: the new GOV.UK Register your rental property (PRS Database) £65 fee and 28-day rule, plus the rise to 24%, 44%, and 49% property income tax rates."
        uploadDate="2026-12-29T13:20:00Z"
        durationIso="PT1M24S"
        heading="Watch: 84-Second Briefing — £7,000 Register Fine + 24%/44%/49% Tax Rise"
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0A2E25]">
          Why 2027/28 Rates Are 4 Percentage Points Above 2026/27
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          Many landlords are confused by headlines mentioning either +2% or +4%. Both figures come from two
          consecutive UK Budgets taking effect together on <strong>6 April 2027</strong>:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          <li>
            <strong>Budget 2025 (Finance Act 2026):</strong> Created separate property income tax rates for
            2027/28 at <strong>22% / 42% / 47%</strong> (+2 percentage points above 2026/27&apos;s 20% / 40% / 45%).
          </li>
          <li>
            <strong>Budget 2026 (Finance Bill 2026–27, published 29 October 2026):</strong> Added a{" "}
            <strong>further +2 percentage points</strong> from 6 April 2027 — setting the 2027/28 property rates
            at <strong>24% / 44% / 49%</strong> (with Section 24 finance cost relief aligned to the 24% property
            basic rate).
          </li>
        </ul>
        <div className="flex flex-wrap gap-3 pt-1 text-xs">
          <a
            href={site.govSources.propertyTax2026.href}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#0F4C3A] underline"
          >
            {site.govSources.propertyTax2026.title} ↗
          </a>
          <a
            href={site.govSources.propertyTax2025.href}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#0F4C3A] underline"
          >
            {site.govSources.propertyTax2025.title} ↗
          </a>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0A2E25]">
          Frequently Asked Questions — 2027/28 Landlord Tax Rise
        </h2>
        <dl className="divide-y divide-slate-200">
          {FAQS.map((item) => (
            <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
              <dt className="text-sm font-extrabold text-[#0A2E25]">{item.q}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CheatSheetSignupBox compact />

      <PackOfferCard />

      <p className="text-xs text-slate-500">
        {site.disclaimer} Also check your{" "}
        <Link href="/fee-calculator/" className="font-semibold text-[#0F4C3A] underline">
          pro-rated £65 England Landlord Register fee
        </Link>{" "}
        or{" "}
        <Link href="/28-day-rule-calculator/" className="font-semibold text-[#0F4C3A] underline">
          28-day document upload deadline
        </Link>
        .
      </p>
    </article>
  );
}
