// price-agent-types.ts (src/lib/price-agent-types.ts) · updated 15.12.2026 11:10 (Asia/Jerusalem) — v1.80.0 AgentLine.validity · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 client-safe types of the 💶 price agent.
import type { Usage } from "./types";
export type AgentLine = { product: string; code: string; pack_label: string; kg: number; eur_kg: number; validity: string; incoterm: string; read_as: string; match: "catalog" | "list" | "new"; sure: boolean; why: string; old: number | null; note: string; countertype: string; inci: string; cas: string };
export type AgentItem = { id: string; q: string; by: string; at: string; project: string; lines: AgentLine[]; usage?: Usage };
export type AgentState = { items: AgentItem[]; more: number };
