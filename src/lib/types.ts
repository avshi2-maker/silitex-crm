// types.ts (src/lib/types.ts) · updated 16.11.2026 17:05 (Asia/Jerusalem) — v1.13.0 Order / OrderLine · 10.11.2026 13:20 — v1.10.0 Project files / silitex_answer / hold_until · 12:30 — v1.9.8 + Project, ThreadRefs.project · 10.10.2026 05:50
export type Product = {
  id: string; product_name: string; brand_family: string; category_sector: string;
  application_field: string; appearance: string; active_content_pct: string; active_matter_type: string;
  viscosity: string; ionicity: string; ph_range: string; dilution_solubility: string; key_features: string;
  food_grade_certifications: string; inci_chemical_name: string; dow_corning_offset_benchmark: string;
};
export type OffsetRow = {
  category_id: string; family: string; dow_corning: string; inci: string; silitex_product: string;
  kosher: string; fda: string; eco_certs: string; offsets: Record<string, string>;
};
export type FoodGrade = { trade_name: string; composition: string; kosher: string; fda: string; application: string; dosage: string; performance: string };
export type Stage = "prospect" | "contacted" | "sample" | "pilot" | "rd_approved" | "rfq" | "quote" | "negotiation" | "won" | "lost";
export type Lead = {
  id: string; name: string; industry: string; sub_industry: string; product_match: string; use_case: string;
  volume_tons: number; value_usd: number; tam_tons?: number; tier: string; department: string; contact_role: string;
  status: string; stage: Stage;
  contact_name?: string; contact_phone?: string; contact_email?: string; notes?: string; next_action_at?: string;
  // from sales action plan CSV
  recommended_sku?: string; competitor_offset?: string; plan_phase?: string; plan_next_action?: string; plan_stage?: string; plan_target_stage?: Stage; rd_focus?: string; buyer_trigger?: string; website?: string;
  city?: string; lat?: number; lon?: number; address?: string; // 20.10.2026 exact site address (Waze / visit planner)
  created_at?: string; updated_at?: string;
  intake?: Record<string, string>; // 8-section fact-finding form (config/intake.ts)
  source?: string; // website form / cold call / referral / exhibition / silitex
  approval?: string | null; approval_at?: string | null; approval_note?: string | null; my_stars?: number | null; // 12.12.2026 v1.57.0 ✅ Approve queue: yes | no | later (empty = waiting) + my 1–5 stars
};
export type DocKind = "tds" | "msds" | "offer" | "other";
export type DocStatus = "sent" | "accepted" | "rejected" | "expired";
export type Doc = { id: string; lead_id: string; lead_name: string; kind: DocKind; title: string; sent_at: string; via: string; status: DocStatus; amount_eur?: number; valid_until?: string; body?: string };
export type SampleStatus = "requested" | "shipped" | "in_lab" | "passed" | "failed";
export type Sample = { id: string; lead_id: string; lead_name: string; sku: string; kg: number; sent_at: string; status: SampleStatus; result?: string; followup_at?: string };
export type Priority = { rank: number; family: string; skus: string; specs: string; targets: string; use_case: string; offsets: string; volume_tons: number; value_usd: number };
export type SniperHit = { query: string; product: string; family: string; category: string; via: string; score: number };
export type Task = { id: string; lead_id: string; lead_name: string; title: string; due: string; cadence: "daily" | "weekly" | "once"; done: boolean; kind: string };
export type Activity = { id: string; lead_id: string; at: string; kind: string; text: string };
export type KbDoc = { id: string; title: string; doc_type: "TDS" | "MSDS" | "SALES" | "OTHER"; product_ref: string; created_at: string; chunks: number };
export type KbChunk = { id: string; doc_id: string; title: string; doc_type: string; product_ref: string; text: string };
export type Usage = { input_tokens: number; output_tokens: number; cost_usd: number; model: string; mock?: boolean };
export type ShipLine = { sku: string; kg: number; pack: string };
export type Shipment = { id: string; ref: string; lead_id?: string; lead_name: string; consignee: "sapirim" | "customer"; mode: "sea" | "air"; lines: ShipLine[]; values: Record<string, string>; docs: Record<string, boolean>; status: string; created_at: string; eta?: string; notes?: string };
export type SilitexContact = { id: string; dept: string; name: string; role: string; email: string; phone?: string; mobile?: string; linkedin?: string; address?: string; notes?: string };
export type ThreadRefs = { shipment_id?: string; shipment_ref?: string; lead_id?: string; lead_name?: string; sku?: string; po?: string; invoice?: string; lot?: string; project?: string };
export type Thread = { id: string; dept: string; contact_id?: string; subject: string; topic: string; refs: ThreadRefs; due?: string; owner: "sapirim" | "silitex"; status: string; next?: string; created_at: string; last_at: string; conversation_id?: string };
export type HubMsg = { id: string; thread_id: string; at: string; from: string; to: string; direction: "in" | "out"; body: string; source: "paste" | "graph" | "manual" | "whatsapp"; external_id?: string };
export type ProjectMember = { name: string; email: string; org: string; role: "to" | "cc" };
export type Project = { id: string; lead_id: string; lead_name: string; opened_at: string; version: number; description: string; request: string; stage: string; quote_ref?: string | null; quote_at?: string | null; po_sample?: string | null; po_sample_at?: string | null; po_product?: string | null; po_product_at?: string | null; invoice?: string | null; invoice_at?: string | null; team: ProjectMember[]; history: { v: number; at: string; text: string }[]; source: string; notes?: string | null; created_at: string; updated_at: string; files?: ProjectFile[]; silitex_answer?: SilitexAnswer | null; answer_at?: string | null; answer_msg?: string | null; hold_until?: string | null };
export type ProjectFile = { kind: string; url: string; name: string; at: string; text?: string };
export type SilitexAnswer = { grade?: string; price?: string; currency?: string; unit?: string; moq?: string; lead_time?: string; pack?: string; tds?: boolean; sds?: boolean; sample?: string; notes?: string; from?: string; at?: string };

// 📦 Orders (v1.13.0, 16.11.2026) — supabase/orders.sql
export type OrderLine = { code: string; product: string; pack: string; qty: number; kg: number; price?: number };
export type Order = {
  id: string; kind: "sample" | "product"; project_id?: string | null; lead_id: string; lead_name: string; stage: string;
  lines: OrderLine[]; customer: { company?: string; contact?: string; role?: string; email?: string; phone?: string; address?: string };
  customer_po?: string | null; incoterm: string; payment_terms?: string | null;
  shipping: { consignee?: string; address?: string; courier?: string; account?: string; dg?: string; docs?: string; notes?: string };
  bank: { amount?: string; currency?: string; bank?: string; iban?: string; swift?: string; proforma?: string };
  silitex_ref?: string | null; tracking?: string | null; files: { kind: string; url: string; name: string; at: string }[];
  history: { at: string; text: string }[]; notes?: string | null; terms?: string[] | null; created_at: string; updated_at: string;
};
