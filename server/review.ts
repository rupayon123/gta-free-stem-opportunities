import { providerLookup } from "./links";
import { latest } from "./checks";
import type { DatabaseSync } from "node:sqlite";
import bundled from "../lib/highSchool/curatedListings.json";
import { evaluateYouthListing, parseYouthCatalogue, type YouthListing } from "../lib/highSchool/model";
import { validId } from "./store";

const day = 86_400_000;
const builtIn = parseYouthCatalogue(bundled);
const registered = new Map(builtIn.map(row=>[row.id,row.sourceUrl]));
const primary = new Set(registered.values());

// A local override must use only public fields. Do not pass through private
// notes or other extra properties from a spreadsheet or third-party feed.
function knownFields(object: object, allowed: string) {
  const fields = allowed.split(" ");
  if (Object.keys(object).some(key => !fields.includes(key))) throw new Error("Unknown catalogue field.");
}

export function replaceCatalogue(db: DatabaseSync, raw: string, now = Date.now()) {
  if (Buffer.byteLength(raw) > 1_000_000) throw new Error("Snapshot exceeds one megabyte.");
  const rows = parseYouthCatalogue(JSON.parse(raw));
  const linkCheck=providerLookup(latest(db,"students"));
  if (!rows.length) throw new Error("Refusing an empty snapshot.");
  for (const row of rows) {
    if (!validId.test(row.id) || Date.parse(row.checkedAt) > now) throw new Error("Invalid ID or future review.");
    if (row.reviewStatus==="approved" && (!primary.has(row.sourceUrl) || (registered.has(row.id) && registered.get(row.id)!==row.sourceUrl) || !linkCheck(row.sourceUrl))) throw new Error("Review the organizer URL before importing an approved record.");
    knownFields(row, "schemaVersion id listingKind pathway title provider sourceUrl checkedAt reviewStatus audience cost availability hours regions delivery commitmentOriginal interests fundingSummary");
    knownFields(row.audience, "context original ageMin ageMax grades residency restrictions");
    knownFields(row.cost, "status original requiredCosts");
    row.cost.requiredCosts.forEach(cost => knownFields(cost, "description mandatory amount currency"));
    knownFields(row.availability, "status original conflicting opensAt closesAt seasonEndsOn milestones");
    row.availability.milestones?.forEach(step => knownFields(step, "label date"));
    knownFields(row.hours, "status minutes original");
  }
  // A single statement makes activation atomic, even while the server is running.
  db.prepare("INSERT OR REPLACE INTO catalogue (slot, snapshot) VALUES (1, ?)").run(JSON.stringify(rows));
}

export function activeCatalogue(db: DatabaseSync, now: number) {
  const linkCheck=providerLookup(latest(db,"students"));
  const override = db.prepare("SELECT snapshot FROM catalogue WHERE slot = 1").get();
  const rows = override ? parseYouthCatalogue(JSON.parse(String(override.snapshot))) : builtIn;
  const listings = rows.filter(row => row.reviewStatus === "approved" && primary.has(row.sourceUrl) && !!linkCheck(row.sourceUrl) && Date.parse(row.checkedAt) <= now);
  return { listings, linkCheck, asOf: new Date(now).toISOString(), source: override ? "local" : "bundled",
    held: rows.filter(row => row.reviewStatus === "hold" || !linkCheck(row.sourceUrl)).length,
    future: rows.filter(row => row.reviewStatus === "approved" && Date.parse(row.checkedAt) > now).length };
}

export function reviewReport(catalogue: ReturnType<typeof activeCatalogue>) {
  const { listings, linkCheck, asOf, source, held, future } = catalogue;
  const now = Date.parse(asOf);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date(now));
  // Date-only milestones do not imply a specific hour or an application close.
  const lastDay = new Date(Date.parse(today) + 30 * day).toISOString().slice(0, 10);
  const queue = listings.map((row: YouthListing) => {
    const decision = evaluateYouthListing(row, { now: asOf });
    const reviewDue = Date.parse(row.checkedAt) + 30 * day;
    const { closesAt, seasonEndsOn, status, conflicting } = row.availability;
    const deadline = closesAt ? Date.parse(closesAt) : null;
    const closed = status === "closed" || (deadline !== null && deadline <= now) || !!(seasonEndsOn && seasonEndsOn < today);
    const issue = conflicting || status === "conflicting";
    return {
      id: row.id, sourceUrl: row.sourceUrl, pathway: row.pathway, checkedAt: row.checkedAt, pageCheckedAt:linkCheck(row.sourceUrl),
      reviewDueAt: new Date(reviewDue).toISOString(), closesAt: closesAt ?? null,
      stale: !decision.evidenceCurrent, expiresIn7Days: decision.evidenceCurrent && reviewDue <= now + 7 * day,
      closed, conflicting: issue,
      milestonesIn30Days: closed || issue ? [] : (row.availability.milestones ?? [])
        .filter(step => step.date >= today && step.date <= lastDay),
      dueIn30Days: !closed && !issue && deadline !== null && deadline <= now + 30 * day
    };
  }).sort((a, b) => a.reviewDueAt.localeCompare(b.reviewDueAt));
  return {
    asOf, source, counts: {
      approved: listings.length, held, future,
      stale: queue.filter(item => item.stale).length,
      expiresIn7Days: queue.filter(item => item.expiresIn7Days).length,
      deadlines: queue.filter(item => item.closesAt).length,
      dueIn30Days: queue.filter(item => item.dueIn30Days).length,
      milestonesIn30Days: queue.reduce((count, item) => count + item.milestonesIn30Days.length, 0),
      closed: queue.filter(item => item.closed).length,
      conflicting: queue.filter(item => item.conflicting).length
    }, queue
  };
}
