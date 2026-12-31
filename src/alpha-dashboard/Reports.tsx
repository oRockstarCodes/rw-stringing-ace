// Four reports, each a page that prints (or saves as PDF) without the dashboard around it.
import { useState, type ReactNode } from "react";
import mark from "@/assets/alpha-prep/mark.svg";
import { alphaPrep } from "@/data/alpha-prep";
import {
  Field, Loading, money, monthStart, onDate, STATUS_LABELS, today, useData, useSession, when,
  type Family, type Lesson, type Profile, type Student,
} from "./shared";

type Kind = "progress" | "invoice" | "pay" | "summary";

type Pair = [label: string, value: ReactNode];

/** A letter-size document: letterhead, who it is for, the headline figures, the detail. */
const Sheet = ({ title, to, facts, figures, note, children }: {
  title: string; to?: { label: string; lines: (string | null | undefined)[] }; facts: Pair[]; figures: Pair[]; note: string; children: ReactNode;
}) => (
  <article className="apd-sheet">
    <header className="apd-letterhead">
      <img src={mark} alt="" width={56} height={56} />
      <div>
        <strong>{alphaPrep.name}</strong>
        <span>{alphaPrep.email}</span>
        <span>rwangqz.ca/alpha-prep</span>
      </div>
      <h2>{title}</h2>
    </header>
    <div className="apd-parties">
      {to ? (
        <address>
          <span>{to.label}</span>
          {to.lines.filter(Boolean).map((line, i) => (i ? <div key={i}>{line}</div> : <strong key={i}>{line}</strong>))}
        </address>
      ) : <div />}
      <dl>
        {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </div>
    <div className="apd-figures">
      {figures.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
    </div>
    {children}
    <footer>
      <p>{note}</p>
      <p>Questions about this document? Email {alphaPrep.email}.</p>
    </footer>
  </article>
);

const Empty = ({ columns, children }: { columns: number; children: ReactNode }) => (
  <tr><td colSpan={columns}>{children}</td></tr>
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
    <Sheet
      title="Progress report"
      to={{ label: "Student", lines: [student.name, student.grade ? `Grade ${student.grade}` : null] }}
      facts={[["Period", period({ from, to })], ["Date issued", onDate(today())]]}
      figures={[["Lessons completed", done.length], ["Hours of tutoring", hours.toFixed(1)], ["Lessons missed", missed]]}
      note="Confidential. Prepared for the student and their family."
    >
      {student.goals && <><h3>Goals</h3><p>{student.goals}</p></>}
      <h3>Lesson record</h3>
      <table>
        <thead><tr><th>Date</th><th>Course</th><th>What was covered</th></tr></thead>
        <tbody>
          {done.length === 0 && <Empty columns={3}>No completed lessons in this period.</Empty>}
          {done.map((l) => (
            <tr key={l.id}>
              <td className="apd-nowrap">{onDate(l.starts_at)}</td><td>{l.course_code}</td>
              <td>{l.notes || "No notes recorded."}{l.next_steps && <p><em>Next steps:</em> {l.next_steps}</p>}</td>
            </tr>
          ))}
        </tbody>
      </table>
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
  const balance = (cents: number) => (cents < 0 ? `${money(-cents)} owing` : `${money(cents)} credit`);
  return (
    <Sheet
      title="Invoice"
      to={{ label: "Bill to", lines: [data.family.parent_name, data.family.email, data.family.phone] }}
      facts={[["Date issued", onDate(today())], ["Period", period({ from, to })]]}
      figures={[["Lessons this period", money(charged)], ["Payments received", money(paid)], [closing < 0 ? "Amount due" : "Credit remaining", money(Math.abs(closing))]]}
      note="Thank you for learning with us. All amounts are in Canadian dollars."
    >
      <h3>Lessons</h3>
      <table>
        <thead><tr><th>Date</th><th>Student and course</th><th className="num">Minutes</th><th className="num">Rate/h</th><th className="num">Amount</th></tr></thead>
        <tbody>
          {data.lessons.length === 0 && <Empty columns={5}>No lessons charged in this period.</Empty>}
          {data.lessons.map((l) => (
            <tr key={l.starts_at + l.student}>
              <td className="apd-nowrap">{onDate(l.starts_at)}</td>
              <td>{l.student} · {l.course_code}{l.status !== "completed" && ` (${STATUS_LABELS[l.status].toLowerCase()})`}</td>
              <td className="num">{l.duration_min}</td><td className="num">{money(l.rate_cents)}</td><td className="num">{money(l.fee_cents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.payments.length > 0 && (
        <>
          <h3>Payments</h3>
          <table>
            <thead><tr><th>Date</th><th>Method</th><th className="num">Amount</th></tr></thead>
            <tbody>
              {data.payments.map((p, i) => (
                <tr key={i}><td className="apd-nowrap">{onDate(p.paid_on)}</td><td>{p.method}</td><td className="num">{money(p.amount_cents)}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <dl className="apd-totals">
        <dt>Balance before this period</dt><dd>{balance(data.opening_cents)}</dd>
        <dt>Lessons</dt><dd>{money(charged)}</dd>
        <dt>Payments</dt><dd>{money(paid)}</dd>
        <dt className="apd-due">{closing < 0 ? "Amount due" : "Credit remaining"}</dt><dd className="apd-due">{money(Math.abs(closing))}</dd>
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
    <Sheet
      title="Pay statement"
      to={{ label: "Contractor", lines: [data.tutor.name, data.tutor.email] }}
      facts={[["Date issued", onDate(today())], ["Period", period({ from, to })]]}
      figures={[["Total earned", money(total)], ["Already paid", money(paid)], ["Still owed", money(total - paid)]]}
      note="Contractor earnings. No tax or payroll deductions are calculated."
    >
      <h3>Lessons</h3>
      <table>
        <thead><tr><th>Date and time</th><th>Course</th><th>Student</th><th className="num">Minutes</th><th>Paid on</th><th className="num">Pay</th></tr></thead>
        <tbody>
          {data.lessons.length === 0 && <Empty columns={6}>No lessons in this period.</Empty>}
          {data.lessons.map((l) => (
            <tr key={l.starts_at + l.student}>
              <td>{when(l.starts_at)}</td><td>{l.course_code}</td><td>{l.student}</td><td className="num">{l.duration_min}</td>
              <td>{l.paid_on ? onDate(l.paid_on) : "Not yet"}</td><td className="num">{money(l.pay_cents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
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
    <Sheet
      title="Business summary"
      facts={[["Year", year], ["Date issued", onDate(today())]]}
      figures={[["Charged", money(total("charged_cents"))], ["Received", money(total("received_cents"))], ["Tutor pay", money(total("tutor_cents"))], ["Margin", money(total("charged_cents") - total("tutor_cents"))]]}
      note="Confidential. Charged and tutor pay count in the month of the lesson; received counts when the money arrived."
    >
      <h3>Month by month</h3>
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
