import Link from "next/link";
import { CheatSheetSignupBox } from "@/components/cheat-sheet-signup-box";
import { PackOfferCard } from "@/components/pack-offer-card";
import { YouTubeEmbed, type YouTubeEmbedProps } from "@/components/youtube-embed";
import type { PrsGuide } from "@/lib/guides-data";
import { site } from "@/lib/site";

export function GuidePageView({ guide, video }: { guide: PrsGuide; video?: YouTubeEmbedProps }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.h1,
        description: guide.metaDescription,
        datePublished: site.checkedIso,
        dateModified: site.checkedIso,
        author: { "@type": "Person", name: site.operator },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
        mainEntityOfPage: `${site.url}/${guide.slug}/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <header className="space-y-3">
        <p className="text-xs font-bold tracking-wider text-[#0F4C3A] uppercase">{guide.eyebrow}</p>
        <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-[#0A2E25] sm:text-4xl">
          {guide.h1}
        </h1>
        <p className="text-xs text-slate-500">
          Last verified against GOV.UK: <strong>{site.checkedDate}</strong> · {site.disclaimer}
        </p>
      </header>

      <div className="rounded-2xl border-l-4 border-[#0F4C3A] bg-emerald-50/70 p-5 text-sm leading-relaxed text-slate-800">
        <p className="text-xs font-extrabold tracking-wider text-[#0F4C3A] uppercase">Quick Answer</p>
        <p className="mt-1.5">{guide.quickAnswer}</p>
      </div>

      <div className="flex flex-wrap gap-2.5 text-xs">
        <Link href="/" className="rounded-xl bg-[#0F4C3A] px-4 py-2.5 font-bold text-white hover:bg-[#0A2E25]">
          Check Your Postcode Deadline →
        </Link>
        <Link href="/28-day-rule-calculator/" className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50">
          28-Day Rule Calculator
        </Link>
        <Link href="/fee-calculator/" className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50">
          £65 Pro-Rata Fee Calc
        </Link>
      </div>

      {guide.sections.map((sec) => (
        <section key={sec.heading} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-extrabold text-[#0A2E25]">{sec.heading}</h2>
          {sec.paragraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed text-slate-700">
              {p}
            </p>
          ))}
          {sec.bullets && (
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
              {sec.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#0A2E25]">Frequently Asked Questions</h2>
        <div className="space-y-2.5">
          {guide.faqs.map((f) => (
            <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-4" open>
              <summary className="cursor-pointer text-sm font-bold text-[#0A2E25]">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 space-y-1">
        <p className="font-bold text-slate-800">Official GOV.UK References:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <a href={site.govSources.guidance.href} target="_blank" rel="noreferrer" className="underline">
              {site.govSources.guidance.title}
            </a>
          </li>
          <li>
            <a href={site.govSources.service.href} target="_blank" rel="noreferrer" className="underline">
              {site.govSources.service.title}
            </a>
          </li>
        </ul>
      </section>

      {video && <YouTubeEmbed {...video} />}

      <CheatSheetSignupBox compact />

      <PackOfferCard compact />
    </article>
  );
}
