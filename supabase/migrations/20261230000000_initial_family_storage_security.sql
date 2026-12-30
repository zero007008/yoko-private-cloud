create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'My Family' check (char_length(name) between 1 and 80),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);
create table if not exists public.family_members (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','member')),
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  unique (family_id,user_id)
);
create index if not exists family_members_user_idx on public.family_members(user_id);
create index if not exists family_members_family_idx on public.family_members(family_id);

create or replace function private.is_family_member(target_family uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.family_members fm
    where fm.family_id = target_family
      and fm.user_id = (select auth.uid())
      and fm.status = 'active'
  );
$$;
create or replace function private.is_family_admin(target_family uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.family_members fm
    where fm.family_id = target_family
      and fm.user_id = (select auth.uid())
      and fm.status = 'active'
      and fm.role in ('owner','admin')
  );
$$;
revoke all on function private.is_family_member(uuid) from public, anon;
revoke all on function private.is_family_admin(uuid) from public, anon;
grant execute on function private.is_family_member(uuid) to authenticated;
grant execute on function private.is_family_admin(uuid) to authenticated;

create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare new_family_id uuid;
begin
  insert into public.families(name, created_by) values ('My Family', new.id)
  returning id into new_family_id;
  insert into public.family_members(family_id, user_id, role, status)
  values (new_family_id, new.id, 'owner', 'active');
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_private_cloud on auth.users;
create trigger on_auth_user_created_private_cloud after insert on auth.users
for each row execute function private.handle_new_user();

alter table public.families enable row level security;
alter table public.family_members enable row level security;
create policy "family members can view their families" on public.families
for select to authenticated using (private.is_family_member(id));
create policy "family admins can update family" on public.families
for update to authenticated using (private.is_family_admin(id))
with check (private.is_family_admin(id));
create policy "members can view family membership" on public.family_members
for select to authenticated using (private.is_family_member(family_id));
create policy "family admins can update member status and role" on public.family_members
for update to authenticated using (private.is_family_admin(family_id))
with check (private.is_family_admin(family_id));
grant select on public.families to authenticated;
grant update(name) on public.families to authenticated;
grant select on public.family_members to authenticated;
grant update(role,status) on public.family_members to authenticated;

insert into storage.buckets(id,name,public,file_size_limit)
values ('family-files','family-files',false,52428800)
on conflict(id) do update set public=false,file_size_limit=52428800;
create policy "family members can read family files" on storage.objects
for select to authenticated using (
 bucket_id='family-files'
 and private.is_family_member(((storage.foldername(name))[1])::uuid)
);
create policy "members can upload into own family folder" on storage.objects
for insert to authenticated with check (
 bucket_id='family-files'
 and (storage.foldername(name))[2]=(select auth.uid())::text
 and private.is_family_member(((storage.foldername(name))[1])::uuid)
);
create policy "members can update own family files" on storage.objects
for update to authenticated using (
 bucket_id='family-files'
 and (storage.foldername(name))[2]=(select auth.uid())::text
 and private.is_family_member(((storage.foldername(name))[1])::uuid)
) with check (
 bucket_id='family-files'
 and (storage.foldername(name))[2]=(select auth.uid())::text
 and private.is_family_member(((storage.foldername(name))[1])::uuid)
);
create policy "family admins or owners can delete family files" on storage.objects
for delete to authenticated using (
 bucket_id='family-files'
 and private.is_family_member(((storage.foldername(name))[1])::uuid)
 and ((storage.foldername(name))[2]=(select auth.uid())::text
      or private.is_family_admin(((storage.foldername(name))[1])::uuid))
);
