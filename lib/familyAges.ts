import type { Filters } from "./types";

export const MAX_FAMILY_AGES = 12;
export function isAge(value: unknown): value is string {
  return typeof value === "string" && /^\d{1,2}(?:\.\d{1,2})?$/.test(value);
}

/** Preserve the original text field and keep extra ages as separate removable choices. */
export function selectedAges(filters: Filters): number[] {
  const ages = [...(filters.otherAges ?? [])];
  if (filters.age) ages.push(filters.age);
  return [...new Set(ages.filter(isAge).map(Number))];
}

export function withAges(filters: Filters, age: string, others: string[], any = false): Filters {
  const next = { ...filters, age };
  delete next.otherAges;
  delete next.matchAnyAge;
  if (others.length) next.otherAges = others;
  if (any && selectedAges(next).length > 1) next.matchAnyAge = true;
  return next;
}

/** Collapse numeric duplicates on save or navigation, never mid-keystroke (4 can become 40). */
export function uniqueAges(filters: Filters): Filters {
  const seen = new Set<number>();
  const others = (filters.otherAges ?? []).filter(value => {
    if (seen.has(Number(value))) return false;
    seen.add(Number(value));
    return true;
  });
  return withAges(filters, seen.has(Number(filters.age)) ? "" : filters.age, others, filters.matchAnyAge);
}

// A copied link still carries the selection. URL fragments are omitted from HTTP requests and referrers.
// The last slot represents the editable box. A trailing comma means its contents were pinned.
export function ageLink(filters: Filters, hash = "") {
  const { age, otherAges, matchAnyAge } = uniqueAges(filters);
  const parts = hash.replace(/^#/, "").split("&").filter(item => item && !item.startsWith("familyAges="));
  if (otherAges) parts.push(`familyAges=${matchAnyAge ? "any" : "all"}:${[...otherAges, age].join(",")}`);
  return { age: otherAges ? "" : age, hash: parts.length ? "#" + parts.join("&") : "" };
}

export function restoreFamily(filters: Filters, hash: string): Filters {
  const entries = new URLSearchParams(hash.replace(/^#/, "")).getAll("familyAges");
  if (entries.length !== 1 || entries[0].length > MAX_FAMILY_AGES * 6 + 4) return filters;
  const match = /^(all|any):([0-9.,]+)$/.exec(entries[0]);
  if (!match) return filters;
  const others = match[2].split(",");
  const age = others.pop() ?? "";
  if (!others.length || others.length >= MAX_FAMILY_AGES || !others.every(isAge) || (age && !isAge(age))) return filters;
  return uniqueAges(withAges(filters, age, others, match[1] === "any"));
}
