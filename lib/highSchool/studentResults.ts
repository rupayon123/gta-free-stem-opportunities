import { evaluateYouthListing, type Pathway, type YouthListing } from "./model";

export const blankStudentFilters = {
  query: "", region: "", delivery: "", grade: "", age: "", hoursOnly: false, freeOnly: false
};
export type StudentFilters = typeof blankStudentFilters;
export const studentRegions = ["Toronto", "York", "Peel", "Durham", "Halton"];
const fold = (text: string) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const synonyms: Record<string, string[]> = {
  remote: ["online", "virtual"], online: ["virtual", "online"], laptop: ["tablet", "computer"],
  computers: ["computer", "devices"], tutor: ["tutor", "read with", "mentor", "teach"],
  tutoring: ["tutor", "read with", "mentor", "teach"], outdoors: ["outdoor", "nature", "conservation"],
  environment: ["environment", "nature", "conservation"], library: ["librar"],
  coding: ["coding", "python", "build an app"], tech: ["tech", "device", "computer", "tablet"]
};

export function studentResults(listings: YouthListing[], pathway: Pathway, now: string, filters: StudentFilters) {
  const { query, age, grade, delivery, region, hoursOnly, freeOnly } = filters;
  const terms = fold(query).split(" ").filter(Boolean);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date(now));
  const validAge = age === "" || /^\d{1,2}$/.test(age);
  const previous = new Map<string, string>();
  const matches = [];
  for (const row of listings) {
    if (!validAge || row.pathway !== pathway || row.reviewStatus !== "approved" ||
      Date.parse(row.checkedAt) > Date.parse(now) || (region && !row.regions?.includes(region)) ||
      (hoursOnly && row.hours.status !== "provider-stated") ||
      (delivery && row.delivery !== delivery && row.delivery !== "hybrid")) continue;
    const intake = row.availability;
    if (intake.status === "closed" || intake.status === "conflicting" || intake.conflicting ||
      (intake.closesAt && Date.parse(intake.closesAt) <= Date.parse(now)) ||
      (intake.seasonEndsOn && intake.seasonEndsOn < today)) continue;
    const decision = evaluateYouthListing(row, { now, selectedAge: age ? Number(age) : undefined, selectedGrade: grade ? Number(grade) : undefined });
    if (decision.selectedAgeEligible === false || decision.selectedGradeEligible === false ||
      (freeOnly && !decision.freeBadge)) continue;
    const haystack = fold([row.provider, row.title, row.commitmentOriginal, row.audience.original,
      row.delivery, row.delivery === "hybrid" ? "online in person" : "", row.regions?.join(" "),
      row.availability.original, row.hours.original, row.audience.restrictions?.join(" ")].join(" "));
    if (!terms.every(term => (synonyms[term] ?? [term]).some(word => haystack.includes(word)))) continue;
    if (decision.teenHub) matches.push({ row, decision });
    // Ageing out never renews a review or puts old titles, dates or price claims in results.
    else if (!decision.evidenceCurrent && !hoursOnly && !freeOnly &&
      ["teen", "high-school"].includes(row.audience.context)) previous.set(row.sourceUrl, row.provider);
  }
  const currentLinks = new Set(matches.map(({row}) => row.sourceUrl));
  return { validAge, matches, previous: [...previous].filter(([url]) => !currentLinks.has(url)) };
}
