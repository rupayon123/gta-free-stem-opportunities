import { snapshotDigest, type Check } from "../community";
import { programs } from "../organizer-programs";

// Evidence for the tests' historical clock, independent of scheduled page checks.
export const checkedAt = "2026-12-29T15:00:00.000Z";
export const communityChecks: Check[] = programs.map(row => ({
  id: row.id, url: row.sourceUrl, status: 200, state: "matched", checkedAt,
  digest: snapshotDigest(row), ...(row.postUrl ? { postUrl: row.postUrl } : {})
}));
