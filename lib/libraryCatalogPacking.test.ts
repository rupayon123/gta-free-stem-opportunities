import assert from "node:assert/strict";
import { test } from "node:test";
import { packLibraryRows, unpackLibraryRows } from "./libraryCatalogPacking";
import type { Opportunity } from "./types";

const source = "https://example.org/events/roboclub";
const checkedAt = "2026-11-29T16:00:00.000Z";
const fixture: Opportunity = {
  id: "synthetic-0", title: "ロボット研究会", organization: "Example Library", provider: "Example Library",
  description: "Synthetic example only.", summary: "Synthetic example only.", type: "Drop-in", category: "STEM",
  categories: ["STEM", "Coding & Robotics"], communityFocus: ["Open to all"], city: "Toronto", region: "Toronto",
  address: "", latitude: 43.6532, longitude: -79.3832, virtual: false, startDate: "2026-12-12",
  ageMin: 0, ageLabel: "Ages 0–18 months", ages: { min: 0 }, grades: [], language: ["en"], languages: ["en"],
  cost: "Free to join", sourceUrl: source, lastChecked: checkedAt, lastSeen: checkedAt, status: "active",
  accessibility: [], accessibilitySupport: {
    schemaVersion: 1,
    evidence: [{ category: "sensory-friendly", status: "on-request", scope: "provider-policy", sourceUrl: source,
      evidenceText: "Synthetic example: contact us about lowering the light level.", checkedAt, reviewStatus: "approved" }]
  },
  equipment: "", food: "", capacity: "", commitment: "", registrationUrl: source, providerContact: "",
  freeStatusProof: "The sample listing explicitly states that registration is free.", lastVerified: checkedAt,
  trustedSource: true, volunteerHoursEligible: false, coopEligible: false, paidPosition: false,
  tags: ["robotics"], sources: [{ label: "Sample provider", url: source, capturedAt: checkedAt, confidence: "high" }]
};
const sample: Opportunity[] = Array.from({ length: 8 }, (_, index) => ({
  ...fixture, id: `synthetic-${index}`,
  ...(index === 4 ? { ageMax: 1.5, ages: { min: 0, max: 1.5 }, endDate: "2026-12-14" } : {}),
  ...(index === 5 ? { accessibilitySupport: undefined } : {}),
  ...(index === 7 ? { title: "نادي الروبوتات", virtual: true } : {})
}));
const json = (value: unknown) => JSON.parse(JSON.stringify(value));
const packed = packLibraryRows(sample);

test("round trip keeps row order, proof, source URLs, Unicode, and optional or false values exactly", () => {
  const encoded = JSON.stringify(packed);
  const original = JSON.stringify(sample);
  assert.deepEqual(unpackLibraryRows(JSON.parse(encoded), sample.length), JSON.parse(original));
  assert.ok(Buffer.byteLength(encoded) < Buffer.byteLength(original) * 0.6);
});

test("reject unlisted producer fields and invalid row counts", () => {
  assert.throws(() => packLibraryRows([{ ...fixture, adminAuditTrail: [] }]));
  assert.throws(() => unpackLibraryRows(packed, sample.length + 1));
  assert.throws(() => unpackLibraryRows(packed, 15001));
});

test("reject unsafe dictionary indexes, widths, and externally chosen column names", () => {
  const dictionaryColumn = packed.dictionaries.findIndex(value => value !== null);
  for (const invalidIndex of [-1, 0.5, 90000]) {
    const changed = json(packed);
    changed.rows[0][dictionaryColumn] = invalidIndex;
    assert.throws(() => unpackLibraryRows(changed, sample.length));
  }
  const shortened = json(packed);
  shortened.rows[0].pop();
  assert.throws(() => unpackLibraryRows(shortened, sample.length));
  const arbitraryKeys = JSON.parse('{"__proto__":{"rows":[],"dictionaries":[]}}');
  assert.throws(() => unpackLibraryRows(arbitraryKeys, 0));
  assert.equal(Object.prototype.hasOwnProperty("rows"), false);
});
