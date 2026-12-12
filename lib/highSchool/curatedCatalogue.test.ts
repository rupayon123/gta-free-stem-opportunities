import assert from "node:assert/strict";
import test from "node:test";
import { getCuratedYouthCatalogue } from "./curatedCatalogue";
import { evaluateYouthListing } from "./model";
import { hasLegacyTeenFilterParams, preserveTeenActivityView } from "../explorerFilterParams";

import { blankStudentFilters, studentResults } from "./studentResults";

const now = "2026-12-12T17:00:00Z";
test("reviewed content never counts a programme intake or directory as an individual role", () => {
  const catalogue = getCuratedYouthCatalogue();
  assert.equal(catalogue.state, "ready"); assert(catalogue.listings.length >= 40);
  const decisions = catalogue.listings.map(row => evaluateYouthListing(row, { now }));
  assert.deepEqual(catalogue.listings.filter((_, i) => decisions[i].verifiedFreeRoles).map(row => row.id), ["toronto-cares-market"]);
  assert.equal(catalogue.listings.filter(row => row.listingKind === "role").length, 20);
  assert.equal(decisions.filter(row => row.verifiedFreePrograms).length, 6);
  assert.equal(decisions.filter(row => row.directorySection).length, 1);
  assert(decisions.every(row => !row.mapPin && !row.schoolApproved && row.autoCredit === 0));
});
test("YRES retains overall and virtual monthly commitments without promising a placement", () => {
  const row = getCuratedYouthCatalogue().listings.find(row => row.id === "yres-volunteer-success-program")!;
  assert.equal(row.listingKind, "program");
  const wording = JSON.stringify(row);
  assert.match(wording, /120/); assert.match(wording, /10 hours/i);
  assert.match(wording, /not a guaranteed role|not guaranteed|selection/i);
  assert.deepEqual(new Set(row.regions), new Set(["Toronto", "York", "Peel", "Durham", "Halton"]));
});
test("unknown intakes and necessary Blueprint expenses never receive open/free claims", () => {
  const rows = getCuratedYouthCatalogue().listings;
  for (const row of rows.filter(row => row.id.startsWith("ymca-"))) {
    const decision = evaluateYouthListing(row, { now });
    assert.equal(decision.effectiveStatus, "unknown"); assert.equal(decision.applyNow, false); assert.equal(decision.verifiedFreePrograms, false);
  }
  const blueprint = rows.find(row => row.id === "uoft-blueprint-2027")!;
  const decision = evaluateYouthListing(blueprint, { now });
  assert.equal(decision.effectiveStatus, "open"); assert.equal(decision.freeBadge, false); assert.equal(decision.applyNow, false);
  assert.match(blueprint.cost.original, /travel/i); assert(blueprint.cost.requiredCosts.length > 0);
});
test("existing teen saved-filter and less common legacy links remain explorer entry points", () => {
  for (const search of ["?savedFilter=old-id", "?view=activities", "?programLanguage=fr", "?indigenous=1", "?age=18", "?postal=M5T&distance=10"]) assert.equal(hasLegacyTeenFilterParams(search), true, search);
  assert.equal(hasLegacyTeenFilterParams("?pathway=learning"), false);
  assert.equal(hasLegacyTeenFilterParams("?pathway=hours"), false);
});

test("legacy cleanup and Clear filters preserve the activity view across reload", () => {
  const languageOnly = new URLSearchParams(preserveTeenActivityView("?programLanguage=fr"));
  languageOnly.delete("programLanguage"); // Existing explorer removes unsupported provider-language criteria.
  assert.equal(languageOnly.toString(), "view=activities");
  assert.equal(hasLegacyTeenFilterParams(`?${languageOnly}`), true);
  const saved = new URLSearchParams(preserveTeenActivityView("?savedFilter=legacy-id&age=16"));
  assert.equal(saved.get("savedFilter"), "legacy-id");
  saved.delete("savedFilter"); saved.delete("age"); // Explicit Clear filters detaches selection, not the archive.
  assert.equal(saved.toString(), "view=activities");
  assert.equal(hasLegacyTeenFilterParams(`?${saved}`), true);
  assert.equal(preserveTeenActivityView("?pathway=learning"), "?pathway=learning");
});


test("school hours, age, format and region narrow organizer records independently", () => {
  const rows = getCuratedYouthCatalogue().listings;
  function find(filters: Partial<typeof blankStudentFilters>) {
    return studentResults(rows, "volunteer", now, {...blankStudentFilters, ...filters}).matches.map(x => x.row);
  }
  assert.deepEqual(find({query:"chess", region:"York"}).map(row => row.id), ["newmarket-chess-mentor"]);
  assert.deepEqual(find({query:"chess", region:"Peel"}), []);
  assert(find({age:"16",query:"seniors"}).some(row => row.id === "tpl-seniors-e-connect"));
  assert(!find({age:"18"}).some(row => row.id === "tpl-seniors-e-connect"));
  assert(!find({grade:"12"}).some(row => row.id === "ofah-virtual-conservation-session-a-2027"));
  assert(find({grade:"10",delivery:"virtual"}).some(row => row.id === "ofah-virtual-conservation-session-a-2027"));
  assert(find({hoursOnly:true}).every(row => row.hours.status === "provider-stated"));
  assert.deepEqual(find({freeOnly:true}).map(row => row.id), ["toronto-cares-market","yres-volunteer-success-program"]);
  assert.equal(find({age:"14.2"}).length,0);
});

test("expired reviews show separate contacts only, never closed, future, conflicting or held records", () => {
  const rows = getCuratedYouthCatalogue().listings;
  const row = rows.find(x => x.id === "newmarket-chess-mentor")!;
  const later = "2027-01-15T17:00:00Z";
  const check = (sample: typeof row) => studentResults([sample], "volunteer", later, blankStudentFilters);
  assert.deepEqual(check(row).previous, [[row.sourceUrl,row.provider]]);
  assert.equal(check(row).matches.length,0);
  assert.equal(check({...row,reviewStatus:"hold"}).previous.length,0);
  assert.equal(check({...row,checkedAt:"2028-01-01T00:00:00Z"}).previous.length,0);
  assert.equal(check({...row,availability:{...row.availability,conflicting:true}}).previous.length,0);
  assert.equal(check({...row,availability:{...row.availability,closesAt:now}}).previous.length,0);
  assert.equal(studentResults(rows,"volunteer",later,{...blankStudentFilters, freeOnly:true}).previous.length,0);
  assert(!studentResults(rows, "learning", "2026-12-15T22:00:00Z", blankStudentFilters).matches.some(x => x.row.id.startsWith("uhn-")));
});
