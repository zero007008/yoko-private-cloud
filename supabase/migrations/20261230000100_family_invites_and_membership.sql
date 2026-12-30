create table if not exists public.family_invites (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  invited_email text,
  role text not null default 'member' check (role in ('admin','member')),
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  accepted_by uuid references auth.users(id) on delete set null,
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists family_invites_family_idx on public.family_invites(family_id,created_at desc);
alter table public.family_invites enable row level security;
create policy "family admins can view invites" on public.family_invites
for select to authenticated using (private.is_family_admin(family_id));
grant select on public.family_invites to authenticated;

create or replace function public.create_family_invite(
 target_family uuid, invited_email text default null, invite_role text default 'member'
) returns text language plpgsql security definer set search_path = ''
as $$
declare raw_code text;
begin
 if (select auth.uid()) is null then raise exception 'authentication_required'; end if;
 if not private.is_family_admin(target_family) then raise exception 'not_authorized'; end if;
 if invite_role not in ('admin','member') then raise exception 'invalid_role'; end if;
 if invited_email is not null and position('@' in invited_email)<2 then raise exception 'invalid_email'; end if;
 raw_code:=encode(gen_random_bytes(24),'hex');
 insert into public.family_invites(family_id,invited_email,role,token_hash,expires_at,created_by)
 values(target_family,case when invited_email is null then null else lower(trim(invited_email)) end,
 invite_role,encode(extensions.digest(raw_code,'sha256'),'hex'),now()+interval '7 days',(select auth.uid()));
 return raw_code;
end;
$$;

create or replace function public.redeem_family_invite(invite_code text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare invite_row public.family_invites%rowtype;
declare current_email text;
begin
 if (select auth.uid()) is null then raise exception 'authentication_required'; end if;
 if invite_code is null or length(invite_code)<>48 then raise exception 'invalid_invite'; end if;
 select * into invite_row from public.family_invites
 where token_hash=encode(extensions.digest(invite_code,'sha256'),'hex')
 and accepted_at is null and expires_at>now() limit 1;
 if invite_row.id is null then raise exception 'invalid_or_expired_invite'; end if;
 select lower(email) into current_email from auth.users where id=(select auth.uid());
 if invite_row.invited_email is not null and invite_row.invited_email<>current_email then
  raise exception 'invite_email_mismatch';
 end if;
 insert into public.family_members(family_id,user_id,role,status)
 values(invite_row.family_id,(select auth.uid()),invite_row.role,'active')
 on conflict(family_id,user_id) do update set role=excluded.role,status='active';
 update public.family_invites set accepted_by=(select auth.uid()),accepted_at=now()
 where id=invite_row.id;
 return invite_row.family_id;
end;
$$;
revoke all on function public.create_family_invite(uuid,text,text) from public,anon;
revoke all on function public.redeem_family_invite(text) from public,anon;
grant execute on function public.create_family_invite(uuid,text,text) to authenticated;
grant execute on function public.redeem_family_invite(text) to authenticated;
