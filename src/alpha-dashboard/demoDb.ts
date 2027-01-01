// Development only. Runs the real database script in an in-browser Postgres, so the demo obeys
// the same rules as the live site. Everything here is made up and is lost on reload.
import { PGlite } from "@electric-sql/pglite";
import schema from "../../supabase/alpha-prep/001_schema.sql?raw";
import calendar from "../../supabase/alpha-prep/002_calendar.sql?raw";
import goalsAndPayout from "../../supabase/alpha-prep/003_goals_and_payout_check.sql?raw";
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
  await pg.exec(goalsAndPayout);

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

  await extraSampleData(db, run);
  await sibling(db);
}

// A second child on one family account.
async function sibling(db: Db) {
  const [family] = await db.list<{ id: string }>("families", { eq: { parent_name: "Morgan Sample" } });
  await db.insert("students", { family_id: family.id, name: "Bailey Sample", grade: "10" });
  const [student] = await db.list<{ id: string }>("students", { eq: { name: "Bailey Sample" } });
  const enrolment = await db.rpc<string>("add_enrolment", {
    p_student: student.id, p_tutor: BEN, p_course: "SNC2D", p_rate_cents: 3200, p_share_pct: 55,
  });
  for (const days of [-12, -5]) {
    const at = new Date(Date.now() + days * 86_400_000);
    at.setHours(18, 0, 0, 0);
    await db.insert("lessons", {
      enrolment_id: enrolment, student_id: student.id, tutor_id: BEN, course_code: "SNC2D",
      starts_at: at.toISOString(), status: "completed",
    });
  }
}

// More made-up records, so every screen and status has something to try.
async function extraSampleData(db: Db, run: <T>(who: string | null | "owner", sql: string, params?: unknown[]) => Promise<T[]>) {
  const ago = (days: number, hour = 16) => {
    const at = new Date(Date.now() + days * 86_400_000);
    at.setHours(hour, 0, 0, 0);
    return at.toISOString();
  };

  for (const [parent, student, grade, course, message] of [
    ["Taylor Testcase", "Jamie", "9", "MTH1W", "Wants help getting ready for the first algebra test."],
    ["Robin Mockup", "Quinn", "12", "SCH4U", "Looking for weekly chemistry lessons."],
    ["Drew Fixture", "Avery", "10", "SNC2D", "Asking about rates for two siblings."],
  ])
    await run(null, `insert into inquiries (parent_name, email, student_name, grade, courses, message, consent)
      values ($1, 'test@example.com', $2, $3, array[$4], $5, true)`, [parent, student, grade, course, message]);
  await db.update("inquiries", { parent_name: "Robin Mockup" }, { status: "contacted" });
  await db.update("inquiries", { parent_name: "Drew Fixture" }, { status: "closed" });

  const families = [
    { parent: "Jordan Demo", billing: "per_lesson", student: "Charlie Demo", grade: "9", course: "MTH1W", tutor: ANNA, rate: 3000, paid: 3000 },
    { parent: "Skyler Trial", billing: "prepaid", student: "Frankie Trial", grade: "12", course: "MCV4U", tutor: ANNA, rate: 3600, paid: 7200 },
    { parent: "Parker Pretend", billing: "per_lesson", student: "Rowan Pretend", grade: "11", course: "SBI3U", tutor: BEN, rate: 3400, paid: 0 },
  ];
  for (const f of families) {
    await db.insert("families", { parent_name: f.parent, billing: f.billing, email: "family@example.com" });
    const [family] = await db.list<{ id: string }>("families", { eq: { parent_name: f.parent } });
    await db.insert("students", { family_id: family.id, name: f.student, grade: f.grade, goals: "Raise the next test mark." });
    const [student] = await db.list<{ id: string }>("students", { eq: { family_id: family.id } });
    const enrolment = await db.rpc<string>("add_enrolment", {
      p_student: student.id, p_tutor: f.tutor, p_course: f.course, p_rate_cents: f.rate, p_share_pct: f.tutor === ANNA ? 60 : 55,
    });
    for (const [days, status, billable, duration] of [
      [-45, "completed", false, 60],
      [-30, "completed", false, 120],
      [-21, "cancelled", false, 60],
      [-10, "no_show", true, 60],
      [-3, "scheduled", false, 60], // past but not yet marked, to practise completing it
      [1, "scheduled", false, 120],
      [8, "scheduled", false, 60],
    ] as const)
      await db.insert("lessons", {
        enrolment_id: enrolment, student_id: student.id, tutor_id: f.tutor, course_code: f.course,
        starts_at: ago(days), duration_min: duration, status, billable,
      });
    if (f.paid) {
      await db.insert("payments", { family_id: family.id, amount_cents: f.paid, method: "e-transfer", paid_on: ago(-35).slice(0, 10), note: "Autumn lessons" });
      await db.insert("payments", { family_id: family.id, amount_cents: 2000, method: "cash", paid_on: ago(-8).slice(0, 10) });
    }
    if (f.billing === "prepaid") await db.insert("payments", { family_id: family.id, amount_cents: -1000, method: "cheque", paid_on: ago(-2).slice(0, 10), note: "Refund for a cancelled week" });
  }

  // One tutor already paid for older work, so pay statements show both paid and unpaid lessons.
  await db.rpc("create_payout", { p_tutor: BEN, p_from: ago(-60).slice(0, 10), p_to: ago(-20).slice(0, 10), p_note: "Demo payout" });
}
