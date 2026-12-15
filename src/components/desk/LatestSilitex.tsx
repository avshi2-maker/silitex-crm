"use client";
// LatestSilitex.tsx (src/components/desk/LatestSilitex.tsx) · updated 15.12.2026 07:30 (Asia/Jerusalem) — v1.77.0 passes who the thread is for · updated 15.12.2026 07:40 (Asia/Jerusalem) — v1.76.0 ↩ a Reply button on every answer: the reply form opens right there (one Hebrew line → English draft → send) · created 15.12.2026 06:30 (Asia/Jerusalem) — v1.74.0 🆕 "Latest from Federica and Eleonora": the newest answers and sheet uploads on the shared portal, newest first, with date and time. On top of My Desk and of the shared-portal view of My day. The first 3 are open, the rest fold.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/i18n";
import { stamp } from "@/lib/desk-types";
import type { LatestItem } from "@/lib/desk-latest";
import ReplyBox from "./ReplyBox";
export default function LatestSilitex() {
  const { t: tr } = useLang();
  const [items, setItems] = useState<LatestItem[] | null>(null); const [all, setAll] = useState(false); const [reply, setReply] = useState(""); const [sent, setSent] = useState<string[]>([]);
  useEffect(() => { fetch("/api/desk/latest", { cache: "no-store" }).then((r) => r.json()).then((j) => setItems((j.items as LatestItem[]) || [])).catch(() => setItems([])); }, []);
  if (!items) return null;
  const list = all ? items : items.slice(0, 3);
  return (
    <section className="rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 p-4 space-y-2" aria-label={tr("האחרונות מ-Federica ו-Eleonora")}>
      <h2 className="text-lg font-bold">🆕 {tr("האחרונות מ-Federica ו-Eleonora")}</h2>
      {!items.length && <p className="text-sm text-slate-500">{tr("עדיין אין תשובות או מסמכים.")}</p>}
      <ul className="space-y-2">{list.map((x, i) => (
        <li key={x.at + i} className="rounded-xl border bg-white p-3 text-sm">
          <div className="flex flex-wrap items-center gap-2"><b dir="ltr">{stamp(x.at)}</b><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">{x.by}</span><span className="font-semibold">{x.kind === "answer" ? "💬 " + tr("ענתה בדסק") : "📎 " + tr("העלתה מסמכים")}</span>{x.kind === "answer" && x.files > 0 && <span className="text-xs text-slate-500" dir="ltr">📎 {x.files}</span>}{x.kind === "sheets" && <Link href={x.href} className="ms-auto underline text-brand-700 min-h-[44px] inline-flex items-center">{tr("פתח מסמכים טכניים")} ›</Link>}{x.kind === "answer" && (sent.includes(x.id) ? <span className="ms-auto px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">✓ {tr("התשובה שלך נשלחה")}</span> : x.canReply ? <button type="button" className="ms-auto min-h-[44px] px-4 rounded-xl bg-brand-500 text-white font-bold hover:bg-brand-600" aria-expanded={reply === x.id} onClick={() => setReply(reply === x.id ? "" : x.id)}>↩ {tr("ענה ל-Silitex")}</button> : null)}</div>
          <div className="text-slate-600" dir="ltr">{x.kind === "answer" ? "Q: " + x.title : x.title}</div>
          <div className="font-medium" dir="ltr">{x.kind === "answer" ? "A: " + x.text : x.text}</div>
          {reply === x.id && x.kind === "answer" && <ReplyBox id={x.id} who={x.who} onCancel={() => setReply("")} onSent={() => { setSent((s) => [...s, x.id]); setReply(""); }} />}
        </li>))}</ul>
      {items.length > 3 && <button type="button" className="text-sm underline min-h-[44px]" onClick={() => setAll(!all)}>{all ? tr("הצג פחות") : tr("הצג עוד") + " (" + (items.length - 3) + ")"}</button>}
    </section>
  );
}
