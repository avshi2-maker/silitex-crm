"use client";
// PageTabs.tsx (src/components/PageTabs.tsx) · created 12.12.2026 06:00 (Asia/Jerusalem) — v1.56.0 SMART MENU: the pages of one menu line shown as tabs on top of the page (owner only; partners keep their own Desk tabs).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { PARTNER_NAME_COOKIE } from "@/lib/gate";
import { ownerOf, navHidden } from "@/lib/nav-match";
const partnerRe = new RegExp("(?:^|; )" + PARTNER_NAME_COOKIE + "=([^;]+)");
export default function PageTabs() {
  const { t: tr } = useLang();
  const path = usePathname() || "/";
  const [owner, setOwner] = useState(false); // shown only once we know this is not a partner session
  useEffect(() => { try { setOwner(!partnerRe.test(document.cookie)); } catch { setOwner(false); } }, [path]);
  const own = ownerOf(path);
  const tabs = own?.line.tabs || [];
  if (!owner || !own || tabs.length < 2 || navHidden(path)) return null;
  const base = "min-h-[40px] px-3 inline-flex items-center rounded-lg border text-sm font-semibold ";
  return (
    <nav aria-label={tr(own.line.he)} className="flex flex-wrap items-center gap-2 mb-4 print:hidden">
      <span className="text-sm font-bold text-ink-900 me-1">{own.line.icon} {tr(own.line.he)}</span>
      {tabs.map((t) => {
        const on = t.href === own.tab.href;
        const cls = base + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white text-ink-900 border-slate-300 hover:border-ink-900");
        return (<Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={cls}>{tr(t.he)}</Link>);
      })}
    </nav>
  );
}
