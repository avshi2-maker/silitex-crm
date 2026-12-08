"use client";
// LangSwitch.tsx (src/components/LangSwitch.tsx) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · updated 16.10.2026 18:45 — + RU button · 09.10.2026 10:30 (Asia/Jerusalem)
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang, isPartnerBrowser } from "@/i18n";
export default function LangSwitch() {
  const { lang, setLang } = useLang(); const path = usePathname(); const [partner, setPartner] = useState(false);
  useEffect(() => { setPartner(isPartnerBrowser()); }, [path]);
  const b = (l: "he" | "en" | "it" | "ru", label: string) => (<button onClick={() => setLang(l)} className={"px-2 py-0.5 text-xs rounded " + (lang === l ? "bg-brand-500 text-white" : "text-slate-300 hover:text-white")}>{label}</button>);
  return <div className="inline-flex gap-1 bg-ink-700 rounded p-0.5">{!partner && b("he", "עב")}{b("en", "EN")}{b("it", "IT")}{b("ru", "RU")}</div>;
}
