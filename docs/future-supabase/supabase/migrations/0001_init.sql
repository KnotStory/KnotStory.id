-- KnotStory Phase 3 schema. Run in Supabase SQL editor (or `supabase db push`). Prices are whole IDR.
create type public.app_role as enum ('customer', 'admin');
create type public.order_status as enum ('pending_payment','paid','processing','shipped','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, phone text, created_at timestamptz not null default now()
);
-- One role per user. NO client policy can write this table: roles change only via SQL (see SETUP.md).
create table public.user_roles (
  user_id uuid primary key references auth.users on delete cascade,
  role public.app_role not null default 'customer'
);
create table public.categories (
  id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, sort_order int not null default 0
);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories on delete set null,
  slug text not null unique, name text not null, description text,
  price_idr integer not null check (price_idr >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_path text, is_active boolean not null default true, created_at timestamptz not null default now()
);
create table public.wishlists (
  user_id uuid not null references auth.users on delete cascade,
  product_id uuid not null references public.products on delete cascade,
  created_at timestamptz not null default now(), primary key (user_id, product_id)
);
create table public.custom_designs ( -- table only; the editor UI is a later milestone
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  name text not null, design jsonb not null, created_at timestamptz not null default now()
);
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users,
  status public.order_status not null default 'pending_payment',
  recipient_name text not null, phone text not null, address_line text not null,
  city text not null, province text not null, postal_code text not null, notes text,
  payment_method text not null default 'manual_transfer',
  subtotal_idr integer not null default 0, total_idr integer not null default 0,
  created_at timestamptz not null default now()
);
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  product_id uuid references public.products on delete set null,
  product_name text not null, unit_price_idr integer not null, quantity integer not null check (quantity > 0)
);
create index on public.orders (user_id, created_at desc);
create index on public.order_items (order_id);

-- Helpers -------------------------------------------------------------
create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin');
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- New user => profile + 'customer' role. Role is NEVER read from signup metadata.
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, left(new.raw_user_meta_data->>'full_name', 120));
  insert into public.user_roles (user_id, role) values (new.id, 'customer');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Order placement: prices/stock are decided HERE, never by the client. Stock is locked and decremented atomically.
create function public.place_order(p_items jsonb, p_recipient text, p_phone text, p_address text, p_city text, p_province text, p_postal text, p_notes text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_order uuid; v_total integer := 0; r record; p public.products;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then raise exception 'Cart is empty'; end if;
  if coalesce(trim(p_recipient),'') = '' or coalesce(trim(p_phone),'') = '' or coalesce(trim(p_address),'') = ''
     or coalesce(trim(p_city),'') = '' or coalesce(trim(p_province),'') = '' or coalesce(trim(p_postal),'') = '' then
    raise exception 'Recipient and address are required'; end if;
  insert into public.orders (user_id, recipient_name, phone, address_line, city, province, postal_code, notes)
    values (auth.uid(), trim(p_recipient), trim(p_phone), trim(p_address), trim(p_city), trim(p_province), trim(p_postal), nullif(trim(p_notes),''))
    returning id into v_order;
  for r in select (e->>'product_id')::uuid as pid, sum((e->>'quantity')::int) as qty
           from jsonb_array_elements(p_items) e group by 1 order by 1 loop
    if r.qty < 1 or r.qty > 99 then raise exception 'Invalid quantity'; end if;
    select * into p from public.products where id = r.pid and is_active for update;
    if not found then raise exception 'A product is no longer available'; end if;
    if p.stock < r.qty then raise exception 'Not enough stock for %', p.name; end if;
    update public.products set stock = stock - r.qty where id = p.id;
    insert into public.order_items (order_id, product_id, product_name, unit_price_idr, quantity) values (v_order, p.id, p.name, p.price_idr, r.qty);
    v_total := v_total + p.price_idr * r.qty;
  end loop;
  update public.orders set subtotal_idr = v_total, total_idr = v_total where id = v_order;
  return v_order;
end $$;
revoke all on function public.place_order(jsonb,text,text,text,text,text,text,text) from public, anon;
grant execute on function public.place_order(jsonb,text,text,text,text,text,text,text) to authenticated;

-- Cancelling an order returns its stock.
create function public.restock_on_cancel() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    update public.products p set stock = p.stock + i.quantity from public.order_items i where i.order_id = new.id and i.product_id = p.id;
  end if;
  return new;
end $$;
create trigger orders_restock after update of status on public.orders for each row execute function public.restock_on_cancel();

-- Row Level Security --------------------------------------------------
alter table public.profiles enable row level security;       alter table public.user_roles enable row level security;
alter table public.categories enable row level security;     alter table public.products enable row level security;
alter table public.wishlists enable row level security;      alter table public.custom_designs enable row level security;
alter table public.orders enable row level security;         alter table public.order_items enable row level security;

create policy profiles_select on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy roles_select on public.user_roles for select to authenticated using (user_id = auth.uid() or public.is_admin());
-- (no insert/update/delete policy on user_roles => nobody can self-assign admin)
create policy categories_read on public.categories for select using (true);
create policy categories_admin on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy products_read on public.products for select using (is_active or public.is_admin());
create policy products_admin on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy wishlists_own on public.wishlists for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy designs_own on public.custom_designs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy orders_select on public.orders for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy orders_admin_update on public.orders for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy items_select on public.order_items for select to authenticated
  using (public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
-- (no insert policy on orders/order_items: only place_order() can create them)

-- Storage: public-read bucket for product photos, admin-only writes.
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true) on conflict (id) do nothing;
create policy product_images_admin_insert on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and public.is_admin());
create policy product_images_admin_update on storage.objects for update to authenticated using (bucket_id = 'product-images' and public.is_admin());
create policy product_images_admin_delete on storage.objects for delete to authenticated using (bucket_id = 'product-images' and public.is_admin());

insert into public.categories (name, slug, sort_order) values
  ('Macramé','macrame',1), ('Beaded','beaded',2), ('Alphabet Charms','alphabet',3), ('Ribbon','ribbon',4), ('Flower & Heart','flower-heart',5);
