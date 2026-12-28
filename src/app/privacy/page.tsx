import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy (Zero Cookies) | PRS Register Check" },
  description:
    "How prsregistercheck.co.uk protects your privacy: zero tracking cookies, browser-private tools, zero GOV.UK logins, and optional PDF signup.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 sm:py-14 text-sm leading-relaxed text-slate-700">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Zero-Cookie Privacy Standard</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Last updated: {site.checkedDate} · Operator: {site.operator} ({site.location})</p>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-lg font-extrabold text-[#0A2E25]">1. Browser-Private Calculators &amp; Zero Cookies</h2>
        <p>
          All postcodes, property counts, registration dates, and checklist ticks entered into our tools stay strictly
          inside your own browser memory and are never transmitted to our servers. We use privacy-first, cookieless
          analytics (GoatCounter) and click-to-play privacy-enhanced YouTube embeds (`youtube-nocookie.com`).
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-lg font-extrabold text-[#0A2E25]">2. Optional Free Cheat Sheet Email Form</h2>
        <p>
          If you voluntarily submit your email address and England region to unlock our free 1-Page Printable Cheat Sheet
          PDF, your email is stored securely via Netlify Forms strictly to send relevant England PRS Database deadline
          reminders. We never sell or rent email addresses, and you can request deletion anytime by emailing{" "}
          <code>{site.email}</code>.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-lg font-extrabold text-[#0A2E25]">3. Optional £27 Checkout (Payhip)</h2>
        <p>
          Optional purchases of the England Landlord Register-Ready Pack are processed externally by Payhip (with Stripe
          and PayPal). We never see or store your card numbers.
        </p>
      </section>
    </article>
  );
}
