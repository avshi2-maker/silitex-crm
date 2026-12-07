-- desk_articles.sql (supabase/desk_articles.sql) · 07.12.2026 — v1.33.0 Silitex Desk verified articles: Avshi uploads an English industry article, Federica ticks each section, corrects, adds Silitex products / price guide / data sheets and approves. Applied 07.12.2026.
create table if not exists public.desk_articles (
  id text primary key,
  title text not null, industry text not null default '',
  sections jsonb not null default '[]'::jsonb,
  review jsonb not null default '{}'::jsonb,
  status text not null default 'draft',
  by text not null default '',
  sent_at timestamptz, saved_at timestamptz, approved_at timestamptz,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.desk_articles enable row level security; -- server (service role) only
