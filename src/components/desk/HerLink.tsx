"use client";
// HerLink.tsx (src/components/desk/HerLink.tsx) · updated 08.12.2026 09:30 (Asia/Jerusalem) — v1.36.0 owner side in IT / RU + delete an article (backup kept) · created 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 📬 Avshi's side: under the tabs — the address of FEDERICA'S page for the open tab, with Copy link + Open preview, and "Copy invitation" (a ready English message with the link and the four areas; no PIN in it).
import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/i18n";
import { DESK_AREAS, type DeskArea } from "@/lib/desk-areas";
const B = "min-h-[44px] px-4 inline-flex items-center rounded-xl border-2 text-sm font-bold ";
export default function HerLink({ area }: { area: DeskArea }) {
  const { t: tr } = useLang(); const [msg, setMsg] = useState("");
  const base = typeof window === "undefined" ? "" : window.location.origin; const url = base + area.her;
  const copy = async (text: string, ok: string) => { try { await navigator.clipboard.writeText(text); setMsg(ok); } catch { setMsg(tr("Copy failed — select the address and copy it by hand")); } };
  const invite = ["Dear Federica,", "", "Here is your private link to our Sapirim portal:", base + "/desk", "", "Log in with your name and the PIN I sent you separately. You will find four tabs:", ...DESK_AREAS.map((a) => a.n + ". " + a.t + " — " + a.what), "", "Everything can be done at your own pace, also from a mobile phone. Each answer is saved, so nothing is asked twice.", "", "Thank you,", "Avshi"].join("\n");
  return (
    <div dir="ltr" className="rounded-xl border-2 border-ink-900 bg-white p-3 flex flex-wrap items-center gap-2 text-left">
      <div className="flex-1 min-w-[260px]"><div className="text-xs font-bold text-slate-500">🔗 {tr("FEDERICA'S PAGE FOR TAB")} {area.n} · {tr(area.t).toUpperCase()}</div><div className="font-mono text-sm break-all select-all">{url}</div></div>
      <button type="button" className={B + "bg-white border-ink-900"} onClick={() => copy(url, tr("✓ Link copied"))}>{tr("Copy link")}</button>
      <Link href={area.her} className={B + "bg-white border-slate-300"}>{tr("👁️ Open preview")}</Link>
      <button type="button" className={B + "bg-brand-500 text-white border-brand-500"} onClick={() => copy(invite, tr("✓ Invitation copied — paste it into an e-mail to Federica"))}>{tr("✉️ Copy invitation for Federica")}</button>
      {msg && <div className="w-full text-sm font-bold text-emerald-700">{msg}</div>}
    </div>
  );
}
