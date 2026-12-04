"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "../../lib/api";
import { soundEngine } from "../../lib/soundEngine";

type Language = "sr" | "en";

export default function ReliveDemoPage() {
  const [language, setLanguage] = useState<Language>("sr");
  const [breaths, setBreaths] = useState<number>(0);
  const [playingTone, setPlayingTone] = useState(false);
  const [toneError, setToneError] = useState("");
  const english = language === "en";

  useEffect(() => {
    if (API_URL) {
      void fetch(`${API_URL}/health`, { cache: "no-store" }).catch(() => undefined);
    }

    return () => soundEngine.stop();
  }, []);

  const toggleTone = async () => {
    setToneError("");
    try {
      setPlayingTone(await soundEngine.toggle(432));
    } catch {
      setPlayingTone(false);
      setToneError(
        english
          ? "Audio playback is unavailable in this browser."
          : "Reprodukcija zvuka nije dostupna u ovom pregledaču.",
      );
    }
  };

  return (
    <div lang={language} className="min-h-screen bg-gradient-to-b from-[#071928] via-[#0b2538] to-[#1c150f] p-4 text-sky-50 sm:p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex justify-end" role="group" aria-label="Choose language / Izaberite jezik">
          {(["sr", "en"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setLanguage(value)}
              aria-label={value === "sr" ? "Srpski" : "English"}
              aria-pressed={language === value}
              className={`px-4 py-2 text-sm font-bold ${language === value ? "bg-sky-400 text-slate-950" : "bg-[#0e293d] text-sky-200"} ${value === "sr" ? "rounded-l-xl" : "rounded-r-xl"}`}
            >
              {value.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-sky-500/30 bg-[#0e293d]/90 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Relive • {english ? "Free demo" : "Besplatni demo pregled"}
            </span>
            <h1 className="mt-1 text-2xl font-black text-white">
              {english ? "Try a guided reset, right now" : "Isprobaj vođeni reset odmah"}
            </h1>
          </div>
          <Link href="/register" className="rounded-2xl bg-sky-400 px-5 py-3 text-center text-xs font-black text-slate-950 hover:bg-sky-300">
            {english ? "Unlock all 12 resets — free" : "Otključaj svih 12 resetova — besplatno"}
          </Link>
        </div>

        <section className="space-y-4 rounded-3xl border border-amber-700/45 bg-[#0e293d]/90 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
              ✓ {english ? "Free demo exercise" : "Besplatna demo vežba"}
            </span>
            <span className="text-xs font-semibold text-amber-300/80">
              {english ? "1 of 12 resets unlocked" : "1 od 12 resetova otključan"}
            </span>
          </div>
          <h2 className="text-xl font-black text-white">
            {english ? "10-breath reset (4-2-6 rhythm)" : "Reset uz 10 udaha (ritam 4-2-6)"}
          </h2>
          <p className="text-sm text-sky-100/90">
            {english
              ? "Inhale gently through your nose for 4 seconds, hold for 2, then exhale slowly for 6. Tap once for each completed breath."
              : "Udahni polako kroz nos 4 sekunde, zadrži dah 2 sekunde, pa izdahni polako 6 sekundi. Pritisni dugme za svaki završen udah."}
          </p>
          <div className="space-y-3 rounded-2xl border border-sky-700/40 bg-[#071826] p-5 text-center">
            <div className="text-3xl font-black text-sky-300" aria-live="polite">
              {breaths} / 10
            </div>
            <button
              type="button"
              onClick={() => setBreaths((count) => Math.min(10, count + 1))}
              disabled={breaths === 10}
              className="rounded-2xl bg-sky-400 px-6 py-3 text-xs font-black uppercase text-slate-950 hover:bg-sky-300 disabled:cursor-default disabled:bg-emerald-400"
            >
              {breaths < 10
                ? english ? "Log completed breath +1" : "Zabeleži završen udah +1"
                : english ? "All 10 breaths complete!" : "Svih 10 udaha je završeno!"}
            </button>
          </div>

          <div className="space-y-2 rounded-2xl border border-sky-700/40 bg-[#071826] p-5">
            <div className="text-sm font-bold text-sky-100">
              {english ? "Test the 432 Hz tone" : "Isprobaj ton od 432 Hz"}
            </div>
            <p className="text-xs text-sky-100/75">
              {english ? "Press play to hear the tone using Web Audio." : "Pritisni dugme i poslušaj ton putem Web Audio."}
            </p>
            <button
              type="button"
              onClick={() => void toggleTone()}
              aria-pressed={playingTone}
              className="rounded-xl border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-xs font-bold text-sky-200 hover:bg-sky-500/20"
            >
              {playingTone
                ? english ? "Stop 432 Hz tone" : "Zaustavi ton od 432 Hz"
                : english ? "Play 432 Hz tone" : "Pusti ton od 432 Hz"}
            </button>
            {toneError && <p role="status" className="text-xs text-rose-300">{toneError}</p>}
          </div>
        </section>

        <section aria-labelledby="unlocks-title">
          <h2 id="unlocks-title" className="mb-3 text-lg font-black text-white">
            {english ? "What free registration unlocks" : "Šta otključava besplatna registracija"}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded-2xl border border-amber-500/35 bg-[#0e293d]/60 p-5">
              <div className="text-sm font-bold text-amber-300">🔒 {english ? "All 12 somatic and psychological resets" : "Svih 12 somatskih i psiholoških resetova"}</div>
              <p className="text-xs text-sky-100/80">
                {english
                  ? "Explore the complete reset library, including physiological sigh, grounding, and other guided exercises."
                  : "Istraži kompletnu biblioteku resetova, uključujući fiziološki uzdah, uzemljenje i druge vođene vežbe."}
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-amber-500/35 bg-[#0e293d]/60 p-5">
              <div className="text-sm font-bold text-amber-300">🔒 {english ? "Adaptive stress loop (1–10)" : "Adaptivni krug praćenja stresa (1–10)"}</div>
              <p className="text-xs text-sky-100/80">
                {english
                  ? "Track stress from 1 to 10 and adapt your reset based on how you feel."
                  : "Prati stres od 1 do 10 i prilagodi reset tome kako se osećaš."}
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-amber-500/35 bg-[#0e293d]/60 p-5 md:col-span-2">
              <div className="text-sm font-bold text-amber-300">🔒 {english ? "AI camera rep-counting challenge" : "AI izazov sa brojanjem ponavljanja kamerom"}</div>
              <p className="text-xs text-sky-100/80">
                {english
                  ? "Try a movement challenge with camera-based rep counting."
                  : "Isprobaj pokretni izazov uz brojanje ponavljanja pomoću kamere."}
              </p>
            </div>
          </div>
        </section>

        <div className="space-y-3 rounded-3xl border border-sky-500/40 bg-[#0e293d] p-6 text-center">
          <h2 className="text-lg font-black text-white">
            {english ? "Ready to explore the full reset library?" : "Spreman/spremna za celu biblioteku resetova?"}
          </h2>
          <p className="text-xs text-sky-100/80">
            {english ? "Create a free account or sign in to continue." : "Napravi besplatan nalog ili se prijavi za nastavak."}
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/register" className="rounded-2xl bg-sky-400 px-6 py-3 text-xs font-black text-slate-950 hover:bg-sky-300">
              {english ? "Create free account" : "Napravi besplatan nalog"}
            </Link>
            <Link href="/login" className="rounded-2xl bg-slate-800 px-6 py-3 text-xs font-bold text-white hover:bg-slate-700">
              {english ? "Log in" : "Prijavi se"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
