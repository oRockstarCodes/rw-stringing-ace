/**
 * Alpha Prep: turns booked lessons into Google Calendar events with Meet links.
 *
 * Lives in Apps Script (script.google.com) under the Alpha Prep Google account, with the
 * "Google Calendar API" service added. Set three Script Properties: SUPABASE_URL,
 * SUPABASE_KEY (the anon / publishable key) and SYNC_SECRET. Then run install() once.
 */

var CALENDAR = "primary";

function install() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === "syncLessons") ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger("syncLessons").timeBased().everyMinutes(5).create();
  syncLessons();
}

function syncLessons() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return; // the last run is still going
  try {
    rpc_("calendar_pending", {}).forEach(function (item) {
      var result = { p_lesson: item.lesson_id, p_version: item.version };
      try {
        result.p_meet = item.action === "cancel" ? cancel_(item) : upsert_(item);
      } catch (e) {
        result.p_error = String((e && e.message) || e);
        console.error(result.p_error);
      }
      rpc_("calendar_done", result);
    });
  } finally {
    lock.releaseLock();
  }
}

function rpc_(name, args) {
  var props = PropertiesService.getScriptProperties();
  args.p_key = props.getProperty("SYNC_SECRET");
  var response = UrlFetchApp.fetch(props.getProperty("SUPABASE_URL") + "/rest/v1/rpc/" + name, {
    method: "post",
    contentType: "application/json",
    headers: { apikey: props.getProperty("SUPABASE_KEY") },
    payload: JSON.stringify(args),
    muteHttpExceptions: true,
  });
  if (response.getResponseCode() >= 300) throw new Error(name + " failed: " + response.getContentText());
  return JSON.parse(response.getContentText() || "null");
}

// The event's id comes from the lesson's, so running twice can never make two events.
function eventId_(item) {
  return item.lesson_id.replace(/-/g, "");
}

function find_(id) {
  try {
    return Calendar.Events.get(CALENDAR, id);
  } catch (e) {
    if (/not found/i.test(e.message)) return null;
    throw e;
  }
}

function upsert_(item) {
  var id = eventId_(item);
  var start = new Date(item.starts_at);
  var end = new Date(start.getTime() + item.duration_min * 60000);
  var wanted = {
    summary: "Alpha Prep: " + item.course_code + " with " + item.student,
    start: { dateTime: start.toISOString() },
    end: { dateTime: end.toISOString() },
    status: "confirmed",
    attendees: item.guests.map(function (email) { return { email: email }; }),
    // parents and tutors do not see each other's addresses
    guestsCanSeeOtherGuests: false,
    guestsCanInviteOthers: false,
  };
  var meet = {
    createRequest: { requestId: id, conferenceSolutionKey: { type: "hangoutsMeet" } },
  };
  var options = { conferenceDataVersion: 1, sendUpdates: "all" };

  var event = find_(id);
  if (!event) {
    wanted.id = id;
    wanted.conferenceData = meet;
    event = Calendar.Events.insert(wanted, CALENDAR, options);
  } else if (!same_(event, wanted)) {
    // keep the guests' yes/no answers
    wanted.attendees = wanted.attendees.map(function (a) {
      var old = (event.attendees || []).filter(function (x) { return x.email === a.email; })[0];
      return old || a;
    });
    if (!event.conferenceData) wanted.conferenceData = meet;
    event = Calendar.Events.patch(wanted, CALENDAR, id, options);
  }

  // Google sometimes needs a moment to make the Meet link
  for (var tries = 0; !event.hangoutLink && tries < 3; tries++) {
    Utilities.sleep(2000);
    event = Calendar.Events.get(CALENDAR, id);
  }
  if (!event.hangoutLink) throw new Error("The Meet link is not ready yet. It will be tried again.");
  return event.hangoutLink;
}

// Unchanged events are left alone, so a retry does not email everyone again.
function same_(event, wanted) {
  var emails = function (list) {
    return (list || []).map(function (a) { return a.email.toLowerCase(); }).sort().join();
  };
  return (
    event.status !== "cancelled" &&
    new Date(event.start.dateTime).getTime() === new Date(wanted.start.dateTime).getTime() &&
    new Date(event.end.dateTime).getTime() === new Date(wanted.end.dateTime).getTime() &&
    emails(event.attendees) === emails(wanted.attendees)
  );
}

function cancel_(item) {
  var id = eventId_(item);
  var event = find_(id);
  if (event && event.status !== "cancelled") Calendar.Events.remove(CALENDAR, id, { sendUpdates: "all" });
  return null;
}
