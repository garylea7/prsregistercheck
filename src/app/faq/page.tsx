import type { Metadata } from "next";
import Link from "next/link";
import { CheatSheetSignupBox } from "@/components/cheat-sheet-signup-box";
import { PackOfferCard } from "@/components/pack-offer-card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "England Landlord Register FAQ (17 GOV.UK Answers 2027)" },
  description:
    "17 GOV.UK answers on England's PRS Database: privacy & public details, deadlines, £65 pro-rata fee, 28-day rule, fines, HMOs & joint owners.",
  alternates: { canonical: "/faq/" },
};

const ALL_FAQS = [
  { q: "Who must register on England's PRS Database?", a: "Any private landlord (individual, joint owner, partnership, Limited Company/SPV, trust, charity, or LLP) renting out an occupied property in England on an assured or regulated tenancy." },
  { q: "Does the PRS Database apply to Wales, Scotland, or Northern Ireland?", a: "No. GOV.UK's Register your rental property service applies strictly to properties located in England. Wales (Rent Smart Wales), Scotland, and Northern Ireland have separate schemes." },
  { q: "Is my deadline based on where I live or where the rental property is?", a: "Strictly where the rental property is located — confirmed by the property's local council area." },
  { q: "What are the first two regional deadlines?", a: "West Midlands opened 15 December 2026 (deadline midnight 14 March 2027). East of England opens 15 January 2027 (deadline midnight 14 April 2027). Remaining regions roll out monthly through 14 November 2027." },
  { q: "Can I register properties in later regions early?", a: "Yes. GOV.UK confirms you can register properties before their region's start date so a multi-region portfolio shares one annual renewal date." },
  { q: "How much does registration cost and is VAT added?", a: "£65 per property per year with 0% VAT — and GOV.UK notes the fee is tax-deductible. Landlord registration and 28-day updates cost £0." },
  { q: "How does the pro-rated rollout fee work?", a: "During the rollout period, GOV.UK deducts every free day before 15 November 2027 using (65 / year_length) × (remaining_days − free_days), rounded down to 2 decimal places (e.g. £5.34 on 15 Dec 2026; £39.60 on 25 Jun 2027)." },
  { q: "What is the 28-day rule?", a: "You have 28 days after initial registration to upload outstanding safety/tenancy documents AND 28 days to update any future change or certificate expiry — missing Day 28 can deactivate your property registration." },
  { q: "What are the fines for not registering?", a: "Local authorities can issue civil penalties up to £7,000 for failing to hold an active registration, and up to £40,000 or criminal prosecution for false/misleading information or repeated breaches — plus tenant Rent Repayment Orders." },
  { q: "Do silent spouses or joint co-owners have to register?", a: "Yes. GOV.UK states anyone owning part of a rental property and entitled to possession must register as a joint landlord even if not named on the tenancy agreement (only one £65 property fee is paid)." },
  { q: "Do Limited Companies (SPVs) need a separate GOV.UK One Login?", a: "Yes. If you rent properties through a Limited Company AND personally, GOV.UK requires separate landlord accounts and a separate GOV.UK One Login for each." },
  { q: "Can my letting agent pay the £65 fee for me?", a: "No. GOV.UK explicitly states you cannot delegate payment to a letting or managing agent, and you remain legally liable for the 28-day deadline even if an agent helps upload certificates." },
  { q: "Do HMO landlords pay £65 per bedroom?", a: "No. GOV.UK confirms a licensed HMO needs one single registration and one £65 fee covering the entire property." },
  { q: "What if I only have paper certificates or no computer?", a: "Scan multi-page paper certificates free to PDF on iPhone (Apple Notes) or Android (Google Drive), OR call MHCLG on 030 3444 7000 (Mon–Fri 9am–6pm) for an official postal paper application form." },
  { q: "Do lodgers or granny annexes have to register?", a: "Lodgers living in your own home under a licence are excluded; a self-contained granny annex let separately on an assured tenancy must be registered." },
  { q: "Will my home address, phone number, email, or date of birth be made public?", a: "No. GOV.UK confirms that private residential addresses, phone numbers, email addresses, and dates of birth will not be published publicly. Review what personal contact details appear on uploaded safety certificates, and take independent legal advice if you have personal safety concerns." },
  { q: "When do court possession-order restrictions for unregistered landlords start?", a: "GOV.UK's third-party guidance confirms the requirement to be registered before a court can issue a possession order starts from winter 2027 — not March 2027. Near-term spring 2027 enforcement risk is local council civil penalties up to £7,000 (or up to £40,000 / prosecution for knowingly false info or repeated breaches)." },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <header className="space-y-2">
        <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">17 Verified GOV.UK Answers</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
          England Landlord Register (PRS Database) FAQ
        </h1>
        <p className="text-xs text-slate-500">
          Verified {site.checkedDate} · {site.disclaimer} ·{" "}
          <Link href="/" className="font-semibold text-[#0F4C3A] underline">
            Run free postcode check →
          </Link>
        </p>
      </header>

      <div className="space-y-3">
        {ALL_FAQS.map((item) => (
          <details key={item.q} className="rounded-2xl border border-slate-200 bg-white p-4" open>
            <summary className="cursor-pointer text-sm font-bold text-[#0A2E25] sm:text-base">{item.q}</summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
          </details>
        ))}
      </div>

      <CheatSheetSignupBox compact />
      <PackOfferCard compact />
    </article>
  );
}
