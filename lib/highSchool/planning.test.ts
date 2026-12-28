import assert from "node:assert/strict";
import test from "node:test";
import { datesFor, calendarFile, displayGrades, torontoDay } from "./planning";
import { parseYouthListing } from "./model";
import { getCuratedYouthCatalogue } from "./curatedCatalogue";
import { planKey, readBrowserPlan, updateBrowserPlan } from "./browserPlan";
const listings = getCuratedYouthCatalogue().listings;
const essay = listings.find(r => r.id === "horizon-essay-free-entry-2027")!;

function browserStorage() {
  const values = new Map<string, string>();
  return {
    getItem(key: string) { return values.get(key) ?? null; },
    setItem(key: string, value: string) { values.set(key, value); },
    removeItem(key: string) { values.delete(key); }
  };
}

test("public plans survive reloading in this browser only and retain no listing details", () => {
  const browser = browserStorage();
  browser.setItem("theme", "winter");
  const [saved] = updateBrowserPlan(browser, essay.id, { stage:"saved", reminder:null }, undefined);
  assert.deepEqual(readBrowserPlan(browserStorage()), []);
  assert.deepEqual(readBrowserPlan(browser), [saved]);
  const change = { stage:"preparing", reminder:"2027-01-14" } as const;
  const [edited] = updateBrowserPlan(browser, essay.id, change, saved);
  assert.deepEqual(JSON.parse(browser.getItem(planKey)!), [{ id:essay.id, ...change }]);
  assert.deepEqual(updateBrowserPlan(browser, essay.id, null, edited), []);
  assert.equal(browser.getItem(planKey), null);
  assert.equal(browser.getItem("theme"), "winter");
});

test("plan edits merge other saves, refuse stale writes and preserve data on storage failure", () => {
  const browser = browserStorage();
  const change = { stage:"saved", reminder:null } as const;
  const [first] = updateBrowserPlan(browser, "first", change, undefined);
  updateBrowserPlan(browser, "second", change, undefined);
  const [edited, second] = updateBrowserPlan(browser, "first", { ...change, stage:"applied" }, first);
  assert.equal(second.id, "second");
  assert.throws(() => updateBrowserPlan(browser, "first", null, first), /another tab/);
  const full = { ...browser, setItem() { throw new Error("quota"); } };
  assert.throws(() => updateBrowserPlan(full, "first", null, edited), /quota/);
  assert.throws(() => updateBrowserPlan(browser, "first", { ...change, reminder:"2027-02-29" }, edited));
  assert.deepEqual(readBrowserPlan(browser), [edited, second]);
});

test("invalid storage is never silently replaced with an empty plan", () => {
  const browser = browserStorage();
  const item = { id:"abc", stage:"saved", reminder:null };
  for (const raw of ["{", "null", JSON.stringify([item, item]), JSON.stringify([{ ...item, stage:"sent" }]),
    JSON.stringify([{ ...item, id:"bad/id" }]), JSON.stringify([{ ...item, name:"extra" }])]) {
    browser.setItem(planKey, raw);
    assert.throws(() => updateBrowserPlan(browser, essay.id, { stage:"saved", reminder:null }, undefined));
    assert.equal(browser.getItem(planKey), raw);
  }
});
test("free registration and submission are separate, no double counting", () => {
  assert.deepEqual(datesFor(essay).map(x=>x.date), ["2027-01-17","2027-01-24"]);
  assert.equal(torontoDay("2027-01-18T04:59:00Z"),"2027-01-17");
  assert.throws(()=>parseYouthListing({...essay,availability:{...essay.availability,milestones:[{date:"2027-02-29",label:"Due"}]}}));
  assert.throws(()=>parseYouthListing({...listings[0],fundingSummary:"Not a scholarship"}));
  assert.equal(displayGrades([10,11,12]),"Grades 10–12");
  assert.equal(displayGrades([10,12]),"Grades 10, 12");
});
test("calendar downloads use the selected day and safely fold international titles",()=>{
  const file = calendarFile({...essay,title:"海".repeat(50)+"\r\nBEGIN:VEVENT"}, "2027-01-10", new Date());
  assert(file.includes("DTSTART;VALUE=DATE:20270110\r\n"));
  assert.equal(file.split("\r\nBEGIN:VEVENT").length,2);
  assert(file.split("\r\n").every(line=>Buffer.byteLength(line)<=75));
  assert.throws(()=>calendarFile(essay,"2027-02-29",new Date()));
});

import { blankStudentFilters, studentResults } from "./studentResults";
test("follow-up dates survive free registration without reopening the award", () => {
  const check = (date:string,patch:Partial<typeof blankStudentFilters>={}) =>
    studentResults([essay],"funding",date+"T18:00:00Z",{...blankStudentFilters,...patch});
  assert.equal(check("2027-01-17").matches.length,1);
  assert.equal(check("2027-01-18").matches.length,0);
  assert.deepEqual(check("2027-01-18").followUps.map(x=>x.date),["2027-01-24"]);
  assert.equal(check("2027-01-18",{accepting:true}).followUps.length,0);
  assert.equal(check("2027-01-18",{freeOnly:true}).followUps.length,0);
  assert.equal(check("2027-01-18",{query:"unrelated"}).followUps.length,0);
  assert.equal(check("2027-01-25").followUps.length,0);
});
