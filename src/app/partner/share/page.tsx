"use client";
// page.tsx (src/app/partner/share/page.tsx) · created 09.12.2026 06:15 (Asia/Jerusalem) — v1.51.0 📤 SHARE KIT for Silitex staff and agents (partner login; Avshi sees it too): combined Sapirim | Silitex logo (white + transparent PNG; Silitex logo from silitex.it, red frame trimmed) · QR codes to www.sapirim.com IT / EN (PNG download) · ready texts IT / EN with Copy · Print = one A4 page. Partner side never Hebrew.
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useLang } from "@/i18n";
import { Card, btnGhost, btnPrimary } from "@/components/ui";
import { SITE, KIT_TEXTS } from "@/portal/share-kit";
type L = "it" | "en";
export default function ShareKit() {
  const { t: tr, lang, setLang } = useLang();
  const [qr, setQr] = useState<Record<L, string>>({ it: "", en: "" }); const [copied, setCopied] = useState("");
  useEffect(() => { if (lang === "he") setLang("en"); (["it", "en"] as L[]).forEach((l) => QRCode.toDataURL(SITE[l], { width: 640, margin: 1, color: { dark: "#1f2a37", light: "#ffffff" } }).then((u) => setQr((x) => ({ ...x, [l]: u }))).catch(() => {})); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const copy = async (k: string, text: string) => { try { await navigator.clipboard.writeText(text); setCopied(k); setTimeout(() => setCopied(""), 1800); } catch { setCopied(""); } };
  return (
    <div className="space-y-4 print:space-y-3" dir="ltr">
      <div className="flex flex-wrap items-center gap-2 print:hidden"><h1 className="text-2xl font-bold text-ink-900 flex-1">📤 {tr("Share kit — www.sapirim.com")}</h1><button type="button" className={btnPrimary} onClick={() => window.print()}>🖨 {tr("Print / PDF (one page)")}</button></div>
      <p className="text-sm text-slate-600 print:hidden">{tr("For Silitex staff and agents: the official way to point customers and colleagues in Israel to the site. Copy a text, download the logo or the QR code, or print the page for a trade fair.")}</p>
      <Card className="space-y-3">
        <img src="/assets/share/sapirim-silitex-logo.png" alt="Sapirim | Silitex" className="w-full max-w-2xl mx-auto" />
        <div className="flex flex-wrap justify-center gap-2 print:hidden">
          <a className={btnGhost} href="/assets/share/sapirim-silitex-logo.png" download="Sapirim-Silitex-logo.png">⬇ {tr("Logo PNG (white)")}</a>
          <a className={btnGhost} href="/assets/share/sapirim-silitex-logo-transparent.png" download="Sapirim-Silitex-logo-transparent.png">⬇ {tr("Logo PNG (transparent)")}</a>
        </div>
      </Card>
      <div className="grid sm:grid-cols-2 gap-3">
        {(["it", "en"] as L[]).map((l) => (
          <Card key={l} className="text-center space-y-2">
            <div className="font-bold">{l === "it" ? "🇮🇹 Italiano" : "🇬🇧 English"}</div>
            {qr[l] ? <img src={qr[l]} alt={"QR " + SITE[l]} className="w-44 h-44 mx-auto" /> : <div className="w-44 h-44 mx-auto bg-slate-100 rounded" />}
            <a href={SITE[l]} target="_blank" rel="noopener" className="block font-semibold text-brand-700 underline">{SITE[l].replace("https://", "")}</a>
            {qr[l] && <a className={btnGhost + " inline-block print:hidden"} href={qr[l]} download={"QR-sapirim-" + l + ".png"}>⬇ {tr("QR code PNG")}</a>}
          </Card>))}
      </div>
      {KIT_TEXTS.map((t) => (
        <Card key={t.k} className="space-y-2 break-inside-avoid">
          <div className="font-bold">{tr(t.title)}</div>
          <div className="grid md:grid-cols-2 gap-3">
            {(["it", "en"] as L[]).map((l) => (
              <div key={l} className="rounded-lg border bg-slate-50 p-3 text-sm whitespace-pre-wrap">
                <div className="text-xs font-bold text-slate-500 mb-1">{l === "it" ? "IT" : "EN"}</div>{t[l]}
                <div className="mt-2 print:hidden"><button type="button" className={btnGhost} onClick={() => copy(t.k + l, t[l])}>{copied === t.k + l ? "✓ " + tr("Copied") : "📋 " + tr("Copy")}</button></div>
              </div>))}
          </div>
        </Card>))}
      <p className="text-xs text-slate-400">Sapirim · Avshi Sapir · avshi@sapirim.com · +972 50 523 1042</p>
    </div>
  );
}
