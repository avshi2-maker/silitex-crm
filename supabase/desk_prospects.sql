-- desk_prospects.sql (supabase/desk_prospects.sql) · 06.12.2026 — v1.30.0 Silitex Desk prospect review. Applied 06.12.2026.
create table if not exists public.desk_prospects (
  lead_id text primary key,
  name text not null, website text default '', industry text default '', city text default '',
  product text default '', competitor text default '', blurb text default '',
  shared boolean not null default false, stars_owner int not null default 0,
  stars_fed int not null default 0, mark text not null default '', fed_note text default '', comp_price text default '',
  shared_at timestamptz, fed_at timestamptz, updated_at timestamptz default now()
);
alter table public.desk_prospects enable row level security; -- server (service role) only
