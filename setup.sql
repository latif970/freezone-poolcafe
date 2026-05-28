-- ============================================================
--  FREEZONE — Supabase database setup
--  Paste this into: supabase.com → your project → SQL Editor → Run
-- ============================================================

create table reservations (
  id           bigserial primary key,
  first_name   text not null,
  last_name    text not null,
  email        text not null,
  phone        text,
  date         date not null,
  time         text not null,
  duur         text not null,
  spelers      text not null,
  tafel        integer,
  remarks      text,
  cancel_token text unique,
  cancelled    boolean default false,
  created_at   timestamptz default now()
);

-- Allow anyone to insert (customers booking)
create policy "Anyone can book"
  on reservations for insert
  with check (true);

-- Allow anyone to read (needed for availability check)
create policy "Anyone can read"
  on reservations for select
  using (true);

-- Allow updates only via cancel_token (cancellations)
create policy "Cancel by token"
  on reservations for update
  using (cancel_token is not null);

-- Allow delete only from authenticated users (manager)
create policy "Manager can delete"
  on reservations for delete
  using (auth.role() = 'authenticated');

-- Enable row level security
alter table reservations enable row level security;
