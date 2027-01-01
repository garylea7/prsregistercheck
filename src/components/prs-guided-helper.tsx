"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageSquareText, RotateCcw, Square, Volume2 } from "lucide-react";

type LocationChoice = "west_midlands" | "east_of_england" | "other_england" | "outside_england";
type OwnerChoice = "sole" | "joint" | "ltd" | "agent" | "lodger";
type AccessChoice = "online_ok" | "no_scanner" | "phone_paper";

interface PlanResult {
  headline: string;
  summary: string;
  steps: string[];
  extraLink?: { href: string; label: string };
}

function buildPlan(loc: LocationChoice, owner: OwnerChoice, access: AccessChoice): PlanResult {
  if (loc === "outside_england") {
    return {
      headline: "You do NOT need England's PRS Database for this property.",
      summary:
        "GOV.UK's Register your rental property service applies strictly to private rental properties located in England. Wales (Rent Smart Wales), Scotland, and Northern Ireland run their own separate registers.",
      steps: [
        "Step 1: Do not register a Welsh, Scottish, or Northern Ireland property on England's PRS Database.",
        "Step 2: If you also own any rental property inside England, run this quick guide again for that English address.",
        "Step 3: Check your devolved nation's landlord register rules directly on your local government site.",
      ],
    };
  }

  if (owner === "lodger") {
    return {
      headline: "Lodgers living in your own home are excluded — no £65 fee required.",
      summary:
        "Resident landlords sharing their main home with a lodger on an excluded licence do not hold an assured tenancy and do not need to register on England's PRS Database.",
      steps: [
        "Step 1: Confirm your lodger genuinely shares living space (e.g. kitchen/bathroom) in your main home.",
        "Step 2: Watch out for self-contained granny annexes let separately — those DO count as assured tenancies and must be registered.",
        "Step 3: Keep normal annual gas safety and smoke/CO alarm checks up to date.",
      ],
      extraLink: { href: "/granny-annex-and-lodgers-prs-database/", label: "Read Lodger vs Granny Annex Guide →" },
    };
  }

  const windowLine =
    loc === "west_midlands"
      ? "West Midlands is OPEN NOW — your mandatory registration deadline is midnight on 14 March 2027."
      : loc === "east_of_england"
        ? "East of England opens on 15 January 2027 — your mandatory registration deadline is midnight on 14 April 2027."
        : "Your England region opens monthly between February and August 2027 (use the Postcode Checker above to see your exact 3-month window).";

  const ownerStep =
    owner === "joint"
      ? "Step 2 (Joint Owners / Spouses): BOTH co-owners must register as individual landlords (even if one spouse is not named on the tenancy agreement) — but you only pay ONE £65 fee per property, not two."
      : owner === "ltd"
        ? "Step 2 (Limited Company / SPV): Register as an Organisation Landlord using a separate GOV.UK One Login from any personal landlord account."
        : owner === "agent"
          ? "Step 2 (Managed by Letting Agent): Even on fully managed lets, YOU must start registration and pay the £65 fee on your own bank card — agents are barred from paying, and you stay legally responsible for the 28-day deadline."
          : "Step 2 (Sole Landlord): Register yourself free via GOV.UK One Login, then pay the pro-rated £65/property annual fee (tax-deductible, 0% VAT).";

  const accessStep =
    access === "phone_paper"
      ? "Step 3 (Phone / Paper / Accessible Help): You do NOT have to struggle online. Call MHCLG Assisted Digital on 030 3444 7000 (Mon–Fri, 9am–6pm) to request an official postal paper registration form or telephone support."
      : access === "no_scanner"
        ? "Step 3 (Paper Certificates, No Scanner): Scan multi-page Gas Safety and EICR sheets into clean PDFs free using your iPhone (Notes app → Camera → Scan Documents) or Android (Google Drive → + → Scan) BEFORE you register so you stay well inside the 28-day upload rule."
        : "Step 3 (28-Day Rule & Privacy): Gather your Gas Safety, EICR, EPC, deposit & tenancy start date PDFs first so you don't get caught by the 28-day deactivation clock. GOV.UK confirms your private home address, phone, email, and date of birth will NOT be published publicly.";

  return {
    headline: "Your Calm 3-Step England Landlord Action Plan",
    summary: windowLine,
    steps: [`Step 1 (Your Window): ${windowLine}`, ownerStep, accessStep],
    extraLink:
      access === "no_scanner" || access === "phone_paper"
        ? { href: "/paper-certificates-no-scanner-prs-database/", label: "Open No-Scanner & Paper Form Guide →" }
        : owner === "joint"
          ? { href: "/joint-landlords-prs-database/", label: "Open Joint Owners & Spouses Guide →" }
          : { href: "/register-ready-pack/", label: "See £27 Offline HTML Binder & 6-File Mega-Pack →" },
  };
}

export function PrsGuidedHelper() {
  const [loc, setLoc] = useState<LocationChoice | null>(null);
  const [owner, setOwner] = useState<OwnerChoice | null>(null);
  const [access, setAccess] = useState<AccessChoice | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const plan = loc && owner && access ? buildPlan(loc, owner, access) : null;

  function stopSpeech() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function readPlanAloud(result: PlanResult) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const text = `${result.headline}. ${result.steps.join(" ")} Independent UK guide, not GOV UK and not legal advice.`;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    const voices = window.speechSynthesis.getVoices();
    const ukVoice = voices.find((v) => v.lang.toLowerCase().startsWith("en-gb"));
    if (ukVoice) u.voice = ukVoice;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  function reset() {
    stopSpeech();
    setLoc(null);
    setOwner(null);
    setAccess(null);
  }

  return (
    <section
      id="guided-helper"
      aria-labelledby="guided-helper-heading"
      className="rounded-2xl border-2 border-[#0F4C3A]/25 bg-white p-6 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-[#0F4C3A]">
            <MessageSquareText className="size-3.5" aria-hidden="true" />
            Easy-Read Guided Helper · 1 Question at a Time
          </span>
          <h2 id="guided-helper-heading" className="text-xl font-extrabold text-[#0A2E25] sm:text-2xl">
            Not Sure Where to Start? Tap 3 Quick Answers for a Plain-English Action Plan
          </h2>
          <p className="text-xs text-slate-600 sm:text-sm">
            Designed for busy landlords, older users, screen readers &amp; keyboard navigation — includes MHCLG phone/paper help and free UK voice read-aloud.
          </p>
        </div>
        {(loc || owner || access) && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Start Over
          </button>
        )}
      </div>

      <div className="mt-5 space-y-5" aria-live="polite">
        {/* Question 1 */}
        <div className="space-y-2.5">
          <p className="text-sm font-extrabold text-[#0A2E25]">
            1. Where is your rental property located?
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                { id: "west_midlands", label: "West Midlands (Open Now)" },
                { id: "east_of_england", label: "East of England (15 Jan)" },
                { id: "other_england", label: "Another England Region" },
                { id: "outside_england", label: "Wales, Scotland or NI" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={loc === opt.id}
                onClick={() => {
                  stopSpeech();
                  setLoc(opt.id);
                  if (opt.id === "outside_england") {
                    setOwner("sole");
                    setAccess("online_ok");
                  }
                }}
                className={`min-h-12 rounded-xl border-2 px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                  loc === opt.id
                    ? "border-[#0A2E25] bg-[#0A2E25] text-[#E8B931]"
                    : "border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#0F4C3A] hover:bg-emerald-50/50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question 2 */}
        {loc && loc !== "outside_england" && (
          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <p className="text-sm font-extrabold text-[#0A2E25]">
              2. How do you own or let this property?
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {(
                [
                  { id: "sole", label: "Sole Landlord (just me)" },
                  { id: "joint", label: "Joint Owners / Married Couple" },
                  { id: "ltd", label: "Limited Company (SPV)" },
                  { id: "agent", label: "Fully Managed by Letting Agent" },
                  { id: "lodger", label: "Lodger Living in My Own Home" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={owner === opt.id}
                  onClick={() => {
                    stopSpeech();
                    setOwner(opt.id);
                    if (opt.id === "lodger") setAccess("online_ok");
                  }}
                  className={`min-h-12 rounded-xl border-2 px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                    owner === opt.id
                      ? "border-[#0A2E25] bg-[#0A2E25] text-[#E8B931]"
                      : "border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#0F4C3A] hover:bg-emerald-50/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Question 3 */}
        {loc && loc !== "outside_england" && owner && owner !== "lodger" && (
          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <p className="text-sm font-extrabold text-[#0A2E25]">
              3. How do you prefer to handle certificates &amp; forms?
            </p>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {(
                [
                  { id: "online_ok", label: "Online is fine (I have PDFs / can scan)" },
                  { id: "no_scanner", label: "Paper certificates & no scanner" },
                  { id: "phone_paper", label: "I prefer phone or postal paper forms (Assisted Digital / Disability)" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={access === opt.id}
                  onClick={() => {
                    stopSpeech();
                    setAccess(opt.id);
                  }}
                  className={`min-h-12 rounded-xl border-2 px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                    access === opt.id
                      ? "border-[#0A2E25] bg-[#0A2E25] text-[#E8B931]"
                      : "border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#0F4C3A] hover:bg-emerald-50/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Personalised 1-2-3 Result */}
        {plan && (
          <div className="rounded-2xl border-2 border-[#0F4C3A] bg-emerald-50/60 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold text-[#0A2E25]">{plan.headline}</h3>
              <div className="flex flex-wrap gap-2">
                {!speaking ? (
                  <button
                    type="button"
                    onClick={() => readPlanAloud(plan)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0A2E25] px-3.5 text-xs font-extrabold text-[#E8B931] hover:bg-[#0F4C3A]"
                  >
                    <Volume2 className="size-4" aria-hidden="true" />
                    Read Plan Aloud (UK Voice)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopSpeech}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 text-xs font-extrabold text-red-700 hover:bg-red-50"
                  >
                    <Square className="size-3.5" aria-hidden="true" />
                    Stop Reading
                  </button>
                )}
              </div>
            </div>

            <ol className="space-y-2.5 text-sm leading-relaxed text-slate-800">
              {plan.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-emerald-900/10">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {plan.extraLink && (
                <Link
                  href={plan.extraLink.href}
                  className="inline-flex h-11 items-center rounded-xl bg-[#E8B931] px-4 text-xs font-extrabold text-[#0A2E25] hover:bg-[#f2ca52] sm:text-sm"
                >
                  {plan.extraLink.label}
                </Link>
              )}
              <a
                href="#cheat-sheet"
                className="inline-flex h-11 items-center rounded-xl border border-[#0F4C3A]/30 bg-white px-4 text-xs font-bold text-[#0A2E25] hover:bg-emerald-50 sm:text-sm"
              >
                Get Free 1-Page Printable Checklist ↓
              </a>
            </div>
            <p className="text-[11px] text-slate-600">
              Independent UK plain-English guide — not GOV.UK, not MHCLG, and not legal advice.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
