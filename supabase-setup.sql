-- Eru Food Corner: stock status table
-- Run this once in Supabase: SQL Editor > New query > paste > Run

create table if not exists public.menu_stock (
  item_id    text primary key,
  status     text not null default 'available'
             check (status in ('available', 'limited', 'sold_out')),
  updated_at timestamptz not null default now()
);

alter table public.menu_stock enable row level security;

-- Anyone visiting the website can READ stock status
drop policy if exists "Public can read stock" on public.menu_stock;
create policy "Public can read stock"
  on public.menu_stock for select
  using (true);

-- Only a signed-in admin can CHANGE stock status
drop policy if exists "Admin can change stock" on public.menu_stock;
create policy "Admin can change stock"
  on public.menu_stock for all
  to authenticated
  using (true)
  with check (true);

-- Start with every item available
insert into public.menu_stock (item_id) values
  ('rice-plantain-chicken'),
  ('veg-coconut-rice'),
  ('ofada-rice'),
  ('afang-soup'),
  ('efo-riro'),
  ('okra-soup'),
  ('yogurt-granola-bowl'),
  ('garden-salad'),
  ('plantain-moimoi'),
  ('tigernut-drink'),
  ('zobo-drink'),
  ('creamy-yogurt'),
  ('fresh-juice'),
  ('fruit-smoothie'),
  ('lunch-combo'),
  ('drink-sampler'),
  ('weekly-plan')
on conflict (item_id) do nothing;
