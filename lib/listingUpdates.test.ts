import assert from "node:assert/strict";
import { test } from "node:test";
import { sourceOpportunities } from "./data";
import { DEFAULT_FILTERS } from "./explorerFilters";
import { LISTING_UPDATES_KEY, listingUpdateMatches, nextListingUpdateSettings, readListingUpdates, trustedListingRevision, type ListingUpdateSettings } from "./listingUpdates";
import type { SavedFilter } from "./savedFilters";
import type { AccessibilitySupport } from "./accessibilitySupport";

const first = "2026-11-29T15:00:00.000Z";
const next = "2026-11-30T15:00:00.000Z";
const later = "2026-12-01T15:00:00.000Z";
const now = Date.parse(next);
const enabled: ListingUpdateSettings = { version: 1, snapshot: null };
const existing = nextListingUpdateSettings(enabled, first, ["event-a", "event-b"]);

test("the first trusted catalog quietly remembers its IDs", () => {
  assert.deepEqual(existing.snapshot, { revision: first, knownIds: ["event-a", "event-b"], newIds: [] });
  assert.equal(nextListingUpdateSettings(existing, first, ["event-x"]), existing);
  assert.equal(nextListingUpdateSettings(existing, next, []), existing);
});

test("new events appear once and an older or disappearing listing cannot replay", () => {
  const updated = nextListingUpdateSettings(existing, next, ["event-a", "event-c", "event-c"]);
  assert.deepEqual(updated.snapshot?.newIds, ["event-c"]);
  assert.equal(nextListingUpdateSettings(updated, first, ["event-z"]), updated);
  const laterUpdate = nextListingUpdateSettings(updated, later, ["event-b", "event-c", "event-d"]);
  assert.deepEqual(laterUpdate.snapshot?.newIds, ["event-c", "event-d"]);

  const seen: ListingUpdateSettings = { version: 1, snapshot: { ...updated.snapshot!, newIds: [] } };
  assert.deepEqual(nextListingUpdateSettings(seen, later, ["event-b", "event-c", "event-d"]).snapshot?.newIds, ["event-d"]);
});

test("stale, future, partial and mixed-deployment snapshots cannot advance update state", () => {
  assert.equal(trustedListingRevision(undefined, next, now), undefined);
  assert.equal(trustedListingRevision(first, next, now), undefined);
  assert.equal(trustedListingRevision(later, later, now), undefined);
  assert.equal(trustedListingRevision(first, first, Date.parse("2026-12-20")), undefined);
  assert.equal(trustedListingRevision(next, next, now), next);
});

test("enabled and seen state survive reload, while malformed entries fail closed", () => {
  const storage = new Map<string, string>();
  const read = { getItem: (key: string) => storage.get(key) ?? null };
  assert.equal(readListingUpdates(read), null);
  storage.set(LISTING_UPDATES_KEY, JSON.stringify(existing));
  assert.deepEqual(readListingUpdates(read), existing);
  storage.set(LISTING_UPDATES_KEY, JSON.stringify({ ...existing, snapshot: { ...existing.snapshot!, newIds: ["unknown"] } }));
  assert.throws(() => readListingUpdates(read));
});

test("a listing matching two named filters is one result with both labels", () => {
  const seed = { ...sourceOpportunities[0], id: "robotics", title: "Robotics Club", city: "Toronto", ages: { min: 6, max: 11 } };
  const presets: SavedFilter[] = [
    { id: "one", name: "Downtown robotics", filters: { ...DEFAULT_FILTERS, city: "Toronto", query: "robotics" }, highSchool: false, createdAt: first, updatedAt: first },
    { id: "two", name: "Age 8", filters: { ...DEFAULT_FILTERS, age: "8" }, highSchool: false, createdAt: first, updatedAt: first },
    { id: "three", name: "High school", filters: DEFAULT_FILTERS, highSchool: true, createdAt: first, updatedAt: first },
    { id: "four", name: "Different city", filters: { ...DEFAULT_FILTERS, city: "Brampton" }, highSchool: false, createdAt: first, updatedAt: first }
  ];
  const matches = listingUpdateMatches([seed], presets, "en");
  assert.deepEqual([...matches], [["robotics", ["Downtown robotics", "Age 8"]]]);
});

test("saved accessibility filters require current reviewed event evidence", () => {
  const seed = { ...sourceOpportunities[0], id: "example-a", accessibilitySupport: undefined };
  const evidence: AccessibilitySupport = {
    schemaVersion: 1,
    evidence: [{
      category: "sensory-friendly", status: "provided", scope: "activity",
      sourceUrl: "https://example.org/event-b", evidenceText: "Synthetic fixture: the event uses lowered lighting.",
      checkedAt: next, reviewStatus: "approved"
    }]
  };
  const reviewed = { ...seed, id: "example-b", accessibilitySupport: evidence };
  const preset: SavedFilter = {
    id: "one", name: "Local family filter", filters: DEFAULT_FILTERS,
    highSchool: false, createdAt: first, updatedAt: first,
    support: { schemaVersion: 1, categories: ["sensory-friendly"], includeOnRequest: false }
  };
  assert.deepEqual([...listingUpdateMatches([seed, reviewed], [preset], "en", next)], [["example-b", ["Local family filter"]]]);
  assert.equal(listingUpdateMatches([reviewed], [preset], "en", "2027-01-02T15:00:00.000Z").size, 0);
});
