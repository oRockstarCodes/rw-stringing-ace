-- Run once in the Supabase SQL Editor, after 001 and 002. Run it before publishing the website
-- change that goes with it; the older website keeps working with it.

-- Enrolling an inquiry no longer copies the parent's message into the student's goals, which
-- tutors see and progress reports print. The message stays on the inquiry.
create or replace function public.enrol_inquiry(p_inquiry uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare q inquiries; fam uuid;
begin
  if not is_admin() then raise exception 'Admins only'; end if;
  update inquiries set status = 'enrolled' where id = p_inquiry and status <> 'enrolled' returning * into q;
  if q.id is null then raise exception 'This inquiry has already been enrolled.'; end if;
  insert into families (parent_name, email, phone) values (q.parent_name, q.email, q.phone) returning id into fam;
  insert into students (family_id, name, grade)
  values (fam, coalesce(nullif(btrim(q.student_name), ''), 'New student'), q.grade);
  return to_jsonb(fam);
end $$;

-- A payout is refused if the unpaid total is no longer the one the admin was shown.
drop function public.create_payout(uuid, date, date, text);

create function public.create_payout(
  p_tutor uuid, p_from date, p_to date, p_note text default null, p_expected_cents integer default null
) returns jsonb language plpgsql security definer set search_path = public as $$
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
  if total <> p_expected_cents then
    raise exception 'The unpaid lessons changed while you were looking. Check the new total, then pay.';
  end if;
  insert into payouts (tutor_id, period_start, period_end, total_cents, note)
  values (p_tutor, p_from, p_to, total, p_note) returning id into new_id;
  update lesson_finances set payout_id = new_id where lesson_id = any (ids);
  return to_jsonb(new_id);
end $$;

revoke execute on function public.create_payout(uuid, date, date, text, integer) from public, anon;
grant execute on function public.create_payout(uuid, date, date, text, integer) to authenticated;
