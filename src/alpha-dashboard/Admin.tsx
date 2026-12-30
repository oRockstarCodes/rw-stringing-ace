// The admin-only screens: inquiries, money and tutors.
import { courseGroups } from "@/data/alpha-prep";
import {
  act, Field, Form, Loading, money, monthStart, onDate, toCents, today, useData, useSession,
  type Family, type Profile,
} from "./shared";

interface Inquiry {
  id: string;
  parent_name: string;
  email: string;
  phone: string | null;
  student_name: string | null;
  grade: string | null;
  courses: string[];
  message: string | null;
  status: "new" | "contacted" | "enrolled" | "closed";
  created_at: string;
}

export function Inquiries() {
  const { db } = useSession();
  const { data, error, reload } = useData(() => db.list<Inquiry>("inquiries", { order: ["created_at", "desc"], limit: 200 }));
  if (!data) return <Loading error={error} />;
  const names = new Map(courseGroups.flatMap((g) => g.courses).map((c) => [c.code, c.name]));
  const setStatus = async (id: string, status: string) => {
    if (await act(() => db.update("inquiries", { id }, { status }))) reload();
  };
  return (
    <>
      <h1>Inquiries</h1>
      {data.length === 0 && <p className="apd-muted">Nothing has come in yet.</p>}
      {data.map((q) => (
        <details key={q.id} className="apd-item">
          <summary>
            <span className="apd-when">{onDate(q.created_at)}</span>
            <span>{q.parent_name}{q.student_name && q.student_name !== q.parent_name && ` for ${q.student_name}`}</span>
            <span className={`apd-status apd-${q.status}`}>{q.status}</span>
          </summary>
          <div className="apd-body">
            <p>
              <a href={`mailto:${q.email}`}>{q.email}</a>{q.phone && ` · ${q.phone}`}
              <br />Grade {q.grade || "not given"} · {q.courses.map((c) => names.get(c) ?? c).join(", ") || "no course chosen"}
            </p>
            {q.message && <p>{q.message}</p>}
            <p className="apd-links">
              {q.status !== "enrolled" && (
                <button className="apd-button" onClick={async () => {
                  if (await act(() => db.rpc("enrol_inquiry", { p_inquiry: q.id }), "Added to Students")) reload();
                }}>Enrol as student</button>
              )}
              {q.status === "new" && <button className="apd-textbutton" onClick={() => setStatus(q.id, "contacted")}>Mark contacted</button>}
              {(q.status === "new" || q.status === "contacted") && <button className="apd-textbutton" onClick={() => setStatus(q.id, "closed")}>Close</button>}
              {(q.status === "closed" || q.status === "enrolled") && (
                <button className="apd-textbutton apd-danger" onClick={async () => {
                  if (confirm("Permanently delete this inquiry?") && (await act(() => db.remove("inquiries", { id: q.id }), "Deleted"))) reload();
                }}>Delete</button>
              )}
            </p>
          </div>
        </details>
      ))}
    </>
  );
}

interface Balance {
  id: string;
  parent_name: string;
  billing: Family["billing"];
  paid_cents: number;
  charged_cents: number;
  balance_cents: number;
  avg_rate_cents: number | null;
}
interface Payment { id: string; family_id: string; amount_cents: number; method: string; paid_on: string; note: string | null }
interface Payout { id: string; tutor_id: string; period_start: string; period_end: string; total_cents: number; paid_on: string }
interface Unpaid { tutor_id: string; owed_cents: number; lessons: number; earliest: string }

export function Money() {
  const { db } = useSession();
  const { data, error, reload } = useData(async () => {
    const [balances, payments, payouts, unpaid, profiles] = await Promise.all([
      db.rpc<Balance[]>("family_balances"),
      db.list<Payment>("payments", { order: ["paid_on", "desc"], limit: 50 }),
      db.list<Payout>("payouts", { order: ["paid_on", "desc"], limit: 50 }),
      db.rpc<Unpaid[]>("unpaid_by_tutor"),
      db.list<Profile>("profiles"),
    ]);
    return { balances, payments, payouts, unpaid, profiles };
  });
  if (!data) return <Loading error={error} />;
  const family = (id: string) => data.balances.find((b) => b.id === id)?.parent_name ?? "";
  const tutor = (id: string) => data.profiles.find((p) => p.id === id)?.full_name ?? "";

  return (
    <>
      <h1>Money</h1>
      <h2>Families</h2>
      {data.balances.length === 0 ? <p className="apd-muted">No families yet.</p> : (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Family</th><th>Billing</th><th className="num">Paid</th><th className="num">Charged</th><th className="num">Balance</th></tr></thead>
            <tbody>
              {data.balances.map((b) => (
                <tr key={b.id}>
                  <td>{b.parent_name}</td>
                  <td>{b.billing === "prepaid" ? "Prepaid" : "Per lesson"}</td>
                  <td className="num">{money(b.paid_cents)}</td>
                  <td className="num">{money(b.charged_cents)}</td>
                  <td className="num">
                    {b.balance_cents < 0 ? <strong className="apd-owes">Owes {money(-b.balance_cents)}</strong> : <>{money(b.balance_cents)} credit</>}
                    {b.billing === "prepaid" && b.avg_rate_cents ? <small> about {Math.max(0, b.balance_cents / b.avg_rate_cents).toFixed(1)} h left</small> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data.balances.length > 0 && (
        <details className="apd-item apd-new">
          <summary>Record a payment</summary>
          <div className="apd-body">
            <Form
              submit="Record payment"
              onSubmit={async (v) => {
                const ok = await act(() => db.insert("payments", {
                  family_id: v.family_id, amount_cents: toCents(v.amount), method: v.method, paid_on: v.paid_on, note: v.note || null,
                }), "Payment recorded");
                if (ok) reload();
                return ok;
              }}
            >
              <Field label="Family"><select name="family_id">{data.balances.map((b) => <option key={b.id} value={b.id}>{b.parent_name}</option>)}</select></Field>
              <Field label="Amount ($, negative for a refund)"><input type="number" name="amount" step="0.01" required /></Field>
              <Field label="Method">
                <select name="method"><option value="e-transfer">e-Transfer</option><option value="cash">Cash</option><option value="cheque">Cheque</option><option value="other">Other</option></select>
              </Field>
              <Field label="Date"><input type="date" name="paid_on" required defaultValue={today()} /></Field>
              <Field label="Note"><input name="note" /></Field>
            </Form>
          </div>
        </details>
      )}

      {data.payments.length > 0 && (
        <details className="apd-item">
          <summary>Recent payments</summary>
          <div className="apd-body apd-scroll">
            <table>
              <tbody>
                {data.payments.map((p) => (
                  <tr key={p.id}>
                    <td>{onDate(p.paid_on)}</td><td>{family(p.family_id)}</td><td>{p.method}</td>
                    <td className="num">{money(p.amount_cents)}</td>
                    <td><button className="apd-textbutton apd-danger" onClick={async () => {
                      if (confirm(`Permanently delete this ${money(p.amount_cents)} payment?`) && (await act(() => db.remove("payments", { id: p.id }), "Deleted"))) reload();
                    }}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}

      <h2>Tutor pay</h2>
      {data.unpaid.length === 0 && <p className="apd-muted">Nothing is owed to tutors.</p>}
      {data.unpaid.map((u) => (
        <details key={u.tutor_id} className="apd-item">
          <summary>
            <span>{tutor(u.tutor_id)}</span>
            <span><strong>{money(u.owed_cents)}</strong> owed for {u.lessons} lesson{u.lessons === 1 ? "" : "s"}</span>
          </summary>
          <div className="apd-body">
            <Form
              submit="Mark these dates as paid"
              onSubmit={async (v) => {
                const ok = await act(() => db.rpc("create_payout", { p_tutor: u.tutor_id, p_from: v.from, p_to: v.to }), "Payout recorded");
                if (ok) reload();
                return ok;
              }}
            >
              <Field label="From"><input type="date" name="from" required defaultValue={u.earliest < monthStart() ? u.earliest : monthStart()} /></Field>
              <Field label="To"><input type="date" name="to" required defaultValue={today()} /></Field>
            </Form>
            <p className="apd-muted">This records that you paid. Send the money yourself. Check the pay statement under Reports first.</p>
          </div>
        </details>
      ))}
      {data.payouts.length > 0 && (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Paid on</th><th>Tutor</th><th>Lessons from</th><th className="num">Total</th><th></th></tr></thead>
            <tbody>
              {data.payouts.map((p) => (
                <tr key={p.id}>
                  <td>{onDate(p.paid_on)}</td><td>{tutor(p.tutor_id)}</td>
                  <td>{onDate(p.period_start)} to {onDate(p.period_end)}</td>
                  <td className="num">{money(p.total_cents)}</td>
                  <td><button className="apd-textbutton apd-danger" onClick={async () => {
                    if (confirm("Void this payout? Its lessons become unpaid again.") && (await act(() => db.rpc("void_payout", { p_payout: p.id }), "Voided"))) reload();
                  }}>Void</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export function Tutors() {
  const { db, me } = useSession();
  const { data, error, reload } = useData(() => db.list<Profile>("profiles", { order: ["full_name", "asc"] }));
  if (!data) return <Loading error={error} />;
  return (
    <>
      <h1>Tutors</h1>
      <p className="apd-muted">To add a tutor, create their login in Supabase (Authentication → Users). They show up here, switched off, until you activate them.</p>
      {data.map((p) => (
        <details key={p.id} className="apd-item">
          <summary>
            <span>{p.full_name || p.email}</span>
            <span className="apd-muted">{p.role} · {p.active ? "active" : "switched off"}</span>
          </summary>
          <div className="apd-body">
            <Form
              reset={false}
              submit="Save"
              onSubmit={async (v) => {
                const ok = await act(() => db.update("profiles", { id: p.id }, {
                  full_name: v.full_name, default_share_pct: Number(v.share),
                  // you can't switch yourself off or demote yourself
                  ...(p.id === me.id ? {} : { role: v.role, active: v.active === "on" }),
                }));
                if (ok) reload();
                return ok;
              }}
            >
              <Field label="Name"><input name="full_name" required defaultValue={p.full_name} /></Field>
              <Field label="Usual share (%)"><input type="number" name="share" min={0} max={100} step="0.01" required defaultValue={p.default_share_pct} /></Field>
              {p.id !== me.id && (
                <>
                  <Field label="Role"><select name="role" defaultValue={p.role}><option value="tutor">Tutor</option><option value="admin">Admin (sees everything)</option></select></Field>
                  <label className="apd-check"><input type="checkbox" name="active" defaultChecked={p.active} />Active</label>
                </>
              )}
            </Form>
          </div>
        </details>
      ))}
    </>
  );
}
