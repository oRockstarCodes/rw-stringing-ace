// Runs supabase/alpha-prep/calendar-sync.gs against a pretend Google Calendar and database.
//   node scripts/test-alpha-calendar.mjs
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import vm from "node:vm";

const code = await fs.readFile(new URL("../supabase/alpha-prep/calendar-sync.gs", import.meta.url), "utf8");

const events = new Map();
const sent = []; // every call that would email people
let pending = [];
const done = [];
let failDone = false;
let slowMeet = 0;

const withMeet = (e) => {
  if (slowMeet > 0) slowMeet--;
  else e.hangoutLink = `https://meet.google.com/${e.id.slice(0, 6)}`;
  return structuredClone(e);
};
const google = {
  console: { error() {} },
  LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
  Utilities: { sleep() {} },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => k }) },
  UrlFetchApp: {
    fetch(url, { payload }) {
      const args = JSON.parse(payload);
      let body = true;
      if (url.endsWith("calendar_pending")) body = pending;
      else if (failDone) throw new Error("network down");
      else done.push(args);
      return { getResponseCode: () => 200, getContentText: () => JSON.stringify(body) };
    },
  },
  Calendar: {
    Events: {
      get(_c, id) {
        if (!events.has(id)) throw new Error("API call failed: Not Found");
        return withMeet(events.get(id));
      },
      insert(e, _c, options) {
        assert.equal(options.conferenceDataVersion, 1);
        assert.ok(!events.has(e.id), "duplicate event");
        assert.match(e.id, /^[a-v0-9]{5,1024}$/);
        events.set(e.id, structuredClone(e));
        sent.push("insert");
        return withMeet(events.get(e.id));
      },
      patch(changes, _c, id) {
        Object.assign(events.get(id), structuredClone(changes));
        sent.push("patch");
        return withMeet(events.get(id));
      },
      remove(_c, id) {
        events.get(id).status = "cancelled";
        sent.push("remove");
      },
    },
  },
};
vm.createContext(google);
vm.runInContext(code, google);

const lesson = {
  lesson_id: "0a1b2c3d-0000-4000-8000-00000000000f", version: 1, action: "upsert", starts_at: "2099-01-05T21:00:00Z",
  duration_min: 60, course_code: "MHF4U", student: "Alex", guests: ["tutor@x.ca", "parent@x.ca"],
};
const run = (item) => {
  pending = item ? [item] : [];
  done.length = 0;
  google.syncLessons();
  return done[0];
};

let result = run(lesson);
assert.match(result.p_meet, /^https:\/\/meet/);
assert.equal(result.p_version, 1);
assert.deepEqual(sent, ["insert"]);
const event = [...events.values()][0];
assert.equal(event.guestsCanSeeOtherGuests, false);
assert.equal(event.attendees.length, 2);

// the script dies before reporting back, then runs again: no second event, no second email
events.clear();
sent.length = 0;
failDone = true;
assert.throws(() => run(lesson), /network down/);
failDone = false;
result = run(lesson);
assert.ok(result.p_meet);
assert.deepEqual(sent, ["insert"]);

// a new time updates the same event
run({ ...lesson, version: 2, starts_at: "2099-01-06T21:00:00Z" });
assert.deepEqual(sent, ["insert", "patch"]);
assert.equal(events.size, 1);

// cancel, cancel again, then put it back
run({ ...lesson, version: 3, action: "cancel" });
run({ ...lesson, version: 4, action: "cancel" });
assert.deepEqual(sent, ["insert", "patch", "remove"]);
run({ ...lesson, version: 5 });
assert.equal([...events.values()][0].status, "confirmed");

// cancelling something that never reached Google is fine
assert.equal(run({ ...lesson, lesson_id: "ffffffff-0000-4000-8000-000000000000", action: "cancel" }).p_error, undefined);

// a Meet link that is slow to appear is waited for, and one that never appears is reported
events.clear();
slowMeet = 2;
assert.ok(run(lesson).p_meet);
events.clear();
slowMeet = 99;
assert.match(run(lesson).p_error, /not ready/);

console.log("calendar script: all checks passed");
