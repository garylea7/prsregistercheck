import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { CheatSheetSignupBox } from "@/components/cheat-sheet-signup-box";
import { PackTabPreview } from "@/components/pack-tab-preview";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "England Landlord Register-Ready Pack (£27 One-Off)" },
  description:
    "7-tab Excel & Google Sheets 28-day rule tracker, Gas/EICR/EPC expiry log, silent joint-owner tracker, and edge-case handbook. £27 one-off.",
  alternates: { canonical: "/register-ready-pack/" },
};

const TABS = [
  { name: "00_Start_Here", desc: "5-minute setup guide, official GOV.UK links, colour legend, and MHCLG paper helpline details." },
  { name: "01_Portfolio_Rollout", desc: "Track up to 25 England properties — pick the region and auto-calculate opening date, legal deadline, days left, and pro-rated £65 budget." },
  { name: "02_Document_Checklist", desc: "Per-property readiness checklist for Gas Safety, EICR, EPC, HMO/selective licence, tenancy start date, rent, and freeholder contact details." },
  { name: "03_28_Day_Rule_Tracker", desc: "Enter any incomplete upload or property change date → auto-calculates exact +28 day legal cut-off with RED/AMBER/GREEN alerts." },
  { name: "04_Certificate_Expiries", desc: "Tracks 12-month Gas Safety, 5-year EICR, 10-year EPC (+ Band E flag), and HMO licence expiry dates so nothing slips." },
  { name: "05_Joint_Owners_&_Agents", desc: "Logs every silent co-owner / spouse, Organisation GOV.UK One Login, and managing agent delegation status." },
  { name: "06_Audit_&_Summary", desc: "Live Portfolio Readiness %, total annual £65 fee budget, urgent <28-day alerts count, and zero-error audit banner." },
];

export default function RegisterReadyPackPage() {
  const hasCheckout = Boolean(site.product.checkoutUrl);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: site.product.name,
    image: [
      `${site.url}/images/prs-register-ready-pack-cover-27.png`,
      `${site.url}/images/prs-workbook-28day-proof.png`,
      `${site.url}/images/prs-phone-scan-3step-proof.png`,
    ],
    description:
      "7-tab zero-macro Excel and Google Sheets PRS Database compliance tracker + plain-English Edge-Case & Smartphone Paper-Scan PDF handbook for landlords in England.",
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: String(site.product.priceGbp),
      priceCurrency: "GBP",
      availability: hasCheckout ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      url: hasCheckout ? site.product.checkoutUrl : `${site.url}/register-ready-pack/`,
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "GB",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0.00",
          currency: "GBP",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "GB",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
        },
      },
    },
  };

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <header className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2E25] px-3 py-1 text-xs font-extrabold text-[#E8B931]">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          {site.product.launchBadge}
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
          {site.product.name}
        </h1>
        <p className="text-base leading-relaxed text-slate-700">
          Built for private landlords in England who want to get every property registered cleanly by their regional
          deadline — and stay safely inside the <strong>28-day update rule</strong> all year without paying monthly
          software subscriptions.
        </p>
      </header>

      <section className="rounded-2xl border-2 border-[#0F4C3A]/30 bg-white p-6 shadow-sm space-y-5">
        <figure className="overflow-hidden rounded-xl border border-slate-200 bg-[#0A2E25]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/prs-register-ready-pack-cover-27.png"
            alt="England Landlord Register-Ready Pack — 7-Tab Excel and Google Sheets Tracker plus Edge-Case Handbook (£27 one-off)"
            width={1200}
            height={800}
            className="h-auto w-full object-cover"
          />
        </figure>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4">
          <div>
            <p className="text-lg font-extrabold text-[#0A2E25]">One-Off Download: {site.product.priceLabel}</p>
            <p className="text-xs text-slate-600">Works in Microsoft Excel (Mac/Windows) &amp; Free Google Sheets · Zero Macros</p>
          </div>
          {hasCheckout ? (
            <a
              href={site.product.checkoutUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-xl bg-[#0F4C3A] px-6 text-sm font-extrabold text-white hover:bg-[#0A2E25]"
            >
              Get Instant ZIP Download (£27) →
            </a>
          ) : (
            <span className="inline-flex h-11 items-center rounded-xl bg-[#0A2E25] px-5 text-xs font-extrabold text-[#E8B931]">
              Checkout Opening on Payhip — Pack Ready!
            </span>
          )}
        </div>

        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#0A2E25]">
            <FileSpreadsheet className="size-5 text-[#0F4C3A]" aria-hidden="true" />
            Inside All 7 Zero-Macro Workbook Tabs
          </h2>
          <PackTabPreview />
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/prs-workbook-28day-proof.png"
                alt="Live visual preview of the England Landlord Register-Ready Pack 7-tab Excel and Google Sheets tracker showing 28-day rule cut-offs, RED/AMBER/GREEN alerts, and pro-rated £65 fees"
                width={1280}
                height={760}
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                Real 7-tab layout: auto-calculated +28-day legal cut-offs &amp; traffic-light alerts (Excel &amp; Google Sheets)
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/prs-phone-scan-3step-proof.png"
                alt="3-step visual guide showing England landlords how to scan paper Gas Safety and EICR certificates into GOV.UK upload-ready PDFs on iPhone or Android without a scanner"
                width={1280}
                height={720}
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                Included no-scanner smartphone PDF walkthrough + MHCLG paper helpline (030 3444 7000)
              </figcaption>
            </figure>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {TABS.map((t) => (
              <div key={t.name} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="font-mono text-xs font-bold text-[#0F4C3A]">{t.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
          <p className="text-sm font-extrabold text-[#0A2E25]">Also Included Inside the Instant ZIP:</p>
          <ul className="space-y-1.5 text-xs text-slate-700 sm:text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
              <span><strong>Plain-English Awkward Edge-Case Handbook (PDF):</strong> Expired EPCs mid-tenancy, silent joint owners, granny annexes, HMOs, Ltd Co separate GOV.UK One Logins, and letting-agent liability.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
              <span><strong>No-Scanner Smartphone PDF Guide:</strong> Turn multi-page paper Gas Safety &amp; EICR certificates into crisp upload-ready PDFs on iPhone or Android in 60 seconds (plus MHCLG paper-form phone details).</span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-slate-500">
          {site.disclaimer} Want to check your regional dates first?{" "}
          <Link href="/" className="font-semibold text-[#0F4C3A] underline">
            Use our free England postcode checker →
          </Link>
        </p>
      </section>

      <YouTubeEmbed
        videoId="sMPZFoghfpM"
        title="England Landlord Register 2027 (PRS Database): Complete Guide to Deadlines, £65 Fee & 28-Day Rule"
        description="Full 10-minute plain-English walkthrough of England's 9 regional deadlines, the pro-rated £65 fee, the strict 28-day rule, silent joint owners, and staying compliant without monthly subscriptions."
        uploadDate="2026-12-28T16:22:00Z"
        durationIso="PT10M8S"
        heading="Watch: Full 10-Minute England Landlord Register Walkthrough"
      />

      <CheatSheetSignupBox compact />
    </article>
  );
}
