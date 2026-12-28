import test from "node:test";
import assert from "node:assert/strict";
import { timeAdvisory } from "./scheduleReview";
test("flag an am/pm conflict without guessing a corrected start",()=>{
  const description="Join us at 6:30 p.m. to discuss this book.";
  assert.match(timeAdvisory({description,startDate:"2026-12-29T11:30:00Z"})! ,/Confirm the time/);
  assert.equal(timeAdvisory({description,startDate:"2026-12-29T23:30:00Z"}),null);
  assert.equal(timeAdvisory({description,startDate:"2026-12-29"}),null);
  assert.equal(timeAdvisory({description,startDate:"2026-12-29T11:45:00Z"}),null);
});

import { sessionWindow } from "./scheduleReview";
test("all-day branch windows and multi-session ranges never become a continuous calendar appointment",()=>{
  const session={id:"tpl-rss-1",virtual:false,startDate:"2027-01-08T19:00:00Z",endDate:"2027-01-15T21:00:00Z"};
  assert.match(sessionWindow(session)!,/individual session/);
  assert.match(sessionWindow({...session,startDate:"2027-01-02T05:00:00Z",endDate:"2027-01-03T04:59:59Z"})!,/branch hours/);
  assert.equal(sessionWindow({...session,endDate:"2027-01-08T21:00:00Z"}),null);
});
