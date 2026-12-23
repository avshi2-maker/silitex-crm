// price-agent-types.ts (src/lib/price-agent-types.ts) · updated 23.12.2026 11:45 (Asia/Jerusalem) — v1.93.0 where a price comes from (first question, customer) + codeNote · updated 15.12.2026 11:10 (Asia/Jerusalem) — v1.80.0 AgentLine.validity · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 client-safe types of the 💶 price agent.
import type { Usage } from "./types";
export type AgentLine = { product: string; code: string; pack_label: string; kg: number; eur_kg: number; validity: string; incoterm: string; read_as: string; match: "catalog" | "list" | "new"; sure: boolean; why: string; old: number | null; note: string; countertype: string; inci: string; cas: string; codeNote?: string };
export type AgentItem = { id: string; q: string; by: string; at: string; project: string; first: string; customer: string; files: number; lines: AgentLine[]; usage?: Usage };
export type AgentState = { items: AgentItem[]; more: number };
