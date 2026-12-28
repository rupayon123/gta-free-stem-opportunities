import { adviceGroup, listingAdvice } from "./advice";
import { evaluateYouthListing, type Pathway, type VolunteerInterest, type YouthListing } from "./model";

export const blankStudentFilters = {
  query: "", group:"", interest: "" as VolunteerInterest | "", accepting: false, region: "", delivery: "", grade: "", age: "", hoursOnly: false, freeOnly: false
};
export type StudentFilters = typeof blankStudentFilters;
export const studentRegions = ["Toronto", "York", "Peel", "Durham", "Halton"];
const fold = (text: string) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const synonyms: Record<string, string[]> = {
  scholarship: ["scholarship","award","prize","bursary"], scholarships: ["scholarship","award","prize","bursary"],
  remote: ["online", "virtual"], online: ["virtual", "online"], laptop: ["tablet", "computer"],
  computers: ["computer", "devices"], tutor: ["tutor", "read with", "mentor", "teach"],
  tutoring: ["tutor", "read with", "mentor", "teach"], outdoors: ["outdoor", "nature", "conservation"],
  environment: ["environment", "nature", "conservation"], library: ["librar"],
  engineering: ["engineering","engineer","stem outreach"], stem: ["stem","science","engineering","mathematics","math","computer","coding","robotics"],
  bursaries:["bursaries","bursary"], computerscience:["computer science","coding","programming"], computer:["computer","technology","devices"],
  accessible:["accessibility","accessible"], mentoring:["mentor","tutor"], mentor:["mentor","tutor"],
  coding: ["coding", "code with", "python", "programming", "build an app"], tech: ["technology", "device", "computer", "tablet"],
  animals: ["animal", "wildlife"], animal: ["animal", "wildlife"], wildlife: ["wildlife", "wild animals"],
  art: ["art media", "artwork", "artist", "craft", "draw"], arts: ["art media", "craft", "draw"],
  writing: ["writing", "write", "reviewer", "editor"], filmmaking: ["film", "video"],
  science: ["science", "stem outreach", "astronomy", "observatory", "biodiversity"],
  space: ["astronomy", "observatory"], sport: ["sport", "athlete"], sports: ["sport", "athlete"],
  seniors: ["senior", "older adult", "care home"], kids: ["kid", "child", "younger student"],
  tecnology: ["technology"], technolgy: ["technology"], libary: ["librar"], librarry: ["librar"],
  tutering: ["tutor", "read with", "mentor", "teach"], volunter: ["volunteer"],
  "动物": ["wildlife", "animal"], "编程": ["coding", "code with"], "辅导": ["tutor", "teach"],
  benevolat: ["volunteer"], animaux: ["animal", "wildlife"],
  tutorat: ["tutor", "teach"], aines: ["senior", "older adult"], deportes: ["sport", "athlete"]
};

// Use the same reviewed source and timestamp guard as the listing's main instructions.
export function followUpNote(row: YouthListing) {
  const advice = listingAdvice(row);
  return advice && "followUp" in advice && typeof advice.followUp === "string"
    ? advice.followUp
    : "The first deadline has passed. Check the organizer’s instructions for the remaining steps.";
}

export function studentResults(listings: YouthListing[], pathway: Pathway, now: string, filters: StudentFilters) {
  const { query, age, grade, delivery, region, hoursOnly, freeOnly } = filters;
  const rawQuery = fold(query);
  const requestedGrade = /\b(?:grade|gr) (1[0-2]|[7-9])\b/.exec(rawQuery)?.[1];
  const requestedAge = /\b(\d{1,2}) (?:year olds?|years? old|yo)\b/.exec(rawQuery)?.[1];
  const requireFree = freeOnly || /\b(?:free|no fee)\b/.test(rawQuery);
  const words = rawQuery.replace(/\b(?:grade|gr) (?:1[0-2]|[7-9])\b|\b\d{1,2} (?:year olds?|years? old|yo)\b|\b(?:free|no fee)\b/g," ")
    .replace(/\bcomputer science\b/g,"computerscience").split(" ").filter(Boolean);
  const specific = words.filter(word => !["for","with","to","a","at","the","in","near","and","volunteer","volunteering","opportunities","hours"].includes(word));
  const terms = specific;
  const { interest, accepting } = filters;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date(now));
  const validAge = age === "" || /^\d{1,2}$/.test(age);
  const previous = new Map<string, string>();
  const matches = [];
  const followUps: {row:YouthListing;label:string;date:string}[] = [];
  const totals = new Map<VolunteerInterest, number>();
  for (const row of listings) {
    if ((filters.group && adviceGroup(row)!==filters.group) || (requestedGrade && grade && requestedGrade!==grade) || (requestedAge && age && requestedAge!==age)) continue;
    if (!validAge || row.pathway !== pathway || row.reviewStatus !== "approved" ||
      Date.parse(row.checkedAt) > Date.parse(now) || (region && !row.regions?.includes(region)) ||
      (hoursOnly && row.hours.status !== "provider-stated") ||
      (delivery && row.delivery !== delivery && row.delivery !== "hybrid")) continue;
    const intake = row.availability;
    if (intake.status === "closed" || intake.status === "conflicting" || intake.conflicting ||
      (intake.seasonEndsOn && intake.seasonEndsOn < today)) continue;
    const decision = evaluateYouthListing(row, { now, selectedAge: age || requestedAge ? Number(age || requestedAge) : undefined, selectedGrade: grade || requestedGrade ? Number(grade || requestedGrade) : undefined });
    if (decision.selectedAgeEligible === false || decision.selectedGradeEligible === false ||
      (accepting && decision.effectiveStatus !== "open") || (requireFree && !decision.freeBadge)) continue;
    const guidance = listingAdvice(row);
    const haystack = fold([row.pathway, guidance?.note, guidance?.group, row.listingKind==="role" ? "volunteer role" : "", row.interests?.join(" "), row.provider, row.title, row.fundingSummary, row.commitmentOriginal, row.audience.original,
      row.delivery, row.delivery === "hybrid" ? "online in person" : "", row.regions?.join(" "),
      row.availability.original, row.hours.original, row.audience.restrictions?.join(" ")].join(" "));
    // Keep literal names like “Ontario Tech” valid when the last word also has topic aliases.
    const name = " " + fold(row.provider + " " + row.title) + " ";
    if (!terms.every(term => name.includes(" " + term + " ") ||
      (Object.hasOwn(synonyms, term) ? synonyms[term] : [term]).some(word => haystack.includes(word)))) continue;
    if (intake.closesAt && Date.parse(intake.closesAt) <= Date.parse(now)) {
      // A later deadline can cover references, submission or paid registration, never a new free intake.
      if (pathway === "funding" && decision.teenHub && !interest && !requireFree && !accepting) {
        const closedDay = new Intl.DateTimeFormat("en-CA", {timeZone:"America/Toronto"}).format(new Date(intake.closesAt));
        for (const step of intake.milestones ?? []) {
          if (step.date > closedDay && step.date >= today) followUps.push({row,...step});
        }
      }
      continue;
    }
    if (decision.teenHub) {
      // Counts reflect the other filters so students can switch interests without starting over.
      for (const topic of row.interests ?? []) totals.set(topic, (totals.get(topic) ?? 0) + 1);
      if (!interest || row.interests?.includes(interest)) matches.push({ row, decision });
    }
    // Ageing out never renews a review or puts old titles, dates or price claims in results.
    else if (!decision.evidenceCurrent && (!interest || row.interests?.includes(interest)) && !hoursOnly && !requireFree && !filters.group &&
      ["teen", "high-school"].includes(row.audience.context)) previous.set(row.sourceUrl, row.provider);
  }
  // A direct organization or title hit outranks an incidental mention in instructions.
  if(terms.length) {
    const score = (row:YouthListing) => {
      const important = fold(row.title+" "+row.provider);
      return terms.filter(term=>important.includes(term)).length;
    };
    matches.sort((a,b)=>score(b.row)-score(a.row));
  }
  const currentLinks = new Set(matches.map(({row}) => row.sourceUrl));
  return { validAge, matches, totals, followUps: followUps.sort((a,b)=>a.date.localeCompare(b.date)), previous: [...previous].filter(([url]) => !currentLinks.has(url)) };
}
