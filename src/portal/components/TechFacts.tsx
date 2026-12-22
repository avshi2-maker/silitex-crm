// TechFacts.tsx (src/portal/components/TechFacts.tsx) · updated 22.12.2026 08:00 (Asia/Jerusalem) — v1.91.0 + pH, flash point, dangerous-goods line, grade note, declared-components note · created 22.12.2026 07:20 (Asia/Jerusalem) — v1.90.0 🔬 "Data from the manufacturer's sheets" box on a product page (CAS, HS, viscosity, density, shelf life, hazard class, D4/D5/D6, transport) — data + texts: src/portal/tech-facts.ts
import type { ReactNode } from "react";
import type { PLang } from "../config";
import { FACT_TEXT as T, HAZARD, SIGNAL, CYCLIC, isMix, type TechFact } from "../tech-facts";
export default function TechFacts({ f, lang }: { f: TechFact; lang: PLang }) {
  const num = (v?: string) => (v ? <span dir="ltr">{v}</span> : null);
  const cas = f.cas.length > 0 && <><ul className="space-y-1">{f.cas.map((c) => <li key={c.name}><bdi>{c.name}</bdi>{c.no && <> · <span dir="ltr" className="font-mono">{c.no}</span></>}{c.pct && <> · <span dir="ltr">{c.pct}</span></>}</li>)}</ul>{isMix(f) && <div className="text-xs text-slate-500">{T.casNote[lang]}</div>}</>;
  const hazard = <>{f.signal && <strong>{SIGNAL[f.signal][lang]}. </strong>}{f.hazards.map((h) => <div key={h}>{HAZARD[h][lang]}</div>)}</>;
  const cyclic = <span className={f.cyclic === "unstated" ? "inline-block border rounded px-2 py-1" : ""} style={f.cyclic === "unstated" ? { background: "#FEF3C7", borderColor: "#F59E0B" } : undefined}>{CYCLIC[f.cyclic][lang]} {f.cyclic !== "none" && <a className="underline" href={"/" + lang + "/regulation"}>{T.reg[lang]}</a>}</span>;
  const rows = ([[T.comp[lang], cas], [T.ec[lang], num(f.ec)], [T.hs[lang], f.hs && <><span dir="ltr" className="font-mono">{f.hs}</span><div className="text-xs text-slate-500">{T.hsNote[lang]}</div></>], ["pH", num(f.ph)], [T.visc[lang], num(f.visc)], [T.density[lang], num(f.density)], [T.solids[lang], num(f.solids)], [T.ri[lang], num(f.ri)], [T.flash[lang], num(f.flash)], [T.shelf[lang], f.shelf ? f.shelf + " " + T.months[lang] : null], [T.hazard[lang], hazard], ["D4 / D5 / D6", cyclic], [T.transport[lang], f.un ? <><strong>{T.dg[lang]}</strong><div><span dir="ltr">{f.un}</span></div></> : T.transportOk[lang]]] as [string, ReactNode][]).filter(([, v]) => v);
  return (
    <section className="space-y-2"><h2 className="text-xl font-bold">{T.title[lang]}</h2>
      {f.grade && <p className="text-sm">{T.grade[lang]} <bdi className="font-semibold">{f.grade}</bdi></p>}
      <table className="w-full text-sm border rounded-xl overflow-hidden">
        <tbody>{rows.map(([k, v]) => <tr key={k} className="border-t first:border-t-0"><th scope="row" className="text-start align-top bg-slate-50 p-2 w-32 sm:w-48 font-medium">{k}</th><td className="p-2 break-words">{v}</td></tr>)}</tbody>
      </table>
      <p className="text-xs text-slate-500">{T.source[lang]}</p></section>
  );
}
