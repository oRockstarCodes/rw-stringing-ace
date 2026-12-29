-- Alpha Prep tutor dashboard. Its own Supabase project (NOT the stringing CRM's).
-- Paste this whole file into the project's SQL Editor and run it once.
--
-- Money is stored in whole cents. Every rule about who sees what, and what a lesson costs,
-- lives here in the database, so it holds no matter what the website does.

-- ---------------------------------------------------------------- tables

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null default '',
  full_name text not null default '' check (length(full_name) <= 120),
  role text not null default 'tutor' check (role in ('admin', 'tutor')),
  active boolean not null default false,          -- new accounts can see nothing
  default_share_pct numeric(5,2) not null default 60 check (default_share_pct between 0 and 100),
  created_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (length(btrim(parent_name)) between 1 and 120),
  email text not null check (length(email) between 5 and 200 and email like '%_@_%._%'),
  phone text check (length(phone) <= 40),
  student_name text check (length(student_name) <= 120),
  grade text check (length(grade) <= 20),
  courses text[] not null default '{}' check (cardinality(courses) <= 20 and length(array_to_string(courses, ',')) <= 200),
  message text check (length(message) <= 2000),
  consent boolean not null check (consent),
  status text not null default 'new' check (status in ('new', 'contacted', 'enrolled', 'closed')),
  created_at timestamptz not null default now()
);

create table public.families (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (length(btrim(parent_name)) between 1 and 120),
  email text,
  phone text,
  billing text not null default 'per_lesson' check (billing in ('per_lesson', 'prepaid')),
  notes text,
  created_at timestamptz not null default now()
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete restrict,
  name text not null check (length(btrim(name)) between 1 and 120),
  grade text,
  school text,
  goals text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- One student taking one course with one tutor. Tutors see this; the price is kept apart.
create table public.enrolments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete restrict,
  tutor_id uuid not null references public.profiles (id) on delete restrict,
  course_code text not null check (length(course_code) between 1 and 40),
  meet_link text check (meet_link is null or meet_link ~* '^https://'),
  materials_link text check (materials_link is null or materials_link ~* '^https://'),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.enrolment_rates (
  enrolment_id uuid primary key references public.enrolments (id) on delete cascade,
  rate_cents integer not null check (rate_cents between 0 and 100000),    -- per hour
  share_pct numeric(5,2) not null check (share_pct between 0 and 100)      -- tutor's share
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  enrolment_id uuid not null references public.enrolments (id) on delete restrict,
  -- copied from the enrolment by the database; anything sent by the browser is ignored
  student_id uuid not null references public.students (id) on delete restrict,
  tutor_id uuid not null references public.profiles (id) on delete restrict,
  course_code text not null,
  starts_at timestamptz not null,
  duration_min integer not null default 60 check (duration_min between 15 and 480),
  status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled', 'no_show')),
  billable boolean not null default false,         -- admin only: charge a cancelled or missed lesson
  plan text,
  notes text,
  next_steps text,
  created_at timestamptz not null default now()
);

create table public.payouts (
  id uuid primary key default gen_random_uuid(),
  tutor_id uuid not null references public.profiles (id) on delete restrict,
  period_start date not null,
  period_end date not null,
  total_cents integer not null,
  paid_on date not null default ((now() at time zone 'America/Toronto')::date),
  note text,
  created_at timestamptz not null default now(),
  check (period_end >= period_start)
);

-- What a lesson costs, frozen at the rates in force when it was marked billable.
create table public.lesson_finances (
  lesson_id uuid primary key references public.lessons (id) on delete cascade,
  family_id uuid not null references public.families (id) on delete restrict,
  tutor_id uuid not null references public.profiles (id) on delete restrict,
  rate_cents integer not null,
  share_pct numeric(5,2) not null,
  fee_cents integer not null,
  tutor_pay_cents integer not null,
  payout_id uuid references public.payouts (id) on delete set null
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete restrict,
  amount_cents integer not null check (amount_cents <> 0 and abs(amount_cents) <= 10000000), -- negative = refund
  method text not null default 'e-transfer' check (method in ('e-transfer', 'cash', 'cheque', 'other')),
  paid_on date not null default ((now() at time zone 'America/Toronto')::date),
  note text,
  created_at timestamptz not null default now()
);

create index lessons_tutor_time on public.lessons (tutor_id, starts_at);
create index lessons_student_time on public.lessons (student_id, starts_at);
create index enrolments_tutor on public.enrolments (tutor_id);
create index finances_family on public.lesson_finances (family_id);
create index finances_tutor on public.lesson_finances (tutor_id);
create index payments_family on public.payments (family_id);

-- ---------------------------------------------------------------- who is asking

create function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and active);
$$;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and active and role = 'admin');
$$;

create function public.teaches(student uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_staff() and exists (
    select 1 from enrolments where student_id = student and tutor_id = auth.uid() and active);
$$;

-- A new login gets an inactive tutor profile. Nobody becomes admin by signing up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email) values (new.id, coalesce(new.email, ''));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------- lesson rules

create function public.lesson_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  e enrolments;
  paid boolean;
  admin boolean := auth.uid() is null or public.is_admin();
begin
  if tg_op = 'DELETE' then
    if exists (select 1 from lesson_finances where lesson_id = old.id) then
      raise exception 'This lesson has been billed. Change its status instead of deleting it.';
    end if;
    return old;
  end if;

  if tg_op = 'UPDATE' and new.enrolment_id <> old.enrolment_id then
    raise exception 'A lesson cannot be moved to another enrolment.';
  end if;

  if tg_op = 'INSERT' then
    select * into e from enrolments where id = new.enrolment_id;
    if not admin and (e.tutor_id is distinct from auth.uid() or not e.active) then
      raise exception 'You can only book lessons for your own students.';
    end if;
    new.student_id := e.student_id;
    new.tutor_id := e.tutor_id;
    new.course_code := e.course_code;
    if not admin then new.billable := false; end if;
  else
    new.student_id := old.student_id;
    new.tutor_id := old.tutor_id;
    new.course_code := old.course_code;
    if not admin and new.billable is distinct from old.billable then
      raise exception 'Only an admin can decide whether a missed lesson is charged.';
    end if;
    select payout_id is not null into paid from lesson_finances where lesson_id = old.id;
    if coalesce(paid, false) and (new.status, new.duration_min, new.starts_at, new.billable)
       is distinct from (old.status, old.duration_min, old.starts_at, old.billable) then
      raise exception 'This lesson is on a pay statement. Void the payout before changing it.';
    end if;
  end if;

  if new.status = 'completed' and new.starts_at > now() then
    raise exception 'A lesson that has not started yet cannot be marked completed.';
  end if;
  return new;
end $$;

create trigger lesson_guard before insert or update or delete on public.lessons
  for each row execute function public.lesson_guard();

create function public.lesson_bill() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  charge boolean := new.status = 'completed' or (new.status in ('cancelled', 'no_show') and new.billable);
  f lesson_finances;
  r enrolment_rates;
  fee integer;
begin
  select * into f from lesson_finances where lesson_id = new.id;

  if not charge then
    delete from lesson_finances where lesson_id = new.id;
  elsif f.lesson_id is null then
    select * into r from enrolment_rates where enrolment_id = new.enrolment_id;
    if r.enrolment_id is null then
      raise exception 'No rate is set for this student and course yet. Ask an admin to add one.';
    end if;
    fee := round(r.rate_cents * new.duration_min / 60.0);
    insert into lesson_finances (lesson_id, family_id, tutor_id, rate_cents, share_pct, fee_cents, tutor_pay_cents)
    select new.id, s.family_id, new.tutor_id, r.rate_cents, r.share_pct, fee, round(fee * r.share_pct / 100)
    from students s where s.id = new.student_id;
  elsif new.duration_min <> (select round(f.fee_cents * 60.0 / nullif(f.rate_cents, 0))) then
    fee := round(f.rate_cents * new.duration_min / 60.0);      -- same rate as before
    update lesson_finances set fee_cents = fee, tutor_pay_cents = round(fee * f.share_pct / 100)
    where lesson_id = new.id and payout_id is null;
  end if;
  return null;
end $$;

create trigger lesson_bill after insert or update on public.lessons
  for each row execute function public.lesson_bill();

-- ---------------------------------------------------------------- row security

alter table public.profiles enable row level security;
alter table public.inquiries enable row level security;
alter table public.families enable row level security;
alter table public.students enable row level security;
alter table public.enrolments enable row level security;
alter table public.enrolment_rates enable row level security;
alter table public.lessons enable row level security;
alter table public.payouts enable row level security;
alter table public.lesson_finances enable row level security;
alter table public.payments enable row level security;

-- Visitors who are not signed in may do exactly one thing: send an inquiry.
-- Stated outright, because a new project may not open its tables to these roles by itself.
-- Signed-in users get table access here; the policies below decide which rows.
revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant insert (parent_name, email, phone, student_name, grade, courses, message, consent)
  on public.inquiries to anon;
create policy inquiry_submit on public.inquiries for insert to anon, authenticated
  with check (status = 'new');

create policy inquiry_admin on public.inquiries for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy profile_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
create policy profile_admin on public.profiles for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy families_admin on public.families for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy rates_admin on public.enrolment_rates for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy payments_admin on public.payments for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy payouts_read on public.payouts for select to authenticated
  using (public.is_admin() or (public.is_staff() and tutor_id = auth.uid()));
-- finances are written only by the database (triggers and the payout functions)
create policy finances_admin on public.lesson_finances for select to authenticated
  using (public.is_admin());

create policy students_read on public.students for select to authenticated
  using (public.is_admin() or public.teaches(id));
create policy students_admin on public.students for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy enrolments_read on public.enrolments for select to authenticated
  using (public.is_admin() or (public.is_staff() and tutor_id = auth.uid()));
create policy enrolments_admin on public.enrolments for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy lessons_read on public.lessons for select to authenticated
  using (public.is_admin() or (public.is_staff() and tutor_id = auth.uid()));
create policy lessons_insert on public.lessons for insert to authenticated
  with check (public.is_admin() or (public.is_staff() and tutor_id = auth.uid()));
create policy lessons_update on public.lessons for update to authenticated
  using (public.is_admin() or (public.teaches(student_id) and tutor_id = auth.uid()))
  with check (public.is_admin() or tutor_id = auth.uid());
create policy lessons_delete on public.lessons for delete to authenticated
  using (public.is_admin() or (public.teaches(student_id) and tutor_id = auth.uid() and status = 'scheduled'));

-- ---------------------------------------------------------------- actions and reports
-- Totals are worked out here, so a long history is never cut off by the API's row limit.

create function public.add_enrolment(
  p_student uuid, p_tutor uuid, p_course text, p_rate_cents int, p_share_pct numeric,
  p_meet text default null, p_materials text default null
) returns jsonb language plpgsql security definer set search_path = public as $$
declare new_id uuid;
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  insert into enrolments (student_id, tutor_id, course_code, meet_link, materials_link)
  values (p_student, p_tutor, p_course, nullif(p_meet, ''), nullif(p_materials, ''))
  returning id into new_id;
  insert into enrolment_rates values (new_id, p_rate_cents, p_share_pct);
  return to_jsonb(new_id);
end $$;

create function public.enrol_inquiry(p_inquiry uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare q inquiries; fam uuid;
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  update inquiries set status = 'enrolled' where id = p_inquiry and status <> 'enrolled' returning * into q;
  if q.id is null then raise exception 'This inquiry has already been enrolled.'; end if;
  insert into families (parent_name, email, phone) values (q.parent_name, q.email, q.phone) returning id into fam;
  insert into students (family_id, name, grade, goals)
  values (fam, coalesce(nullif(btrim(q.student_name), ''), 'New student'), q.grade, q.message);
  return to_jsonb(fam);
end $$;

-- What each family has paid, been charged and has left. Negative balance = they owe.
create function public.family_balances() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  return coalesce((select jsonb_agg(x order by x.balance_cents, x.parent_name) from (
    select t.*, t.paid_cents - t.charged_cents as balance_cents from (
      select f.id, f.parent_name, f.billing,
        coalesce((select sum(amount_cents) from payments p where p.family_id = f.id), 0) as paid_cents,
        coalesce((select sum(fee_cents) from lesson_finances l where l.family_id = f.id), 0) as charged_cents,
        (select round(avg(r.rate_cents)) from students s
           join enrolments e on e.student_id = s.id and e.active
           join enrolment_rates r on r.enrolment_id = e.id
         where s.family_id = f.id) as avg_rate_cents
      from families f) t) x), '[]');
end $$;

-- Invoice / account statement for one family.
create function public.family_statement(p_family uuid, p_from date, p_to date) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  return jsonb_build_object(
    'family', (select to_jsonb(f) - 'notes' from families f where f.id = p_family),
    'opening_cents',
      coalesce((select sum(amount_cents) from payments where family_id = p_family and paid_on < p_from), 0)
      - coalesce((select sum(lf.fee_cents) from lesson_finances lf join lessons l on l.id = lf.lesson_id
          where lf.family_id = p_family and (l.starts_at at time zone 'America/Toronto')::date < p_from), 0),
    'lessons', coalesce((select jsonb_agg(x order by x.starts_at) from (
        select l.starts_at, l.duration_min, l.course_code, l.status, s.name as student, lf.rate_cents, lf.fee_cents
        from lesson_finances lf join lessons l on l.id = lf.lesson_id join students s on s.id = l.student_id
        where lf.family_id = p_family
          and (l.starts_at at time zone 'America/Toronto')::date between p_from and p_to) x), '[]'),
    'payments', coalesce((select jsonb_agg(x order by x.paid_on) from (
        select paid_on, method, amount_cents from payments
        where family_id = p_family and paid_on between p_from and p_to) x), '[]'));
end $$;

-- A tutor's earnings for a period. Admins may ask for anyone; tutors only for themselves.
-- Never includes what the family was charged.
create function public.pay_statement(p_tutor uuid, p_from date, p_to date) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (is_admin() or (is_staff() and p_tutor = auth.uid())) then raise exception 'Not allowed'; end if;
  return jsonb_build_object(
    'tutor', (select jsonb_build_object('name', full_name, 'email', email) from profiles where id = p_tutor),
    'lessons', coalesce((select jsonb_agg(x order by x.starts_at) from (
        select l.starts_at, l.duration_min, l.course_code, l.status, s.name as student,
               lf.tutor_pay_cents as pay_cents, po.paid_on
        from lesson_finances lf join lessons l on l.id = lf.lesson_id join students s on s.id = l.student_id
        left join payouts po on po.id = lf.payout_id
        where lf.tutor_id = p_tutor
          and (l.starts_at at time zone 'America/Toronto')::date between p_from and p_to) x), '[]'));
end $$;

create function public.unpaid_by_tutor() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  return coalesce((select jsonb_agg(x) from (
    select lf.tutor_id, sum(lf.tutor_pay_cents) as owed_cents, count(*) as lessons,
           min((l.starts_at at time zone 'America/Toronto')::date) as earliest
    from lesson_finances lf join lessons l on l.id = lf.lesson_id
    where lf.payout_id is null group by lf.tutor_id) x), '[]');
end $$;

create function public.create_payout(p_tutor uuid, p_from date, p_to date, p_note text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare new_id uuid; ids uuid[]; total integer;
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  -- lock the rows so a double click cannot pay the same lessons twice
  select array_agg(x.lesson_id), sum(x.tutor_pay_cents) into ids, total from (
    select lf.lesson_id, lf.tutor_pay_cents from lesson_finances lf join lessons l on l.id = lf.lesson_id
    where lf.tutor_id = p_tutor and lf.payout_id is null
      and (l.starts_at at time zone 'America/Toronto')::date between p_from and p_to
    for update of lf) x;
  if total is null then raise exception 'There is nothing unpaid for that tutor in those dates.'; end if;
  insert into payouts (tutor_id, period_start, period_end, total_cents, note)
  values (p_tutor, p_from, p_to, total, p_note) returning id into new_id;
  update lesson_finances set payout_id = new_id where lesson_id = any (ids);
  return to_jsonb(new_id);
end $$;

create function public.void_payout(p_payout uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  delete from payouts where id = p_payout;   -- its lessons become unpaid again
  return to_jsonb(true);
end $$;

create function public.business_summary(p_year int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  return (
    with billed as (
      select extract(month from l.starts_at at time zone 'America/Toronto')::int as m,
             count(*) as lessons, sum(lf.fee_cents) as charged, sum(lf.tutor_pay_cents) as tutor
      from lesson_finances lf join lessons l on l.id = lf.lesson_id
      where extract(year from l.starts_at at time zone 'America/Toronto') = p_year group by 1),
    got as (
      select extract(month from paid_on)::int as m, sum(amount_cents) as received
      from payments where extract(year from paid_on) = p_year group by 1)
    select jsonb_agg(jsonb_build_object(
      'month', g.m, 'lessons', coalesce(b.lessons, 0), 'charged_cents', coalesce(b.charged, 0),
      'tutor_cents', coalesce(b.tutor, 0), 'received_cents', coalesce(p.received, 0)) order by g.m)
    from generate_series(1, 12) g(m)
    left join billed b on b.m = g.m
    left join got p on p.m = g.m);
end $$;

revoke execute on all functions in schema public from public, anon;
grant execute on all functions in schema public to authenticated;
