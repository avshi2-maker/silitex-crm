"use client";
// AutoVideo.tsx (src/portal/components/AutoVideo.tsx) · created 08.12.2026 16:35 (Asia/Jerusalem) — v1.43.2 silent looping clip that also works on phones where autoplay is refused (Android battery saver / data saver, Samsung Internet): it starts when it comes into view, and if the browser refuses, a play button appears and a tap starts it. Always muted, no audio track.
import { useEffect, useRef, useState } from "react";
export default function AutoVideo({ src, poster, label, bg }: { src: string; poster: string; label: string; bg: string }) {
  const ref = useRef<HTMLVideoElement>(null); const [need, setNeed] = useState(false);
  const start = () => { const v = ref.current; if (!v) return; v.muted = true; const p = v.play(); if (p && p.then) p.then(() => setNeed(false)).catch(() => setNeed(true)); };
  useEffect(() => {
    const v = ref.current; if (!v) return; v.muted = true; v.defaultMuted = true;
    const io = new IntersectionObserver((es) => { for (const e of es) { if (e.isIntersecting) start(); else v.pause(); } }, { threshold: 0.25 });
    io.observe(v); const t = setTimeout(() => { if (v.paused && v.getBoundingClientRect().top < window.innerHeight) setNeed(true); }, 1500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return (
    <div className="relative">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} onClick={start} onPlaying={() => setNeed(false)} className="block w-full aspect-[9/16] object-cover rounded-xl" style={{ background: bg }} />
      {need && <button type="button" onClick={start} aria-label={label} className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/90 text-ink-900 shadow-xl flex items-center justify-center"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></button>}
    </div>
  );
}
