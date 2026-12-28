import { createHash } from "node:crypto";
import { currentProgram, type OrganizerProgram, type ReviewedProgram } from "../lib/community";
import { programs } from "./organizer-programs";
import status from "./community-status.json";

export interface Check {
  id:string; url:string; digest:string; checkedAt:string; status:number; state:string;
  postUrl?:string;
}

export const snapshotDigest=(item:ReviewedProgram)=>createHash("sha256").update(JSON.stringify(item)).digest("hex");

export function communityCatalogue(now:number,reviews:Check[]=status,approved=programs) {
  const seen=new Set<string>();
  const visible:OrganizerProgram[]=[];
  for (const row of approved) {
    const key=row.sourceUrl+"|"+Date.parse(row.startDate);
    const review=reviews.find(check=>check.url===row.sourceUrl && check.id===row.id);
    if(!review || review.state!=="matched" || review.status!==200 || review.digest!==snapshotDigest(row) ||
       (row.postUrl && review.postUrl!==row.postUrl) || seen.has(key)) continue;
    const {reviewedAt,...item}=row;
    const expires=Math.min(Date.parse(reviewedAt),Date.parse(review.checkedAt))+14*86400000;
    if(!Number.isFinite(expires) || Date.parse(reviewedAt)>now)continue;
    const event={...item,checkedAt:review.checkedAt,expiresAt:new Date(expires).toISOString()};
    if(!currentProgram(event,now))continue;
    visible.push(event);
    seen.add(key);
  }
  return {asOf:new Date(now).toISOString(),programs:visible.sort((a,b)=>Date.parse(a.startDate)-Date.parse(b.startDate))};
}
