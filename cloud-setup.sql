create table if not exists public.relife_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save_data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.relife_saves enable row level security;
revoke all on public.relife_saves from anon;
grant select, insert, update, delete on public.relife_saves to authenticated;
create policy "own saves" on public.relife_saves for all to authenticated
using (auth.uid() = user_id) with check (auth.uid() = user_id);
