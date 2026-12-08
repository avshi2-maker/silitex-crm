-- desk_articles_who.sql · created 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0: who an article is for (Federica / Eleonora / Federica + Eleonora)
alter table public.desk_articles add column if not exists who text not null default 'Federica';
