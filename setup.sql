create table public.admins (user_id uuid primary key references auth.users on delete cascade);
alter table public.admins enable row level security;

create function public.is_admin() returns boolean language sql security definer set search_path = '' as
$$ select exists(select 1 from public.admins where user_id = auth.uid()) $$;

create table public.requests (
  num bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users,
  phone text not null default split_part(auth.jwt()->>'email','@',1),
  name text, goods text not null, bl text not null, origin text not null,
  payment text not null, notes text, files text[] not null,
  status text not null default 'جديد', reply text,
  created_at timestamptz not null default now()
);
alter table public.requests enable row level security;
grant select, insert, update on public.requests to authenticated;

create policy read_req on public.requests for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy add_req on public.requests for insert to authenticated
  with check (user_id = auth.uid() and phone = split_part(auth.jwt()->>'email','@',1)
              and status = 'جديد' and reply is null);
create policy edit_req on public.requests for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('docs','docs',false,10485760, array['application/pdf','image/jpeg','image/png','image/webp','image/heic']);
create policy up_docs on storage.objects for insert to authenticated
  with check (bucket_id = 'docs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy read_docs on storage.objects for select to authenticated
  using (bucket_id = 'docs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
