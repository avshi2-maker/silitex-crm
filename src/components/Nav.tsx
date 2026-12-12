"use client";
// Nav.tsx (src/components/Nav.tsx) · updated 12.12.2026 06:00 (Asia/Jerusalem) — v1.56.0 SMART MENU: ☀️ Today + 6 lettered groups A–F (22 lines instead of 51), lines sorted A→Z (א→ת) by the label in the current language; pages of one job = tabs on the page (PageTabs). Menu definition: config/nav-groups.ts. Partner menu, ◀ ▶ icon strip, 📥 field-inbox counter + pop-up, clock / version / firewall badge unchanged. (Full history of this file up to v1.34.0: git log.)
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { OWNER } from "@/config/app";
import LangSwitch from "./LangSwitch";
import Clock from "./Clock";
import VersionStamp from "./VersionStamp";
import FirewallBadge from "./FirewallBadge";
import { useLang } from "@/i18n";
import { NAV_HOME, NAV_GROUPS, NAV_OPEN_KEY, NAV_MINI_KEY, PARTNER_ITEMS } from "@/config/nav-groups";
import { ownerOf, navHidden } from "@/lib/nav-match";
import { PARTNER_NAME_COOKIE } from "@/lib/gate";
import { useInbox } from "@/lib/capture/useInbox";
type Row = { href: string; he: string; icon: string };
export default function Nav() {
  const { t: tr, lang } = useLang();
  const path = usePathname() || "/";
  const key = (he: string) => (lang === "he" ? he : tr(he)).replace(/^[^\p{L}\p{N}]+/u, "");
  const az = <T extends Row>(rows: T[]) => [...rows].sort((a, b) => key(a.he).localeCompare(key(b.he), lang, { sensitivity: "base", numeric: true })); // A→Z (א→ת) by the label shown
  const [partner, setPartner] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries(NAV_GROUPS.map((g) => [g.id, g.open])));
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(NAV_OPEN_KEY) || "null"); if (v && typeof v === "object") setOpen((o) => ({ ...o, ...v })); } catch {} }, []);
  const [mini, setMini] = useState(false); // ◀ ▶ icon-strip menu, remembered in this browser
  useEffect(() => { try { setMini(localStorage.getItem(NAV_MINI_KEY) === "1"); } catch {} }, []);
  const flipMini = () => setMini((m) => { const n = !m; try { localStorage.setItem(NAV_MINI_KEY, n ? "1" : "0"); } catch {} window.dispatchEvent(new Event("silitex-nav-mini")); return n; });
  const toggle = (id: string) => setOpen((o) => { const n = { ...o, [id]: !o[id] }; try { localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(n)); } catch {} return n; });
  useEffect(() => { try { const m = document.cookie.match(new RegExp("(?:^|; )" + PARTNER_NAME_COOKIE + "=([^;]*)")); setPartner(m ? decodeURIComponent(m[1]) : ""); } catch {} }, [path]);
  const hidden = navHidden(path);
  const inbox = useInbox(!partner && !hidden, path.startsWith("/capture"));
  if (hidden) return null;
  const ownHref = ownerOf(path)?.line.href || "";
  const isActive = (href: string) => (partner ? path === href || path.startsWith(href + "/") : ownHref === href);
  const asideCls = "shrink-0 bg-ink-900 text-white min-h-screen print:hidden transition-all " + (mini ? "w-14 p-2" : "w-60 p-4");
  const miniBtn = "w-full mb-2 rounded-lg border border-white/20 text-xs py-1 hover:bg-ink-700";
  const arrow = lang === "he" ? (mini ? "◀" : "▶") : (mini ? "▶" : "◀"); // RTL: menu on the right — ▶ pushes it to the edge
  const item = (it: Row) => {
    const cls = "flex items-center gap-2 rounded-lg text-sm relative " + (mini ? "justify-center px-1 py-2 " : "px-3 py-2 ") + (isActive(it.href) ? "bg-brand-500" : "hover:bg-ink-700");
    const hasNew = it.href === "/visits" && inbox.count > 0; // 📥 field inbox waits inside "Visits and field"
    const badge = hasNew ? <span className={"ms-auto min-w-[1.4rem] h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center" + (inbox.fresh ? " animate-pulse" : "")}>{inbox.count}</span> : null;
    if (mini) return (<Link key={it.href} href={it.href} className={cls} title={tr(it.he)}><span>{it.icon}</span>{hasNew && <span className="absolute -top-1 -end-1 w-2.5 h-2.5 rounded-full bg-red-500" />}</Link>);
    return (<Link key={it.href} href={it.href} className={cls}><span>{it.icon}</span><span>{tr(it.he)}</span>{badge}</Link>);
  };
  const partnerRows = az(PARTNER_ITEMS);
  const ownerMenu = (
    <>
      {item(NAV_HOME)}
      {NAV_GROUPS.map((g) => {
        const here = g.lines.some((l) => isActive(l.href)); const show = open[g.id] || here;
        const head = "mt-2 flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide " + (show ? "text-brand-100" : "text-slate-300 hover:bg-ink-700");
        return (
          <div key={g.id} className="flex flex-col gap-1">
            <button type="button" className={head} onClick={() => toggle(g.id)} aria-expanded={show}><span>{g.letter} · {tr(g.he)}{!show && " (" + g.lines.length + ")"}</span><span aria-hidden="true">{show ? "▾" : "▸"}</span></button>
            {show && az(g.lines).map(item)}
          </div>);
      })}
    </>
  );
  return (
    <aside className={asideCls}>
      <button type="button" onClick={flipMini} className={miniBtn} title={mini ? tr("הרחבת התפריט") : tr("כיווץ התפריט")} aria-label={mini ? "expand menu" : "collapse menu"}>{arrow}</button>
      {mini ? (
        <nav className="flex flex-col gap-1 mt-2">{partner ? partnerRows.map(item) : [NAV_HOME, ...NAV_GROUPS.flatMap((g) => az(g.lines))].map(item)}</nav>
      ) : (<>
      <div className="mb-6">
        <Link href="/" className="bg-white rounded-lg px-2 py-1 mb-2 inline-block"><img src="/silitex-logo.png" alt="Silitex" className="h-9" /></Link>
        <div className="text-sm font-bold">{partner ? tr("Silitex knowledge tools") : "Silitex CRM · Israel"}</div>
        {partner && <div className="text-[11px] text-amber-300">{tr("Partner access")} · {partner} · {tr("read-only")}</div>}
        <div className="flex items-center justify-between"><div className="text-xs text-slate-300">{tr("הפצה רשמית · ישראל")}</div><LangSwitch /></div>
        <div className="mt-3"><Clock /><VersionStamp /><div className="mt-1 flex justify-center"><FirewallBadge /></div></div>
      </div>
      <nav className="flex flex-col gap-1">
        {partner && <Link href="/partner" className={"flex items-center gap-2 px-3 py-2 rounded-lg text-sm " + (path === "/partner" ? "bg-brand-500" : "hover:bg-ink-700")}><span>🤝</span><span>{tr("Partner home")}</span></Link>}
        {partner ? partnerRows.map(item) : ownerMenu}
      </nav>
      {inbox.fresh && !path.startsWith("/capture") && <div className="fixed bottom-4 start-4 z-50 bg-white text-ink-900 rounded-2xl shadow-xl border-2 border-red-400 p-3 w-72 animate-bounce [animation-iteration-count:2]">
        <div className="font-bold">📥 {tr("הגיע חומר חדש מהשטח")}</div>
        <div className="text-sm text-slate-600"><span dir="ltr">{inbox.count}</span> {tr("פריטים")} · <span dir="ltr">{inbox.meetings}</span> {tr("פגישות")} — {tr("מחכים לעיבוד")}</div>
        <div className="flex gap-2 mt-2"><Link href="/capture" className="flex-1 text-center px-3 py-1.5 rounded-lg bg-brand-500 text-white text-sm">{tr("פתח תיבת שטח")}</Link><button className="px-3 py-1.5 rounded-lg border text-sm" onClick={inbox.markSeen}>{tr("אחר כך")}</button></div>
      </div>}
      <div className="mt-8 text-[11px] text-slate-300 leading-5">
        {partner && <div className="mb-2 text-amber-200">{tr("Prepared by Sapirim for Silitex S.r.l. — confidential. Do not forward outside Silitex.")}</div>}
        {tr(OWNER.name)} · {OWNER.phone}<br />Silitex S.r.l. — Italy · <button className="underline" onClick={() => fetch("/api/login", { method: "DELETE" }).then(() => (window.location.href = "/login"))}>🔒</button>
      </div>
      </>)}
    </aside>
  );
}
