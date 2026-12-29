import { useState } from "react";
import { alphaPrep, courseGroups } from "@/data/alpha-prep";
import { LessonItem } from "./Lessons";
import {
  act, Field, Form, Loading, money, toCents, useData, useSession,
  type Enrolment, type Family, type Invite, type Lesson, type Profile, type Student,
} from "./shared";

const courses = courseGroups.flatMap((g) => g.courses);

interface Rate {
  enrolment_id: string;
  rate_cents: number;
  share_pct: number;
}

function EnrolmentRow({ enrolment, rate, tutor, onChange }: { enrolment: Enrolment; rate?: Rate; tutor: string; onChange: () => void }) {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const title = `${enrolment.course_code} with ${tutor || "you"}${enrolment.active ? "" : " (ended)"}`;
  if (!admin) return <p>{title}</p>;
  return (
    <details className="apd-item">
      <summary>
        <span>{title}</span>
        {rate && <span className="apd-muted">{money(rate.rate_cents)}/h · tutor {rate.share_pct}%</span>}
      </summary>
      <div className="apd-body">
        <Form
          reset={false}
          submit="Save"
          onSubmit={async (v) => {
            const ok = await act(async () => {
              await db.update("enrolments", { id: enrolment.id }, {
                meet_link: v.meet_link || null, materials_link: v.materials_link || null, active: v.active === "on",
              });
              await db.update("enrolment_rates", { enrolment_id: enrolment.id }, {
                rate_cents: toCents(v.rate), share_pct: Number(v.share),
              });
            });
            if (ok) onChange();
            return ok;
          }}
        >
          <Field label="Rate per hour ($)"><input type="number" name="rate" min={0} max={1000} step="0.01" required defaultValue={rate ? rate.rate_cents / 100 : ""} /></Field>
          <Field label="Tutor's share (%)"><input type="number" name="share" min={0} max={100} step="0.01" required defaultValue={rate?.share_pct} /></Field>
          <Field label="Meet link"><input type="url" name="meet_link" pattern="https://.*" defaultValue={enrolment.meet_link ?? ""} /></Field>
          <Field label="Drive folder link"><input type="url" name="materials_link" pattern="https://.*" defaultValue={enrolment.materials_link ?? ""} /></Field>
          <label className="apd-check"><input type="checkbox" name="active" defaultChecked={enrolment.active} />Active</label>
        </Form>
        <p className="apd-muted">A new rate applies to lessons completed from now on.</p>
      </div>
    </details>
  );
}

function StudentDetail({ student, onChange }: { student: Student; onChange: () => void }) {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const { data, error, reload } = useData(
    async () => {
      const [enrolments, lessons, profiles, rates, invites, families] = await Promise.all([
        db.list<Enrolment>("enrolments", { eq: { student_id: student.id } }),
        db.list<Lesson>("lessons", { eq: { student_id: student.id }, order: ["starts_at", "desc"], limit: 30 }),
        db.list<Profile>("profiles", { order: ["full_name", "asc"] }),
        admin ? db.list<Rate>("enrolment_rates") : Promise.resolve([] as Rate[]),
        db.list<Invite>("lesson_calendar", { order: ["updated_at", "desc"], limit: 1000 }),
        admin ? db.list<Family>("families", { eq: { id: student.family_id } }) : Promise.resolve([] as Family[]),
      ]);
      return { enrolments, lessons, profiles, rates, invites, family: families[0] };
    },
    [student.id],
  );
  const [tutorId, setTutorId] = useState("");
  if (!data) return <Loading error={error} />;

  const tutors = data.profiles.filter((p) => p.active);
  const chosen = tutors.find((p) => p.id === tutorId) ?? tutors[0];
  const tutorName = (id: string) => data.profiles.find((p) => p.id === id)?.full_name ?? "";

  return (
    <section className="apd-panel">
      <h2>{student.name}</h2>
      {admin ? (
        <Form
          reset={false}
          submit="Save student"
          onSubmit={async (v) => {
            const ok = await act(() =>
              db.update("students", { id: student.id }, {
                name: v.name, email: v.email || null, grade: v.grade || null, school: v.school || null, goals: v.goals || null, active: v.active === "on",
              }),
            );
            if (ok) onChange();
            return ok;
          }}
        >
          <Field label="Name"><input name="name" required defaultValue={student.name} /></Field>
          <Field label="Grade"><input name="grade" defaultValue={student.grade ?? ""} /></Field>
          <Field label="School"><input name="school" defaultValue={student.school ?? ""} /></Field>
          <Field label="Student email (gets invites)"><input type="email" name="email" defaultValue={student.email ?? ""} /></Field>
          <Field label="Goals" wide><textarea name="goals" rows={2} defaultValue={student.goals ?? ""} /></Field>
          <label className="apd-check"><input type="checkbox" name="active" defaultChecked={student.active} />Active</label>
        </Form>
      ) : (
        <p>
          Grade {student.grade || "not set"}
          {student.school && ` · ${student.school}`}
          {student.goals && <><br />Goals: {student.goals}</>}
        </p>
      )}

      {data.family && (
        <details className="apd-item">
          <summary>
            <span>Family: {data.family.parent_name}</span>
            <span className="apd-muted">{data.family.billing === "prepaid" ? "Prepaid" : "Pays per lesson"}</span>
          </summary>
          <div className="apd-body">
            <Form
              reset={false}
              submit="Save family"
              onSubmit={async (v) => {
                const ok = await act(() =>
                  db.update("families", { id: student.family_id }, {
                    parent_name: v.parent_name, email: v.email || null, phone: v.phone || null,
                    billing: v.billing, notes: v.notes || null,
                  }),
                );
                if (ok) {
                  reload();
                  onChange();
                }
                return ok;
              }}
            >
              <Field label="Parent name"><input name="parent_name" required defaultValue={data.family.parent_name} /></Field>
              <Field label="Parent email (gets invites)"><input type="email" name="email" defaultValue={data.family.email ?? ""} /></Field>
              <Field label="Parent phone"><input type="tel" name="phone" defaultValue={data.family.phone ?? ""} /></Field>
              <Field label="Billing">
                <select name="billing" defaultValue={data.family.billing}>
                  <option value="per_lesson">After each lesson</option>
                  <option value="prepaid">Prepaid</option>
                </select>
              </Field>
              <Field label="Private notes (admins only)" wide><textarea name="notes" rows={2} defaultValue={data.family.notes ?? ""} /></Field>
            </Form>
          </div>
        </details>
      )}

      <h3>Courses</h3>
      {data.enrolments.map((e) => (
        <EnrolmentRow key={e.id} enrolment={e} tutor={tutorName(e.tutor_id)} rate={data.rates.find((r) => r.enrolment_id === e.id)} onChange={reload} />
      ))}
      {data.enrolments.length === 0 && <p className="apd-muted">No courses yet.</p>}

      {admin && chosen && (
        <details className="apd-item apd-new">
          <summary>Add a course</summary>
          <div className="apd-body">
            <Form
              submit="Add course"
              onSubmit={async (v) => {
                const ok = await act(() =>
                  db.rpc("add_enrolment", {
                    p_student: student.id, p_tutor: chosen.id, p_course: v.course,
                    p_rate_cents: toCents(v.rate), p_share_pct: Number(v.share),
                    p_meet: v.meet_link, p_materials: v.materials_link,
                  }), "Course added");
                if (ok) reload();
                return ok;
              }}
            >
              <Field label="Course">
                <select name="course">{courses.map((c) => <option key={c.code} value={c.code}>{c.code} · {c.name}</option>)}</select>
              </Field>
              <Field label="Tutor">
                <select value={chosen.id} onChange={(e) => setTutorId(e.target.value)}>
                  {tutors.map((p) => <option key={p.id} value={p.id}>{p.full_name || p.email}</option>)}
                </select>
              </Field>
              <Field label="Rate per hour ($)"><input type="number" name="rate" min={0} max={1000} step="0.01" required /></Field>
              {/* keyed so the default follows the chosen tutor */}
              <Field label="Tutor's share (%)"><input key={chosen.id} type="number" name="share" min={0} max={100} step="0.01" required defaultValue={chosen.default_share_pct} /></Field>
              <Field label="Meet link"><input type="url" name="meet_link" pattern="https://.*" /></Field>
              <Field label="Drive folder link"><input type="url" name="materials_link" pattern="https://.*" /></Field>
            </Form>
          </div>
        </details>
      )}

      <h3>Recent lessons</h3>
      {data.lessons.map((l) => (
        <LessonItem key={l.id} lesson={l} title={l.course_code} enrolment={data.enrolments.find((e) => e.id === l.enrolment_id)} invite={data.invites.find((i) => i.lesson_id === l.id)} onChange={reload} />
      ))}
      {data.lessons.length === 0 && <p className="apd-muted">No lessons yet.</p>}
    </section>
  );
}

export default function Students() {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const [selected, setSelected] = useState<string | null>(null);
  const { data, error, reload } = useData(async () => {
    const [students, families] = await Promise.all([
      db.list<Student>("students", { order: ["name", "asc"] }),
      admin ? db.list<Family>("families", { order: ["parent_name", "asc"] }) : Promise.resolve([] as Family[]),
    ]);
    return { students, families };
  });
  if (!data) return <Loading error={error} />;
  const student = data.students.find((s) => s.id === selected);

  return (
    <>
      <h1>Students</h1>
      {admin && (
        <details className="apd-item apd-new">
          <summary>Add a student</summary>
          <div className="apd-body">
            <Form
              submit="Add student"
              onSubmit={async (v) => {
                const ok = await act(async () => {
                  let familyId = v.family_id;
                  if (!familyId) {
                    if (!v.parent_name.trim()) throw new Error("Enter the parent's name or choose a family.");
                    await db.insert("families", {
                      parent_name: v.parent_name, email: v.email || null, phone: v.phone || null, billing: v.billing,
                    });
                    const [made] = await db.list<Family>("families", { eq: { parent_name: v.parent_name }, order: ["created_at", "desc"], limit: 1 });
                    familyId = made.id;
                  }
                  await db.insert("students", { family_id: familyId, name: v.name, email: v.student_email || null, grade: v.grade || null });
                }, "Student added");
                if (ok) reload();
                return ok;
              }}
            >
              <Field label="Student name"><input name="name" required /></Field>
              <Field label="Grade"><input name="grade" /></Field>
              <Field label="Student email (gets invites)"><input type="email" name="student_email" /></Field>
              <Field label="Existing family">
                <select name="family_id">
                  <option value="">New family (fill in below)</option>
                  {data.families.map((f) => <option key={f.id} value={f.id}>{f.parent_name}</option>)}
                </select>
              </Field>
              <Field label="Parent name"><input name="parent_name" /></Field>
              <Field label="Parent email"><input type="email" name="email" /></Field>
              <Field label="Parent phone"><input type="tel" name="phone" /></Field>
              <Field label="Billing">
                <select name="billing">
                  <option value="per_lesson">After each lesson</option>
                  <option value="prepaid">Prepaid</option>
                </select>
              </Field>
            </Form>
          </div>
        </details>
      )}
      <ul className="apd-chips">
        {data.students.map((s) => (
          <li key={s.id}>
            <button aria-pressed={s.id === selected} onClick={() => setSelected(s.id)}>
              {s.name}{s.active ? "" : " (inactive)"}
            </button>
          </li>
        ))}
      </ul>
      {data.students.length === 0 && <p className="apd-muted">No students yet.</p>}
      {student && <StudentDetail key={student.id} student={student} onChange={reload} />}
    </>
  );
}

/** Every Drive folder you are allowed to see, in one place. The files themselves stay in Drive. */
export function Files() {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const { data, error } = useData(async () => {
    const [students, enrolments, profiles] = await Promise.all([
      db.list<Student>("students", { order: ["name", "asc"] }),
      db.list<Enrolment>("enrolments", { eq: { active: true } }),
      db.list<Profile>("profiles"),
    ]);
    return { students, enrolments, profiles };
  });
  if (!data) return <Loading error={error} />;
  const rows = data.students.flatMap((s) =>
    data.enrolments.filter((e) => e.student_id === s.id).map((e) => ({ student: s.name, ...e })),
  );
  return (
    <>
      <h1>Files</h1>
      {admin && (
        <p>
          <a href={`https://drive.google.com/drive/my-drive?authuser=${alphaPrep.email}`} target="_blank" rel="noreferrer">
            Open Alpha Prep's whole Drive
          </a>
        </p>
      )}
      {rows.length === 0 ? (
        <p className="apd-muted">No courses yet.</p>
      ) : (
        <div className="apd-scroll">
          <table>
            <thead>
              <tr><th>Student</th><th>Course</th>{admin && <th>Tutor</th>}<th>Folder</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.student}</td>
                  <td>{r.course_code}</td>
                  {admin && <td>{data.profiles.find((p) => p.id === r.tutor_id)?.full_name}</td>}
                  <td>
                    {r.materials_link ? (
                      <a href={r.materials_link} target="_blank" rel="noreferrer" aria-label={`Open folder for ${r.student}, ${r.course_code}`}>
                        Open folder
                      </a>
                    ) : (
                      <span className="apd-muted">{admin ? "No link yet. Add it under Students." : "No link yet."}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
