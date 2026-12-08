-- desk_articles_trash.sql · created 08.12.2026 09:30 (Asia/Jerusalem) — v1.36.0: backup copy of every article the owner deletes from the Federica Desk (service role only)
create table if not exists public.desk_articles_trash (
  id text primary key,
  article_id text not null,
  title text,
  data jsonb not null,
  deleted_at timestamptz not null default now()
);
alter table public.desk_articles_trash enable row level security;
