"use client";
// page.tsx (src/app/offer/[id]/print/page.tsx) · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 🖨 clean A4 print page of a saved offer (no CRM menu — AppShell renders /print pages bare); opens the print dialog by itself → "Save as PDF".
import { use, useEffect, useState } from "react";
import OfferDoc from "@/components/offer/OfferDoc";
import type { Offer } from "@/lib/offer";
export default function OfferPrint({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const [o, setO] = useState<Offer | null | undefined>(undefined);
  useEffect(() => { fetch("/api/offers", { cache: "no-store" }).then((r) => r.json()).then((j) => { const f = ((j.offers || []) as Offer[]).find((x) => x.id === decodeURIComponent(id)) || null; setO(f); if (f) { document.title = f.id + " — Sapirim price offer"; setTimeout(() => window.print(), 600); } }).catch(() => setO(null)); }, [id]);
  if (o === undefined) return <div className="p-8 text-sm">Loading…</div>;
  if (!o) return <div className="p-8 text-sm">Offer not found.</div>;
  return (<><style>{"@page { size: A4; margin: 14mm; } @media print { body { background: #fff; } }"}</style><div className="max-w-[210mm] mx-auto"><OfferDoc o={o} /></div></>);
}
