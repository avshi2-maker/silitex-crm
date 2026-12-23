"use client";
// upload.ts (src/components/desk/upload.ts) · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 size limit per call · updated 15.12.2026 07:25 (Asia/Jerusalem) — v1.75.1 asFile: store the bytes as they are (voice recordings — the media pipeline refuses some browser audio) · updated 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 PDF / Office files upload as raw (always open) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 answer file → Cloudinary DIRECT (signed by /api/desk/sign); returns {name, url}. Max 20 MB.
import type { FqFile } from "@/lib/fq-types";
export async function uploadDeskFile(id: string, file: File, asFile = false, maxMb = 20): Promise<FqFile> {
  if (file.size > maxMb * 1024 * 1024) throw new Error("File is larger than " + maxMb + " MB");
  const s = await fetch("/api/desk/sign", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
  const p = await s.json(); if (!s.ok) throw new Error(p.error || "sign " + s.status);
  const fd = new FormData(); fd.append("file", file, file.name);
  for (const k of ["api_key", "timestamp", "signature", "folder", "tags"]) fd.append(k, String(p[k]));
  const media = !asFile && /^(image|video|audio)\//.test(file.type) && !/pdf/i.test(file.type); // documents (PDF, Word, Excel) go as "raw" — Cloudinary blocks public PDF delivery for "image" files (401)
  const up = await fetch("https://api.cloudinary.com/v1_1/" + p.cloud + "/" + (media ? "auto" : "raw") + "/upload", { method: "POST", body: fd });
  const u = await up.json(); if (!up.ok || !u.secure_url) throw new Error(u?.error?.message || "upload " + up.status);
  return { name: file.name, url: u.secure_url as string };
}
