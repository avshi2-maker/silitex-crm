// SupplyPitch.tsx (src/portal/components/SupplyPitch.tsx) · created 06.12.2026 11:40 (Asia/Jerusalem) — v1.28.0 the Sapirim selling pitch box (any quantity · any pack · mixed delivery · no minimum order) — home page + every industry page. Texts: portal/pitch.ts.
import type { PLang } from "../config";
import { PITCH } from "../pitch";
export default function SupplyPitch({ lang }: { lang: PLang }) {
  const p = PITCH[lang];
  return (
    <section className="rounded-2xl border-2 border-amber-400 bg-white p-5 space-y-3">
      <h2 className="text-2xl font-extrabold">📦 {p.title}</h2>
      <p className="text-slate-700">{p.lead}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">{p.packs.map(([size, name]) => <div key={name} className="rounded-xl bg-ink-900 text-white p-3 text-center"><div className="text-xl font-extrabold text-amber-300">{size}</div><div className="text-sm">{name}</div></div>)}</div>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 font-medium text-slate-800">{p.points.map((x) => <li key={x}>✓ {x}</li>)}</ul>
    </section>
  );
}
