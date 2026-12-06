-- desk_focus.sql (supabase/desk_focus.sql) · 06.12.2026 — v1.32.0 Silitex Desk focus map: one row per industry (Federica's tick, remark, customers she picked). Rows "__shared__" (Avshi shared the map) and "__missing__" (industry she adds). Applied 06.12.2026.
create table if not exists public.desk_focus (
  industry text primary key,
  mark text not null default '', remark text not null default '', picks jsonb not null default '[]'::jsonb,
  by text not null default '', fed_at timestamptz, updated_at timestamptz default now()
);
alter table public.desk_focus enable row level security; -- server (service role) only
