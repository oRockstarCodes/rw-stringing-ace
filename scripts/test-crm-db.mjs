// Runs supabase/migrations in a throwaway in-memory Postgres and checks that an account nobody
// has switched on can see and change nothing. No account needed:  node scripts/test-crm-db.mjs
import fs from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
// The parts of Supabase the migrations rely on.
await db.exec(`
  create role anon nologin; create role authenticated nologin;
  create schema auth;
  create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated;
`);

const dir = new URL("../supabase/migrations/", import.meta.url);
const files = (await fs.readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
const run = async (file) =>
  db.exec((await fs.readFile(new URL(file, dir), "utf8")).replace('create extension if not exists "pgcrypto";', ""));

const id = (n) => `00000000-0000-0000-0000-${String(n).padStart(12, "0")}`;
const [ADMIN, VIEWER, STRANGER] = [id(1), id(2), id(3)];

// An admin and a viewer who signed up before the lock, as on an existing project.
for (const file of files.filter((f) => f < "004")) await run(file);
await db.exec(`insert into auth.users (id, email) values ('${ADMIN}', 'a@x.ca'), ('${VIEWER}', 'v@x.ca')`);
await db.exec(`update profiles set role = 'admin' where id = '${ADMIN}'`);
for (const file of files.filter((f) => f >= "004")) await run(file);
await db.exec(`insert into auth.users (id, email) values ('${STRANGER}', 's@x.ca')`);
await db.exec("insert into customers (name) values ('Customer')");

async function as(who, sql) {
  await db.query("select set_config('app.uid', $1, false)", [who]);
  await db.exec("set role authenticated");
  try {
    return (await db.query(sql)).rows;
  } catch (e) {
    // only a permission or rule error counts as "refused"
    if (!/row-level security|permission denied|only admins/i.test(e.message)) throw e;
    return [];
  } finally {
    await db.exec("reset role");
  }
}

let passed = 0;
const failures = [];
const check = (name, ok) => (ok ? passed++ : failures.push(name));
const sees = async (who) => (await as(who, "select * from customers")).length;

check("an existing admin keeps access", (await sees(ADMIN)) === 1);
check("an existing viewer is switched off", (await sees(VIEWER)) === 0);
check("a new account sees no customers", (await sees(STRANGER)) === 0);
check("a new account sees only its own profile", (await as(STRANGER, "select * from profiles")).length === 1);
check("a new account cannot switch itself on",
  (await as(STRANGER, `update profiles set active = true where id = '${STRANGER}' returning 1`)).length === 0);
check("a new account cannot add customers",
  (await as(STRANGER, "insert into customers (name) values ('x') returning 1")).length === 0);
check("an admin can switch someone on",
  (await as(ADMIN, `update profiles set active = true where id = '${STRANGER}' returning 1`)).length === 1);
check("a switched-on viewer can read", (await sees(STRANGER)) === 1);
check("a viewer still cannot write",
  (await as(STRANGER, "insert into customers (name) values ('x') returning 1")).length === 0);

console.log(`${passed} passed, ${failures.length} failed`);
for (const x of failures) console.log("  FAIL " + x);
process.exit(failures.length ? 1 : 0);
