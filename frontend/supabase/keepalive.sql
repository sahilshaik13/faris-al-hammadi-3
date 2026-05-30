-- Run once in Supabase → SQL Editor (keeps Postgres active via daily cron upsert)
create table if not exists public._keepalive (
    id smallint primary key default 1 check (id = 1),
    pinged_at timestamptz not null default now()
);

insert into public._keepalive (id) values (1) on conflict (id) do nothing;

alter table public._keepalive enable row level security;

-- No policies: only the service role (Vercel cron) can read/write; anon has no access.
