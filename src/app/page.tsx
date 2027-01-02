import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Clock, FileCheck2, HelpCircle, ShieldCheck } from "lucide-react";
import { CheatSheetSignupBox } from "@/components/cheat-sheet-signup-box";
import { PackOfferCard } from "@/components/pack-offer-card";
import { PostcodeCheckerTool } from "@/components/postcode-checker-tool";
import { PrsGuidedHelper } from "@/components/prs-guided-helper";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { PRS_REGIONS } from "@/lib/prs-rules";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Register Your Rental Property | England Landlord Check" },
  description:
    "Check England's GOV.UK Register your rental property (PRS Database) deadline, pro-rated £65 tax-deductible fee, lodger rules, and 28-day rule.",
  alternates: { canonical: "/" },
};

const HOME_FAQS = [
  {
    q: "When do I have to register my rental property on England's PRS Database?",
    a: "The GOV.UK Register your rental property service rolls out region by region across England from 15 December 2026 (West Midlands, deadline 14 March 2027) through to 14 November 2027 (South West). Your deadline depends on where the property is located, not where you live.",
  },
  {
    q: "Is the £65 landlord registration fee tax deductible?",
    a: "Yes. GOV.UK's official Register your rental property guidance explicitly states that the £65 per-property annual fee is not subject to VAT and is tax-deductible when completing your UK tax return. During the 2026–2027 rollout, GOV.UK pro-rates your first-year fee by disregarding days before 15 November 2027.",
  },
  {
    q: "Do I need to register as a landlord in England if I have a lodger?",
    a: "No. Resident landlords taking in a lodger who shares their main home under an excluded licence do not hold an assured tenancy and are excluded from England's PRS Database. However, a self-contained granny annex let separately on an assured tenancy must be registered.",
  },
  {
    q: "What is the 28-day rule on the PRS Database?",
    a: "If you submit a property registration without every document to hand, you have 28 days to upload Gas Safety, EICR, EPC, licence, and tenancy details — or your entry may be deactivated. You also have 28 days to report any future change or certificate renewal (updates cost £0).",
  },
  {
    q: "Do silent joint owners or Limited Companies have to register — and do joint owners pay twice?",
    a: "Yes, every co-owner entitled to possession must register as a joint landlord even if not named on the tenancy agreement — but you only pay ONE £65 property fee per property (not two). Limited Companies (SPVs), trusts, charities, and LLPs must register as Organisation Landlords using a separate GOV.UK One Login.",
  },
  {
    q: "Will my home address, phone number, email, or date of birth be made public on the PRS Database?",
    a: "No. GOV.UK confirms that a landlord's private residential address, telephone number, email address, and date of birth will not be shared on the public-facing database. Check what contact details appear on uploaded safety certificates, and seek independent legal advice for personal safety cases.",
  },
  {
    q: "Is the PRS Database the same as the England Landlord Register?",
    a: "Yes — they are the same official GOV.UK 'Register your rental property' service introduced under the Renters' Rights Act 2025. Councils and news articles often call it the PRS Database, National Landlord Register, or England Landlord Register.",
  },
  {
    q: "Can my letting agent register or pay the £65 PRS fee for me?",
    a: "No. GOV.UK states that letting and managing agents cannot initiate registration or pay the £65 property fee on your behalf. Agents can help upload safety certificates once you start, but the landlord stays legally responsible for payment and the 28-day completion deadline.",
  },
  {
    q: "What are the fines for missing the deadline — and when do possession restrictions start?",
    a: "Local authorities can issue civil penalties up to £7,000 for failing to register, and up to £40,000 (or criminal prosecution) for knowingly or recklessly giving false information or repeated breaches. GOV.UK's third-party guidance confirms court possession-order restrictions for unregistered properties start from winter 2027 (not March 2027).",
  },
];

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "PRS Register Check — England Landlord Register & 28-Day Rule Checker",
      url: `${site.url}/`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any (Web Browser)",
      inLanguage: "en-GB",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    },
    {
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SCHEMA) }}
      />

      {/* HERO */}
      <section className="bg-gradient-to-b from-[#0A2E25] via-[#0F4C3A] to-[#0A2E25] text-white">
        <div className="mx-auto max-w-4xl px-4 pt-12 pb-16 text-center sm:px-6 sm:pt-16 sm:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8B931]/40 bg-[#E8B931]/15 px-4 py-1 text-xs font-bold text-[#E8B931]">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            England Rollout Live · West Midlands Open Now · East of England Opens 15 Jan 2027
          </div>

          <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            England Landlord Register &amp;{" "}
            <span className="text-[#E8B931]">PRS Deadline Checker by Postcode</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
            Enter your rental property postcode below to check GOV.UK&apos;s{" "}
            <strong>Register your rental property</strong> (PRS Database) deadline, pro-rated £65 tax-deductible fee,
            and free calendar reminder — zero GOV.UK One Login required.
          </p>

          <div className="mx-auto mt-7 max-w-2xl">
            <PostcodeCheckerTool />
          </div>

          <p className="mt-5 text-xs text-emerald-100/80">
            100% browser-private · Zero cookies · {site.disclaimer}
          </p>
        </div>
      </section>

      {/* BODY */}
      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6">
        {/* 4 Free Tool Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/28-day-rule-calculator/"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#0F4C3A] hover:shadow-md"
          >
            <Clock className="size-5 text-[#0F4C3A]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-[#0A2E25]">28-Day Rule Calculator</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Exact legal cut-off date for uploading missing certs or reporting changes + free .ics alert.
            </p>
          </Link>

          <Link
            href="/fee-calculator/"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#0F4C3A] hover:shadow-md"
          >
            <Calculator className="size-5 text-[#0F4C3A]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-[#0A2E25]">Pro-Rated £65 Fee Calc</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              GOV.UK&apos;s exact rollout formula — see what you actually pay per property in Year 1.
            </p>
          </Link>

          <Link
            href="/do-i-need-to-register/"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#0F4C3A] hover:shadow-md"
          >
            <HelpCircle className="size-5 text-[#0F4C3A]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-[#0A2E25]">Awkward Edge Cases</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Expired EPCs, silent joint owners, granny annexes, lodgers, HMOs &amp; paper certificates.
            </p>
          </Link>

          <Link
            href="/register-ready-pack/"
            className="rounded-2xl border border-[#0F4C3A]/30 bg-emerald-50/70 p-5 shadow-xs transition hover:border-[#0F4C3A] hover:shadow-md"
          >
            <FileCheck2 className="size-5 text-[#0F4C3A]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-[#0A2E25]">£27 6-File Mega-Pack</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Offline HTML Binder App (.ics alerts, no Excel needed) + 11-tab Vault + Playbook &amp; 9 Letters.
            </p>
          </Link>
        </section>

        {/* Calm Step-by-Step Guided Helper (Accessible + UK Read Aloud) */}
        <PrsGuidedHelper />

        {/* Official 9-Region Rollout Schedule */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">
                Verified Against GOV.UK ({site.checkedDate})
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0A2E25]">
                All 9 England Regional Registration Windows (2026–2027)
              </h2>
            </div>
            <a
              href={site.govSources.guidance.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-[#0F4C3A] underline underline-offset-4"
            >
              Official GOV.UK Table ↗
            </a>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Dates are based on the <strong>location of each occupied rental property</strong>, not where the landlord
            lives. You can register properties in later regions early if you own across multiple regions.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                  <th className="px-3 py-2.5">England Region</th>
                  <th className="px-3 py-2.5">Window Opens</th>
                  <th className="px-3 py-2.5">Legal Deadline (Midnight)</th>
                  <th className="px-3 py-2.5">Key Cities / Areas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PRS_REGIONS.map((r, i) => (
                  <tr key={r.id} className={i === 0 ? "bg-amber-50/60" : undefined}>
                    <td className="px-3 py-2.5 font-bold text-[#0A2E25]">
                      {r.guideHref ? (
                        <Link href={r.guideHref} className="underline underline-offset-4 hover:text-[#0F4C3A]">
                          {r.name}
                        </Link>
                      ) : (
                        r.name
                      )}
                      {i === 0 && (
                        <span className="ml-2 rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-extrabold text-amber-950 uppercase">
                          Open Now
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700">{r.startLabel}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-900">{r.endLabel}</td>
                    <td className="px-3 py-2.5 text-xs text-slate-600">{r.keyAreas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pack Showcase */}
        <PackOfferCard />

        {/* Live 83-Second Video Explainer with VideoObject Schema */}
        <YouTubeEmbed
          videoId="fRumyai80TQ"
          title="England Landlord Register 2027 (PRS Database): Deadlines, 28-Day Rule & £65 Fee"
          description="83-second plain-English summary of England's new GOV.UK Register your rental property (PRS Database) rollout, all 9 regional deadlines, the strict 28-day rule, silent joint owners, and pro-rated £65 fees."
          uploadDate="2026-12-28T13:00:00Z"
          durationIso="PT1M23S"
          heading="Watch: England Landlord Register 2027 Explained in 83 Seconds"
        />

        {/* Free 1-Page Printable PDF Email Opt-In */}
        <CheatSheetSignupBox />

        {/* High-Intent Edge-Case Guides Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-extrabold text-[#0A2E25]">
              Plain-English Edge-Case Guides (Real Landlord Questions)
            </h2>
            <Link href="/guides/" className="text-xs font-bold text-[#0F4C3A] underline underline-offset-4">
              Browse all guides →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/west-midlands-landlord-register/", title: "West Midlands (14 Mar 2027)", tag: "OPEN NOW" },
              { href: "/east-of-england-landlord-register/", title: "East of England (14 Apr 2027)", tag: "NEXT WAVE" },
              { href: "/prs-database-28-day-rule/", title: "The 28-Day Update Rule", tag: "HIGH RISK" },
              { href: "/expired-epc-prs-database/", title: "Expired EPC Mid-Tenancy", tag: "EDGE CASE" },
              { href: "/joint-landlords-prs-database/", title: "Silent Joint Owners & Ltd Co", tag: "GOV.UK TRAP" },
              { href: "/granny-annex-and-lodgers-prs-database/", title: "Granny Annex vs Lodgers", tag: "EXEMPTIONS" },
              { href: "/paper-certificates-no-scanner-prs-database/", title: "Paper Certs & No Scanner", tag: "PRACTICAL" },
              { href: "/prs-database-fines-and-fees/", title: "£65 Fee, £7k–£40k Fines & RROs", tag: "PENALTIES" },
              { href: "/letting-agent-prs-database/", title: "Letting Agents & £65 Ban", tag: "AGENT TRAP" },
              { href: "/hmo-landlord-register-england/", title: "HMOs: £65 Whole House", tag: "HMO RULE" },
              { href: "/limited-company-spv-prs-database/", title: "Ltd Co (SPV) & 2nd Login", tag: "COMPANY" },
              { href: "/prs-database-checklist-2027/", title: "8-Item Document Checklist", tag: "CHECKLIST" },
            ].map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0F4C3A]"
              >
                <span className="text-[10px] font-extrabold tracking-wider text-[#0F4C3A] uppercase">{g.tag}</span>
                <p className="mt-1 text-sm font-bold text-[#0A2E25]">{g.title}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Visible FAQs */}
        <section className="space-y-3">
          <h2 className="text-2xl font-extrabold text-[#0A2E25]">
            Top Register Your Rental Property (PRS Database) Questions
          </h2>
          <div className="space-y-2.5">
            {HOME_FAQS.map((item) => (
              <details key={item.q} className="rounded-2xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-[#0A2E25] sm:text-base">{item.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
