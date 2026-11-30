import type { Opportunity } from "./types";

// The v2 column order is part of the format. Keep the browser projection's
// audited fields only and reject new fields until the format is reviewed.
const fields = [
  "id", "title", "organization", "provider", "description", "summary", "type", "category", "categories",
  "communityFocus", "city", "region", "address", "latitude", "longitude", "virtual", "startDate", "endDate",
  "deadline", "ageMin", "ageMax", "ageLabel", "ages", "grades", "language", "languages", "cost", "sourceUrl",
  "lastChecked", "lastSeen", "status", "accessibility", "accessibilitySupport", "equipment", "food", "capacity",
  "commitment", "registrationUrl", "providerContact", "freeStatusProof", "lastVerified", "trustedSource",
  "volunteerHoursEligible", "coopEligible", "paidPosition", "tags", "sources"
] as const satisfies readonly (keyof Opportunity)[];
const fieldNames = new Set<string>(fields);
const scalarFields = new Set<keyof Opportunity>([
  "latitude", "longitude", "ageMin", "ageMax", "virtual", "trustedSource", "volunteerHoursEligible",
  "coopEligible", "paidPosition"
]);
const maxRows = 15000;

type PackedLibraryRows = { dictionaries: (unknown[] | null)[]; rows: unknown[][] };

export function packLibraryRows(rows: readonly Opportunity[]): PackedLibraryRows {
  if (rows.length > maxRows) throw new Error("Library catalog has too many rows to pack.");
  const values = rows.map(row => {
    if (Object.keys(row).some(key => !fieldNames.has(key))) throw new Error("Library catalog contains a field outside the packing schema.");
    return fields.map(field => {
      const value = Object.hasOwn(row, field) ? row[field] : undefined;
      if (value === null || (!scalarFields.has(field) && typeof value === "number")) {
        throw new Error(`Library catalog has an invalid value for ${field}.`);
      }
      return value ?? null;
    });
  });

  const dictionaries = fields.map((field, column) => {
    if (scalarFields.has(field)) return null;
    const counts = new Map<string, number>();
    for (const row of values) {
      const value = row[column];
      if (value === null) continue;
      const serialized = JSON.stringify(value);
      if (serialized.length >= 12) counts.set(serialized, (counts.get(serialized) ?? 0) + 1);
    }
    const repeated = [...counts].filter(([, count]) => count >= 3).map(([serialized]) => serialized);
    if (!repeated.length) return null;
    return {
      values: repeated.map(serialized => JSON.parse(serialized) as unknown),
      indexes: new Map(repeated.map((serialized, index) => [serialized, index]))
    };
  });

  return {
    dictionaries: dictionaries.map(dictionary => dictionary?.values ?? null),
    rows: values.map(row => row.map((value, column) =>
      dictionaries[column]?.indexes.get(JSON.stringify(value)) ?? value
    ))
  };
}

function invalid(): never { throw new Error("Invalid packed library catalog."); }

export function unpackLibraryRows(packed: unknown, expectedCount: number): unknown[] {
  if (!Number.isSafeInteger(expectedCount) || expectedCount < 0 || expectedCount > maxRows) return invalid();
  if (!packed || typeof packed !== "object" || Array.isArray(packed)
      || !Object.hasOwn(packed, "dictionaries") || !Object.hasOwn(packed, "rows")) return invalid();
  const { dictionaries, rows } = packed as Partial<PackedLibraryRows>;
  if (!Array.isArray(dictionaries) || dictionaries.length !== fields.length
      || !Array.isArray(rows) || rows.length !== expectedCount) return invalid();

  for (const [column, dictionary] of dictionaries.entries()) {
    if (dictionary === null) continue;
    if (scalarFields.has(fields[column]) || !Array.isArray(dictionary)
        || !dictionary.length || dictionary.length > Math.floor(expectedCount / 3)
        || dictionary.some(value => value === null || (typeof value !== "string" && typeof value !== "object"))) return invalid();
  }

  return rows.map(row => {
    if (!Array.isArray(row) || row.length !== fields.length) return invalid();
    const unpacked: Record<string, unknown> = {};
    for (const [column, field] of fields.entries()) {
      const value = row[column];
      if (value === null) continue;
      if (value === undefined) return invalid();
      if (!scalarFields.has(field) && typeof value === "number") {
        const dictionary = dictionaries[column];
        if (!dictionary || !Number.isSafeInteger(value) || value < 0 || value >= dictionary.length
            || !Object.hasOwn(dictionary, value)) return invalid();
        unpacked[field] = dictionary[value];
      } else {
        unpacked[field] = value;
      }
    }
    return unpacked;
  });
}
