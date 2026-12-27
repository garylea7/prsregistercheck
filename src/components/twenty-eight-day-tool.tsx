"use client";

import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { build28DayIcs, calculate28DayDeadline } from "@/lib/prs-rules";

const EVENT_TYPES = [
  "Initial registration submitted with missing certificates",
  "Gas Safety certificate (CP12) renewed or expired",
  "Electrical Safety certificate (EICR) renewed or expired",
  "Energy Performance Certificate (EPC) renewed or updated",
  "New tenancy started or tenant moved out",
  "Rent amount or managing agent changed",
  "HMO or selective licence granted or renewed",
];

export function TwentyEightDayTool() {
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [dateIso, setDateIso] = useState("2027-01-15");
  const [saved, setSaved] = useState(false);

  const result = dateIso ? calculate28DayDeadline(dateIso) : null;

  function handleDownload() {
    if (!dateIso) return;
    const ics = build28DayIcs(eventType, dateIso);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prs-28-day-deadline-${dateIso}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setSaved(true);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="event-type" className="block text-xs font-bold tracking-wider text-slate-700 uppercase">
            1. What changed or expired?
          </label>
          <select
            id="event-type"
            value={eventType}
            onChange={(e) => {
              setEventType(e.target.value);
              setSaved(false);
            }}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900"
          >
            {EVENT_TYPES.map((ev) => (
              <option key={ev} value={ev}>{ev}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="event-date" className="block text-xs font-bold tracking-wider text-slate-700 uppercase">
            2. Date of registration / change / expiry
          </label>
          <input
            id="event-date"
            type="date"
            value={dateIso}
            onChange={(e) => {
              setDateIso(e.target.value);
              setSaved(false);
            }}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900"
          />
        </div>
      </div>

      {result && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-5 space-y-3" aria-live="polite">
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-amber-900 uppercase">
            <Clock className="size-4" aria-hidden="true" />
            Mandatory 28-Day GOV.UK Cut-Off Date
          </div>
          <p className="text-2xl font-extrabold text-[#0A2E25] sm:text-3xl">{result.deadlineFormatted}</p>
          <p className="text-sm text-slate-700">
            GOV.UK guidance states you must upload outstanding documents or update changed/expired records within{" "}
            <strong>28 days</strong> — otherwise your property entry may be <strong>deactivated</strong> (putting you in
            breach of registration rules while tenanted, risking penalties up to <strong>£7,000</strong>). Updates on
            GOV.UK cost <strong>£0</strong>.
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0F4C3A] px-5 text-sm font-bold text-white hover:bg-[#0A2E25]"
          >
            <Calendar className="size-4 text-[#E8B931]" aria-hidden="true" />
            {saved ? "28-Day Reminder Saved (.ics)!" : "Download 7-Day & 2-Day Calendar Alert (.ics)"}
          </button>
        </div>
      )}
    </div>
  );
}
