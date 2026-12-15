"use client";
// ReplyBox.tsx (src/components/desk/ReplyBox.tsx) · updated 15.12.2026 07:30 (Asia/Jerusalem) — v1.77.0 🎯 choose who gets the reply: Federica, Eleonora or both · created 15.12.2026 07:40 (Asia/Jerusalem) — v1.76.0 ↩ REPLY TO SILITEX right where the answer is read ("Latest from Federica and Eleonora"): one Hebrew line → ✨ English draft → edit → Send. It goes into the same Desk thread (action followup). Token meter + export bar under the draft.
import { useState } from "react";
import { useLang } from "@/i18n";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
import TokenMeter from "@/components/TokenMeter";
import ExportBar from "@/components/ExportBar";
import type { Usage } from "@/lib/types";
import { FOR_WHO, whoOf } from "@/lib/desk-types";
export default function ReplyBox({ id, who, onSent, onCancel }: { id: string; who: string; onSent: () => void; onCancel: () => void }) {
  const { t: tr } = useLang();
  const [he, setHe] = useState(""); const [en, setEn] = useState(""); const [busy, setBusy] = useState(""); const [err, setErr] = useState(""); const [usage, setUsage] = useState<Usage | null>(null); const [to, setTo] = useState<string>(whoOf(who));
  const call = async (body: Record<string, unknown>, label: string) => { setBusy(label); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...body }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || tr("שגיאה")); return j as { text?: string; usage?: Usage }; } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); return null; } finally { setBusy(""); } };
  const draft = async () => { const j = await call({ action: "draft", he }, "draft"); if (j?.text) { setEn(j.text); setUsage(j.usage || null); } };
  const send = async () => { const j = await call({ action: "followup", q: en, he, who: to }, "send"); if (j) onSent(); };
  const hint = tr("מה לענות? שורה אחת בעברית — ה-AI ינסח באנגלית (השורה עצמה לא נשלחת)");
  return (
    <div className="mt-2 space-y-2 rounded-lg border-2 border-brand-500 bg-white p-3">
      <div className="flex flex-wrap items-center gap-2"><input className={inputCls + " flex-1 min-w-[14rem]"} dir="auto" autoFocus placeholder={hint} aria-label={hint} value={he} onChange={(e) => setHe(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && he.trim().length >= 3 && !busy) void draft(); }} /><button type="button" className={btnGhost} disabled={!!busy || he.trim().length < 3} onClick={draft}>{busy === "draft" ? tr("מנסח…") : "✨ " + tr("נסח תשובה באנגלית")}</button></div>
      <textarea className={inputCls} dir="ltr" rows={en.length > 200 ? 7 : 3} placeholder="Your reply in English (Federica / Eleonora read it as written). Write it yourself or use the AI draft." value={en} onChange={(e) => setEn(e.target.value)} aria-label={tr("שאלת המשך באנגלית")} />
      {usage && <TokenMeter usage={usage} sessionTokens={usage.input_tokens + usage.output_tokens} sessionCost={usage.cost_usd} busy={busy === "draft"} />}
      {usage && en.trim() && <ExportBar title="Reply to Silitex" text={en} filename={"reply_to_silitex_" + id + ".txt"} />}
      <div className="flex flex-wrap items-center gap-2"><label className="flex items-center gap-2 text-sm font-semibold">{tr("לשלוח אל")}<select className={inputCls + " !w-56"} value={to} onChange={(e) => setTo(e.target.value)}>{FOR_WHO.map((w) => <option key={w} value={w}>{w === FOR_WHO[2] ? tr("שתיהן") + " — Federica + Eleonora" : w}</option>)}</select></label><button type="button" className={btnPrimary} disabled={!!busy || en.trim().length < 8} onClick={send}>{busy === "send" ? tr("שולח…") : "↪ " + tr("שלח ל-Silitex")}</button><button type="button" className={btnGhost} onClick={onCancel}>{tr("ביטול")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>
    </div>
  );
}
