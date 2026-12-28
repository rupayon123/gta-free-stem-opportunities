import assert from "node:assert/strict";
import { sourceOpportunities } from "./data";
import { DEFAULT_FILTERS, filtersFromUrl } from "./explorerFilters";
import { ageLink, selectedAges, withAges } from "./familyAges";
import { listingUpdateMatches } from "./listingUpdates";
import { readSavedFilters, saveNamedFilter } from "./savedFilters";
import { filterOpportunities } from "./utils";

const events = [
  { ...sourceOpportunities[0], id: "all", ages: { min: 4, max: 16 } },
  { ...sourceOpportunities[0], id: "kids", ages: { min: 4, max: 10 } },
  { ...sourceOpportunities[0], id: "teens", ages: { min: 13 } },
  { ...sourceOpportunities[0], id: "baby", ages: { min: 0, max: 0.5 } }
];
const ids = (filters: typeof DEFAULT_FILTERS) =>
  filterOpportunities(events, filters, null, { includeNonPublic: true }).map(event => event.id);
const all = withAges(DEFAULT_FILTERS, "16", ["4", "10"]);
const any = withAges(all, "16", ["4", "10"], true);
assert.deepEqual(ids(all), ["all"]);
assert.deepEqual(ids(any), ["all", "kids", "teens"]);
assert.deepEqual(ids({ ...all, city: "Elsewhere" }), []);
assert.deepEqual(ids(filtersFromUrl({}, "?age=0.5")), ["baby"]);
assert.deepEqual(ids(filtersFromUrl({}, "?age=0")), ["baby"]);
assert.deepEqual(withAges(any, "", []), DEFAULT_FILTERS);
assert.deepEqual(selectedAges(withAges(all, "4.0", ["4"])), [4]);
const audience = [
  { ...events[0], id: "unknown", ages: { min: 0 }, ageLabel: undefined, grades: [], tags: ["youth"] },
  { ...events[0], id: "all-ages", ages: { min: 0 }, ageLabel: undefined, grades: [], tags: ["All ages"] },
  { ...events[0], id: "zero", ages: { min: 0, max: 16 } },
  { ...events[0], id: "bad", ages: { min: NaN } },
  { ...events[0], id: "reverse", ages: { min: 13, max: 10 } }
];
for (const selection of [all, any, { ...DEFAULT_FILTERS, age:"4" }]) {
  assert.deepEqual(filterOpportunities(audience, selection, null, { includeNonPublic: true }).map(x => x.id), ["all-ages", "zero"]);
}
assert.equal(filterOpportunities(audience, DEFAULT_FILTERS, null, { includeNonPublic: true }).length, 5);
for (const malformed of ["any:NaN,10", "any:4,,10", "any:4,100", "any:4,-2", "unknown:4,10", "all:4,10&familyAges=any:4,10", "any:" + "4,".repeat(12)]) {
  assert.deepEqual(filtersFromUrl({}, "?age=4", "#familyAges=" + malformed), { ...DEFAULT_FILTERS, age: "4" });
}
for (const filters of [all, any, withAges(all, "", ["4", "10"]), withAges(all,"",["0"]), withAges(all,"0.5",["0"])]) {
  const link = ageLink(filters, "#discover");
  assert.equal(link.age, "");
  const url = new URL("https://example.test/opportunities/?view=activities" + link.hash);
  assert.equal(url.search, "?view=activities");
  assert.deepEqual(filtersFromUrl({}, url.search, url.hash), filters);
  assert.deepEqual(ageLink(filters, url.hash), link);
  assert.deepEqual(ageLink(DEFAULT_FILTERS, url.hash), { age: "", hash: "#discover" });
}
assert.deepEqual(ageLink(withAges(all, "4", [])), { age: "4", hash: "" });
assert.deepEqual(filtersFromUrl({}, "", "#familyAges=any:4,04,4.0"), withAges(all, "", ["4"]));
assert.deepEqual(filtersFromUrl(all, "?age=0"), withAges(all, "0", []));
let stored: string | null = null;
const storage = { getItem: () => stored, setItem: (_key: string, next: string) => { stored = next; } };
saveNamedFilter(storage, { name: "Everyone", filters: all, highSchool: false });
saveNamedFilter(storage, { name: "Any child", filters: any, highSchool: false });
const saved = readSavedFilters(storage);
assert.deepEqual(saved.map(preset => preset.filters), [all, any]);
const matches = listingUpdateMatches(events, saved, "en");
assert.deepEqual(matches.get("all"), ["Everyone", "Any child"]);
assert.deepEqual(matches.get("teens"), ["Any child"]);
assert.equal(matches.has("baby"), false);
const duplicate = saveNamedFilter(storage, { name: "Duplicate", filters: withAges(all, "4.0", ["4", "04"], true), highSchool: false });
assert.deepEqual(duplicate[2].filters, withAges(all, "", ["4"]));
const previous = stored;
assert.throws(() => saveNamedFilter(storage, {
  name: "Invalid", filters: { ...all, otherAges: ["-2"] }, highSchool: false
}));
assert.equal(stored, previous);
console.log("PASS family ages, single-age URLs, local presets, combined filtering and overlapping listing updates");
