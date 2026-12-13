-- Run once, after setup.sql
alter table public.profiles add column avatar int not null default 0 check (avatar between 0 and 9);
create policy "update own profile" on public.profiles for update using (auth.uid() = id);
revoke update on public.profiles from anon, authenticated;
grant update (username, avatar) on public.profiles to authenticated;

-- phone changes only within 10 minutes of entering an emailed code
create function public.change_phone(new_phone text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from jsonb_array_elements(auth.jwt()->'amr') a
     where a->>'method' = 'otp' and (a->>'timestamp')::bigint > extract(epoch from now()) - 600)
  then raise exception 'Enter a new email code first'; end if;
  update public.profiles set phone = new_phone where id = auth.uid();
end $$;

create function public.sync_email() returns trigger
language plpgsql security definer set search_path = '' as $$
begin update public.profiles set email = new.email where id = new.id; return new; end $$;
create trigger on_auth_email_changed after update of email on auth.users
  for each row execute function public.sync_email();

create table public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  product_name text not null, amount numeric not null, phone text,
  status text not null default 'Payment requested' check (status = 'Payment requested'),
  created_at timestamptz not null default now()
);
create table public.flowers (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, description text, cost numeric,
  created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
alter table public.flowers enable row level security;
create policy "see own orders" on public.orders for select using (auth.uid() = user_id);
create policy "add own orders" on public.orders for insert with check (auth.uid() = user_id);
create policy "see own flowers" on public.flowers for select using (auth.uid() = user_id);
create policy "add own flowers" on public.flowers for insert with check (auth.uid() = user_id);
alter publication supabase_realtime add table public.orders, public.flowers;
