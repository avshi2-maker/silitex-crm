"use client";
// page.tsx (src/app/partner/page.tsx) · updated 09.12.2026 06:15 (Asia/Jerusalem) — v1.51.0 📤 Share kit tile · 09.12.2026 05:30 — v1.48.0 📬 Desk tile: live line 'N waiting for you · last answer dd/mm/yyyy (who)' from /api/desk/summary · 09.12.2026 05:05 — v1.47.2 trial notice (two weeks / 27/10/2026) replaced by standing 'How we work together' (Desk + Gmail morning mail + Ask Sapirim); white-label line reworded · 06.12.2026 17:30 — v1.30.0 + 📬 Silitex Desk tile first · 15.10.2026 14:30 — + ⚡ QuickMatch — + Certifications block — + Phase 2 preview tile — + PartnerGreeting (hour-aware, Israel time + Tel Aviv weather) — + white-label footnote (tools.silitex.it) — all strings through tr() (EN/IT; HE for owner preview) — + working-session framing and follow-up date (Asia/Jerusalem) — landing for Silitex staff (partner access): what they can open, in EN/IT first. Knowledge tools only.
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui";
import { useLang } from "@/i18n";
import { CAT26 } from "@/lib/catalog";
import PartnerGreeting from "@/components/PartnerGreeting";
import Certifications from "@/components/Certifications";
import QuickMatch from "@/components/QuickMatch";
import { stamp } from "@/lib/desk-types";
const TILES = [
  { href: "/desk", icon: "📬", t: "Silitex Desk — questions from Avshi", d: "Avshi's questions wait here. Answer at your own pace, in English or Italian; attach a TDS or a price list. Every answer is kept, so nothing is asked twice." },
  { href: "/partner/share", icon: "📤", t: "Share kit — www.sapirim.com", d: "Sapirim | Silitex logo, QR codes and ready texts in Italian and English to point customers and colleagues in Israel to the site. Print as one page for a fair." },
  { href: "/ask", icon: "🔎", t: "Ask Silitex (AI)", d: "Questions in English or Italian — answers with sources from your catalogues, offsets and FAQ. No source = no answer: the question goes to Avshi by email + WhatsApp, human reply within 24 h." },
  { href: "/products", icon: "📕", t: "Catalogue 2026", d: "Your five sector catalogues, searchable by name, INCI, code and application; PDFs inside." },
  { href: "/offsets", icon: "🌍", t: "Global equivalents", d: "37 product families × 25 producers (Dow, Wacker, Shin-Etsu, Momentive, Evonik…) → Silitex equivalent." },
  { href: "/formulations", icon: "🧴", t: "Formulation patterns", d: "Personal-care patterns with Silitex substitutions, D5-free routes." },
  { href: "/faq", icon: "❓", t: "50 Q&A", d: "Technical and commercial questions customers ask, with sourced answers." },
  { href: "/partner/preview", icon: "🇮🇱", t: "Israel portal · Phase 2 preview", d: "Draft: how Silitex would be presented to Israeli formulators after an agreement — Google and AI-search ready. Nothing public." },
];
export default function PartnerHome() {
  const { lang, setLang, t: tr } = useLang();
  const [name, setName] = useState("");
  const [desk, setDesk] = useState<{ waiting: number; last: { at: string; by: string } | null } | null>(null);
  useEffect(() => { fetch("/api/desk/summary", { cache: "no-store" }).then((r) => r.json()).then((j) => { if (typeof j.waiting === "number") setDesk(j); }).catch(() => {}); }, []);
  useEffect(() => { fetch("/api/partner/me").then((r) => r.json()).then((j) => setName(j.partner || "")).catch(() => {}); if (lang === "he") setLang("en"); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const uniq = new Set(CAT26.map((r) => r.product.toUpperCase())).size;
  return (
    <div className="space-y-4" dir="ltr">
      <PartnerGreeting name={name} />
      <div><div className="text-2xl font-bold text-ink-900">{tr("Silitex knowledge tools")}</div><div className="text-slate-500 text-sm">{tr("Built by Sapirim (Avshi Sapir) on the Silitex 2026 catalogues")} ({uniq} {tr("products")}) {tr("for the Israeli market. Read-only partner access; your questions are logged for usage statistics only.")}</div></div>
      <QuickMatch />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">{TILES.map((x) => <Link key={x.href} href={x.href} className="block border rounded-xl p-4 bg-white hover:border-brand-500"><div className="text-2xl">{x.icon}</div><div className="font-bold mt-1">{tr(x.t)}</div><div className="text-sm text-slate-600 mt-1">{tr(x.d)}</div>{x.href === "/desk" && desk && <DeskLine desk={desk} tr={tr} />}</Link>)}</div>
      <Certifications compact />
      <Card className="text-sm bg-brand-50/40 border-brand-200"><b>{tr("How we work together.")}</b> {tr("Avshi's questions wait in")} <Link href="/desk" className="font-bold underline">📬 Silitex Desk</Link> {tr("— answer at your own pace. A short morning mail reaches your Gmail only on days when something waits for you. Where an AI answer is wrong or missing, press")} <b>💬 Ask Sapirim</b> {tr("(bottom-right on every page) — the note reaches Avshi with the page attached, and he answers within 24 hours.")}</Card>
      <Card className="text-sm text-slate-600">{tr("Try:")} <i>{tr("\"Which Silitex product replaces Dow Corning 5225C?\"")}</i> · <i>{tr("\"Kosher antifoams for yeast fermentation\"")}</i> · <i>{tr("\"D5-free alternative for a hair serum\"")}</i>. {tr("Answers cite the source rows [n]; they do not invent percentages or recipes.")}</Card>
      <div className="text-xs text-slate-500 border-t pt-3">{tr("When Silitex wants it for the whole sales network, this tool can run under a silitex.it address (e.g. tools.silitex.it) — one DNS record, no development on your side. Sapirim keeps hosting, updates and the AI service.")}</div>
      <div className="text-xs text-slate-400">{tr("Prepared by Sapirim for Silitex S.r.l. — confidential")} · <button className="underline" onClick={async () => { await fetch("/api/login", { method: "DELETE" }); location.href = "/login"; }}>{tr("sign out")}</button></div>
    </div>
  );
}
function DeskLine({ desk, tr }: { desk: { waiting: number; last: { at: string; by: string } | null }; tr: (s: string) => string }) {
  const cls = desk.waiting ? "text-amber-700" : "text-emerald-700";
  const wait = desk.waiting ? desk.waiting + " " + tr(desk.waiting === 1 ? "item waiting for you" : "items waiting for you") : tr("Nothing waiting for you");
  const last = desk.last ? " · " + tr("last answer") + " " + stamp(desk.last.at).slice(0, 10) + (desk.last.by ? " (" + desk.last.by + ")" : "") : "";
  return <div className={"text-xs font-semibold mt-2 " + cls}>{wait}{last}</div>;
}
