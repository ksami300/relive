"use client";

import { useState } from "react";
import Link from "next/link";

export default function ReliveDemoPage() {
  const [breaths, setBreaths] = useState<number>(0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071928] via-[#0b2538] to-[#1c150f] text-sky-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-5 rounded-3xl bg-[#0e293d]/90 border border-sky-500/30">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300">Relive • Besplatni Demo Pregled</span>
            <h1 className="text-2xl font-black text-white mt-1">Osnovna vežba smirenja (1/12 otključano)</h1>
          </div>
          <Link href="/register" className="px-5 py-3 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs text-center">
            Otključaj svih 12 vežbi (Besplatno)
          </Link>
        </div>

        <div className="p-6 rounded-3xl bg-[#0e293d]/90 border border-amber-700/45 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">✓ Osnovna vežba (Otključano)</span>
            <span className="text-xs text-amber-300/80 font-semibold">🔒 Zamena vežbi zaključana bez prijave</span>
          </div>
          <h2 className="text-xl font-black text-white">10 dubokih, sporih udaha (4-2-6 ritam)</h2>
          <p className="text-sm text-sky-100/90">Udahni polako kroz nos (4s), zadrži kratko (2s) i izdahni dugo kroz usta (6s). Klikni dugme ispod za svaki završeni udah.</p>
          <div className="p-5 rounded-2xl bg-[#071826] border border-sky-700/40 text-center space-y-3">
            <div className="text-3xl font-black text-sky-300">{breaths} / 10</div>
            <button type="button" onClick={() => setBreaths((b) => Math.min(10, b + 1))} className="px-6 py-3 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs uppercase">
              {breaths < 10 ? "Zabeleži dubok udah +1" : "Svih 10 udaha završeno!"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#0e293d]/60 border border-amber-500/35 space-y-2">
            <div className="text-sm font-bold text-amber-300">🔒 Svih 12 psiholoških i somatskih resetova</div>
            <p className="text-xs text-sky-100/80">Fiziološki uzdah, udaranje/vrištanje u jastuk, hladna voda 20s, izlazak na sunce, 5-4-3-2-1 uzemljenje i praćenje skale stresa 1–10 otključavaju se besplatnom prijavom.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0e293d]/60 border border-amber-500/35 space-y-2">
            <div className="text-sm font-bold text-amber-300">🔒 Relive Premium: AI Kamera Trening & Analiza</div>
            <p className="text-xs text-sky-100/80">Brzi izazov (10 sklekova / 10 čučnjeva) sa kamera detekcijom pokreta i brojanjem ponavljanja uživo dostupan je u prijavljenoj i Premium verziji.</p>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#0e293d] border border-sky-500/40 text-center space-y-3">
          <h3 className="text-lg font-black text-white">Želiš pristup svim vežbama, frekvencijama i praćenju stresa?</h3>
          <div className="flex justify-center gap-3">
            <Link href="/register" className="px-6 py-3 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs">Napravi besplatan nalog</Link>
            <Link href="/login" className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs">Prijavi se</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
