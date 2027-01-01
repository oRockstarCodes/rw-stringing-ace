// Runs supabase/alpha-prep/001_schema.sql in a throwaway in-memory Postgres and checks who can
// see what and what lessons cost. No account needed:  node scripts/test-alpha-db.mjs
import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";

// The parts of Supabase the script relies on: the two roles, auth.users and auth.uid().
const SUPABASE_STUB = `
  create role anon nologin; create role authenticated nologin;
  create schema auth;
  create table auth.users (id uuid primary key, email text);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated;
`;

// Supabase projects differ in whether new tables are opened to the API roles automatically, so the
// whole run happens both ways.
const autoGrant = !process.env.AP_NO_DEFAULT_GRANTS;
const DEFAULT_GRANTS = "alter default privileges in schema public grant all on tables to anon, authenticated;";

const db = new PGlite();
await db.exec(SUPABASE_STUB);
if (autoGrant) await db.exec(DEFAULT_GRANTS);
for (const file of ["001_schema.sql", "002_calendar.sql", "003_goals_and_payout_check.sql"])
  await db.exec(await fs.readFile(new URL(`../supabase/alpha-prep/${file}`, import.meta.url), "utf8"));

const id = (n) => `00000000-0000-0000-0000-${String(n).padStart(12, "0")}`;
const [ADMIN, ANNA, BEN, NEW] = [id(1), id(2), id(3), id(4)];

// who: a user id, null for a signed-out visitor, "owner" for the SQL Editor.
async function as(who, sql, params) {
  await db.exec("reset role");
  await db.query("select set_config('app.uid', $1, false)", [who && who !== "owner" ? who : ""]);
  if (who !== "owner") await db.exec(`set role ${who ? "authenticated" : "anon"}`);
  try {
    return (await db.query(sql, params)).rows;
  } finally {
    await db.exec("reset role");
  }
}

let passed = 0;
const failures = [];
function check(name, ok, detail) {
  if (ok) passed++;
  else failures.push(`${name}${detail === undefined ? "" : `: ${JSON.stringify(detail)}`}`);
}
// Must either raise a permission/rule error or touch nothing (row security hides rows).
async function refused(name, who, sql, params) {
  try {
    const rows = await as(who, sql, params);
    check(name, rows.length === 0, rows);
  } catch (e) {
    // a typo in the test must not count as "refused"
    check(name, !/syntax error|does not exist/i.test(e.message), e.message);
  }
}

for (const [uid, email] of [[ADMIN, "admin@x.ca"], [ANNA, "anna@x.ca"], [BEN, "ben@x.ca"], [NEW, "new@x.ca"]])
  await as("owner", "insert into auth.users values ($1, $2)", [uid, email]);
const fresh = await as("owner", "select role, active from profiles");
check("new logins are inactive tutors", fresh.length === 4 && fresh.every((p) => p.role === "tutor" && !p.active), fresh);
await as("owner", `update profiles set role='admin', active=true, full_name='Admin' where id='${ADMIN}'`);
await as("owner", `update profiles set active=true, full_name='Anna' where id='${ANNA}'`);
await as("owner", `update profiles set active=true, full_name='Ben' where id='${BEN}'`);

// ---- visitors
await as(null, "insert into inquiries (parent_name, email, consent, student_name, message) values ('Pat', 'pat@x.ca', true, 'Kid', 'private note')");
await refused("visitor cannot read inquiries", null, "select * from inquiries");
await refused("visitor cannot submit without consent", null, "insert into inquiries (parent_name, email, consent) values ('P','p@x.ca',false) returning 1");
await refused("visitor cannot set an inquiry's status", null, "insert into inquiries (parent_name, email, consent, status) values ('P','p@x.ca',true,'closed')");
for (const t of ["students", "families", "lessons", "payments", "profiles", "lesson_finances"])
  await refused(`visitor cannot read ${t}`, null, `select * from ${t}`);
await refused("visitor cannot run reports", null, "select family_balances()");

// ---- admin sets up two families
const inquiry = (await as(ADMIN, "select id from inquiries"))[0].id;
await as(ADMIN, "select enrol_inquiry($1)", [inquiry]);
await refused("an inquiry cannot be enrolled twice", ADMIN, "select enrol_inquiry($1)", [inquiry]);
const family = (await as(ADMIN, "select id from families"))[0].id;
const kid = (await as(ADMIN, "select id from students"))[0].id;
const family2 = (await as(ADMIN, "insert into families (parent_name, billing) values ('Lee','prepaid') returning id"))[0].id;
const kid2 = (await as(ADMIN, "insert into students (family_id, name) values ($1,'Sam') returning id", [family2]))[0].id;
const enrol = async (s, t, rate, share) =>
  (await as(ADMIN, "select add_enrolment($1,$2,'MCR3U',$3,$4) as id", [s, t, rate, share]))[0].id;
const e1 = await enrol(kid, ANNA, 5000, 60);
const e2 = await enrol(kid2, BEN, 4000, 50);
check("family created from the inquiry", Boolean(family));
check("the parent's message is not copied into goals", (await as(ADMIN, "select goals from students where id=$1", [kid]))[0].goals === null);

// ---- tutors see only their own
check("Anna sees one student", (await as(ANNA, "select * from students")).length === 1);
check("Anna cannot see Ben's student", (await as(ANNA, "select * from students where id=$1", [kid2])).length === 0);
for (const t of ["families", "enrolment_rates", "lesson_finances", "payments", "inquiries"])
  await refused(`tutor cannot read ${t}`, ANNA, `select * from ${t}`);
check("tutor sees only own profile", (await as(ANNA, "select * from profiles")).length === 1);
await refused("tutor cannot make themself admin", ANNA, `update profiles set role='admin' where id='${ANNA}' returning 1`);
await refused("tutor cannot raise their share", ANNA, `update profiles set default_share_pct=100 where id='${ANNA}' returning 1`);
await refused("tutor cannot enrol students", ANNA, "select add_enrolment($1,$2,'X',1,1)", [kid2, ANNA]);
await refused("tutor cannot create payouts", ANNA, "select create_payout($1,'2000-01-01','2100-01-01')", [ANNA]);
for (const fn of ["family_balances()", "business_summary(2026)", "unpaid_by_tutor()"])
  await refused(`tutor cannot run ${fn}`, ANNA, `select ${fn}`);
await refused("tutor cannot read another's pay", ANNA, "select pay_statement($1,'2000-01-01','2100-01-01')", [BEN]);
await refused("inactive account sees no students", NEW, "select * from students");
await refused("inactive account cannot read pay", NEW, "select pay_statement($1,'2000-01-01','2100-01-01')", [NEW]);

// ---- lessons and money
const past = "2026-09-10T20:00:00Z";
// student, tutor and course are deliberately wrong here: the database must overwrite them
const book = async (who, enrolment, at) =>
  (await as(who, "insert into lessons (enrolment_id, student_id, tutor_id, course_code, starts_at) values ($1,$2,$2,'spoofed',$3) returning *",
    [enrolment, BEN, at]))[0];
const l1 = await book(ANNA, e1, past);
check("student, tutor and course come from the enrolment", l1.tutor_id === ANNA && l1.student_id === kid && l1.course_code === "MCR3U", l1);
await refused("tutor cannot book for another's student", ANNA, "insert into lessons (enrolment_id, student_id, tutor_id, course_code, starts_at) values ($1,$2,$3,'x',$4) returning 1", [e2, kid2, ANNA, past]);
check("Ben cannot see Anna's lesson", (await as(BEN, "select * from lessons")).length === 0);
await refused("Ben cannot edit Anna's lesson", BEN, "update lessons set notes='x' where id=$1 returning 1", [l1.id]);

const finances = async (lesson) => (await as("owner", "select * from lesson_finances where lesson_id=$1", [lesson]))[0];
await as(ANNA, "update lessons set duration_min=90, status='completed' where id=$1", [l1.id]);
await as(ANNA, "update lessons set status='completed' where id=$1", [l1.id]); // double click
let f = await finances(l1.id);
check("90 min at $50 charges $75, tutor gets $45", f.fee_cents === 7500 && f.tutor_pay_cents === 4500, f);
check("completing twice bills once", (await as("owner", "select * from lesson_finances")).length === 1);

await as(ADMIN, "update enrolment_rates set rate_cents=9900 where enrolment_id=$1", [e1]);
await as(ANNA, "update lessons set notes='edited later' where id=$1", [l1.id]);
f = await finances(l1.id);
check("a later rate change leaves old lessons alone", f.fee_cents === 7500, f);
await as(ANNA, "update lessons set duration_min=60 where id=$1", [l1.id]);
f = await finances(l1.id);
check("shortening reuses the old rate", f.fee_cents === 5000 && f.tutor_pay_cents === 3000, f);

await refused("tutor cannot delete a billed lesson", ANNA, "delete from lessons where id=$1 returning 1", [l1.id]);
await refused("future lesson cannot be completed", ANNA, "insert into lessons (enrolment_id, student_id, tutor_id, course_code, starts_at, status) values ($1,$2,$2,'x','2099-01-01','completed') returning 1", [e1, ANNA]);
await refused("tutor cannot charge a no-show", ANNA, "update lessons set billable=true where id=$1 returning 1", [l1.id]);

const l2 = await book(BEN, e2, past);
await as(BEN, "update lessons set status='no_show' where id=$1", [l2.id]);
check("a no-show is free until an admin charges it", (await finances(l2.id)) === undefined);
await as(ADMIN, "update lessons set billable=true where id=$1", [l2.id]);
check("charged no-show bills $40", (await finances(l2.id))?.fee_cents === 4000);

await as(ADMIN, "insert into payments (family_id, amount_cents, paid_on) values ($1, 3000, '2026-09-01')", [family2]);
const balances = (await as(ADMIN, "select family_balances() as r"))[0].r;
const lee = balances.find((b) => b.parent_name === "Lee");
check("prepaid that runs out goes negative", lee.balance_cents === -1000, lee);

// ---- payouts
await refused("a payout with an out-of-date total is refused", ADMIN, "select create_payout($1,'2026-09-01','2026-09-30', null, 1)", [ANNA]);
check("and pays nothing", (await as("owner", "select * from payouts")).length === 0);
const payout = (await as(ADMIN, "select create_payout($1,'2026-09-01','2026-09-30', null, 3000) as id", [ANNA]))[0].id;
await refused("the same lessons cannot be paid twice", ADMIN, "select create_payout($1,'2026-09-01','2026-09-30')", [ANNA]);
await refused("paid lesson is locked for the tutor", ANNA, "update lessons set duration_min=120 where id=$1 returning 1", [l1.id]);
await refused("paid lesson is locked for the admin", ADMIN, "update lessons set status='cancelled' where id=$1 returning 1", [l1.id]);
await as(ANNA, "update lessons set notes='notes still editable' where id=$1", [l1.id]);
check("notes stay editable after payout", (await as(ANNA, "select notes from lessons where id=$1", [l1.id]))[0].notes === "notes still editable");
const stub = (await as(ANNA, "select pay_statement($1,'2026-09-01','2026-09-30') as r", [ANNA]))[0].r;
check("tutor pay statement shows pay, never the fee", stub.lessons[0].pay_cents === 3000 && !JSON.stringify(stub).includes("fee"), stub);
check("tutor sees own payout", (await as(ANNA, "select * from payouts")).length === 1);
check("other tutor does not", (await as(BEN, "select * from payouts")).length === 0);
await as(ADMIN, "select void_payout($1)", [payout]);
await as(ANNA, "update lessons set duration_min=120 where id=$1", [l1.id]);
check("voiding a payout unlocks the lesson", (await finances(l1.id)).fee_cents === 10000);
await as(ANNA, "update lessons set status='cancelled' where id=$1", [l1.id]);
check("cancelling removes the charge", (await finances(l1.id)) === undefined);
await as(ANNA, "update lessons set status='completed' where id=$1", [l1.id]);
// re-billed after being cancelled, so it takes the rate in force now ($99/h x 2h)
check("re-billing uses the current rate", (await finances(l1.id)).fee_cents === 19800);

// ---- reports
const statement = (await as(ADMIN, "select family_statement($1,'2026-09-01','2026-09-30') as r", [family2]))[0].r;
check("invoice lists the lesson and payment", statement.lessons.length === 1 && statement.payments.length === 1 && statement.opening_cents === 0, statement);
const late = (await as(ADMIN, "select family_statement($1,'2026-10-01','2026-10-31') as r", [family2]))[0].r;
check("opening balance carries forward", late.opening_cents === -1000, late);
const year = (await as(ADMIN, "select business_summary(2026) as r"))[0].r;
check("September totals", year.length === 12 && year[8].charged_cents === 4000 + 19800 && year[8].received_cents === 3000, year[8]);
// 03:00 UTC on Oct 1 is still September in Toronto
const l3 = await book(BEN, e2, "2026-10-01T03:00:00Z");
await as(BEN, "update lessons set status='completed' where id=$1", [l3.id]);
const year2 = (await as(ADMIN, "select business_summary(2026) as r"))[0].r;
check("months follow Toronto time", year2[8].lessons === 3 && year2[9].lessons === 0, [year2[8], year2[9]]);

// ---- calendar invites
const KEY = "a-long-test-secret";
await as("owner", "insert into calendar_secret (secret_sha256) values (sha256(convert_to($1, 'UTF8')))", [KEY]);
const pending = async (key = KEY) => (await as(null, "select calendar_pending($1) as r", [key]))[0].r;
const report = (item, meet = "https://meet.google.com/abc", error = null) =>
  as(null, "select calendar_done($1,$2,$3,$4,$5)", [KEY, item.lesson_id, item.version, meet, error]);
for (const item of await pending()) await report(item);

await refused("wrong script password", null, "select calendar_pending('nope')");
await refused("no script password", null, "select calendar_pending(null)");
await refused("visitor cannot read the hash", null, "select * from calendar_secret");
await refused("visitor cannot read the to-do list", null, "select * from lesson_calendar");
await refused("admin cannot read the hash", ADMIN, "select * from calendar_secret");
await refused("tutor cannot queue invites", ANNA, "select calendar_enqueue($1,$2,'upsert')", [l1.id, ANNA]);
await refused("tutor cannot edit the to-do list", ANNA, "update lesson_calendar set meet_link='https://evil' returning 1");

await as(ADMIN, "update students set email='kid@x.ca' where id=$1", [kid]);
await as(ADMIN, "update families set email='Parent@x.ca' where id=$1", [family]);
const soon = await book(ANNA, e1, "2099-03-02T21:00:00Z");
let queue = await pending();
check("a new future lesson is queued with its guests", queue.length === 1 && queue[0].student === "Kid" &&
  queue[0].guests.sort().join() === "anna@x.ca,kid@x.ca,parent@x.ca", queue);
check("a lesson logged in the past is not", !queue.some((q) => q.lesson_id === l1.id));
check("tutor sees own invite status", (await as(ANNA, "select * from lesson_calendar where lesson_id=$1", [soon.id])).length === 1);
check("other tutor does not", (await as(BEN, "select * from lesson_calendar where lesson_id=$1", [soon.id])).length === 0);

await as(ANNA, "update lessons set duration_min=90 where id=$1", [soon.id]); // changed while the script was working
await report(queue[0]);
queue = await pending();
check("a change made mid-sync is still sent", queue.length === 1 && queue[0].duration_min === 90, queue);
await report(queue[0], null, "Google said no");
check("a failure stays queued", (await pending()).length === 1);
await report(queue[0]);
check("reporting success clears it", (await pending()).length === 0);

await as(ANNA, "update lessons set plan='p', notes='n' where id=$1", [soon.id]);
check("notes and plans send nothing", (await pending()).length === 0);
await as(ANNA, "update lessons set status='cancelled' where id=$1", [soon.id]);
queue = await pending();
check("cancelling is queued", queue[0]?.action === "cancel", queue);
await report(queue[0], null);
check("a cancelled event loses its link", (await as(ANNA, "select meet_link from lesson_calendar where lesson_id=$1", [soon.id]))[0].meet_link === null);
await as(ANNA, "update lessons set status='scheduled' where id=$1", [soon.id]);
check("rescheduling is queued", (await pending())[0]?.action === "upsert");
await as(ANNA, "delete from lessons where id=$1", [soon.id]);
queue = await pending();
check("deleting is queued", queue.length === 1 && queue[0].action === "cancel" && queue[0].lesson_id === soon.id, queue);

const drain = async () => {
  for (const item of await pending()) await report(item);
};
await drain();
const later = await book(ANNA, e1, "2099-04-01T21:00:00Z");
await drain();
await as(ADMIN, "update students set email='new-kid@x.ca' where id=$1", [kid]);
queue = await pending();
check("a new student email reaches booked lessons", queue.length === 1 && queue[0].guests.includes("new-kid@x.ca"), queue);
await drain();
await as(ADMIN, "update families set email='new-parent@x.ca', notes='x' where id=$1", [family]);
queue = await pending();
check("so does a corrected parent email", queue.length === 1 && queue[0].guests.includes("new-parent@x.ca"), queue);
await drain();
await as(ADMIN, "update families set email='new-parent@x.ca', billing='prepaid' where id=$1", [family]);
check("an unchanged email sends nothing", (await pending()).length === 0);
await as(ANNA, "update lessons set starts_at='2026-09-02T21:00:00Z' where id=$1", [later.id]);
check("moving a lesson into the past cancels its event", (await pending())[0]?.action === "cancel");
await drain();
const missed = await book(ANNA, e1, "2099-04-08T21:00:00Z");
await drain();
await as(ANNA, "update lessons set status='no_show' where id=$1", [missed.id]);
check("marking a coming lesson missed cancels its event", (await pending())[0]?.action === "cancel");
await drain();

// ---- a removed tutor loses access
await as(ADMIN, "update profiles set active=false where id=$1", [ANNA]);
for (const t of ["students", "lessons", "enrolments", "payouts", "lesson_calendar"]) await refused(`deactivated tutor loses ${t}`, ANNA, `select * from ${t}`);

console.log(`${autoGrant ? "with" : "without"} default grants: ${passed} passed, ${failures.length} failed`);
for (const x of failures) console.log("  FAIL " + x);
let failed = failures.length > 0;
if (autoGrant) {
  const again = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], {
    stdio: "inherit",
    env: { ...process.env, AP_NO_DEFAULT_GRANTS: "1" },
  });
  failed ||= again.status !== 0;
}
process.exit(failed ? 1 : 0);
