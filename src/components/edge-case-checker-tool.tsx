"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface EdgeCase {
  id: string;
  label: string;
  verdict: string;
  tone: "must" | "exempt" | "care";
  summary: string;
  points: string[];
  guideHref: string;
  guideLabel: string;
}

const EDGE_CASES: EdgeCase[] = [
  {
    id: "joint-spouse",
    label: "Joint owner / spouse NOT named on the tenancy agreement",
    verdict: "YES — MUST REGISTER AS JOINT LANDLORD",
    tone: "must",
    summary:
      "GOV.UK explicitly states that if you own part of a rental property and are entitled to possession of it, you MUST register as a joint landlord — even if you are not named on the tenancy agreement.",
    points: [
      "Every individual joint landlord must create their own landlord entry.",
      "One joint landlord registers the property (paying the single £65/yr fee) and invites all other co-owners to link to it.",
      "English business partnerships: every partner registers individually as joint landlords.",
    ],
    guideHref: "/joint-landlords-prs-database/",
    guideLabel: "Read full joint landlords guide",
  },
  {
    id: "expired-epc",
    label: "EPC expired during an ongoing tenancy",
    verdict: "REGISTER — LOG MOST RECENT EPC & TENANCY START DATE",
    tone: "care",
    summary:
      "You still must register the property by your region's deadline. GOV.UK asks for evidence of the most recent EPC where legally required for the tenancy — if an EPC expired mid-tenancy, you generally do not have to commission a brand-new EPC until re-letting (check MEES rules before renewing/re-letting).",
    points: [
      "Have your current tenancy start date and most recent EPC certificate reference ready.",
      "Remember any new let requires a valid EPC of Band E or above (or a registered PRS EPC exemption).",
      "If you obtain a fresh EPC later, update the PRS Database within 28 days (£0 fee).",
    ],
    guideHref: "/expired-epc-prs-database/",
    guideLabel: "Read expired EPC edge-case guide",
  },
  {
    id: "granny-annex",
    label: "Self-contained granny annex vs lodger in my own home",
    verdict: "DEPENDS ON SELF-CONTAINED ASSURED TENANCY VS LODGER",
    tone: "care",
    summary:
      "Lodgers who share your main home under a licence are excluded. However, a self-contained annex let separately on an assured or regulated tenancy counts as a privately let dwelling in England and must be registered.",
    points: [
      "True lodger sharing kitchen/living space in your own home: NOT an assured tenancy — outside the PRS Database.",
      "Self-contained annex with its own entrance/facilities let on an assured tenancy: MUST register (£65/yr + certs).",
      "Supported exempt accommodation (Section 12 Supported Housing Act 2023) is exempt.",
    ],
    guideHref: "/granny-annex-and-lodgers-prs-database/",
    guideLabel: "Read granny annex & lodger guide",
  },
  {
    id: "paper-certs",
    label: "Paper Gas Safety / EICR certificates and no scanner",
    verdict: "TWO EASY LEGAL ROUTES — PHONE PHOTO OR PAPER FORM",
    tone: "care",
    summary:
      "You do not need a flatbed office scanner. You can scan multi-page paper certificates cleanly into PDF using a free smartphone camera app (Apple Notes / Google Drive) — OR if you lack digital access altogether, phone MHCLG on 030 3444 7000 for an official postal paper application form.",
    points: [
      "Official MHCLG helpline for paper applications: 030 3444 7000 (Mon–Fri 9am–6pm) or registerrentalproperty@communities.gov.uk.",
      "You can register the property first and take up to 28 days to upload scanned safety records.",
      "Never leave paper uploads past day 28 or the property entry can be deactivated.",
    ],
    guideHref: "/paper-certificates-no-scanner-prs-database/",
    guideLabel: "Read paper cert & phone-scan guide",
  },
  {
    id: "ltd-company",
    label: "Limited Company (SPV), Trust, Charity, or LLP landlord",
    verdict: "YES — MUST REGISTER AS ORGANISATION LANDLORD",
    tone: "must",
    summary:
      "Unlike Making Tax Digital for Income Tax, Limited Companies (SPVs), charities, trusts, LLPs, and Scottish partnerships letting property in England MUST register on the PRS Database as an Organisation Landlord.",
    points: [
      "You need your Companies House number (or details of directors/trustees if none).",
      "If you own rentals BOTH personally AND through a Limited Company, you need TWO separate landlord accounts and TWO separate GOV.UK One Logins.",
      "Once the organisation is registered, you can add team members to manage property entries.",
    ],
    guideHref: "/joint-landlords-prs-database/",
    guideLabel: "Read organisation & separate-login guide",
  },
  {
    id: "hmo",
    label: "HMO (House in Multiple Occupation) let room-by-room",
    verdict: "ONE REGISTRATION FOR THE WHOLE HMO (£65/YR)",
    tone: "must",
    summary:
      "GOV.UK confirms that if you rent out a property with an HMO licence, you make ONE single registration for the whole property — you do NOT register or pay £65 for each individual room.",
    points: [
      "Upload your HMO licence details along with whole-property Gas Safety, EICR, and EPC.",
      "If your HMO licence renewal is pending, keep evidence ready and update within 28 days of grant.",
    ],
    guideHref: "/prs-database-fines-and-fees/",
    guideLabel: "Read fees, HMOs & fines guide",
  },
  {
    id: "letting-agent",
    label: "Full-management letting agent handles my property",
    verdict: "YOU MUST START REGISTRATION & PAY THE £65 FEE YOURSELF",
    tone: "must",
    summary:
      "GOV.UK explicitly forbids delegating payment to a letting agent. You must start the registration and pay the fee yourself — then you can ask your agent to upload tenancy and safety records, while YOU stay legally liable for the 28-day deadline.",
    points: [
      "You cannot delegate payment of the £65 property fee to a managing agent.",
      "If your agent misses the 28-day upload cut-off, the legal liability and £7,000 fine risk falls on YOU.",
    ],
    guideHref: "/prs-database-28-day-rule/",
    guideLabel: "Read 28-day rule & agent liability guide",
  },
];

export function EdgeCaseCheckerTool() {
  const [selectedId, setSelectedId] = useState<string>(EDGE_CASES[0].id);
  const active = EDGE_CASES.find((e) => e.id === selectedId) ?? EDGE_CASES[0];

  return (
    <div className="space-y-5">
      <div className="grid gap-2.5 sm:grid-cols-2">
        {EDGE_CASES.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition-all ${
                isSelected
                  ? "border-[#0F4C3A] bg-[#0F4C3A] text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-800 hover:border-[#0F4C3A]/50"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold uppercase ${
            active.tone === "must"
              ? "bg-amber-100 text-amber-950"
              : active.tone === "exempt"
                ? "bg-emerald-100 text-emerald-950"
                : "bg-sky-100 text-sky-950"
          }`}
        >
          {active.verdict}
        </span>

        <h2 className="text-xl font-extrabold text-[#0A2E25]">{active.label}</h2>
        <p className="text-sm leading-relaxed text-slate-700">{active.summary}</p>

        <ul className="space-y-2 text-sm text-slate-700">
          {active.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={active.guideHref}
            className="inline-flex h-10 items-center rounded-xl bg-[#0F4C3A] px-4 text-xs font-bold text-white hover:bg-[#0A2E25]"
          >
            {active.guideLabel} →
          </Link>
          <Link
            href="/register-ready-pack/"
            className="inline-flex h-10 items-center rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Track it in the £27 Register-Ready Pack
          </Link>
        </div>
      </div>
    </div>
  );
}
