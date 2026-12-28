import assert from "node:assert/strict";
import test from "node:test";
import { activityDay, indexActivityDays, readActivityWindow, shiftDay, visibleWeek } from "./activityTimeline";

test("calendar dates stay intact and instants are interpreted in Toronto across DST", () => {
  assert.equal(activityDay("2027-01-01"), "2027-01-01");
  assert.equal(activityDay("2027-01-01T04:59:59Z"), "2026-12-31");
  assert.equal(activityDay("2027-01-01T05:00:00Z"), "2027-01-01");
  assert.equal(activityDay("2027-03-15T04:00:00Z"), "2027-03-15");
  assert.equal(activityDay("2027-11-08T04:59:59Z"), "2027-11-07");
  assert.equal(shiftDay("2028-02-28", 1), "2028-02-29");
  assert.equal(shiftDay("2026-12-28", 7), "2027-01-04");
});

test("reject invalid or past date links and align day selection to a rolling week", () => {
  const today = "2026-12-28";
  assert.equal(readActivityWindow("?week=2026-12-27", today), null);
  assert.equal(readActivityWindow("?day=2027-02-29", today), null);
  assert.equal(readActivityWindow("?day=2027-01-01T00:00Z", today), null);
  assert.equal(visibleWeek(today, readActivityWindow("?day=2027-01-03", today)), today);
  assert.equal(visibleWeek(today, readActivityWindow("?day=2027-01-06", today)), "2027-01-04");
  assert.equal(visibleWeek(today, readActivityWindow("?week=2027-01-06", today)), "2027-01-06");
});

test("date counts, exact results and week totals share the same filtered starting dates", () => {
  const rows = [
    { startDate: "2027-01-04T05:00:00Z" },
    { startDate: "2027-01-03" },
    { startDate: "2026-12-28" },
    { startDate: "2027-01-04T04:59:59Z" }
  ];
  const calendar = indexActivityDays(rows);
  assert.equal(calendar.counts.get("2027-01-03"), 2);
  assert.equal(calendar.last, "2027-01-04");
  assert.deepEqual(calendar.matching({ type: "day", start: "2027-01-03" }), [rows[1], rows[3]]);
  assert.deepEqual(calendar.matching({ type: "week", start: "2026-12-28" }), rows.slice(1));
  assert.deepEqual(calendar.matching({ type: "day", start: "2026-12-29" }), []);
  const sorted = calendar.matching(null);
  sorted.reverse();
  assert.equal(rows[0].startDate, "2027-01-04T05:00:00Z");
});
