-- eventsisus initial schema. Apply to a dedicated Supabase project.
-- The app writes with the service role key from server routes only;
-- RLS is enabled with no public policies, so the anon key cannot read or write.

create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  city text,
  event_type text,
  guests int,
  days int,
  place text,
  tier text,
  event_date text,
  budget_low bigint,
  budget_high bigint,
  notes text,
  topic text,
  routing text not null check (routing in ('chosen','match')),
  providers text[] not null default '{}',
  approved_recipients text[] not null default '{}', -- filled only after the customer approves a suggested list
  status text not null default 'new'
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  organisation text,
  role text,
  event_type text,
  event_month text,
  guests int,
  city text,
  source text
);

create table if not exists partner_applications (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  created_at timestamptz not null default now(),
  kind text not null, -- venue | vendor | artiste | planner | territory
  business text not null,
  category text,
  name text not null,
  phone text not null,
  email text,
  cities text,
  website text,
  about text,
  status text not null default 'pending_review', -- pending_review | pending_validation | empanelled | public | rejected
  visibility int not null default 0 -- 0 internal panel only; raised gradually as events complete
);

create table if not exists callbacks (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('producer','video','emergency')),
  name text not null,
  phone text not null,
  email text,
  city text,
  when_text text,
  message text,
  handled boolean not null default false
);

alter table enquiries enable row level security;
alter table leads enable row level security;
alter table partner_applications enable row level security;
alter table callbacks enable row level security;

create index if not exists enquiries_created_idx on enquiries (created_at desc);
create index if not exists callbacks_open_idx on callbacks (handled, created_at desc);
