import { createContext, useCallback, useContext, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import type { Db } from "./db";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "tutor";
  active: boolean;
  default_share_pct: number;
}
export interface Student {
  id: string;
  family_id: string;
  name: string;
  grade: string | null;
  school: string | null;
  goals: string | null;
  email: string | null;
  active: boolean;
}
/** Where a lesson's Google invite stands. */
export interface Invite {
  lesson_id: string;
  action: "upsert" | "cancel";
  version: number;
  synced_version: number;
  meet_link: string | null;
  error: string | null;
}
export interface Enrolment {
  id: string;
  student_id: string;
  tutor_id: string;
  course_code: string;
  meet_link: string | null;
  materials_link: string | null;
  active: boolean;
}
export interface Lesson {
  id: string;
  enrolment_id: string;
  student_id: string;
  tutor_id: string;
  course_code: string;
  starts_at: string;
  duration_min: number;
  status: "scheduled" | "completed" | "cancelled" | "no_show";
  billable: boolean;
  plan: string | null;
  notes: string | null;
  next_steps: string | null;
}
export interface Family {
  id: string;
  parent_name: string;
  email: string | null;
  phone: string | null;
  billing: "per_lesson" | "prepaid";
  notes: string | null;
}

export const STATUS_LABELS: Record<Lesson["status"], string> = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No-show",
};

export const Session = createContext<{ db: Db; me: Profile } | null>(null);
export const useSession = () => useContext(Session)!;

/** Loads data and hands back a reload for after a change. */
export function useData<T>(load: (db: Db) => Promise<T>, deps: unknown[] = []) {
  const { db } = useSession();
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let live = true;
    load(db).then(
      (d) => live && (setData(d), setError(null)),
      (e: Error) => {
        if (!live) return;
        setError(e.message);
        // a screen that already has data keeps showing it, so say that it is out of date
        toast.error(`Could not load: ${e.message}`);
      },
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, version, ...deps]);
  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { data, error, reload };
}

export const Loading = ({ error }: { error: string | null }) =>
  error ? (
    <p role="alert" className="apd-error">
      {error}
    </p>
  ) : (
    <p className="apd-muted">Loading…</p>
  );

/** Runs a change, says how it went, and reports whether it worked. */
export async function act(work: () => Promise<unknown>, done = "Saved") {
  try {
    await work();
    toast.success(done);
    return true;
  } catch (e) {
    toast.error((e as Error).message);
    return false;
  }
}

/** A form that hands its values to `onSubmit` and can't be sent twice at once. */
export function Form({
  onSubmit,
  submit,
  children,
  reset = true,
}: {
  onSubmit: (values: Record<string, string>) => Promise<boolean>;
  submit: string;
  children: ReactNode;
  reset?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const handle = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v)]));
    setBusy(true);
    const ok = await onSubmit(values);
    setBusy(false);
    if (ok && reset) form.reset();
  };
  return (
    <form className="apd-form" onSubmit={handle}>
      {children}
      <button className="apd-button" disabled={busy}>
        {submit}
      </button>
    </form>
  );
}

export const Field = ({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) => (
  <label className={wide ? "apd-field apd-wide" : "apd-field"}>
    <span>{label}</span>
    {children}
  </label>
);

export const money = (cents: number) =>
  (cents / 100).toLocaleString("en-CA", { style: "currency", currency: "CAD" });
export const toCents = (dollars: string) => Math.round(Number(dollars) * 100);

/** yyyy-mm-dd in the visitor's own time zone */
export const day = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const monthStart = () => day(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
export const today = () => day(new Date());

export const when = (iso: string) =>
  new Date(iso).toLocaleString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
export const onDate = (iso: string) =>
  // a bare date would otherwise be read as midnight UTC, the day before in Toronto
  new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const forInput = (iso: string) => {
  const d = new Date(iso);
  return `${day(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
