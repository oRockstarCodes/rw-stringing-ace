-- Automatic Google Calendar + Meet invites. Run once, after 001_schema.sql.
-- The database only keeps a to-do list; a script in the Alpha Prep Google account
-- (calendar-sync.gs) reads it and creates the events.

alter table public.students add column email text
  check (email is null or (length(email) <= 200 and email like '%_@_%._%'));

create table public.lesson_calendar (
  lesson_id uuid primary key,   -- deliberately no foreign key: a deleted lesson's event must still be cancelled
  tutor_id uuid not null,
  action text not null check (action in ('upsert', 'cancel')),
  version bigint not null default 1,
  synced_version bigint not null default 0,   -- behind "version" means there is work to do
  meet_link text,
  error text,
  updated_at timestamptz not null default now()
);

-- Only a hash of the script's password is stored. Set it with the line in SETUP.md.
create table public.calendar_secret (
  id boolean primary key default true check (id),
  secret_sha256 bytea not null
);

alter table public.lesson_calendar enable row level security;
alter table public.calendar_secret enable row level security;   -- no policy: nobody reads it
revoke all on public.lesson_calendar, public.calendar_secret from anon, authenticated;
grant select on public.lesson_calendar to authenticated;
create policy calendar_read on public.lesson_calendar for select to authenticated
  using (public.is_admin() or (public.is_staff() and tutor_id = auth.uid()));

create function public.calendar_enqueue(p_lesson uuid, p_tutor uuid, p_action text) returns void
language sql security definer set search_path = public as $$
  insert into lesson_calendar (lesson_id, tutor_id, action) values (p_lesson, p_tutor, p_action)
  on conflict (lesson_id) do update
    set action = excluded.action, version = lesson_calendar.version + 1, error = null, updated_at = now();
$$;

-- Only real schedule changes send anything: notes, plans and marking a lesson completed do not.
create function public.lesson_to_calendar() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    if old.starts_at > now() and exists (select 1 from lesson_calendar where lesson_id = old.id) then
      perform calendar_enqueue(old.id, old.tutor_id, 'cancel');
    end if;
  elsif new.status = 'scheduled' and new.starts_at > now() then
    if tg_op = 'INSERT' then
      perform calendar_enqueue(new.id, new.tutor_id, 'upsert');
    elsif (new.starts_at, new.duration_min, new.status) is distinct from (old.starts_at, old.duration_min, old.status) then
      perform calendar_enqueue(new.id, new.tutor_id, 'upsert');
    end if;
  elsif tg_op = 'UPDATE' and old.status = 'scheduled' and old.starts_at > now() and new.status <> 'completed'
    and exists (select 1 from lesson_calendar where lesson_id = new.id) then
    -- it was coming up and now is not: cancelled, marked missed, or moved into the past
    perform calendar_enqueue(new.id, new.tutor_id, 'cancel');
  end if;
  return null;
end $$;

create trigger lesson_to_calendar after insert or update or delete on public.lessons
  for each row execute function public.lesson_to_calendar();

-- A corrected or newly added address reaches the lessons already booked.
create function public.email_to_calendar() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.email is distinct from old.email then
    perform calendar_enqueue(l.id, l.tutor_id, 'upsert')
    from lessons l join students s on s.id = l.student_id
    where l.status = 'scheduled' and l.starts_at > now()
      and case when tg_table_name = 'students' then s.id = new.id else s.family_id = new.id end;
  end if;
  return null;
end $$;

create trigger student_email_to_calendar after update of email on public.students
  for each row execute function public.email_to_calendar();
create trigger family_email_to_calendar after update of email on public.families
  for each row execute function public.email_to_calendar();

create function public.calendar_key_ok(p_key text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from calendar_secret where secret_sha256 = sha256(convert_to(coalesce(p_key, ''), 'UTF8')));
$$;

create function public.calendar_pending(p_key text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not calendar_key_ok(p_key) then raise exception 'Not allowed'; end if;
  return coalesce((select jsonb_agg(x) from (
    select c.lesson_id, c.version, c.action, l.starts_at, l.duration_min, l.course_code, s.name as student,
      (select coalesce(jsonb_agg(distinct lower(e)), '[]') from unnest(array[t.email, f.email, s.email]) e
        where e like '%_@_%._%') as guests
    from lesson_calendar c
    left join lessons l on l.id = c.lesson_id
    left join students s on s.id = l.student_id
    left join families f on f.id = s.family_id
    left join profiles t on t.id = l.tutor_id
    where c.version > c.synced_version
      and (c.action = 'cancel' or (l.status = 'scheduled' and l.starts_at > now()))
    order by c.updated_at
    limit 20) x), '[]');
end $$;

-- p_version is the one the script worked on, so a change made meanwhile is not lost.
create function public.calendar_done(p_key text, p_lesson uuid, p_version bigint, p_meet text default null, p_error text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not calendar_key_ok(p_key) then raise exception 'Not allowed'; end if;
  if p_error is null then
    update lesson_calendar set
      synced_version = greatest(synced_version, least(p_version, version)),
      meet_link = case when action = 'cancel' and version = p_version then null else coalesce(p_meet, meet_link) end,
      error = null
    where lesson_id = p_lesson;
  else
    -- moves it to the back of the line, so one bad lesson does not hold up the rest
    update lesson_calendar set error = left(p_error, 300), updated_at = now() where lesson_id = p_lesson;
  end if;
  return to_jsonb(true);
end $$;

-- Lessons already booked before this file was run.
insert into public.lesson_calendar (lesson_id, tutor_id, action)
select id, tutor_id, 'upsert' from public.lessons where status = 'scheduled' and starts_at > now();

revoke execute on function
  public.calendar_enqueue(uuid, uuid, text), public.lesson_to_calendar(), public.email_to_calendar(), public.calendar_key_ok(text),
  public.calendar_pending(text), public.calendar_done(text, uuid, bigint, text, text)
  from public, anon, authenticated;
-- the script is not signed in; the password it sends is what lets it through
grant execute on function public.calendar_pending(text), public.calendar_done(text, uuid, bigint, text, text) to anon;
