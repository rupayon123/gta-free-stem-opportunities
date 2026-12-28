import type {Opportunity} from "./types";
import {seriesEvidence} from "./seriesEvidence";

// Only group equivalent public sessions. Every date remains a distinct
// record so saving, calendars, reports and links always refer to that date.
const keys=new WeakMap<Opportunity,string>();
function key(row:Opportunity){
  const found=keys.get(row);
  if(found)return found;
  const value=JSON.stringify([row.title,row.provider,row.category,row.address,row.locationDetails,row.virtual,
    row.ageMin,row.ageMax,row.ageLabel,row.grades,row.volunteerHoursEligible,
    seriesEvidence(row.description,row.startDate) ?? row.description]);
  keys.set(row,value);
  return value;
}
export function groupSessions(rows:Opportunity[],separate=false) {
  const groups=new Map<string,Opportunity[]>();
  for(const row of rows) {
    const id=separate || !/^(tpl|markham)-rss-/.test(row.id) ? row.id:key(row);
    const current=groups.get(id);
    if(current)current.push(row);else groups.set(id,[row]);
  }
  return Array.from(groups.values(),items=>items.length>1 ?
    items.sort((a,b)=>Date.parse(a.startDate)-Date.parse(b.startDate)) : items);
}
