import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import mark from "@/assets/alpha-prep/mark.svg";
import { dbAvailable, getDb, type Db } from "./db";
import { act, Field, Form, Session, type Profile } from "./shared";
import Lessons from "./Lessons";
import Students, { Files } from "./Students";
import { Inquiries, Tutors } from "./Admin";
import { Money } from "./Money";
import Reports from "./Reports";
import "./dashboard.css";

const BASE = "/alpha-prep/dashboard";

/** Keeps the dashboard out of search results and out of Google Analytics. */
function usePrivatePage() {
  useEffect(() => {
    document.title = "Alpha Prep dashboard";
    const robots = document.head.appendChild(Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" }));
    const w = window as unknown as Record<string, unknown>;
    w["ga-disable-G-XEBVL6SMNV"] = true;
    return () => {
      robots.remove();
      w["ga-disable-G-XEBVL6SMNV"] = false;
    };
  }, []);
}

function SignIn({ db }: { db: Db }) {
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    await act(() => db.signIn(String(data.get("email")), String(data.get("password"))), "Signed in");
  };
  return (
    <div className="apd-center">
      <h1>Tutor sign in</h1>
      {db.demoUsers ? (
        <p className="apd-links">
          {db.demoUsers.map((u) => <button key={u.id} className="apd-button" onClick={() => db.signIn(u.id, "")}>{u.label}</button>)}
        </p>
      ) : (
        <form className="apd-form" onSubmit={submit}>
          <Field label="Email" wide><input type="email" name="email" autoComplete="username" required /></Field>
          <Field label="Password" wide><input type="password" name="password" autoComplete="current-password" required /></Field>
          <button className="apd-button">Sign in</button>
        </form>
      )}
      <p><Link to="/alpha-prep">Back to Alpha Prep</Link></p>
    </div>
  );
}

export default function Dashboard() {
  usePrivatePage();
  const [db, setDb] = useState<Db | null>(null);
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [me, setMe] = useState<Profile | null | undefined>(undefined);
  const [error, setError] = useState("");

  useEffect(() => {
    if (dbAvailable) getDb().then(setDb, (e: Error) => setError(e.message));
  }, []);
  useEffect(() => db?.watchUser(setUserId), [db]);

  const loadMe = useCallback(() => {
    if (!db || !userId) return;
    db.list<Profile>("profiles", { eq: { id: userId } }).then(
      (rows) => setMe(rows[0] ?? null),
      (e: Error) => setError(e.message),
    );
  }, [db, userId]);
  useEffect(() => {
    setMe(undefined);
    loadMe();
  }, [loadMe]);

  const shell = (children: React.ReactNode) => <div className="apd">{children}</div>;
  if (!dbAvailable)
    return shell(<div className="apd-center"><h1>Not set up yet</h1><p>The tutor dashboard is not connected to its database.</p><Link to="/alpha-prep">Back to Alpha Prep</Link></div>);
  if (error) return shell(<div className="apd-center"><p role="alert" className="apd-error">{error}</p></div>);
  if (!db || userId === undefined) return shell(<p className="apd-center">Loading…</p>);
  if (!userId) return shell(<SignIn db={db} />);
  if (me === undefined || (me && me.id !== userId)) return shell(<p className="apd-center">Loading…</p>);
  if (!me?.active)
    return shell(
      <div className="apd-center">
        <h1>Waiting for access</h1>
        <p>This account isn't switched on. Ask an Alpha Prep admin.</p>
        <button className="apd-button" onClick={() => db.signOut()}>Sign out</button>
      </div>,
    );

  const admin = me.role === "admin";
  const links = [
    ["", "Lessons"],
    ["students", "Students"],
    ["files", "Files"],
    ...(admin ? [["inquiries", "Inquiries"], ["money", "Money"], ["tutors", "Tutors"]] : []),
    ["reports", admin ? "Reports" : "Reports and pay"],
    ["account", "Account"],
  ];

  return shell(
    <Session.Provider value={{ db, me }}>
      <ScrollToTop />
      {db.demoUsers && (
        <p className="apd-demo apd-noprint">
          Demo with made-up data, lost on reload. Viewing as{" "}
          <select aria-label="Demo account" value={userId} onChange={(e) => db.signIn(e.target.value, "")}>
            {db.demoUsers.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
          </select>
        </p>
      )}
      <header className="apd-header apd-noprint">
        <Link to="/alpha-prep" className="apd-brand"><img src={mark} alt="" width={32} height={32} />Alpha Prep</Link>
        <nav aria-label="Dashboard">
          {links.map(([path, label]) => <NavLink key={path} to={path ? `${BASE}/${path}` : BASE} end>{label}</NavLink>)}
        </nav>
      </header>
      {/* keyed by user, so nothing loaded for one account is ever shown to the next */}
      <main key={userId}>
        <Routes>
          <Route index element={<Lessons />} />
          <Route path="students" element={<Students />} />
          <Route path="files" element={<Files />} />
          {admin && (
            <>
              <Route path="inquiries" element={<Inquiries />} />
              <Route path="money" element={<Money />} />
              <Route path="tutors" element={<Tutors />} />
            </>
          )}
          <Route path="reports" element={<Reports />} />
          <Route
            path="account"
            element={
              <>
                <h1>Account</h1>
                <p>{me.full_name} · {me.email}</p>
                <Form
                  submit="Change password"
                  onSubmit={async (v) => act(() => db.setPassword(v.password), db.demoUsers ? "Demo only: nothing changed" : "Password changed")}
                >
                  <Field label="New password (at least 10 characters)"><input type="password" name="password" minLength={10} autoComplete="new-password" required /></Field>
                </Form>
                <button className="apd-textbutton" onClick={() => act(() => db.signOut(), "Signed out")}>Sign out</button>
              </>
            }
          />
          <Route path="*" element={<Navigate to={BASE} replace />} />
        </Routes>
      </main>
    </Session.Provider>,
  );
}
