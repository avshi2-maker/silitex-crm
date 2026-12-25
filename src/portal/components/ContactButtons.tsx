"use client";
// ContactButtons.tsx (src/portal/components/ContactButtons.tsx) · updated 25.12.2026 18:15 (Asia/Jerusalem) — v1.96.0 phone per language · updated 08.12.2026 11:35 (Asia/Jerusalem) — v1.38.0 NEW LOOK: no emoji, form = main blue button, `dark` variant for the navy contact band · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 the contact row (WhatsApp · call · mail · form · optional extra link) used in the first screen and in the bottom contact box; every click is counted (track.ts).
import Link from "next/link";
import type { PLang } from "../config";
import { CONTACT } from "../config";
import { waLink, telLink, mailLink, formLink, CL, phoneFor } from "../contact";
import { track } from "../track";
type Props = { lang: PLang; place: string; mail?: boolean; dark?: boolean; extra?: { href: string; label: string } };
export default function ContactButtons({ lang, place, mail, dark, extra }: Props) {
  const big = "min-h-[48px] px-5 inline-flex items-center rounded-md font-bold";
  const line = dark ? " border-2 border-white text-white hover:bg-white/10" : " border-2 border-ink-900 text-ink-900 hover:bg-slate-50";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={formLink(lang)} onClick={() => track("form_open", place)} className={big + (dark ? " bg-white text-ink-900 hover:bg-slate-100" : " bg-brand-500 text-white hover:bg-brand-600")}>{CL.form[lang]}</a>
      <a href={waLink(lang)} rel="nofollow" onClick={() => track("whatsapp", place)} className={big + " bg-green-700 text-white hover:bg-green-800"}>{CL.wa[lang]}</a>
      <a href={telLink} onClick={() => track("call", place)} className={big + line}><span dir="ltr">{phoneFor(lang)}</span></a>
      {mail && <a href={mailLink} onClick={() => track("mail", place)} className={big + line + " font-medium"} dir="ltr">{CONTACT.email}</a>}
      {extra && <Link href={extra.href} className={big + line}>{extra.label}</Link>}
    </div>
  );
}
