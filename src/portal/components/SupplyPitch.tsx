// SupplyPitch.tsx (src/portal/components/SupplyPitch.tsx) · updated 08.12.2026 12:35 (Asia/Jerusalem) — v1.41.0 pack-sizes picture (1 kg bottle → IBC) above the size cards · 08.12.2026 11:35 — v1.38.0 NEW LOOK: plain section, white pack cards with a blue top line · created 06.12.2026 11:40 (Asia/Jerusalem) — v1.28.0 the Sapirim selling pitch box (any quantity · any pack · mixed delivery · no minimum order) — home page + every industry page. Texts: portal/pitch.ts.
import type { PLang } from "../config";
import { PITCH } from "../pitch";
export default function SupplyPitch({ lang }: { lang: PLang }) {
  const p = PITCH[lang];
  return (
    <section className="space-y-5">
      <h2 className="text-[28px] font-bold">{p.title}</h2>
      <p className="text-slate-600 max-w-3xl">{p.lead}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/portal/packs.jpg" alt="" loading="lazy" width={1600} height={900} className={"block w-full max-h-[420px] object-cover rounded-lg bg-slate-900" + (lang === "he" ? " -scale-x-100" : "")} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{p.packs.map(([size, name]) => <div key={name} className="rounded-lg bg-white border border-slate-200 border-t-4 border-t-brand-500 p-5"><div className="text-2xl font-bold">{size}</div><div className="text-slate-600">{name}</div></div>)}</div>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 font-medium text-slate-800">{p.points.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="text-brand-500 font-bold">✓</span>{x}</li>)}</ul>
    </section>
  );
}
