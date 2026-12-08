// IndustryTiles.tsx (src/portal/components/IndustryTiles.tsx) · created 08.12.2026 11:35 (Asia/Jerusalem) — v1.38.0 NEW LOOK: industry photo tiles (picture 16:9 · name · one short line · arrow) — home page and /industries. Pictures: public/assets/portal/ind-<key>.jpg.
import Link from "next/link";
import type { PLang } from "../config";
import { industriesFor } from "../data";
import { IND_SUB } from "../home";
export default function IndustryTiles({ lang }: { lang: PLang }) {
  const arrow = lang === "he" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6";
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{industriesFor(lang).map((i) => (
      <Link key={i.key} href={"/" + lang + "/industries/" + i.key} className="group flex flex-col">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={"/assets/portal/ind-" + i.key + ".jpg"} alt="" loading="lazy" width={1200} height={676} className="block w-full aspect-video object-cover rounded-md bg-slate-200" />
        <div className="py-3 flex items-center justify-between gap-3">
          <div className="min-w-0"><div className="text-lg font-bold group-hover:underline">{i.name[lang]}</div><div className="text-sm text-slate-600">{IND_SUB[i.key]?.[lang]}</div></div>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className="shrink-0 stroke-brand-500"><path d={arrow} /></svg>
        </div>
      </Link>))}</div>
  );
}
