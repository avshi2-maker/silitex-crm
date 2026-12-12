"use client";
// JumpBox.tsx (src/components/JumpBox.tsx) · created 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 🔎 JUMP TO ANYTHING on top of every CRM page (owner only): type a page, customer, product / INCI / code or #SPR number → pick → you are there. Enter opens the first result, Esc clears. Customers are read (read-only) from this browser's CRM data, catalogue and projects load on first use only.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { STORAGE_KEY } from "@/lib/store/state";
import { useLang } from "@/i18n";
import { ALL_LINES } from "@/config/nav-groups";
import { navHidden } from "@/lib/nav-match";
import { PARTNER_NAME_COOKIE } from "@/lib/gate";
type Hit = { href: string; icon: string; label: string; sub: string };
type Prod = { product: string; code: string; inci: string; sector: string };
type Proj = { id: string; lead_name: string; description: string };
type Cust = { id: string; name: string; industry: string; contact_name?: string };
const readCusts = (): Cust[] => { try { const st = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); return ((st.leads || []) as Cust[]).map((l) => ({ id: l.id, name: l.name, industry: l.industry, contact_name: l.contact_name })); } catch { return []; } };
const partnerRe = new RegExp("(?:^|; )" + PARTNER_NAME_COOKIE + "=([^;]+)");
export default function JumpBox() {
  const { t: tr } = useLang(); const router = useRouter(); const path = usePathname() || "/";
  const [owner, setOwner] = useState(false); const [q, setQ] = useState(""); const [prods, setProds] = useState<Prod[] | null>(null); const [projs, setProjs] = useState<Proj[] | null>(null); const [custs, setCusts] = useState<Cust[]>([]);
  useEffect(() => { try { setOwner(!partnerRe.test(document.cookie)); } catch { setOwner(false); } }, [path]);
  useEffect(() => { setQ(""); }, [path]);
  const warm = () => {
    setCusts(readCusts());
    if (!prods) import("@/lib/catalog").then((m) => setProds(m.CAT26.map((r) => ({ product: r.product, code: r.code, inci: r.inci, sector: r.sector })))).catch(() => setProds([]));
    if (!projs) fetch("/api/projects?lite=1", { cache: "no-store" }).then((r) => r.json()).then((j) => setProjs((j.projects || []) as Proj[])).catch(() => setProjs([]));
  };
  const hits = useMemo<Hit[]>(() => {
    const s = q.trim().toLowerCase(); if (s.length < 2) return [];
    const has = (...v: (string | undefined)[]) => v.some((x) => (x || "").toLowerCase().includes(s));
    const pages: Hit[] = ALL_LINES.flatMap((l) => (l.tabs || [{ href: l.href, he: l.he }]).map((t) => ({ href: t.href, icon: l.icon, label: tr(t.he), sub: tr(l.he), he: t.he }))).filter((p) => has(p.label, p.sub, p.he)).map(({ href, icon, label, sub }) => ({ href, icon, label, sub }));
    const custHits: Hit[] = custs.filter((l) => has(l.name, l.contact_name)).slice(0, 6).map((l) => ({ href: "/leads/" + l.id, icon: "🏭", label: l.name, sub: l.industry }));
    const seen = new Set<string>();
    const products: Hit[] = (prods || []).filter((p) => has(p.product, p.code, p.inci) && !seen.has(p.product) && !!seen.add(p.product)).slice(0, 6).map((p) => ({ href: "/products?q=" + encodeURIComponent(p.product), icon: "🧪", label: p.product, sub: [p.code, p.inci, p.sector].filter(Boolean).join(" · ") }));
    const projects: Hit[] = (projs || []).filter((p) => has(p.id, "#" + p.id, p.lead_name, p.description)).slice(0, 4).map((p) => ({ href: "/projects/" + p.id, icon: "📁", label: "#" + p.id + " · " + p.lead_name, sub: p.description || "" }));
    return [...projects, ...custHits, ...pages.slice(0, 5), ...products].slice(0, 14);
  }, [q, prods, projs, custs, tr]);
  if (!owner || navHidden(path)) return null;
  const go = (href: string) => { setQ(""); router.push(href); };
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter" && hits[0]) go(hits[0].href); if (e.key === "Escape") setQ(""); };
  const inputCls = "w-full min-h-[44px] border-2 border-slate-300 rounded-xl px-4 text-sm bg-white focus:outline-none focus:border-ink-900";
  return (
    <div className="relative mb-4 print:hidden">
      <input type="search" className={inputCls} value={q} placeholder={"🔎 " + tr("קפיצה מהירה: דף, לקוח, מוצר, INCI, מספר #SPR")} aria-label={tr("קפיצה מהירה: דף, לקוח, מוצר, INCI, מספר #SPR")} onFocus={warm} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} />
      {q.trim().length >= 2 && <div className="absolute z-40 inset-x-0 mt-1 rounded-xl border-2 border-ink-900 bg-white shadow-xl max-h-[60vh] overflow-auto">
        {hits.length === 0 && <div className="p-3 text-sm text-slate-500">{tr("לא נמצא")}</div>}
        {hits.map((h) => (<Link key={h.href + h.label} href={h.href} onClick={() => setQ("")} className="flex items-center gap-3 px-3 py-2 text-sm hover:bg-slate-100 border-b last:border-b-0"><span aria-hidden="true">{h.icon}</span><span className="font-semibold">{h.label}</span><span className="text-xs text-slate-500 truncate" dir="auto">{h.sub}</span></Link>))}
      </div>}
    </div>
  );
}
