// Development only. Runs the real database script in an in-browser Postgres, so the demo obeys
// the same rules as the live site. Everything here is made up and is lost on reload.
import { PGlite } from "@electric-sql/pglite";
import schema from "../../supabase/alpha-prep/001_schema.sql?raw";
import calendar from "../../supabase/alpha-prep/002_calendar.sql?raw";
import type { Db, Query, Row } from "./db";

const uid = (n: number) => `00000000-0000-0000-0000-${String(n).padStart(12, "0")}`;
const ADMIN = uid(1);
const ANNA = uid(2);
const BEN = uid(3);

const ident = (name: string) => {
  if (!/^[a-z_]+$/.test(name)) throw new Error(`Bad name: ${name}`);
  return `"${name}"`;
};

export async function createDemoDb(): Promise<Db> {
  const pg = new PGlite();
  await pg.exec(`
    create role anon nologin; create role authenticated nologin;
    create schema auth;
    create table auth.users (id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  await pg.exec(schema);
  await pg.exec(calendar);

  let user: string | null = ADMIN;
  const listeners = new Set<(id: string | null) => void>();

  // the signed-in role is a setting on the one connection, so queries must take turns
  let queue: Promise<unknown> = Promise.resolve();
  const run = <T>(who: string | null | "owner", sql: string, params: unknown[] = []) => {
    const next = queue.then(async () => {
      await pg.exec("reset role");
      await pg.query("select set_config('app.uid', $1, false)", [who && who !== "owner" ? who : ""]);
      if (who !== "owner") await pg.exec(`set role ${who ? "authenticated" : "anon"}`);
      return (await pg.query(sql, params)).rows as T[];
    });
    queue = next.catch(() => {});
    return next;
  };

  const where = (match: Row, params: unknown[]) =>
    Object.entries(match).map(([column, value]) => `${ident(column)} = $${params.push(value)}`);

  const db: Db = {
    async list<T>(table: string, q: Query = {}) {
      const params: unknown[] = [];
      const conditions = where(q.eq ?? {}, params);
      if (q.gte) conditions.push(`${ident(q.gte[0])} >= $${params.push(q.gte[1])}`);
      if (q.lt) conditions.push(`${ident(q.lt[0])} < $${params.push(q.lt[1])}`);
      let sql = `select * from ${ident(table)}`;
      if (conditions.length) sql += ` where ${conditions.join(" and ")}`;
      if (q.order) sql += ` order by ${ident(q.order[0])} ${q.order[1] === "asc" ? "asc" : "desc"}`;
      if (q.limit) sql += ` limit ${Number(q.limit)}`;
      // as JSON, so dates and numbers look exactly as Supabase sends them
      const rows = await run<{ r: T[] }>(user, `select coalesce(jsonb_agg(t), '[]') as r from (${sql}) t`, params);
      return rows[0].r;
    },
    async insert(table, row) {
      const columns = Object.keys(row);
      await run(
        user,
        `insert into ${ident(table)} (${columns.map(ident)}) values (${columns.map((_, i) => `$${i + 1}`)})`,
        Object.values(row),
      );
    },
    async update(table, match, patch) {
      const params: unknown[] = [];
      const set = Object.entries(patch).map(([column, value]) => `${ident(column)} = $${params.push(value)}`);
      const rows = await run(user, `update ${ident(table)} set ${set} where ${where(match, params).join(" and ")} returning 1`, params);
      if (!rows.length) throw new Error("Nothing was changed. You may not have permission.");
    },
    async remove(table, match) {
      const params: unknown[] = [];
      const rows = await run(user, `delete from ${ident(table)} where ${where(match, params).join(" and ")} returning 1`, params);
      if (!rows.length) throw new Error("Nothing was deleted. You may not have permission.");
    },
    async rpc<T>(fn: string, args: Row = {}) {
      const names = Object.keys(args);
      const call = `${ident(fn)}(${names.map((n, i) => `${ident(n)} => $${i + 1}`)})`;
      return (await run<{ r: T }>(user, `select ${call} as r`, Object.values(args)))[0].r;
    },
    watchUser(onChange) {
      listeners.add(onChange);
      onChange(user);
      return () => listeners.delete(onChange);
    },
    // in the demo, "signing in" just picks one of the made-up accounts by id
    async signIn(id) {
      user = id;
      listeners.forEach((l) => l(user));
    },
    async signOut() {
      user = null;
      listeners.forEach((l) => l(user));
    },
    async setPassword() {},
    demoUsers: [
      { id: ADMIN, label: "Admin" },
      { id: ANNA, label: "Tutor: Anna" },
      { id: BEN, label: "Tutor: Ben" },
    ],
  };

  await seed(db, run);
  return db;
}

async function seed(db: Db, run: <T>(who: string | null | "owner", sql: string, params?: unknown[]) => Promise<T[]>) {
  for (const [id, email] of [[ADMIN, "admin@example.com"], [ANNA, "anna@example.com"], [BEN, "ben@example.com"]])
    await run("owner", "insert into auth.users values ($1, $2)", [id, email]);
  await run("owner", `update profiles set active = true, full_name = 'Demo Admin', role = 'admin' where id = '${ADMIN}'`);
  await run("owner", `update profiles set active = true, full_name = 'Anna (demo)' where id = '${ANNA}'`);
  await run("owner", `update profiles set active = true, full_name = 'Ben (demo)', default_share_pct = 55 where id = '${BEN}'`);

  await run(null, `insert into inquiries (parent_name, email, student_name, grade, courses, message, consent)
    values ('Jordan Example', 'jordan@example.com', 'Riley', '11', '{SPH3U}', 'Struggling with kinematics.', true)`);

  const families = [
    ["Morgan Sample", "per_lesson", "Alex Sample", "12", "MHF4U", ANNA, 5000, 60],
    ["Casey Placeholder", "prepaid", "Sam Placeholder", "11", "SCH3U", BEN, 4500, 55],
  ] as const;
  for (const [parent, billing, name, grade, course, tutor, rate, share] of families) {
    await db.insert("families", { parent_name: parent, billing, email: "family@example.com" });
    const [family] = await db.list<{ id: string }>("families", { eq: { parent_name: parent } });
    await db.insert("students", { family_id: family.id, name, grade });
    const [student] = await db.list<{ id: string }>("students", { eq: { family_id: family.id } });
    const enrolment = await db.rpc<string>("add_enrolment", {
      p_student: student.id, p_tutor: tutor, p_course: course, p_rate_cents: rate, p_share_pct: share,
      // a made-up address, so the Files page has something to show
      p_materials: "https://drive.google.com/drive/folders/demo",
    });
    for (const days of [-14, -7, -1, 3, 10]) {
      const at = new Date(Date.now() + days * 86_400_000);
      at.setHours(17, 0, 0, 0);
      await db.insert("lessons", {
        enrolment_id: enrolment, student_id: student.id, tutor_id: tutor, course_code: course,
        starts_at: at.toISOString(), status: days < -1 ? "completed" : "scheduled",
        notes: days < -1 ? "Worked through practice problems." : null,
        next_steps: days === -7 ? "Practise transformations." : null,
      });
    }
    if (billing === "prepaid") await db.insert("payments", { family_id: family.id, amount_cents: 18000 });
  }
}
