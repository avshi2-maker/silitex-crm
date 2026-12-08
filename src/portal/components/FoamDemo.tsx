// FoamDemo.tsx (src/portal/components/FoamDemo.tsx) · updated 08.12.2026 16:35 (Asia/Jerusalem) — v1.43.2 clip through AutoVideo · 08.12.2026 12:25 — v1.40.0 button opens the antifoams list (/products?f=antifoam) · created 08.12.2026 12:00 — v1.39.0 foam-control band: three pictures (drop · foam collapsing · calm liquid) + optional silent clip. Home page (with clip) and the industry pages where antifoams lead (agro · detergents · water · paper · paints · oil & gas). Pictures are illustrations and labelled so.
import Link from "next/link";
import type { PLang } from "../config";
import { ht } from "../home";
import AutoVideo from "./AutoVideo";
export const FOAM_INDUSTRIES = ["agro", "clean", "water", "paper", "paint", "oilgas"];
export default function FoamDemo({ lang, clip }: { lang: PLang; clip?: boolean }) {
  const h = (k: string) => ht(lang, k);
  return (
    <section className={"bg-black text-white " + (clip ? "" : "rounded-lg")}>
      <div className={"max-w-7xl mx-auto px-4 flex flex-wrap items-center gap-10 " + (clip ? "py-14" : "py-8 px-6")}>
        <div className="flex-[999_1_480px] min-w-0 space-y-5">
          <div><h2 className="text-[28px] font-bold">{h("foamT")}</h2><p className="mt-2 text-slate-300 max-w-2xl">{h("foamL")}</p></div>
          <ol className="grid grid-cols-3 gap-3 max-w-2xl">{[1, 2, 3].map((n) => (
            <li key={n}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={"/assets/portal/foam-" + n + ".jpg"} alt="" loading="lazy" width={640} height={800} className="block w-full aspect-[4/5] object-cover rounded-md" />
              <div className="mt-2 text-sm font-semibold"><span className="text-amber-300">{n}.</span> {h("foam" + n)}</div>
            </li>))}</ol>
          <div className="flex flex-wrap items-center gap-4"><Link href={"/" + lang + "/products?f=antifoam"} className="min-h-[48px] px-6 inline-flex items-center rounded-md bg-white text-ink-900 font-bold hover:bg-slate-100">{h("foamBtn")}</Link><span className="text-xs text-slate-400">{h("foamNote")}</span></div>
        </div>
        {clip && <div className="flex-[0_1_260px] min-w-[200px] mx-auto"><AutoVideo src="/assets/portal/foam.mp4" poster="/assets/portal/foam.jpg" label={h("foamVideo")} bg="#000" /></div>}
      </div>
    </section>
  );
}
