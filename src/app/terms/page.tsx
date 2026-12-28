import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Terms of Use & Legal Disclaimer | PRS Register Check" },
  description:
    "Terms of use for prsregistercheck.co.uk. Independent UK landlord information guide — not GOV.UK, not MHCLG, and not formal legal advice.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 sm:py-14 text-sm leading-relaxed text-slate-700">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Terms &amp; Disclaimer</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">Terms of Use</h1>
      <p className="text-xs text-slate-500">Last updated: {site.checkedDate} · {site.disclaimer}</p>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-lg font-extrabold text-[#0A2E25]">Informational Guidance Only — Not Legal Advice</h2>
        <p>
          Everything on <strong>{site.domain}</strong> — including postcode region lookups, pro-rated £65 fee estimates,
          28-day calculators, edge-case guides, and our optional £27 spreadsheet pack — is provided strictly for general
          informational purposes based on published GOV.UK guidance.
        </p>
        <p>
          We are not solicitors, letting agents, or government officials. Always confirm boundary postcodes on{" "}
          <a href={site.govSources.councilFinder.href} target="_blank" rel="noreferrer" className="underline">
            GOV.UK&apos;s local council finder
          </a>{" "}
          and confirm final statutory requirements directly on{" "}
          <a href={site.govSources.guidance.href} target="_blank" rel="noreferrer" className="underline">
            GOV.UK
          </a>{" "}
          or with a qualified UK housing solicitor.
        </p>
      </section>
    </article>
  );
}
