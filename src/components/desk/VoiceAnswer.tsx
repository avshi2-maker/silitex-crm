"use client";
// VoiceAnswer.tsx (src/components/desk/VoiceAnswer.tsx) · updated 15.12.2026 07:25 (Asia/Jerusalem) — v1.75.1 the recording is stored as a plain file (always accepted) · created 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 🎤 ANSWER BY VOICE on a Desk question (Federica, Eleonora, the Silitex lab): record up to 3 minutes in any language → the recording goes straight to the file store → a small request returns the text (what we heard + English) → it lands in the answer box, where it can be corrected, and the recording is attached. Nothing is sent before "Send answer". The note under the button says what voice is NOT for: data and safety sheets.
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n";
import { uploadDeskFile } from "./upload";
import type { FqFile } from "@/lib/fq-types";
const MAX = 180;
export const VOICE_NOTE = "Voice is for a short technical or general answer only. Please do not dictate a full data sheet or safety sheet: upload the PDF instead — sheets are saved and published through the documents page.";
const btn = "min-h-[44px] px-4 rounded-xl border-2 text-sm font-semibold disabled:opacity-40 ";
const mmss = (s: number) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
export default function VoiceAnswer({ qid, disabled, onDone }: { qid: string; disabled?: boolean; onDone: (text: string, file: FqFile) => void }) {
  const { t: tr } = useLang();
  const [state, setState] = useState<"idle" | "rec" | "work">("idle"); const [sec, setSec] = useState(0); const [err, setErr] = useState(""); const [got, setGot] = useState<{ heard: string; en: string; langName: string } | null>(null);
  const rec = useRef<MediaRecorder | null>(null); const parts = useRef<Blob[]>([]); const timer = useRef<ReturnType<typeof setInterval> | null>(null); const stream = useRef<MediaStream | null>(null);
  const clean = () => { if (timer.current) clearInterval(timer.current); timer.current = null; stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; };
  useEffect(() => clean, []);
  const finish = async (mime: string) => {
    clean(); setState("work");
    try {
      const type = (mime || "audio/webm").split(";")[0]; const ext = /mp4|m4a|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : "webm";
      const blob = new Blob(parts.current, { type }); if (blob.size < 1500) throw new Error(tr("The recording is empty. Please try again."));
      const d = new Date(); const name = "voice-answer-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + "." + ext;
      const up = await uploadDeskFile(qid, new File([blob], name, { type: /mp4|m4a|aac/.test(type) ? "audio/mp4" : type }), true);
      const r = await fetch("/api/desk/voice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: up.url }) }); const j = await r.json();
      if (!r.ok || !j.text) throw new Error(j.error || tr("The recording could not be read. Please try again or type the answer."));
      setGot({ heard: String(j.heard || ""), en: String(j.en || ""), langName: String(j.langName || "") }); onDone(String(j.text), up);
    } catch (e: unknown) { setErr(e instanceof Error ? e.message : "error"); }
    setState("idle");
  };
  const start = async () => {
    setErr(""); setGot(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) { setErr(tr("This browser cannot record. Please type the answer.")); return; }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = s;
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find((m) => MediaRecorder.isTypeSupported(m)) || "";
      const r = mime ? new MediaRecorder(s, { mimeType: mime }) : new MediaRecorder(s); rec.current = r; parts.current = [];
      r.ondataavailable = (e) => { if (e.data.size) parts.current.push(e.data); };
      r.onstop = () => { void finish(r.mimeType || mime); };
      r.start(); setSec(0); setState("rec");
      timer.current = setInterval(() => setSec((x) => { if (x + 1 >= MAX) { try { rec.current?.stop(); } catch { /* already stopped */ } } return x + 1; }), 1000);
    } catch { clean(); setErr(tr("The microphone is blocked. Allow it in the browser, or type the answer.")); }
  };
  const stop = () => { try { rec.current?.stop(); } catch { /* already stopped */ } };
  const note = tr(VOICE_NOTE);
  return (
    <div className="space-y-2 rounded-xl border bg-white p-3">
      <div className="flex flex-wrap items-center gap-2">
        {state === "idle" && <button type="button" title={note} className={btn + "border-brand-500 bg-white text-ink-900 hover:bg-slate-50"} disabled={disabled} onClick={start}>🎤 {tr("Answer by voice")}</button>}
        {state === "rec" && <button type="button" className={btn + "border-red-600 bg-red-600 text-white"} onClick={stop}>⏹ {tr("Stop and read")} · <span dir="ltr">{mmss(sec)} / {mmss(MAX)}</span></button>}
        {state === "work" && <span className="text-sm font-semibold">⏳ {tr("Reading your recording…")}</span>}
        <span className="text-sm text-slate-600">{tr("Italian is fine — we translate. Up to 3 minutes.")}</span>
      </div>
      <p className="text-xs text-slate-600" role="note">ⓘ {note}</p>
      {got && <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2 text-sm space-y-1">
        <div className="font-semibold">✓ {tr("Your voice answer is in the answer box below. Check it, correct if needed, then press Send answer.")}</div>
        {got.en && got.heard && got.en !== got.heard && <div className="text-xs text-slate-600"><b>{tr("What we heard")}{got.langName ? " (" + got.langName + ")" : ""}:</b> {got.heard}</div>}
      </div>}
      {err && <div className="text-sm text-red-700">⚠ {err}</div>}
    </div>
  );
}
