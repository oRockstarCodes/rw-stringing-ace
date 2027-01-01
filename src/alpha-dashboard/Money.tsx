// The admin's billing screens: an overview, family accounts, payments and tutor pay.
// Uses only the tables and functions already in the database, so there is no SQL to run.
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  act, day, Field, Form, Loading, money, monthStart, onDate, STATUS_LABELS, toCents, today, useData, useSession,
  type Family, type Lesson, type Profile, type Student,
} from "./shared";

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
interface Payout { id: string; tutor_id: string; period_start: string; period_end: string; total_cents: number; paid_on: string; note: string | null }
interface Unpaid { tutor_id: string; owed_cents: number; lessons: number; earliest: string }
interface Month { month: number; lessons: number; charged_cents: number; tutor_cents: number; received_cents: number }
interface Statement {
  opening_cents: number;
  lessons: { starts_at: string; duration_min: number; course_code: string; status: Lesson["status"]; student: string; rate_cents: number; fee_cents: number }[];
}
interface PayData {
  lessons: { starts_at: string; duration_min: number; course_code: string; student: string; pay_cents: number; paid_on: string | null }[];
}

const METHODS: Record<string, string> = { "e-transfer": "e-Transfer", cash: "Cash", cheque: "Cheque", other: "Other" };
const PAYMENT_LIMIT = 1000;
const TABS = [["overview", "Overview"], ["families", "Family accounts"], ["payments", "Payments"], ["pay", "Tutor pay"]] as const;
type Tab = (typeof TABS)[number][0];

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const Balanced = ({ cents }: { cents: number }) =>
  cents < 0 ? <strong className="apd-owes">Owes {money(-cents)}</strong> : <>{money(cents)} credit</>;

const Stat = ({ label, value, detail }: { label: string; value: string; detail?: string }) => (
  <div className="apd-stat">
    <span>{label}</span>
    <strong>{value}</strong>
    {detail && <small>{detail}</small>}
  </div>
);

/** A window over the page. Escape and the Close button both shut it. */
function Window({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} className="apd-window" onClose={onClose} aria-label={title}>
      <header>
        <h2>{title}</h2>
        <button className="apd-textbutton" onClick={() => ref.current?.close()}>Close</button>
      </header>
      {children}
    </dialog>
  );
}

function PaymentForm({ families, familyId, onSaved }: { families: Balance[]; familyId?: string; onSaved: () => void }) {
  const { db } = useSession();
  return (
    <Form
      submit="Record payment"
      onSubmit={async (v) => {
        const ok = await act(() => db.insert("payments", {
          family_id: familyId ?? v.family_id, amount_cents: toCents(v.amount), method: v.method, paid_on: v.paid_on, note: v.note || null,
        }), "Payment recorded");
        if (ok) onSaved();
        return ok;
      }}
    >
      {!familyId && <Field label="Family"><select name="family_id">{families.map((b) => <option key={b.id} value={b.id}>{b.parent_name}</option>)}</select></Field>}
      <Field label="Amount ($, negative for a refund)"><input type="number" name="amount" step="0.01" required /></Field>
      <Field label="Method">
        <select name="method">{Object.entries(METHODS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
      </Field>
      <Field label="Date"><input type="date" name="paid_on" required defaultValue={today()} /></Field>
      <Field label="Note"><input name="note" /></Field>
    </Form>
  );
}

function DeletePayment({ payment, onDone }: { payment: Payment; onDone: () => void }) {
  const { db } = useSession();
  return (
    <button className="apd-textbutton apd-danger" onClick={async () => {
      if (confirm(`Permanently delete this ${money(payment.amount_cents)} payment?`) && (await act(() => db.remove("payments", { id: payment.id }), "Deleted"))) onDone();
    }}>Delete</button>
  );
}

/** One family's account: every charge and payment with the balance after each. */
function Account({ family, families, onChange }: { family: Balance; families: Balance[]; onChange: () => void }) {
  const { db } = useSession();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const { data, error, reload } = useData(async () => {
    const [statement, payments, contacts] = await Promise.all([
      db.rpc<Statement>("family_statement", { p_family: family.id, p_from: from || "2000-01-01", p_to: to || "2100-01-01" }),
      db.list<Payment>("payments", { eq: { family_id: family.id }, order: ["paid_on", "asc"], limit: PAYMENT_LIMIT }),
      db.list<Family>("families", { eq: { id: family.id } }),
    ]);
    return { statement, payments: payments.filter((p) => (!from || p.paid_on >= from) && (!to || p.paid_on <= to)), contact: contacts[0] };
  }, [family.id, from, to]);
  if (!data) return <Loading error={error} />;

  const changed = () => {
    reload();
    onChange();
  };
  const entries = [
    ...data.statement.lessons.map((l) => ({
      key: `l${l.starts_at}${l.student}`,
      date: day(new Date(l.starts_at)),
      what: `${l.student} · ${l.course_code}${l.status === "completed" ? "" : ` (${STATUS_LABELS[l.status].toLowerCase()})`}`,
      detail: `${l.duration_min} min at ${money(l.rate_cents)}/h`,
      charge: l.fee_cents,
      payment: null as Payment | null,
    })),
    ...data.payments.map((p) => ({
      key: p.id,
      date: p.paid_on,
      what: `${p.amount_cents < 0 ? "Refund" : "Payment"} · ${METHODS[p.method] ?? p.method}`,
      detail: p.note ?? "",
      charge: 0,
      payment: p as Payment | null,
    })),
  ].sort((a, b) => a.date.localeCompare(b.date));
  let running = data.statement.opening_cents;
  const rows = entries.map((e) => {
    running += (e.payment?.amount_cents ?? 0) - e.charge;
    return { ...e, balance: running };
  });
  const charged = data.statement.lessons.reduce((s, l) => s + l.fee_cents, 0);
  const paid = data.payments.reduce((s, p) => s + p.amount_cents, 0);

  return (
    <>
      <p className="apd-muted">
        {family.billing === "prepaid" ? "Prepaid" : "Billed per lesson"}
        {data.contact?.email && <> · <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a></>}
        {data.contact?.phone && ` · ${data.contact.phone}`}
      </p>
      <div className="apd-filters">
        <Field label="From"><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
        <Field label="To"><input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
      </div>
      <div className="apd-stats">
        <Stat label="Balance before" value={money(data.statement.opening_cents)} />
        <Stat label="Charged" value={money(charged)} detail={count(data.statement.lessons.length, "lesson")} />
        <Stat label="Paid" value={money(paid)} detail={count(data.payments.length, "payment")} />
        <Stat label={running < 0 ? "Owing at end" : "Credit at end"} value={money(Math.abs(running))} />
      </div>
      {rows.length === 0 ? <p className="apd-muted">Nothing in these dates.</p> : (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Date</th><th>Entry</th><th className="num">Charge</th><th className="num">Payment</th><th className="num">Balance</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key}>
                  <td>{onDate(r.date)}</td>
                  <td>{r.what}{r.detail && <small className="apd-sub">{r.detail}</small>}</td>
                  <td className="num">{r.payment ? "" : money(r.charge)}</td>
                  <td className="num">{r.payment ? money(r.payment.amount_cents) : ""}</td>
                  <td className="num"><Balanced cents={r.balance} /></td>
                  <td>{r.payment && <DeletePayment payment={r.payment} onDone={changed} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h3>Record a payment</h3>
      <PaymentForm families={families} familyId={family.id} onSaved={changed} />
      <p className="apd-muted">To print an invoice, open Reports and choose Family invoice.</p>
    </>
  );
}

function Families({ balances, students, onChange }: { balances: Balance[]; students: Student[]; onChange: () => void }) {
  const names = (familyId: string) => students.filter((s) => s.family_id === familyId).map((s) => s.name).join(", ");
  const [search, setSearch] = useState("");
  const [show, setShow] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const open = balances.find((b) => b.id === openId);
  const shown = balances.filter(
    (b) => `${b.parent_name} ${names(b.id)}`.toLowerCase().includes(search.trim().toLowerCase())
      && (show === "all" || (show === "owing" ? b.balance_cents < 0 : show === "credit" ? b.balance_cents > 0 : b.billing === "prepaid")),
  );
  return (
    <>
      <div className="apd-filters">
        <Field label="Search"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Parent or student name" /></Field>
        <Field label="Show">
          <select value={show} onChange={(e) => setShow(e.target.value)}>
            <option value="all">All families</option><option value="owing">Owing money</option>
            <option value="credit">With credit</option><option value="prepaid">Prepaid</option>
          </select>
        </Field>
      </div>
      {shown.length === 0 ? <p className="apd-muted">No families match.</p> : (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Family</th><th>Billing</th><th className="num">Paid</th><th className="num">Charged</th><th className="num">Balance</th></tr></thead>
            <tbody>
              {shown.map((b) => (
                <tr key={b.id}>
                  <td>
                    <button className="apd-textbutton" onClick={() => setOpenId(b.id)}>{b.parent_name}</button>
                    <small className="apd-sub">{names(b.id) || "No students"}</small>
                  </td>
                  <td>{b.billing === "prepaid" ? "Prepaid" : "Per lesson"}</td>
                  <td className="num">{money(b.paid_cents)}</td>
                  <td className="num">{money(b.charged_cents)}</td>
                  <td className="num">
                    <Balanced cents={b.balance_cents} />
                    {b.billing === "prepaid" && b.avg_rate_cents ? <small className="apd-sub">about {Math.max(0, b.balance_cents / b.avg_rate_cents).toFixed(1)} h left</small> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open && (
        <Window key={open.id} title={`${open.parent_name}: account`} onClose={() => setOpenId(null)}>
          <p>Students: {names(open.id) || "none"}</p>
          <Account family={open} families={balances} onChange={onChange} />
        </Window>
      )}
    </>
  );
}

function Payments({ balances, payments, onChange }: { balances: Balance[]; payments: Payment[]; onChange: () => void }) {
  const [familyId, setFamilyId] = useState("");
  const [method, setMethod] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [adding, setAdding] = useState(false);
  const name = (id: string) => balances.find((b) => b.id === id)?.parent_name ?? "";
  const shown = payments.filter(
    (p) => (!familyId || p.family_id === familyId) && (!method || p.method === method) && (!from || p.paid_on >= from) && (!to || p.paid_on <= to),
  );
  const total = shown.reduce((s, p) => s + p.amount_cents, 0);
  return (
    <>
      {balances.length > 0 && <button className="apd-button" onClick={() => setAdding(true)}>Record a payment</button>}
      {adding && (
        <Window title="Record a payment" onClose={() => setAdding(false)}>
          <PaymentForm families={balances} onSaved={() => { setAdding(false); onChange(); }} />
        </Window>
      )}
      <div className="apd-filters">
        <Field label="Family">
          <select value={familyId} onChange={(e) => setFamilyId(e.target.value)}>
            <option value="">Everyone</option>
            {balances.map((b) => <option key={b.id} value={b.id}>{b.parent_name}</option>)}
          </select>
        </Field>
        <Field label="Method">
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="">Any method</option>
            {Object.entries(METHODS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
        <Field label="From"><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
        <Field label="To"><input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
      </div>
      <div className="apd-stats">
        <Stat label="Total shown" value={money(total)} detail={count(shown.length, "payment")} />
        {Object.entries(METHODS).map(([value, label]) => (
          <Stat key={value} label={label} value={money(shown.filter((p) => p.method === value).reduce((s, p) => s + p.amount_cents, 0))} />
        ))}
      </div>
      {payments.length === PAYMENT_LIMIT && <p className="apd-muted">Showing the latest {PAYMENT_LIMIT} payments only.</p>}
      {shown.length === 0 ? <p className="apd-muted">No payments match.</p> : (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Date</th><th>Family</th><th>Method</th><th>Note</th><th className="num">Amount</th><th></th></tr></thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id}>
                  <td>{onDate(p.paid_on)}</td><td>{name(p.family_id)}</td><td>{METHODS[p.method] ?? p.method}</td>
                  <td>{p.note}</td><td className="num">{money(p.amount_cents)}</td>
                  <td><DeletePayment payment={p} onDone={onChange} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/** The lessons a payout would cover, checked before it is recorded. */
function NewPayout({ unpaid, onSaved }: { unpaid: Unpaid; onSaved: () => void }) {
  const { db } = useSession();
  const [from, setFrom] = useState(() => (unpaid.earliest < monthStart() ? unpaid.earliest : monthStart()));
  const [to, setTo] = useState(today);
  // shown in the window itself, because the usual message is hidden behind it
  const [refused, setRefused] = useState("");
  const { data, error, reload } = useData(async () => ({
    range: `${from}|${to}`,
    ...(await db.rpc<PayData>("pay_statement", { p_tutor: unpaid.tutor_id, p_from: from, p_to: to })),
  }), [unpaid.tutor_id, from, to]);
  const current = data?.range === `${from}|${to}` ? data : null;
  const lessons = current?.lessons.filter((l) => !l.paid_on) ?? [];
  const total = lessons.reduce((s, l) => s + l.pay_cents, 0);
  return (
    <>
      <div className="apd-filters">
        <Field label="From"><input type="date" value={from} onChange={(e) => e.target.value && setFrom(e.target.value)} /></Field>
        <Field label="To"><input type="date" value={to} onChange={(e) => e.target.value && setTo(e.target.value)} /></Field>
      </div>
      {!current ? <Loading error={error} /> : lessons.length === 0 ? <p className="apd-muted">Nothing unpaid in these dates.</p> : (
        <>
          <div className="apd-scroll">
            <table>
              <thead><tr><th>Lesson</th><th>Student</th><th className="num">Minutes</th><th className="num">Pay</th></tr></thead>
              <tbody>
                {lessons.map((l) => (
                  <tr key={l.starts_at + l.student}>
                    <td>{onDate(l.starts_at)} · {l.course_code}</td><td>{l.student}</td>
                    <td className="num">{l.duration_min}</td><td className="num">{money(l.pay_cents)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><td colSpan={3}>Total for {count(lessons.length, "lesson")}</td><td className="num">{money(total)}</td></tr></tfoot>
            </table>
          </div>
          {refused && <p role="alert" className="apd-error">{refused}</p>}
          <Form
            submit={`Mark ${money(total)} as paid`}
            onSubmit={async (v) => {
              setRefused("");
              const ok = await act(() => db.rpc("create_payout", { p_tutor: unpaid.tutor_id, p_from: from, p_to: to, p_note: v.note || null, p_expected_cents: total })
                .catch((e: Error) => {
                  setRefused(e.message);
                  throw e;
                }), "Payout recorded");
              if (ok) onSaved();
              else reload(); // show what is unpaid now
              return ok;
            }}
          >
            <Field label="Note (for example the e-Transfer reference)" wide><input name="note" /></Field>
          </Form>
        </>
      )}
      <p className="apd-muted">This records that you paid. Send the money yourself.</p>
    </>
  );
}

function TutorPay({ unpaid, payouts, profiles, onChange }: { unpaid: Unpaid[]; payouts: Payout[]; profiles: Profile[]; onChange: () => void }) {
  const { db } = useSession();
  const [openId, setOpenId] = useState<string | null>(null);
  const tutor = (id: string) => profiles.find((p) => p.id === id)?.full_name ?? "";
  const open = unpaid.find((u) => u.tutor_id === openId);
  return (
    <>
      <h2>Owed now</h2>
      {unpaid.length === 0 && <p className="apd-muted">Nothing is owed to tutors.</p>}
      {unpaid.length > 0 && (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Tutor</th><th>Oldest unpaid</th><th className="num">Lessons</th><th className="num">Owed</th><th></th></tr></thead>
            <tbody>
              {unpaid.map((u) => (
                <tr key={u.tutor_id}>
                  <td>{tutor(u.tutor_id)}</td><td>{onDate(u.earliest)}</td>
                  <td className="num">{u.lessons}</td><td className="num">{money(u.owed_cents)}</td>
                  <td><button className="apd-textbutton" onClick={() => setOpenId(u.tutor_id)}>Review and pay</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2>Payout history</h2>
      {payouts.length === 0 ? <p className="apd-muted">No payouts recorded yet.</p> : (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Paid on</th><th>Tutor</th><th>Lessons from</th><th>Note</th><th className="num">Total</th><th></th></tr></thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id}>
                  <td>{onDate(p.paid_on)}</td><td>{tutor(p.tutor_id)}</td>
                  <td>{onDate(p.period_start)} to {onDate(p.period_end)}</td><td>{p.note}</td>
                  <td className="num">{money(p.total_cents)}</td>
                  <td><button className="apd-textbutton apd-danger" onClick={async () => {
                    if (confirm("Void this payout? Its lessons become unpaid again.") && (await act(() => db.rpc("void_payout", { p_payout: p.id }), "Voided"))) onChange();
                  }}>Void</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open && (
        <Window key={open.tutor_id} title={`Pay ${tutor(open.tutor_id)}`} onClose={() => setOpenId(null)}>
          <NewPayout unpaid={open} onSaved={() => { setOpenId(null); onChange(); }} />
        </Window>
      )}
    </>
  );
}

function Overview({ balances, unpaid, months }: { balances: Balance[]; unpaid: Unpaid[]; months: Month[] }) {
  const owing = balances.filter((b) => b.balance_cents < 0);
  const owed = owing.reduce((s, b) => s - b.balance_cents, 0);
  const credit = balances.reduce((s, b) => s + Math.max(0, b.balance_cents), 0);
  const tutorOwed = unpaid.reduce((s, u) => s + u.owed_cents, 0);
  const now = new Date();
  const month = months[now.getMonth()];
  const active = months.filter((m) => m.charged_cents || m.received_cents);
  const most = Math.max(1, ...active.map((m) => Math.max(m.charged_cents, m.received_cents)));
  const label = (m: number) => new Date(now.getFullYear(), m - 1).toLocaleString("en-CA", { month: "long" });
  return (
    <>
      <div className="apd-stats">
        <Stat label="Families owe you" value={money(owed)} detail={`${owing.length} of ${balances.length} families`} />
        <Stat label="Prepaid and credit held" value={money(credit)} />
        <Stat label="You owe tutors" value={money(tutorOwed)} />
        <Stat label="Received this month" value={money(month.received_cents)} />
        <Stat label="Charged this month" value={money(month.charged_cents)} detail={count(month.lessons, "lesson")} />
        <Stat label="Margin this month" value={money(month.charged_cents - month.tutor_cents)} detail="Charged minus tutor pay" />
      </div>
      <h2>{now.getFullYear()} by month</h2>
      {active.length === 0 ? <p className="apd-muted">Nothing billed or received this year yet.</p> : (
        <div className="apd-scroll">
          <table>
            <thead><tr><th>Month</th><th className="apd-barcol">Charged and received</th><th className="num">Charged</th><th className="num">Received</th><th className="num">Tutor pay</th><th className="num">Margin</th></tr></thead>
            <tbody>
              {active.map((m) => (
                <tr key={m.month}>
                  <td>{label(m.month)}</td>
                  <td className="apd-barcol" aria-hidden="true">
                    <span className="apd-bar" style={{ width: `${(Math.max(0, m.charged_cents) / most) * 100}%` }} />
                    <span className="apd-bar apd-bar-in" style={{ width: `${(Math.max(0, m.received_cents) / most) * 100}%` }} />
                  </td>
                  <td className="num">{money(m.charged_cents)}</td><td className="num">{money(m.received_cents)}</td>
                  <td className="num">{money(m.tutor_cents)}</td><td className="num">{money(m.charged_cents - m.tutor_cents)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {owing.length > 0 && (
        <>
          <h2>Who owes</h2>
          <div className="apd-scroll">
            <table>
              <tbody>
                {owing.map((b) => <tr key={b.id}><td>{b.parent_name}</td><td className="num"><Balanced cents={b.balance_cents} /></td></tr>)}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

export function Money() {
  const { db } = useSession();
  const [tab, setTab] = useState<Tab>("overview");
  const { data, error, reload } = useData(async () => {
    const [balances, payments, payouts, unpaid, profiles, months, students] = await Promise.all([
      db.rpc<Balance[]>("family_balances"),
      db.list<Payment>("payments", { order: ["paid_on", "desc"], limit: PAYMENT_LIMIT }),
      db.list<Payout>("payouts", { order: ["paid_on", "desc"], limit: 200 }),
      db.rpc<Unpaid[]>("unpaid_by_tutor"),
      db.list<Profile>("profiles"),
      db.rpc<Month[]>("business_summary", { p_year: new Date().getFullYear() }),
      db.list<Student>("students", { order: ["name", "asc"] }),
    ]);
    return { balances, payments, payouts, unpaid, profiles, months, students };
  });
  if (!data) return <Loading error={error} />;

  return (
    <>
      <h1>Money</h1>
      <div className="apd-chips">
        {TABS.map(([value, label]) => (
          <button key={value} aria-pressed={tab === value} onClick={() => setTab(value)}>{label}</button>
        ))}
      </div>
      {tab === "overview" && <Overview balances={data.balances} unpaid={data.unpaid} months={data.months} />}
      {tab === "families" && <Families balances={data.balances} students={data.students} onChange={reload} />}
      {tab === "payments" && <Payments balances={data.balances} payments={data.payments} onChange={reload} />}
      {tab === "pay" && <TutorPay unpaid={data.unpaid} payouts={data.payouts} profiles={data.profiles} onChange={reload} />}
    </>
  );
}
