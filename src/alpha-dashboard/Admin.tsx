// The admin-only screens: inquiries and tutors.
import { courseGroups } from "@/data/alpha-prep";
import {
  act, Field, Form, Loading, onDate, useData, useSession, type Profile,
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
