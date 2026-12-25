"use client";
// ContactBar.tsx (src/portal/components/ContactBar.tsx) · updated 25.12.2026 18:15 (Asia/Jerusalem) — v1.96.0 phone per language · updated 08.12.2026 11:55 (Asia/Jerusalem) — v1.38.1 smaller floating buttons on desktop · 08.12.2026 11:35 — v1.38.0 NEW LOOK: no emoji, blue form button · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 always-visible contact bar on every public page: phone = full-width bottom bar (WhatsApp · call · form), desktop = floating buttons in the bottom corner. Every click is counted (track.ts).
import type { PLang } from "../config";
import { waLink, telLink, formLink, CL, phoneFor } from "../contact";
import { track } from "../track";
export default function ContactBar({ lang }: { lang: PLang }) {
  const b = "flex-1 md:flex-none text-center py-3.5 md:py-1.5 md:px-3.5 md:rounded-full md:shadow-lg font-bold text-sm md:text-xs whitespace-nowrap";
  return (
    <div className="fixed bottom-0 inset-x-0 md:inset-x-auto md:bottom-4 md:left-4 z-40 print:hidden" role="navigation" aria-label="contact">
      <div className="flex md:flex-col md:gap-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.25)] md:shadow-none">
        <a href={waLink(lang)} rel="nofollow" onClick={() => track("whatsapp", "bar")} className={b + " bg-green-700 text-white hover:bg-green-800"}>{CL.wa[lang]}</a>
        <a href={telLink} onClick={() => track("call", "bar")} className={b + " bg-ink-900 text-white hover:bg-ink-700 md:ring-2 md:ring-white"}><span className="md:hidden">{CL.call[lang]}</span><span className="hidden md:inline" dir="ltr">{phoneFor(lang)}</span></a>
        <a href={formLink(lang)} onClick={() => track("form_open", "bar")} className={b + " bg-brand-500 text-white hover:bg-brand-600"}>{CL.form[lang]}</a>
      </div>
    </div>
  );
}
