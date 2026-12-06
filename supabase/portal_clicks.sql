-- portal_clicks.sql (supabase/portal_clicks.sql) · 06.12.2026 — v1.27.0 one row per contact click on www.sapirim.com (no IP, no personal data). Applied 06.12.2026.
create table if not exists public.portal_clicks (
  id bigserial primary key,
  at timestamptz not null default now(),
  kind text not null,      -- whatsapp | call | mail | form_open | form_sent | match_sent
  place text,              -- hero | cta | bar | request | match
  path text,
  lang text,
  country text
);
create index if not exists portal_clicks_at on public.portal_clicks (at desc);
alter table public.portal_clicks enable row level security; -- server (service role) only
