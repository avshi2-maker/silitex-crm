// CosmeticsLanding.tsx (src/portal/components/CosmeticsLanding.tsx) · created 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 the cosmetics landing-page body: intro, 3 area cards (hair · skin · colour), benefits, Sapirim support, link to the D4/D5/D6 checker. Text: portal/cosmetics.ts.
import Link from "next/link";
import type { PLang } from "../config";
import { COSM } from "../cosmetics";
export default function CosmeticsLanding({ lang }: { lang: PLang }) {
  const c = COSM[lang]; const tdir = lang === "ru" || lang === "it" ? "ltr" : undefined;
  return (
    <section className="space-y-4" dir={tdir}>
      <div className="space-y-2 text-slate-800 leading-relaxed">{c.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
      <p className="font-bold text-lg">{c.areasLead}</p>
      <div className="grid md:grid-cols-3 gap-3">{c.areas.map((a) => <div key={a.title} className="rounded-2xl border bg-white p-4 space-y-1"><h2 className="text-xl font-extrabold">{a.icon} {a.title}</h2><p className="text-sm text-slate-700 leading-relaxed">{a.text}</p></div>)}</div>
      <div className="grid md:grid-cols-2 gap-3">
        <div className="rounded-2xl border bg-white p-4"><h2 className="font-extrabold text-lg mb-2">✨ {c.benefitsTitle}</h2><ul className="space-y-1 text-slate-800">{c.benefits.map((b) => <li key={b}>✓ {b}</li>)}</ul></div>
        <div className="rounded-2xl bg-ink-900 text-white p-4"><h2 className="font-extrabold text-lg mb-2 text-amber-300">🧪 {c.supportTitle}</h2><ul className="space-y-1">{c.support.map((b) => <li key={b}>✓ {b}</li>)}</ul>
          <Link href={"/" + lang + "/regulation#checker"} className="inline-block mt-3 px-4 py-2 rounded-xl bg-amber-400 text-ink-900 font-bold text-sm">⚖️ {c.reg}</Link></div>
      </div>
    </section>
  );
}
