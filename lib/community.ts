import type { Category, Filters, LanguageCode, Region } from "./types";
import { selectedAges } from "./familyAges";
import { matchesOrganizerText } from "./search";

/** No inferred venue, participant age or private meeting link. */
export type OrganizerProgram = {
  id:string; title:string; provider:string; startDate:string; endDate:string; applyBy?:string;
  series?:string; where:string; format:"Hybrid"|"In person"|"Online";
  ageRange?:[number,number]|"everyone"; audience:string; blackFocused?:boolean;
  categories:Category[]; cities:string[]; regions:Region[]; topics:string[];
  artwork:"science"|"code"|"engineering"|"ideas"; description:string; nextStep:string;
  sourceUrl:string; postUrl?:string;
  checkedAt:string; expiresAt:string;
};
export type ReviewedProgram = Omit<OrganizerProgram,"checkedAt"|"expiresAt"> & {reviewedAt:string};
export function currentProgram(row:OrganizerProgram, now:number) {
  const start=Date.parse(row.startDate);
  return start>now && Date.parse(row.endDate)>start && Date.parse(row.expiresAt)>now &&
    Date.parse(row.checkedAt)<=now && (!row.applyBy || Date.parse(row.applyBy)>now);
}
export function matchProgram(row:OrganizerProgram,filters:Filters,language:LanguageCode,teen=false) {
  if (filters.girlsFocused || filters.indigenousFocused || filters.volunteerHours || filters.coop ||
      filters.mentorship || filters.leadership || (filters.blackFocused && !row.blackFocused) ||
      (filters.category!=="All" && !row.categories.includes(filters.category)) ||
      (filters.city && !row.cities.includes(filters.city)) ||
      (filters.region!=="All" && !row.regions.includes(filters.region)) ||
      ((filters.nearMe || filters.postalCode) && row.format==="In person")) return false;
  const ages=selectedAges(filters), range=row.ageRange;
  if(range!=="everyone") {
    if(!range && (teen || ages.length)) return false;
    if(range) {
      if(teen && (range[1]<14 || range[0]>17)) return false;
      const fits=(age:number)=>range[0]<=age && range[1]>=Math.floor(age);
      if(ages.length && !(filters.matchAnyAge?ages.some(fits):ages.every(fits)))return false;
    }
  }
  return matchesOrganizerText(filters.query,language,[
    row.title,row.description,row.provider,row.where,row.format,row.ageRange ? row.audience : "","free STEM",
    ...row.cities,...row.regions,...row.topics
  ].join(" "),Boolean(filters.city || filters.nearMe || filters.postalCode));
}
