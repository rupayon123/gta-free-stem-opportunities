import { communityCatalogue } from "../server/community";
import {linkCheck} from "../server/links";
import { readFileSync, writeFileSync } from "node:fs";
import { parseYouthCatalogue,evaluateYouthListing } from "../lib/highSchool/model";

// Ship only public organizer records. An app can refresh a bundled record by
// exact identity. The shared status feed retires missing IDs across clients.
const source = readFileSync("lib/highSchool/curatedListings.json");
const listings = parseYouthCatalogue(JSON.parse(source.toString("utf8")));
if (source.length > 1_000_000 || listings.some(row => row.reviewStatus !== "approved")) {
  throw new Error("The public student guide must contain only reviewed organizer records within the mobile size budget.");
}
const reviewTime=new Date().toISOString();
const active=listings.filter(row=>{
  const result=evaluateYouthListing(row,{now:reviewTime});
  const close=row.availability.closesAt;
  return result.reviewed && !["closed","conflicting"].includes(result.effectiveStatus) &&
    (!close||Date.parse(close)>Date.parse(reviewTime)) && linkCheck(row.sourceUrl);
});

if(active.length<listings.length)console.warn("Withheld ended, unavailable or unverified records",listings.length-active.length);
writeFileSync("out/student-opportunities.json", active.length===listings.length ? source : JSON.stringify(active));
console.log("Exported " + active.length + " reviewed student records (" + source.length + " bytes).");

const community=communityCatalogue(Date.now());
writeFileSync("out/organizer-programs.json",JSON.stringify(community));
console.log("Exported "+community.programs.length+" reviewed community programs.");
