import assert from "node:assert/strict";
import test from "node:test";
import { getCuratedYouthCatalogue } from "./curatedCatalogue";
import { evaluateYouthListing, parseYouthListing, volunteerInterests } from "./model";
import { hasLegacyTeenFilterParams, preserveTeenActivityView } from "../explorerFilterParams";

import { blankStudentFilters, followUpNote, studentResults } from "./studentResults";

const now = "2026-12-29T17:00:00Z";
test("reviewed content never counts a programme intake or directory as an individual role", () => {
  const catalogue = getCuratedYouthCatalogue();
  assert.equal(catalogue.state, "ready"); assert(catalogue.listings.length >= 40);
  const decisions = catalogue.listings.map(row => evaluateYouthListing(row, { now }));
  const freeRoles = catalogue.listings.filter((_, i) => decisions[i].verifiedFreeRoles);
  for (const id of ["toronto-cares-market", "earth-rangers-teen-community-science", "cyber-seniors-online-mentor",
    "uplus-web-accessibility", "uplus-program-activities", "uplus-media"]) assert(freeRoles.some(row => row.id === id));
  assert(freeRoles.every(row => row.listingKind === "role" && row.cost.status === "no-fee-evidence" && row.availability.status === "open"));
  const roles = catalogue.listings.filter(row => row.listingKind === "role");
  assert(roles.length >= 47);
  assert(roles.every(row => row.pathway === "volunteer" && row.interests?.length && row.commitmentOriginal));
  assert.deepEqual(new Set(roles.flatMap(row => row.interests)), new Set(volunteerInterests));
  const freePrograms = catalogue.listings.filter((_,i)=>decisions[i].verifiedFreePrograms);
  assert.equal(freePrograms.length, 8);
  for(const id of ["eup-build-canada-2027","your-voice-is-power-2027"]) assert(freePrograms.some(row=>row.id===id));
  assert(!freePrograms.some(row=>row.id==="shad-summer-fee-assistance-2027"));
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
  const free = find({freeOnly:true});
  assert(free.some(row => row.id === "yres-volunteer-success-program"));
  assert(free.every(row => row.cost.status === "no-fee-evidence"));
  assert(!free.some(row => row.id === "stabl-elm-coding"), "Free training alone is insufficient");
  assert.equal(find({age:"14.2"}).length,0);
});

test("expired reviews show separate contacts only, never closed, future, conflicting or held records", () => {
  const rows = getCuratedYouthCatalogue().listings;
  const row = rows.find(x => x.id === "newmarket-chess-mentor")!;
  const later = "2027-01-29T17:00:00Z";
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

test("student interests combine with eligibility, source evidence, hours and intake", () => {
  const rows = getCuratedYouthCatalogue().listings;
  const get = (filter: Partial<typeof blankStudentFilters>) =>
    studentResults(rows, "volunteer", now, {...blankStudentFilters, ...filter});
  const ids = (filter: Partial<typeof blankStudentFilters>) => get(filter).matches.map(({row}) => row.id);
  assert(ids({interest:"Nature & animals",query:"volunteer with animals",age:"15",hoursOnly:true}).includes("twc-wildlife-support"));
  assert(!ids({query:"wildlife",age:"14"}).includes("twc-wildlife-support"));
  assert(ids({query:"coding", grade:"10", interest:"Technology"}).includes("stabl-elm-coding"));
  assert(!ids({interest:"Technology", accepting:true}).includes("richmond-hill-observatory"));
  assert(ids({query:"space",region:"York"}).includes("richmond-hill-observatory"));
  assert(ids({interest:"Art & media",delivery:"virtual",grade:"8",hoursOnly:true}).includes("ripple-wave-blog"));
  assert(!ids({interest:"Art & media",grade:"7"}).includes("ripple-wave-blog"));
  assert(!ids({interest:"Sports & recreation",age:"15"}).includes("toronto-marathon-info-2027"));
  for (const topic of volunteerInterests) {
    const sample = ids({interest: topic,age:"16"});
    assert(sample.length && new Set(sample).size === sample.length);
    assert.equal(sample.length, get({interest:"Technology",age:"16"}).totals.get(topic));
  }
  for (const region of ["Toronto","York","Peel","Durham","Halton"]) {
    assert(get({region}).matches.some(({row}) => row.listingKind === "role" &&
        !row.interests?.includes("Food support") && row.regions?.length === 1));
  }
  for (const interests of [[], ["Art"], ["Tutoring","Tutoring"], "Technology"]) {
    assert.throws(() => parseYouthListing({...rows[0],interests}));
  }
  const old = studentResults(rows,"volunteer","2027-01-29T17:00:00Z",{...blankStudentFilters,accepting:true});
  assert.equal(old.matches.length + old.previous.length,0);
});

test("first results include practical fee-confirmed choices outside food service", () => {
  const rows = getCuratedYouthCatalogue().listings;
  const get = (patch: Partial<typeof blankStudentFilters>) => studentResults(rows, "volunteer", now,
    {...blankStudentFilters,freeOnly:true,hoursOnly:true,...patch}).matches.map(({row}) => row.id);
  assert(get({age:"13",interest:"Nature & animals"}).includes("earth-rangers-teen-community-science"));
  assert(!get({age:"12"}).includes("earth-rangers-teen-community-science"));
  assert(get({region:"York",interest:"Technology",age:"14"}).includes("uplus-web-accessibility"));
  assert(!get({region:"Halton"}).includes("uplus-web-accessibility"));
  assert(get({delivery:"virtual",interest:"Tutoring"}).includes("cyber-seniors-online-mentor"));
  assert.equal(get({query:"volunteering with animals",age:"13"}).length,1);
});

test("everyday searches use eligibility, volunteer actions and fee evidence",()=>{
  const {listings}=getCuratedYouthCatalogue();
  const search=(query:string)=>studentResults(listings,"volunteer",now,{...blankStudentFilters,query}).matches;
  assert.equal(search("volunteer opportunities").length,search("").length);
  assert(search("volunteer opportunities with animals for 16 year olds").some(({row})=>row.id==="twc-wildlife-support"));
  assert(!search("volunteer opportunities with animals for 14 year olds").some(({row})=>row.id==="twc-wildlife-support"));
  assert(search("free volunteering").every(({decision})=>decision.freeBadge));
  assert(studentResults(listings,"funding",now,{...blankStudentFilters,query:"scholarships for grade 11"}).matches.length);
});

test("provider names still match when a word doubles as a topic alias", () => {
  const { listings } = getCuratedYouthCatalogue();
  for (const query of ["Ontario Tech", "Ontario Tech University"]) {
    const { matches } = studentResults(listings, "funding", now, { ...blankStudentFilters, query });
    assert.equal(matches[0]?.row.id, "ontario-tech-first-robotics");
  }
  const tech = studentResults(listings, "volunteer", now, { ...blankStudentFilters, query: "tech" });
  assert(tech.matches.some(({ row }) => row.id === "cyber-seniors-online-mentor"));
});

test("free intake excludes guides, unconfirmed availability, paid study and registration after the free cutoff", () => {
  const { listings } = getCuratedYouthCatalogue();
  for (const pathway of ["funding", "learning", "leadership-careers", "volunteer"] as const) {
    const { matches } = studentResults(listings, pathway, now, { ...blankStudentFilters, freeOnly: true });
    assert(matches.length > 0);
    assert(matches.every(({ row, decision }) => decision.freeBadge && row.cost.status === "no-fee-evidence" &&
      !["resource", "provider-directory"].includes(row.listingKind) && ["open", "upcoming"].includes(decision.effectiveStatus)));
  }
  const essay = listings.find(row => row.id === "horizon-essay-free-entry-2027")!;
  const after = "2027-01-18T14:00:00Z";
  const results = studentResults([essay], "funding", after, blankStudentFilters);
  assert.equal(results.matches.length, 0);
  assert.deepEqual(results.followUps.map(step => step.date), ["2027-01-24"]);
  assert.match(followUpNote(essay), /Late registration costs \$5/);
  assert(!followUpNote({ ...essay, checkedAt: after }).includes("$5"));
  for (const filters of [{ freeOnly: true }, { accepting: true }, { query: "free" }]) {
    const filtered = studentResults([essay], "funding", after, { ...blankStudentFilters, ...filters });
    assert.equal(filtered.matches.length + filtered.followUps.length, 0);
  }
});
