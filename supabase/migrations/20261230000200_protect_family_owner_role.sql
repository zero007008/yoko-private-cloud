create or replace function private.protect_family_owner()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
 if old.role='owner' and new.role<>'owner' then raise exception 'family_owner_role_is_protected'; end if;
 if new.role='owner' and old.role<>'owner' then raise exception 'owner_role_cannot_be_granted'; end if;
 return new;
end;
$$;
drop trigger if exists protect_family_owner_role on public.family_members;
create trigger protect_family_owner_role before update of role on public.family_members
for each row execute function private.protect_family_owner();
