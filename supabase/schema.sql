-- schema.sql (supabase/schema.sql) · Silitex CRM · 09/10/2026
-- Run once in Supabase SQL editor. The app mirrors browser state into these tables when NEXT_PUBLIC_SUPABASE_* are set.
create table if not exists leads (
  id text primary key, name text not null, industry text, sub_industry text, product_match text, use_case text,
  volume_tons numeric default 0, value_usd numeric default 0, tier text, department text, contact_role text,
  status text default 'new', stage text default 'prospect',
  contact_name text, contact_phone text, contact_email text, notes text, next_action_at date,
  updated_at timestamptz default now()
);
create table if not exists activities (id text primary key, lead_id text references leads(id) on delete cascade, at timestamptz default now(), kind text, text text);
create table if not exists tasks (id text primary key, lead_id text, lead_name text, title text, due date, cadence text, done boolean default false, kind text);
create table if not exists docs (id text primary key, lead_id text, lead_name text, kind text, title text, sent_at date, via text, status text, amount_eur numeric, valid_until date, body text);
alter table docs enable row level security; create policy "all" on docs for all using (true) with check (true);
alter table leads add column if not exists source text;
alter table leads add column if not exists created_at timestamptz default now();
alter table leads add column if not exists tam_tons numeric; -- 10.10.2026 sales plan v3.1: volume/value = Yr1 target, tam_tons = total market capacity
alter table leads add column if not exists intake jsonb default '{}';
create table if not exists shipments (id text primary key, ref text, lead_id text, lead_name text, consignee text, mode text, lines jsonb default '[]', "values" jsonb default '{}', docs jsonb default '{}', status text, created_at timestamptz default now(), eta date, notes text);
alter table shipments enable row level security; create policy "all" on shipments for all using (true) with check (true);
create table if not exists silitex_contacts (id text primary key, dept text, name text, role text, email text, phone text, mobile text, linkedin text, address text, notes text);
create table if not exists threads (id text primary key, dept text, contact_id text, subject text, topic text, refs jsonb default '{}', due date, owner text, status text, next text, created_at timestamptz default now(), last_at timestamptz, conversation_id text);
create table if not exists hub_messages (id text primary key, thread_id text references threads(id) on delete cascade, at timestamptz, "from" text, "to" text, direction text, body text, source text, external_id text unique);
alter table silitex_contacts enable row level security; create policy "all" on silitex_contacts for all using (true) with check (true);
alter table threads enable row level security; create policy "all" on threads for all using (true) with check (true);
alter table hub_messages enable row level security; create policy "all" on hub_messages for all using (true) with check (true);
create table if not exists hub_tokens (id text primary key, refresh_token text, account text, last_sync timestamptz, last_result text, updated_at timestamptz default now());
alter table hub_tokens enable row level security;
create table if not exists samples (id text primary key, lead_id text, lead_name text, sku text, kg numeric, sent_at date, status text, result text, followup_at date);
alter table samples enable row level security; create policy "all" on samples for all using (true) with check (true);
create table if not exists form_submissions (id bigserial primary key, created_at timestamptz default now(), kind text, company text, name text, email text, phone text, product text, message text, fields jsonb default '{}', lang text);
alter table form_submissions enable row level security; create policy "all" on form_submissions for all using (true) with check (true);
create table if not exists kb_docs (id text primary key, title text, doc_type text, product_ref text, created_at timestamptz default now(), chunks int default 0);
create table if not exists kb_chunks (id text primary key, doc_id text references kb_docs(id) on delete cascade, title text, doc_type text, product_ref text, text text);
create table if not exists ai_usage (id bigserial primary key, at timestamptz default now(), feature text, model text, input_tokens int, output_tokens int, cost_usd numeric);
-- mockup: open RLS (single user). Lock down before multi-user.
alter table leads enable row level security; create policy "all" on leads for all using (true) with check (true);
alter table activities enable row level security; create policy "all" on activities for all using (true) with check (true);
alter table tasks enable row level security; create policy "all" on tasks for all using (true) with check (true);
alter table kb_docs enable row level security; create policy "all" on kb_docs for all using (true) with check (true);
alter table kb_chunks enable row level security; create policy "all" on kb_chunks for all using (true) with check (true);
-- next step: pgvector — alter table kb_chunks add column embedding vector(1024); (Voyage/OpenAI embeddings) and swap lib/rag.ts scoring.

-- 10.10.2026 WhatsApp Cloud API inbound (v0.20.0): unknown numbers wait here; blocklist = never store
create table if not exists wa_unmatched (id text primary key, phone text, name text, at timestamptz, body text, created_at timestamptz default now());
create table if not exists wa_blocklist (phone text primary key, created_at timestamptz default now());
alter table wa_unmatched enable row level security; create policy "all" on wa_unmatched for all using (true) with check (true);
alter table wa_blocklist enable row level security; create policy "all" on wa_blocklist for all using (true) with check (true);

-- 11.10.2026 WhatsApp allowlist (v0.21.0): numbers that are neither prospects nor Silitex contacts but should route (forwarders, lab, introducers, team)
create table if not exists wa_allowlist (phone text primary key, name text, kind text, dept text, company text, notes text, created_at timestamptz default now());
alter table wa_allowlist enable row level security; create policy "all" on wa_allowlist for all using (true) with check (true);

-- 13/10/2026 partner access (Silitex staff, knowledge pages only) — usage log for the "your team asked N questions" conversation
create table if not exists partner_usage (id bigserial primary key, at timestamptz default now(), partner text, path text, kind text, question text, input_tokens int, output_tokens int, cost_usd numeric, model text, lang text);
create index if not exists partner_usage_partner_at on partner_usage (partner, at desc);

-- 13/10/2026 "Ask Sapirim" notes from partners (floating button on partner pages) — emailed to FORMS_TO + stored here; owner marks replied on /partners
create table if not exists partner_feedback (id bigserial primary key, at timestamptz default now(), partner text, page text, topic text, message text, lang text, replied_at timestamptz);

-- 16/10/2026 Meetings (owner-only): transcripts, AI summaries, action items per party. RLS ON with NO policies → only the server (service role) can read/write; partners and the browser anon key cannot.
create table if not exists meetings (id text primary key, held_at date, title text, participants text, tags text[] default '{}', source text, transcript text, summary jsonb, usage jsonb, created_at timestamptz default now());
create table if not exists meeting_actions (id text primary key, meeting_id text references meetings(id) on delete cascade, party text, owner text, task text, due date, status text default 'open', task_id text, created_at timestamptz default now(), done_at timestamptz);
create index if not exists meeting_actions_open on meeting_actions (status, party);
alter table meetings enable row level security;
alter table meeting_actions enable row level security;
-- 17/10/2026 leads: columns the app already uses (sales-plan fields, import, city/geo). Without them Supabase rejects the whole lead row on sync. Safe to re-run.
alter table leads add column if not exists recommended_sku text;
alter table leads add column if not exists competitor_offset text;
alter table leads add column if not exists plan_phase text;
alter table leads add column if not exists plan_next_action text;
alter table leads add column if not exists plan_stage text;
alter table leads add column if not exists plan_target_stage text;
alter table leads add column if not exists rd_focus text;
alter table leads add column if not exists buyer_trigger text;
alter table leads add column if not exists website text;
alter table leads add column if not exists city text;
alter table leads add column if not exists lat numeric;
alter table leads add column if not exists lon numeric;
-- 12.12.2026 v1.57.0 Approve queue: Avshi's own decision per potential customer
alter table leads add column if not exists approval text, add column if not exists approval_at timestamptz, add column if not exists approval_note text, add column if not exists my_stars smallint;
-- 12.12.2026 v1.58.0 Publish to website: public-safe version of a Desk answer (service role only)
create table if not exists site_answers (id text primary key, cat text, status text not null default 'draft', q_en text, a_en text, q_he text, a_he text, q_it text, a_it text, q_ru text, a_ru text, by text, answered_at timestamptz, prepared_at timestamptz default now(), published_at timestamptz, updated_at timestamptz default now());
alter table site_answers enable row level security;
alter table site_answers add column if not exists note text; -- 12.12.2026 v1.59.0 reason when status = skip
alter table site_answers add column if not exists video_scene text, add column if not exists video_url text; -- 12.12.2026 v1.60.0 short clip per published answer
alter table site_answers add column if not exists hub_draft_id bigint, add column if not exists hub_sent_at timestamptz; -- 12.12.2026 v1.61.0 sent to the Sapirim Hub drafts
-- 13.12.2026 v1.63.0 article from an answer: one long article per prepared answer, 4 languages in t = { en|he|it|ru: { title, desc, body } }
create table if not exists site_articles (id text primary key, slug text unique not null, status text not null default 'draft', t jsonb not null default '{}'::jsonb, prepared_at timestamptz, published_at timestamptz, updated_at timestamptz default now());
alter table site_articles enable row level security;

-- 13.12.2026 v1.67.0 TDS / SDS sheets published for download on the website (id = knowledge-base document id)
create table if not exists site_docs (id text primary key, url text not null, name text not null, kind text not null, product text not null default '', published_at timestamptz not null default now());
alter table site_docs enable row level security;

-- 13.12.2026 v1.69.0 sheets uploaded on the documents checklist (/desk/docs), one row per product + kind
create table if not exists desk_doc_uploads (id text primary key, product text not null, kind text not null, name text not null, url text not null, by text not null default 'Silitex', at timestamptz not null default now());
alter table desk_doc_uploads enable row level security;

-- 13.12.2026 v1.70.0 a sheet uploaded on the checklist can be taken back (kept, restorable)
alter table desk_doc_uploads add column if not exists removed_at timestamptz;

-- 13.12.2026 v1.71.0 product name of a technical sheet set by hand (id = knowledge-base document id); no row = the automatic name
create table if not exists doc_products (id text primary key, product text not null, updated_at timestamptz not null default now());
alter table doc_products enable row level security;
