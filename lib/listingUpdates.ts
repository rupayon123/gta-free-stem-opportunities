import { matchesOpportunityAccessibility } from "./accessibilitySelection";
import type { SavedFilter } from "./savedFilters";
import type { LanguageCode, Opportunity } from "./types";
import { coordinatesFromPostal, filterOpportunities, haversineKm } from "./utils";

export const LISTING_UPDATES_KEY = "gta-stem-listing-updates-v1";
const maximumRememberedIds = 24000;
const maxClockSkew = 5 * 60 * 1000;
const maxSnapshotAge = 14 * 24 * 60 * 60 * 1000;

type Snapshot = { revision: string; knownIds: string[]; newIds: string[] };
export type ListingUpdateSettings = { version: 1; snapshot: Snapshot | null };
type Reader = Pick<Storage, "getItem">;

export function readListingUpdates(storage: Reader): ListingUpdateSettings | null {
  const raw = storage.getItem(LISTING_UPDATES_KEY);
  if (raw === null) return null;
  if (raw.length > 4_000_000) throw new Error("Invalid event update storage.");
  const settings: unknown = JSON.parse(raw);
  if (!isRecord(settings) || settings.version !== 1) throw new Error("Invalid event update version.");
  if (settings.snapshot === null) return { version: 1, snapshot: null };
  const snapshot = settings.snapshot;
  if (!isRecord(snapshot) || typeof snapshot.revision !== "string" || !Number.isFinite(Date.parse(snapshot.revision))
      || !isIdList(snapshot.knownIds) || !isIdList(snapshot.newIds)) throw new Error("Invalid event update snapshot.");
  const known = new Set(snapshot.knownIds);
  if (snapshot.newIds.some(id => !known.has(id))) throw new Error("Invalid event update snapshot.");
  return { version: 1, snapshot: { revision: snapshot.revision, knownIds: snapshot.knownIds, newIds: snapshot.newIds } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.length <= maximumRememberedIds
    && value.every(id => typeof id === "string" && id.length > 0 && id.length <= 140);
}

/** Compare only bytes from the same complete publication on both sides of the catalog split. */
export function trustedListingRevision(revision: string | undefined, bundledRevision: string, now: number) {
  if (!revision || revision !== bundledRevision) return undefined;
  const stamp = Date.parse(revision);
  return stamp >= now - maxSnapshotAge && stamp <= now + maxClockSkew ? revision : undefined;
}

export function nextListingUpdateSettings(settings: ListingUpdateSettings, revision: string, currentIds: string[]): ListingUpdateSettings {
  const previous = settings.snapshot;
  const stamp = Date.parse(revision);
  if (!Number.isFinite(stamp) || (previous && Date.parse(previous.revision) >= stamp)) return settings;
  const current = [...new Set(currentIds)];
  if (!isIdList(current) || !current.length) return settings;
  const currentSet = new Set(current);
  const previouslyKnown = new Set(previous?.knownIds);
  const pending = new Set(previous?.newIds);
  const knownIds = [...previouslyKnown].filter(id => !currentSet.has(id)).concat(current).slice(-maximumRememberedIds);
  const newIds = previous ? current.filter(id => pending.has(id) || !previouslyKnown.has(id)) : [];
  return { version: 1, snapshot: { revision, knownIds, newIds } };
}

export function listingUpdateMatches(
  items: Opportunity[], presets: SavedFilter[], language: LanguageCode, now = new Date().toISOString()
) {
  const matches = new Map<string, string[]>();
  if (!items.length) return matches;

  for (const { filters, highSchool, name, support } of presets) {
    const location = coordinatesFromPostal(filters.postalCode);
    const candidates = items.filter(item =>
      (!highSchool || (item.ages.min <= 17 && (item.ages.max ?? 99) >= 14))
      && (!location || item.virtual || haversineKm(location, item) <= filters.distanceKm)
      && matchesOpportunityAccessibility(item, support, now)
    );
    const eligible = filterOpportunities(candidates, filters, null, {
      includeNonPublic: true,
      searchLanguage: language,
      proximityResolved: Boolean(location)
    });
    for (const item of eligible) {
      const names = matches.get(item.id) ?? [];
      names.push(name);
      matches.set(item.id, names);
    }
  }
  return matches;
}
