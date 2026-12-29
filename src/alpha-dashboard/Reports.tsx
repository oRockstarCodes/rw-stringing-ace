// Four reports, each a page that prints (or saves as PDF) without the dashboard around it.
import { useState } from "react";
import {
  Field, Loading, money, monthStart, onDate, STATUS_LABELS, today, useData, useSession, when,
  type Family, type Lesson, type Profile, type Student,
} from "./shared";

type Kind = "progress" | "invoice" | "pay" | "summary";

const Sheet = ({ title, lines, children }: { title: string; lines: string[]; children: React.ReactNode }) => (
  <article className="apd-sheet">
    <header>
      <strong>Alpha Prep Tutoring</strong>
      <span>tutoringalphaprep@gmail.com</span>
    </header>
    <h2>{title}</h2>
    {lines.map((l) => <p key={l}>{l}</p>)}
    {children}
  </article>
);

interface Range { from: string; to: string }
const period = ({ from, to }: Range) => `${onDate(from)} to ${onDate(to)}`;

function Progress({ student, from, to }: Range & { student: Student }) {
  const { db } = useSession();
  const { data, error } = useData(
    () => db.list<Lesson>("lessons", {
      eq: { student_id: student.id },
      gte: ["starts_at", new Date(`${from}T00:00:00`).toISOString()],
      lt: ["starts_at", new Date(new Date(`${to}T00:00:00`).getTime() + 86_400_000).toISOString()],
      order: ["starts_at", "asc"],
      limit: 500,
    }),
    [student.id, from, to],
  );
  if (!data) return <Loading error={error} />;
  const done = data.filter((l) => l.status === "completed");
  const missed = data.filter((l) => l.status === "no_show").length;
  const hours = done.reduce((sum, l) => sum + l.duration_min, 0) / 60;
  return (
    <Sheet title={`Progress report: ${student.name}`} lines={[period({ from, to }), `${done.length} lessons completed (${hours.toFixed(1)} hours)${missed ? `, ${missed} missed` : ""}`]}>
      {student.goals && <p>Goals: {student.goals}</p>}
      {done.map((l) => (
        <section key={l.id}>
          <h3>{onDate(l.starts_at)} · {l.course_code}</h3>
          <p>{l.notes || "No notes recorded."}</p>
          {l.next_steps && <p><em>Next steps:</em> {l.next_steps}</p>}
        </section>
      ))}
    </Sheet>
  );
}

interface Statement {
  family: Family;
  opening_cents: number;
  lessons: { starts_at: string; duration_min: number; course_code: string; status: Lesson["status"]; student: string; rate_cents: number; fee_cents: number }[];
  payments: { paid_on: string; method: string; amount_cents: number }[];
}

function Invoice({ familyId, from, to }: Range & { familyId: string }) {
  const { db } = useSession();
  const { data, error } = useData(() => db.rpc<Statement>("family_statement", { p_family: familyId, p_from: from, p_to: to }), [familyId, from, to]);
  if (!data) return <Loading error={error} />;
  const charged = data.lessons.reduce((s, l) => s + l.fee_cents, 0);
  const paid = data.payments.reduce((s, p) => s + p.amount_cents, 0);
  const closing = data.opening_cents + paid - charged;
  return (
    <Sheet title={`Invoice: ${data.family.parent_name}`} lines={[period({ from, to }), `Issued ${onDate(today())}`]}>
      <table>
        <thead><tr><th>Date</th><th>Lesson</th><th className="num">Minutes</th><th className="num">Rate/h</th><th className="num">Amount</th></tr></thead>
        <tbody>
          {data.lessons.map((l) => (
            <tr key={l.starts_at + l.student}>
              <td>{onDate(l.starts_at)}</td>
              <td>{l.student} · {l.course_code}{l.status !== "completed" && ` (${STATUS_LABELS[l.status].toLowerCase()})`}</td>
              <td className="num">{l.duration_min}</td><td className="num">{money(l.rate_cents)}</td><td className="num">{money(l.fee_cents)}</td>
            </tr>
          ))}
          {data.payments.map((p, i) => (
            <tr key={i}><td>{onDate(p.paid_on)}</td><td>Payment ({p.method})</td><td /><td /><td className="num">{money(-p.amount_cents)}</td></tr>
          ))}
        </tbody>
      </table>
      <dl>
        <dt>Balance before this period</dt><dd>{data.opening_cents < 0 ? `${money(-data.opening_cents)} owing` : `${money(data.opening_cents)} credit`}</dd>
        <dt>Lessons</dt><dd>{money(charged)}</dd>
        <dt>Payments</dt><dd>{money(paid)}</dd>
        <dt><strong>{closing < 0 ? "Amount due" : "Credit remaining"}</strong></dt><dd><strong>{money(Math.abs(closing))}</strong></dd>
      </dl>
    </Sheet>
  );
}

interface PayData {
  tutor: { name: string; email: string };
  lessons: { starts_at: string; duration_min: number; course_code: string; status: Lesson["status"]; student: string; pay_cents: number; paid_on: string | null }[];
}

function Pay({ tutorId, from, to }: Range & { tutorId: string }) {
  const { db } = useSession();
  const { data, error } = useData(() => db.rpc<PayData>("pay_statement", { p_tutor: tutorId, p_from: from, p_to: to }), [tutorId, from, to]);
  if (!data) return <Loading error={error} />;
  const total = data.lessons.reduce((s, l) => s + l.pay_cents, 0);
  const paid = data.lessons.reduce((s, l) => s + (l.paid_on ? l.pay_cents : 0), 0);
  return (
    <Sheet title={`Pay statement: ${data.tutor.name}`} lines={[period({ from, to }), "Contractor earnings. No tax or payroll deductions are calculated."]}>
      <table>
        <thead><tr><th>Lesson</th><th>Student</th><th className="num">Minutes</th><th>Paid</th><th className="num">Your pay</th></tr></thead>
        <tbody>
          {data.lessons.map((l) => (
            <tr key={l.starts_at + l.student}>
              <td>{when(l.starts_at)} · {l.course_code}</td><td>{l.student}</td><td className="num">{l.duration_min}</td>
              <td>{l.paid_on ? onDate(l.paid_on) : "Not yet"}</td><td className="num">{money(l.pay_cents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl>
        <dt>Total earned</dt><dd>{money(total)}</dd>
        <dt>Already paid</dt><dd>{money(paid)}</dd>
        <dt><strong>Still owed</strong></dt><dd><strong>{money(total - paid)}</strong></dd>
      </dl>
    </Sheet>
  );
}

interface Month { month: number; lessons: number; charged_cents: number; tutor_cents: number; received_cents: number }

function Summary({ year }: { year: number }) {
  const { db } = useSession();
  const { data, error } = useData(() => db.rpc<Month[]>("business_summary", { p_year: year }), [year]);
  if (!data) return <Loading error={error} />;
  const total = (key: keyof Month) => data.reduce((s, m) => s + m[key], 0);
  const row = (label: string, m: Omit<Month, "month">) => (
    <tr key={label}>
      <td>{label}</td><td className="num">{m.lessons}</td><td className="num">{money(m.charged_cents)}</td>
      <td className="num">{money(m.received_cents)}</td><td className="num">{money(m.tutor_cents)}</td><td className="num">{money(m.charged_cents - m.tutor_cents)}</td>
    </tr>
  );
  return (
    <Sheet title={`Business summary ${year}`} lines={["Charged and tutor pay are counted in the month the lesson happened. Received is counted when the money arrived."]}>
      <table>
        <thead><tr><th>Month</th><th className="num">Lessons</th><th className="num">Charged</th><th className="num">Received</th><th className="num">Tutor pay</th><th className="num">Your margin</th></tr></thead>
        <tbody>{data.map((m) => row(new Date(year, m.month - 1).toLocaleString("en-CA", { month: "long" }), m))}</tbody>
        <tfoot>{row("Year", { lessons: total("lessons"), charged_cents: total("charged_cents"), received_cents: total("received_cents"), tutor_cents: total("tutor_cents") })}</tfoot>
      </table>
    </Sheet>
  );
}

export default function Reports() {
  const { db, me } = useSession();
  const admin = me.role === "admin";
  const [kind, setKind] = useState<Kind>(admin ? "progress" : "pay");
  const [from, setFrom] = useState(monthStart);
  const [to, setTo] = useState(today);
  const [subject, setSubject] = useState("");
  const [year, setYear] = useState(() => new Date().getFullYear());
  const { data, error } = useData(async () => {
    const [students, families, profiles] = await Promise.all([
      db.list<Student>("students", { order: ["name", "asc"] }),
      admin ? db.list<Family>("families", { order: ["parent_name", "asc"] }) : Promise.resolve([] as Family[]),
      db.list<Profile>("profiles", { order: ["full_name", "asc"] }),
    ]);
    return { students, families, profiles };
  });
  if (!data) return <Loading error={error} />;

  const options = kind === "progress" ? data.students.map((s) => [s.id, s.name])
    : kind === "invoice" ? data.families.map((f) => [f.id, f.parent_name])
    : kind === "pay" ? (admin ? data.profiles : [me]).map((p) => [p.id, p.full_name || p.email])
    : [];
  const id = options.some(([v]) => v === subject) ? subject : options[0]?.[0];
  const range = { from, to };

  return (
    <>
      <h1 className="apd-noprint">Reports</h1>
      <div className="apd-filters apd-noprint">
        <Field label="Report">
          <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            <option value="progress">Student progress</option>
            {admin && <option value="invoice">Family invoice</option>}
            <option value="pay">Tutor pay statement</option>
            {admin && <option value="summary">Business summary</option>}
          </select>
        </Field>
        {kind === "summary" ? (
          <Field label="Year"><input type="number" min={2020} max={2100} value={year} onChange={(e) => setYear(Number(e.target.value))} /></Field>
        ) : (
          <>
            <Field label={kind === "progress" ? "Student" : kind === "invoice" ? "Family" : "Tutor"}>
              <select value={id ?? ""} onChange={(e) => setSubject(e.target.value)}>
                {options.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
              </select>
            </Field>
            <Field label="From"><input type="date" value={from} onChange={(e) => e.target.value && setFrom(e.target.value)} /></Field>
            <Field label="To"><input type="date" value={to} onChange={(e) => e.target.value && setTo(e.target.value)} /></Field>
          </>
        )}
        <button className="apd-button" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      {kind === "summary" ? <Summary key={year} year={year} />
        : !id ? <p className="apd-muted">There is nothing to report on yet.</p>
        : kind === "progress" ? <Progress key={`${id}|${from}|${to}`} student={data.students.find((s) => s.id === id)!} {...range} />
        : kind === "invoice" ? <Invoice key={`${id}|${from}|${to}`} familyId={id} {...range} />
        : <Pay key={`${id}|${from}|${to}`} tutorId={id} {...range} />}
    </>
  );
}
