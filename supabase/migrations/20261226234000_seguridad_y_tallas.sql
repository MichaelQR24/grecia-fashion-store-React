-- Tallas por producto
alter table public.products add column if not exists sizes text[] not null default '{}';

-- profiles: antes cualquiera podía leer los datos de todas las clientas
drop policy if exists "Los perfiles son visibles por todos para el admin" on public.profiles;
create policy "Cada clienta lee su perfil y el admin todos" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- Fotos de productos: antes cualquiera podía subir, cambiar o borrar
drop policy if exists "Allow Uploads with Anon Key" on storage.objects;
drop policy if exists "Allow Edits with Anon Key" on storage.objects;
drop policy if exists "Allow Deletes with Anon Key" on storage.objects;
create policy "Solo el admin gestiona fotos de productos" on storage.objects
  for all to authenticated
  using (bucket_id = 'products' and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (bucket_id = 'products' and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- orders: solo el webhook de Stripe (service_role) crea pedidos
drop policy if exists "Owner Insert Order" on public.orders;

-- Funciones internas: no deben poder llamarse desde el navegador
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.decrement_stock(uuid, integer) from public, anon, authenticated;
grant execute on function public.decrement_stock(uuid, integer) to service_role;
alter function public.handle_new_user() set search_path = public;
alter function public.decrement_stock(uuid, integer) set search_path = public;
