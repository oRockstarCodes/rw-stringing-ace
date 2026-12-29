import { useState } from "react";
import {
  act, day, Field, forInput, Form, Loading, STATUS_LABELS, useData, useSession, when,
  onDate, today, type Enrolment, type Invite, type Lesson, type Profile, type Student,
} from "./shared";
import Calendar, { gridRange } from "./Calendar";

/** Opens Google Calendar with the lesson filled in. It is a one-off copy, not a sync. */
function calendarLink(lesson: Lesson, title: string, meet: string | null) {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = new Date(lesson.starts_at);
  const end = new Date(start.getTime() + lesson.duration_min * 60_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: meet ? `Meet: ${meet}` : "",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function inviteNote(invite: Invite) {
  if (invite.version <= invite.synced_version) return "Calendar invite sent";
  if (invite.error) return `Calendar invite failed, will retry: ${invite.error}`;
  return "Calendar invite pending";
}

export function LessonItem({
  lesson, title, enrolment, invite, onChange,
}: {
  lesson: Lesson;
  title: string;
  enrolment?: Enrolment;
  invite?: Invite;
  onChange: () => void;
}) {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const meet = invite?.meet_link ?? enrolment?.meet_link ?? null;
  const sent = invite && invite.action === "upsert" && invite.version <= invite.synced_version;
  const upcoming = lesson.status === "scheduled" && new Date(lesson.starts_at) > new Date();
  return (
    <details className="apd-item">
      <summary>
        <span className="apd-when">{when(lesson.starts_at)}</span>
        <span>{title}</span>
        <span className={`apd-status apd-${lesson.status}`}>{STATUS_LABELS[lesson.status]}</span>
      </summary>
      <div className="apd-body">
        <p className="apd-links">
          {meet && <a href={meet} target="_blank" rel="noreferrer">Join Meet</a>}
          {enrolment?.materials_link && (
            <a href={enrolment.materials_link} target="_blank" rel="noreferrer">Course materials</a>
          )}
          {/* once the invite is out, adding it by hand would make a second event */}
          {!sent && (
            <a href={calendarLink(lesson, title, meet)} target="_blank" rel="noreferrer">Add to Google Calendar</a>
          )}
        </p>
        {upcoming && invite && <p className="apd-muted">{inviteNote(invite)}</p>}
        <Form
          reset={false}
          submit="Save lesson"
          onSubmit={async (v) => {
            const ok = await act(() =>
              db.update("lessons", { id: lesson.id }, {
                starts_at: new Date(v.starts_at).toISOString(),
                duration_min: Number(v.duration_min),
                status: v.status,
                plan: v.plan || null,
                notes: v.notes || null,
                next_steps: v.next_steps || null,
                ...(admin ? { billable: v.billable === "on" } : {}),
              }),
            );
            if (ok) onChange();
            return ok;
          }}
        >
          <Field label="Starts"><input type="datetime-local" name="starts_at" required defaultValue={forInput(lesson.starts_at)} /></Field>
          <Field label="Minutes"><input type="number" name="duration_min" min={15} max={480} step={5} required defaultValue={lesson.duration_min} /></Field>
          <Field label="Status">
            <select name="status" defaultValue={lesson.status}>
              {Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </Field>
          {admin && (
            <label className="apd-check">
              <input type="checkbox" name="billable" defaultChecked={lesson.billable} />
              Charge if cancelled or missed
            </label>
          )}
          <Field label="Lesson plan" wide><textarea name="plan" rows={3} defaultValue={lesson.plan ?? ""} /></Field>
          <Field label="What happened (appears on progress reports)" wide><textarea name="notes" rows={3} defaultValue={lesson.notes ?? ""} /></Field>
          <Field label="Next steps (appears on progress reports)" wide><textarea name="next_steps" rows={2} defaultValue={lesson.next_steps ?? ""} /></Field>
        </Form>
        {lesson.status === "scheduled" && (
          <button
            className="apd-textbutton apd-danger"
            onClick={async () => {
              if (confirm("Delete this scheduled lesson?") && (await act(() => db.remove("lessons", { id: lesson.id }), "Deleted")))
                onChange();
            }}
          >
            Delete lesson
          </button>
        )}
      </div>
    </details>
  );
}

export default function Lessons() {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selected, setSelected] = useState(today);
  const [from, setFrom] = useState(() => day(new Date(Date.now() - 14 * 86_400_000)));
  const [to, setTo] = useState(() => day(new Date(Date.now() + 30 * 86_400_000)));
  const [tutor, setTutor] = useState("");

  const { data, error, reload } = useData(
    async () => {
      let start: Date, end: Date;
      if (view === "calendar") [start, end] = gridRange(month);
      else {
        start = new Date(`${from}T00:00:00`);
        end = new Date(`${to}T00:00:00`);
        end.setDate(end.getDate() + 1);
      }
      const [lessons, overdue, students, enrolments, profiles, invites] = await Promise.all([
        db.list<Lesson>("lessons", {
          gte: ["starts_at", start.toISOString()],
          lt: ["starts_at", end.toISOString()],
          order: ["starts_at", "asc"],
          limit: 500,
        }),
        // past lessons nobody has confirmed, however old
        db.list<Lesson>("lessons", {
          eq: { status: "scheduled" },
          lt: ["starts_at", new Date().toISOString()],
          order: ["starts_at", "asc"],
          limit: 100,
        }),
        db.list<Student>("students", { order: ["name", "asc"] }),
        db.list<Enrolment>("enrolments"),
        db.list<Profile>("profiles"),
        db.list<Invite>("lesson_calendar", { order: ["updated_at", "desc"], limit: 1000 }),
      ]);
      return { lessons, overdue, students, enrolments, profiles, invites };
    },
    [view, month.getTime(), from, to],
  );
  if (!data) return <Loading error={error} />;

  const name = (id: string) => data.students.find((s) => s.id === id)?.name ?? "Former student";
  const tutorName = (id: string) => data.profiles.find((p) => p.id === id)?.full_name ?? "";
  const bookable = data.enrolments.filter((e) => e.active && (admin || e.tutor_id === me.id));
  const mine = (l: Lesson) => !tutor || l.tutor_id === tutor;
  const shown = data.lessons.filter(mine);
  const overdue = data.overdue.filter(mine);
  const label = (l: Lesson) => `${name(l.student_id)} · ${l.course_code}${admin ? ` · ${tutorName(l.tutor_id)}` : ""}`;
  const item = (l: Lesson) => (
    <LessonItem
      key={l.id}
      lesson={l}
      title={label(l)}
      enrolment={data.enrolments.find((e) => e.id === l.enrolment_id)}
      invite={data.invites.find((i) => i.lesson_id === l.id)}
      onChange={reload}
    />
  );
  const section = (heading: string, list: Lesson[]) =>
    list.length > 0 && (
      <>
        <h2>{heading}</h2>
        {list.map(item)}
      </>
    );

  const now = new Date();
  const upcoming = shown.filter((l) => new Date(l.starts_at) >= now);
  const past = shown.filter((l) => new Date(l.starts_at) < now && l.status !== "scheduled").reverse();
  const onSelected = shown.filter((l) => day(new Date(l.starts_at)) === selected);

  const booking = (
    <details className="apd-item apd-new">
      <summary>{view === "calendar" ? `Book a lesson on ${onDate(selected)}` : "Book a lesson"}</summary>
      <div className="apd-body">
        {bookable.length === 0 ? (
          <p className="apd-muted">No students are set up yet. {admin ? "Add one under Students." : "Ask an admin to assign you one."}</p>
        ) : (
          <Form
            submit="Book"
            onSubmit={async (v) => {
              const e = bookable.find((x) => x.id === v.enrolment_id)!;
              const ok = await act(async () => {
                for (let week = 0; week < Number(v.weeks); week++) {
                  const at = new Date(v.starts_at);
                  at.setDate(at.getDate() + 7 * week);
                  try {
                    await db.insert("lessons", {
                      enrolment_id: e.id, student_id: e.student_id, tutor_id: e.tutor_id, course_code: e.course_code,
                      starts_at: at.toISOString(), duration_min: Number(v.duration_min), plan: v.plan || null,
                    });
                  } catch (error) {
                    if (week === 0) throw error;
                    // booking again from the start would invite everyone twice
                    throw new Error(
                      `Booked ${week} of ${v.weeks}. Book the rest starting ${onDate(day(at))}. ${(error as Error).message}`,
                    );
                  }
                }
              }, "Booked");
              reload();
              return ok;
            }}
          >
            <Field label="Student and course">
              <select name="enrolment_id" required>
                {bookable.map((e) => (
                  <option key={e.id} value={e.id}>
                    {name(e.student_id)} · {e.course_code}{admin ? ` · ${tutorName(e.tutor_id)}` : ""}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Starts">
              <input key={selected} type="datetime-local" name="starts_at" required defaultValue={view === "calendar" ? `${selected}T16:00` : ""} />
            </Field>
            <Field label="Minutes"><input type="number" name="duration_min" min={15} max={480} step={5} defaultValue={60} required /></Field>
            <Field label="Weeks in a row"><input type="number" name="weeks" min={1} max={20} defaultValue={1} required /></Field>
            <Field label="Plan (optional)" wide><textarea name="plan" rows={2} /></Field>
          </Form>
        )}
      </div>
    </details>
  );

  return (
    <>
      <h1>Lessons</h1>
      <div className="apd-chips" role="group" aria-label="View">
        <button aria-pressed={view === "calendar"} onClick={() => setView("calendar")}>Calendar</button>
        <button aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
      </div>
      {admin && (
        <div className="apd-filters">
          <Field label="Tutor">
            <select value={tutor} onChange={(e) => setTutor(e.target.value)}>
              <option value="">Everyone</option>
              {data.profiles.filter((p) => p.active).map((p) => <option key={p.id} value={p.id}>{p.full_name || p.email}</option>)}
            </select>
          </Field>
        </div>
      )}

      {overdue.length > 0 && (
        <>
          <h2>Past lessons to confirm</h2>
          <p className="apd-muted">Open each one and set whether it happened. Completed lessons are the ones that get charged.</p>
          {overdue.map(item)}
        </>
      )}

      {view === "calendar" ? (
        <>
          <Calendar
            month={month}
            lessons={shown}
            selected={selected}
            onMonth={(m) => {
              setMonth(m);
              setSelected(day(m));
            }}
            onSelect={(d) => {
              setSelected(d);
              const picked = new Date(`${d}T00:00:00`);
              if (picked.getMonth() !== month.getMonth()) setMonth(new Date(picked.getFullYear(), picked.getMonth(), 1));
            }}
            name={(l) => name(l.student_id)}
          />
          <h2>{onDate(selected)}</h2>
          {onSelected.map(item)}
          {onSelected.length === 0 && <p className="apd-muted">No lessons this day.</p>}
          {booking}
        </>
      ) : (
        <>
          {booking}
          <div className="apd-filters">
            <Field label="From"><input type="date" value={from} onChange={(e) => e.target.value && setFrom(e.target.value)} /></Field>
            <Field label="To"><input type="date" value={to} onChange={(e) => e.target.value && setTo(e.target.value)} /></Field>
          </div>
          {section("Upcoming", upcoming)}
          {section("Past", past)}
          {shown.length === 0 && <p className="apd-muted">No lessons between these dates.</p>}
        </>
      )}
    </>
  );
}
