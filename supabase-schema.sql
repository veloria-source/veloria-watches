-- Run this entire script in Supabase > SQL Editor.
-- Replace YOUR_ADMIN_EMAIL with the email you will use for the admin login.
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Men',
  price numeric(12,2) not null default 0,
  image_url text not null,
  description text default '',
  stock integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  city text not null,
  address text not null,
  items jsonb not null,
  total numeric(12,2) not null,
  status text not null default 'New',
  payment_method text not null default 'Cash on Delivery',
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "Anyone can view active products" on public.products;
create policy "Anyone can view active products" on public.products
for select using (active = true or lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'));

drop policy if exists "Admin can insert products" on public.products;
create policy "Admin can insert products" on public.products
for insert with check (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'));

drop policy if exists "Admin can update products" on public.products;
create policy "Admin can update products" on public.products
for update using (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'))
with check (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'));

drop policy if exists "Admin can delete products" on public.products;
create policy "Admin can delete products" on public.products
for delete using (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'));

drop policy if exists "Customers can place orders" on public.orders;
create policy "Customers can place orders" on public.orders
for insert with check (true);

drop policy if exists "Admin can view orders" on public.orders;
create policy "Admin can view orders" on public.orders
for select using (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'));

drop policy if exists "Admin can update orders" on public.orders;
create policy "Admin can update orders" on public.orders
for update using (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'))
with check (lower((auth.jwt() ->> 'email')) = lower('YOUR_ADMIN_EMAIL'));

-- Add starter products if the table is empty. Replace these with your actual products and prices.
insert into public.products (name, category, price, image_url, description, stock)
select 'Aurex Chronograph','Men',3499,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900','A bold everyday statement with a refined finish.',20
where not exists (select 1 from public.products);
insert into public.products (name, category, price, image_url, description, stock)
values ('Classic Goldline','Men',2999,'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900','A timeless two-tone look for every occasion.',20),
('Élan Silver','Women',2799,'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=900','Minimal elegance with a polished silver finish.',20),
('Noir Automatic Style','Men',3999,'https://images.unsplash.com/photo-1619134778706-7015533a6150?w=900','A sophisticated dark dial with a modern profile.',20)
on conflict do nothing;
