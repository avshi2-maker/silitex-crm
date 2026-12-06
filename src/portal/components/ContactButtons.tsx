"use client";
// ContactButtons.tsx (src/portal/components/ContactButtons.tsx) · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 the contact row (WhatsApp · call · mail · form · optional extra link) used in the first screen and in the bottom contact box; every click is counted (track.ts).
import Link from "next/link";
import type { PLang } from "../config";
import { CONTACT } from "../config";
import { waLink, telLink, mailLink, formLink, CL, LOCAL_PHONE } from "../contact";
import { track } from "../track";
type Props = { lang: PLang; place: string; mail?: boolean; extra?: { href: string; label: string } };
export default function ContactButtons({ lang, place, mail, extra }: Props) {
  const big = "px-4 py-2.5 rounded-xl font-bold";
  return (
    <div className="flex flex-wrap gap-2">
      <a href={waLink(lang)} rel="nofollow" onClick={() => track("whatsapp", place)} className={big + " bg-green-600 text-white hover:bg-green-700"}>💬 {CL.wa[lang]}</a>
      <a href={telLink} onClick={() => track("call", place)} className={big + " bg-ink-900 text-white hover:bg-ink-700"}>📞 <span dir="ltr">{LOCAL_PHONE}</span></a>
      <a href={formLink(lang)} onClick={() => track("form_open", place)} className={big + " bg-amber-400 text-ink-900 hover:bg-amber-300"}>📝 {CL.form[lang]}</a>
      {mail && <a href={mailLink} onClick={() => track("mail", place)} className="px-4 py-2.5 rounded-xl border bg-white">✉️ {CONTACT.email}</a>}
      {extra && <Link href={extra.href} className={big + " bg-ink-900 text-amber-300"}>{extra.label}</Link>}
    </div>
  );
}
