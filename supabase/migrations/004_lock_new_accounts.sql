-- New accounts get no access until an admin switches them on.
-- Before this, every signup became a 'viewer' who could read customers, orders and inquiries.
-- Run once in the Supabase SQL Editor, after 001 to 003.
--
-- Admins and stringers stay switched on. Existing viewers are switched off: turn the real ones
-- back on under Staff. To set up your first admin:
--   update public.profiles set role = 'admin', active = true, full_name = 'Your Name'
--   where id = '<auth-user-uuid>';

alter table public.profiles add column active boolean not null default false;
update public.profiles set active = true where role in ('admin', 'stringer');

create or replace function public.current_role()
returns public.staff_role
language sql stable security definer set search_path = public
as $$
  select role from public.profiles where id = auth.uid() and active;
$$;

create or replace function public.is_staff()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and active);
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and active and role = 'admin');
$$;

create or replace function public.can_write_ops()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and active and role in ('admin', 'stringer')
  );
$$;

-- People can edit their own name, so they must not be able to switch themselves on.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  -- auth.uid() is null in the SQL Editor, which is how the first admin is set up.
  if (new.role, new.active) is distinct from (old.role, old.active)
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'Only admins can change roles or access';
  end if;
  return new;
end;
$$;

-- A switched-off account can still see its own profile, so the site can say it is waiting.
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);
