import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Free Embeddable England Landlord Register Widget" },
  description:
    "Add our free, zero-cookie England PRS Database postcode deadline checker widget to any UK landlord blog or letting-agent page.",
  alternates: { canonical: "/embed-widget/" },
};

export default function EmbedWidgetInfoPage() {
  const snippet = `<iframe src="${site.url}/embed/" title="England Landlord Register Deadline Checker" width="100%" height="360" style="border:0;border-radius:16px;" loading="lazy"></iframe>`;

  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">Free Backlink &amp; Client Tool · £0 Forever</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
        Add a Free England Landlord Register Checker to Your Site
      </h1>
      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
        UK letting agents, landlord associations, property blogs, and accountants can embed our zero-cookie postcode
        deadline checker for free using a single line of HTML. Zero tracking cookies, zero logins, automatically
        aligned to GOV.UK regional rollout dates.
      </p>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
        <p className="text-xs font-bold tracking-wider text-slate-600 uppercase">Copy-Paste HTML Snippet</p>
        <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-emerald-300">{snippet}</pre>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="mb-3 text-xs font-bold tracking-wider text-slate-500 uppercase">Live Preview</p>
        <iframe
          src="/embed/"
          title="Live preview of England Landlord Register Deadline Checker widget"
          className="h-[340px] w-full rounded-xl border-0"
        />
      </div>
    </article>
  );
}
