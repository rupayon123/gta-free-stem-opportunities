import {existsSync, readFileSync, renameSync, writeFileSync} from "node:fs";
import type { Opportunity } from "../lib/types";
import {isOpportunityDateExpired} from "../lib/opportunityStatus";
import type {LibraryIndex} from "./library-source-review";

const idPattern=/^(tpl|markham)-rss-[0-9a-f]{24}$/;
const reviewFile="server/listing-review.json";
type Review={schemaVersion:1;checkedAt:string;indexCheckedAt:Record<string,string>;withdrawnIds:string[];removedAt:Record<string,string>};
export function previousReview():Review|undefined{
  return existsSync(reviewFile) ? JSON.parse(readFileSync(reviewFile,"utf8")) : undefined;
}
export function readDead(path=process.env.GTA_DIRECT_STATE){
  if(!path)return new Set<string>();
  const s=JSON.parse(readFileSync(path,"utf8"));
  if(s.schemaVersion!==1||!Array.isArray(s.withdrawnIds)||s.withdrawnIds.some((id:unknown)=>typeof id!=="string"||!idPattern.test(id)))throw Error("Invalid direct evidence");
  return new Set<string>(s.withdrawnIds);
}
export function priorIds(master=readFileSync("lib/generatedLibraryOpportunities.ts","utf8")){
  return new Set(Array.from(master.matchAll(/"id":\s*"((?:tpl|markham)-rss-[0-9a-f]{24})"/g),m=>m[1]));
}
// A temporary timeout cannot override an earlier confirmed removal.
// Only a positive direct check can clear a direct withdrawal on the audit branch.
export function screenPublication(rows:Opportunity[],dead:Set<string>,now=new Date()){
 return rows.filter(r=>!dead.has(r.id)&&!isOpportunityDateExpired(r,now));
}
export function createReview(indexes:LibraryIndex[],accepted:Opportunity[],prior:Set<string>,held:string[],previous?:Review):Review{
 if(indexes.length!==2||new Set(indexes.map(i=>i.provider)).size!==2||!accepted.length)throw Error("Missing source evidence");
 const checked=Math.max(...indexes.map(i=>Date.parse(i.checkedAt)));
 const checkedAt=new Date(checked).toISOString();
 const active=new Set(accepted.map(x=>x.id));
 const removedAt:Record<string,string>={};
 for(const [id,stamp] of Object.entries(previous?.removedAt??{})){
  if(!active.has(id)&&idPattern.test(id)&&checked-Date.parse(stamp)<35*86400000)removedAt[id]=stamp;
 }
 for(const id of [...prior,...held]){
   if(!active.has(id)&&idPattern.test(id))removedAt[id]=checkedAt;
 }
 return {schemaVersion:1,checkedAt,indexCheckedAt:Object.fromEntries(indexes.map(i=>[i.provider,i.checkedAt])),
    withdrawnIds:Object.keys(removedAt).sort(),removedAt};
}
export function persistReview(review:Review){
 writeFileSync(reviewFile+'.next',JSON.stringify(review,null,2)+'\n');
 renameSync(reviewFile+'.next',reviewFile);
}
