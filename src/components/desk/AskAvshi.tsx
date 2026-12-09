"use client";
// AskAvshi.tsx (src/components/desk/AskAvshi.tsx) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 the Desk works both ways: Federica's own question to Avshi → /api/partner/feedback (stored + e-mail to Avshi), visible Send button.
import { useState } from "react";
import { useLang } from "@/i18n";
export default function AskAvshi() {
  const { t: tr, lang } = useLang();
  const [m, setM] = useState(""); const [st, setSt] = useState<"" | "busy" | "ok" | "err">("");
  const send = async () => { setSt("busy"); try { const r = await fetch("/api/partner/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ page: "/desk", topic: "Question from the Silitex Desk", message: m, lang: lang === "he" ? "en" : lang }) }); if (!r.ok) throw new Error(); setM(""); setSt("ok"); } catch { setSt("err"); } };
  return (
    <div className="rounded-2xl bg-ink-900 text-white p-4 space-y-2">
      <div className="font-bold text-amber-300">{tr("Your question to Avshi")}</div>
      <div className="text-sm text-slate-300">{tr("It works both ways: the Israeli market, a customer, an order.")}</div>
      <textarea className="w-full rounded-lg p-2 text-sm text-ink-900" rows={3} aria-label={tr("Your question to Avshi")} value={m} onChange={(e) => { setM(e.target.value); setSt(""); }} />
      <button type="button" className="w-full min-h-[44px] rounded-xl bg-amber-400 text-ink-900 font-bold disabled:opacity-40" disabled={st === "busy" || m.trim().length < 3} onClick={send}>{st === "busy" ? tr("Sending…") : tr("Ask Avshi")}</button>
      {st === "ok" && <div className="text-sm text-emerald-300">{tr("✓ Sent. Avshi's reply will appear below, under Your notes to Avshi.")}</div>}
      {st === "err" && <div className="text-sm text-red-300">{tr("Not sent — please try again.")}</div>}
    </div>
  );
}
