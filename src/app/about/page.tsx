import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About PRS Register Check & GOV.UK Verification Policy" },
  description:
    "Who runs prsregistercheck.co.uk, how we verify every England PRS Database rule against GOV.UK, and our independence & zero-cookie standards.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Editorial Policy &amp; Operator</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
        About PRS Register Check ({site.domain})
      </h1>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm leading-relaxed text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0A2E25]">Independent UK Landlord Guide</h2>
        <p>
          <strong>{site.name}</strong> is operated independently by <strong>{site.operator}</strong> from{" "}
          <strong>{site.location}</strong> (contact: <code>{site.email}</code>). We are{" "}
          <strong>not affiliated with GOV.UK, MHCLG, HMRC, or any local council</strong>, and nothing on this site
          constitutes formal legal or tax advice.
        </p>
        <p>
          We built this site after England&apos;s mandatory <em>Register your rental property</em> service (the Private
          Rented Sector Database under the Renters&apos; Rights Act 2025) opened on 15 December 2026 and landlords
          struggled to find plain-English answers on pro-rated £65 fees, the 28-day rule, silent joint owners, expired
          EPCs, and paper certificates.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm leading-relaxed text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0A2E25]">How We Verify Every Rule</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Every regional rollout date, fee formula, 28-day deadline, and penalty figure is checked directly against live official GOV.UK guidance (last verified <strong>{site.checkedDate}</strong>).</li>
          <li>Our pro-rated fee calculator is unit-tested automatically against both official GOV.UK worked examples (15 December 2026 → £5.34 and 25 June 2027 → £39.60).</li>
          <li>Every tool runs 100% locally in your browser with zero tracking cookies and zero GOV.UK One Login required.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-xl font-extrabold text-[#0A2E25]">How This Site Is Funded</h2>
        <p>
          All postcode lookups, calculators, `.ics` calendar alerts, and edge-case guides are 100% free forever. We fund
          hosting and updates through our optional one-off{" "}
          <Link href="/register-ready-pack/" className="font-bold text-[#0F4C3A] underline">
            £27 England Landlord Register-Ready Pack
          </Link>{" "}
          (a 7-tab Excel &amp; Google Sheets compliance tracker and printable handbook).
        </p>
      </section>
    </article>
  );
}
