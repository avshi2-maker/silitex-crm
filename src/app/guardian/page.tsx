"use client";
// page.tsx (src/app/guardian/page.tsx) · created 05.12.2026 07:40 (Asia/Jerusalem) — v1.25.0 🛡 Guardian Kit v1.1
// 🛡 שומר: status line · 24h knocks · automatic blocks (with release) · devices that logged in (owner + partners) · nightly count of the
// whole shared database (Silitex + Hub + IWC + Marble Art + Artfloor). Owner only (not a partner path).
import { useEffect, useState } from "react";
import { Card, H1, btnPrimary, btnGhost } from "@/components/ui";
import ExportBar from "@/components/ExportBar";

const IC: Record<string, string> = { ok: "🟢", warn: "🟡", bad: "🔴" };
const KIND: Record<string, string> = { api_unauth: "API בלי כניסה", login_fail: "PIN שגוי", form_flood: "הצפת טופס", form_submit: "טפסים תקינים" };
const when = (s: string | null) => (s ? new Date(s).toLocaleString("he-IL", { timeZone: "Asia/Jerusalem", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—");
const dmy = (s: string | null) => (s ? s.slice(0, 10).split("-").reverse().join("/") : "—");
const tone = (s: string) => (s === "bad" ? "border-red-300 bg-red-50" : s === "warn" ? "border-amber-300 bg-amber-50" : "border-emerald-200 bg-emerald-50");
const th = "text-right font-bold p-1 border-b";
const td = "p-1 border-b align-top";

export default function GuardianPage() {
  const [d, setD] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const load = () => fetch("/api/guardian").then((r) => r.json()).then(setD).catch(() => {});
  useEffect(() => { load(); }, []);
  const post = async (body: object) => { setBusy(true); await fetch("/api/guardian", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); setBusy(false); load(); };
  const s = d?.summary;
  const active = (b: any) => !b.unblocked_at && Date.parse(b.until) > Date.now();
  const text = s ? [s.line, "", ...s.checks.map((c: any) => `${IC[c.status]} ${c.title}: ${c.detail}`)].join("\n") : "";
  return (
    <div dir="rtl" className="space-y-3 text-sm">
      <H1 sub="שומר בתוך האפליקציה — ה-Firewall של Vercel עוצר בדלת, השומר מסתכל פנימה">🛡 שומר</H1>
      {!d && <Card>טוען…</Card>}
      {s && <div className={`rounded-xl border p-3 text-base font-bold ${tone(s.status)}`}>{IC[s.status]} {s.line}</div>}
      <div className="flex gap-2 flex-wrap items-center">
        <button type="button" onClick={() => post({ run: true })} disabled={busy} className={btnPrimary}>{busy ? "בודק…" : "🔄 בדוק עכשיו"}</button>
        <span className="text-slate-600">רץ לבד: חסימות כל שעה · ספירת נתונים כל לילה ב-04:00 · מייל רק כשיש משהו</span>
      </div>
      {s && <div className="grid gap-2 md:grid-cols-2">{s.checks.map((c: any) => (
        <div key={c.id} className={`rounded-xl border p-3 ${tone(c.status)}`}><b>{IC[c.status]} {c.title}</b><div className="mt-1">{c.detail}</div></div>
      ))}</div>}
      {d && <Card>
        <b>🚪 דפיקות ב-24 השעות האחרונות</b>
        <div className="flex gap-3 flex-wrap mt-2">{Object.keys(d.knocks || {}).length ? Object.entries(d.knocks).map(([k, n]) => <span key={k} className="rounded-full border px-3 py-1">{KIND[k] || k}: <b>{String(n)}</b></span>) : <span className="text-slate-600">שקט — אף דפיקה.</span>}</div>
      </Card>}
      {d && <Card>
        <b>🚫 חסימות אוטומטיות (30 יום)</b>
        {!d.blocks.length ? <div className="text-slate-600 mt-1">אף כתובת לא נחסמה.</div> : (
          <table className="w-full mt-2"><thead><tr><th className={th}>IP</th><th className={th}>למה</th><th className={th}>מתי</th><th className={th}>עד</th><th className={th}></th></tr></thead><tbody>
            {d.blocks.map((b: any) => <tr key={b.ip}><td className={td}>{b.ip}</td><td className={td}>{b.reason}</td><td className={td}>{when(b.created_at)}</td><td className={td}>{active(b) ? when(b.until) : b.unblocked_at ? "שוחרר" : "הסתיים"}</td>
              <td className={td}>{active(b) && <button type="button" onClick={() => post({ unblock: b.ip })} disabled={busy} className={btnGhost}>שחרר</button>}</td></tr>)}
          </tbody></table>)}
      </Card>}
      {d && <Card>
        <b>📱 מכשירים שנכנסו (את/ה + שותפים)</b>
        {!d.devices.length ? <div className="text-slate-600 mt-1">יירשם בכניסה הבאה.</div> : (
          <table className="w-full mt-2"><thead><tr><th className={th}>מי</th><th className={th}>מכשיר</th><th className={th}>ראשונה</th><th className={th}>אחרונה</th></tr></thead><tbody>
            {d.devices.map((x: any) => <tr key={x.id}><td className={td}>{x.email === "owner" ? "את/ה (PIN)" : x.email}</td><td className={td}>{x.fp}</td><td className={td}>{when(x.first_at)}</td><td className={td}>{when(x.last_at)}</td></tr>)}
          </tbody></table>)}
      </Card>}
      {d && <Card>
        <b>🧮 שלמות הנתונים — כל המסד המשותף (Silitex · Hub · IWC · Marble Art · Artfloor)</b>
        <div className="mt-1">ספירה אחרונה: {dmy(d.data.day)} · קודמת: {dmy(d.data.prev)} · {d.data.tables} טבלאות · {Number(d.data.rows || 0).toLocaleString()} שורות</div>
        {d.data.issues.length ? d.data.issues.map((i: any) => <div key={i.tbl} className={i.level === "bad" ? "text-red-700 font-bold" : "text-amber-700"}>{IC[i.level]} {i.tbl}: {Number(i.was).toLocaleString()} → {Number(i.now).toLocaleString()}</div>) : <div className="text-slate-600">אין ירידות או קפיצות חריגות.</div>}
      </Card>}
      {s && <ExportBar title={"🛡 שומר — " + dmy(d.now)} text={text} />}
    </div>
  );
}
