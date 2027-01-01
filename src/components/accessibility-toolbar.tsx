"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Accessibility, Pause, Play, Square, Volume2, X } from "lucide-react";

type TextScale = "100" | "115" | "130";

export function AccessibilityToolbar() {
  const [open, setOpen] = useState(false);
  const [textScale, setTextScale] = useState<TextScale>("100");
  const [highContrast, setHighContrast] = useState(false);
  const [wideSpacing, setWideSpacing] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState<number>(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = textScale === "100" ? "" : `${textScale}%`;
    html.classList.toggle("a11y-high-contrast", highContrast);
    html.classList.toggle("a11y-wide-spacing", wideSpacing);
    html.classList.toggle("a11y-reduce-motion", reduceMotion);
  }, [textScale, highContrast, wideSpacing, reduceMotion]);

  function startReading() {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const mainEl = document.getElementById("main");
    const rawText = (mainEl?.innerText || document.body.innerText || "").replace(/\s+/g, " ").trim();
    if (!rawText) return;

    const u = new SpeechSynthesisUtterance(rawText);
    u.lang = "en-GB";
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const ukVoice = voices.find((v) => v.lang.toLowerCase().startsWith("en-gb"));
    if (ukVoice) u.voice = ukVoice;

    u.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    u.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };

    utteranceRef.current = u;
    setSpeaking(true);
    setPaused(false);
    window.speechSynthesis.speak(u);
  }

  function togglePause() {
    if (!speechSupported || !speaking) return;
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }

  function stopReading() {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  }

  function resetAll() {
    stopReading();
    setTextScale("100");
    setHighContrast(false);
    setWideSpacing(false);
    setReduceMotion(false);
    setRate(1);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="Accessibility and Read Page Aloud tools"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
      >
        <Accessibility className="size-4 text-[#E8B931]" aria-hidden="true" />
        <span className="hidden md:inline">Access</span>
      </button>

      {open && (
        <div
          id="a11y-panel"
          role="region"
          aria-label="Accessibility controls"
          className="absolute right-0 z-50 mt-2 w-[310px] rounded-2xl border-2 border-[#0F4C3A] bg-white p-4 text-slate-900 shadow-2xl sm:w-[340px]"
        >
          <div className="flex items-center justify-between gap-2 border-b pb-2.5">
            <div className="flex items-center gap-2">
              <Accessibility className="size-4 text-[#0F4C3A]" aria-hidden="true" />
              <span className="text-sm font-bold text-[#0A2E25]">Accessibility &amp; Read Aloud</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility menu"
              className="inline-flex size-8 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 space-y-4 text-xs">
            {speechSupported && (
              <div className="space-y-2 rounded-xl border bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0A2E25]">
                    <Volume2 className="size-4 text-[#0F4C3A]" aria-hidden="true" />
                    Read Page Aloud (UK Voice)
                  </span>
                  <div className="flex items-center gap-1">
                    {[0.85, 1, 1.25].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRate(r)}
                        className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                          rate === r ? "bg-[#0A2E25] text-[#E8B931]" : "border bg-white text-slate-700"
                        }`}
                      >
                        {r}×
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={startReading}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0A2E25] px-3 font-bold text-[#E8B931] hover:bg-[#0F4C3A]"
                  >
                    <Play className="size-3.5" aria-hidden="true" />
                    {speaking ? "Restart" : "Listen"}
                  </button>
                  {speaking && (
                    <>
                      <button
                        type="button"
                        onClick={togglePause}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border bg-white px-3 font-semibold text-slate-900 hover:bg-slate-100"
                      >
                        <Pause className="size-3.5" aria-hidden="true" />
                        {paused ? "Resume" : "Pause"}
                      </button>
                      <button
                        type="button"
                        onClick={stopReading}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border bg-white px-3 font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Square className="size-3.5" aria-hidden="true" />
                        Stop
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <p className="font-bold text-slate-800">Text Size</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "100", label: "Normal" },
                    { id: "115", label: "Large" },
                    { id: "130", label: "Extra Large" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={textScale === opt.id}
                    onClick={() => setTextScale(opt.id)}
                    className={`h-9 rounded-lg border font-semibold ${
                      textScale === opt.id
                        ? "border-[#0A2E25] bg-[#0A2E25] text-[#E8B931]"
                        : "bg-white text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 hover:bg-slate-50">
                <span className="font-semibold text-slate-800">High Contrast Mode</span>
                <input
                  type="checkbox"
                  checked={highContrast}
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="size-4 accent-[#0F4C3A]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 hover:bg-slate-50">
                <span className="font-semibold text-slate-800">Dyslexia-Friendly Spacing</span>
                <input
                  type="checkbox"
                  checked={wideSpacing}
                  onChange={(e) => setWideSpacing(e.target.checked)}
                  className="size-4 accent-[#0F4C3A]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 hover:bg-slate-50">
                <span className="font-semibold text-slate-800">Reduce Motion</span>
                <input
                  type="checkbox"
                  checked={reduceMotion}
                  onChange={(e) => setReduceMotion(e.target.checked)}
                  className="size-4 accent-[#0F4C3A]"
                />
              </label>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-[11px] text-slate-800">
              <strong>Need GOV.UK phone or paper help?</strong> Call MHCLG Assisted Digital on{" "}
              <strong>030 3444 7000</strong> (Mon–Fri 9am–6pm) for postal registration forms.
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px]">
              <Link
                href="/paper-certificates-no-scanner-prs-database/"
                onClick={() => setOpen(false)}
                className="font-semibold text-[#0F4C3A] underline underline-offset-4"
              >
                Paper &amp; No-Scanner Help
              </Link>
              <button
                type="button"
                onClick={resetAll}
                className="font-semibold text-slate-600 underline underline-offset-4 hover:text-slate-900"
              >
                Reset
              </button>
            </div>
            <p className="text-[10px] text-slate-500">100% browser-only — zero cookies stored.</p>
          </div>
        </div>
      )}
    </div>
  );
}
