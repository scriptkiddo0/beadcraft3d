-- Haylo BeadCraft 3D: customer accounts, saved designs, and orders.
-- Run this file in Supabase SQL Editor. All customer-owned tables use RLS.

create table if not exists public.customer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customer_designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'Desain gelang saya',
  design_data jsonb not null,
  preview_data_url text,
  estimated_total integer not null default 0 check (estimated_total >= 0),
  bracelet_size_cm numeric(4,1),
  bead_count integer not null default 0 check (bead_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_designs_user_updated_idx
  on public.customer_designs(user_id, updated_at desc);

create table if not exists public.customer_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  design_id uuid references public.customer_designs(id) on delete set null,
  design_snapshot jsonb not null,
  amount integer not null check (amount >= 0),
  status text not null default 'pending_payment'
    check (status in ('pending_payment','paid','in_production','ready_to_ship','shipped','completed','cancelled')),
  customer_name text not null,
  phone text not null,
  shipping_address text not null,
  customer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_orders_user_created_idx
  on public.customer_orders(user_id, created_at desc);

alter table public.customer_profiles enable row level security;
alter table public.customer_designs enable row level security;
alter table public.customer_orders enable row level security;

drop policy if exists "profile_select_own" on public.customer_profiles;
create policy "profile_select_own" on public.customer_profiles
  for select to authenticated using (auth.uid() = id);
drop policy if exists "profile_insert_own" on public.customer_profiles;
create policy "profile_insert_own" on public.customer_profiles
  for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profile_update_own" on public.customer_profiles;
create policy "profile_update_own" on public.customer_profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "designs_select_own" on public.customer_designs;
create policy "designs_select_own" on public.customer_designs
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "designs_insert_own" on public.customer_designs;
create policy "designs_insert_own" on public.customer_designs
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "designs_update_own" on public.customer_designs;
create policy "designs_update_own" on public.customer_designs
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "designs_delete_own" on public.customer_designs;
create policy "designs_delete_own" on public.customer_designs
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "orders_select_own" on public.customer_orders;
create policy "orders_select_own" on public.customer_orders
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "orders_insert_own" on public.customer_orders;
create policy "orders_insert_own" on public.customer_orders
  for insert to authenticated with check (auth.uid() = user_id and status = 'pending_payment');

-- Create a profile automatically when a new customer signs up.
create or replace function public.handle_new_customer()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.customer_profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_haylo on auth.users;
create trigger on_auth_user_created_haylo
  after insert on auth.users
  for each row execute procedure public.handle_new_customer();
