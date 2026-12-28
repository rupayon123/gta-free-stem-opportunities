import notes from "./listingAdvice.json";
import type { Pathway, YouthListing } from "./model";

type Guidance = {group:string; action:string; note:string; reviewedAt:string; sourceUrl:string};
const advice = new Map<string,Guidance>(Object.entries(notes));
export function listingAdvice(row:YouthListing) {
  const entry=advice.get(row.id);
  // A changed review must not silently inherit old application instructions.
  return entry && entry.reviewedAt===row.checkedAt && entry.sourceUrl===row.sourceUrl ? entry : undefined;
}
export const roleGroups = [
  ["direct","Volunteer roles"],["match","Programs that match volunteers"],["group","Group volunteering"],
  ["inquiry","Check for openings"],["guide","Guides & directories"]
] as const;
export const fundingGroups = [
  ["scholarship","Scholarships & bursaries"],["admission","Automatic entrance awards"],
  ["competition","Competitions & prizes"],["aid","Aid for paid programs"],["guide","Funding guides"]
] as const;
export const groupsFor = (path:Pathway)=>path==="funding" ? fundingGroups : path==="volunteer" ? roleGroups : [];
export function adviceGroup(row:YouthListing) {
  const label=listingAdvice(row)?.group;
  if(label) return label;
  if(row.listingKind==="resource" || row.listingKind==="provider-directory") return "guide";
  if(row.pathway==="volunteer" && row.availability.status!=="open") return "inquiry";
  return "other";
}
