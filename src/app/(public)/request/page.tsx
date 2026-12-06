"use client";
// page.tsx (src/app/(public)/request/page.tsx) · updated 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 SHORT form: company · name · mobile · e-mail + one free-text box (product / other producer's code / problem) — product pick-list, quantity and application fields removed; sent form counted (GA4 generate_lead + portal_clicks); WhatsApp button after sending; GA4 loaded here too · 20.10.2026 18:05 — "back to Sapirim site" link · 17:40 — mobile + e-mail validated live (green when correct, red with hint), send blocked until both are valid · 09.10.2026 18:30 — customer quick form: technical / sample / price → /api/forms → email + DB
import { useState } from "react";
import Link from "next/link";
import PublicShell from "@/components/PublicShell";
import { Text, Area } from "@/components/FormField";
import { Card, btnPrimary } from "@/components/ui";
import { useLang } from "@/i18n";
import Ga4 from "@/portal/components/Ga4";
import { track } from "@/portal/track";
const PHONE_RE = /^(?:\+?972|0)5\d{8}$/; const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const cleanPhone = (s: string) => s.replace(/[\s\-()]/g, "");
const KINDS = [{ k: "technical", he: "בקשה טכנית", icon: "🧪" }, { k: "sample", he: "בקשת דגימה", icon: "📦" }, { k: "price", he: "מידע על מחיר", icon: "💶" }] as const;
const WA = "https://wa.me/972505231042";
export default function RequestPage() {
  const { t: tr, lang } = useLang();
  const [kind, setKind] = useState<(typeof KINDS)[number]["k"]>("technical");
  const [f, setF] = useState({ company: "", name: "", email: "", phone: "", need: "" });
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const phoneOk = f.phone ? PHONE_RE.test(cleanPhone(f.phone)) : null; const emailOk = f.email ? EMAIL_RE.test(f.email.trim()) : null; const canSend = phoneOk === true && emailOk === true;
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!canSend) return; setState("busy");
    try {
      const r = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, company: f.company.trim(), name: f.name.trim(), email: f.email.trim(), phone: cleanPhone(f.phone), product: "", message: f.need, lang, fields: {} }) });
      const j = await r.json(); if (!r.ok || !j.ok) throw new Error(j.error || j.mail?.error || "not delivered");
      track("form_sent", "request"); setState("ok");
    } catch (e: unknown) { setErr(e instanceof Error ? e.message : "error"); setState("err"); }
  };
  const back = <Link href={"/" + (["he", "en", "ru", "it"].includes(lang) ? lang : "he")} className="inline-flex items-center gap-1 mb-4 px-3 py-1.5 rounded-lg bg-ink-900 text-amber-300 text-sm font-semibold hover:bg-ink-700">{tr("← חזרה לאתר ספירים")}</Link>;
  if (state === "ok") return (
    <PublicShell title={tr("תודה! הבקשה התקבלה")}>
      <Card className="space-y-3"><div>{tr("נחזור אליך תוך יום עסקים אחד. אפשר גם ב-WhatsApp: 050-5231042")}</div>
        <a href={WA} rel="nofollow" onClick={() => track("whatsapp", "request")} className="inline-block px-4 py-2.5 rounded-xl bg-green-600 text-white font-bold">💬 {tr("שלחו לנו גם ב-WhatsApp")}</a></Card>
      <div className="mt-4">{back}</div><Ga4 />
    </PublicShell>
  );
  return (
    <PublicShell title={tr("Silitex ישראל — טופס פנייה מהיר")} sub={tr("בקשה טכנית · דגימה · מחיר — תשובה תוך יום עסקים")}>
      {back}
      <div className="flex gap-2 mb-4">{KINDS.map((k) => <button key={k.k} type="button" onClick={() => setKind(k.k)} className={"flex-1 border rounded-xl p-3 text-sm " + (kind === k.k ? "bg-brand-500 text-white border-brand-500" : "bg-white")}>{k.icon} {tr(k.he)}</button>)}</div>
      <form onSubmit={submit}><Card className="grid md:grid-cols-2 gap-3">
        <Text label={tr("חברה")} value={f.company} onChange={set("company")} required /><Text label={tr("שם מלא")} value={f.name} onChange={set("name")} required />
        <Text label={tr("נייד")} value={f.phone} onChange={set("phone")} type="tel" dir="ltr" required valid={phoneOk} hint={tr("מספר נייד לא תקין — 10 ספרות, מתחיל ב-05")} placeholder="050-0000000" /><Text label={tr("אימייל")} value={f.email} onChange={set("email")} type="email" dir="ltr" required valid={emailOk} hint={tr("כתובת מייל לא תקינה — לדוגמה name@company.co.il")} />
        <div className="md:col-span-2"><Area label={tr("מה אתם צריכים? מוצר, קוד של יצרן אחר או בעיה בקו")} value={f.need} onChange={set("need")} placeholder={tr("למשל: קצף במיכלי תסיסה, pH 4, 35°C")} /></div>
        <div className="md:col-span-2 flex items-center justify-between gap-3"><span className="text-xs text-red-600">{state === "err" && tr("שליחה נכשלה: ") + err}</span><button className={btnPrimary + " px-6 py-3 text-base"} disabled={state === "busy" || !canSend} title={canSend ? "" : tr("יש למלא נייד ומייל תקינים")}>{state === "busy" ? tr("שולח…") : tr("שלח בקשה")}</button></div>
      </Card></form>
      <a href={WA} rel="nofollow" onClick={() => track("whatsapp", "request")} className="inline-block mt-4 px-4 py-2.5 rounded-xl bg-green-600 text-white font-bold">💬 {tr("שלחו לנו גם ב-WhatsApp")}</a>
      <Ga4 />
    </PublicShell>
  );
}
