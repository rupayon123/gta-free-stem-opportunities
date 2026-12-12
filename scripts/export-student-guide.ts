import { readFileSync, writeFileSync } from "node:fs";
import { parseYouthCatalogue } from "../lib/highSchool/model";

// Ship only public organizer records. An app can refresh a bundled record by
// exact identity. Publish explicit closure records for withdrawals, keeping the ID and source.
const source = readFileSync("lib/highSchool/curatedListings.json");
const listings = parseYouthCatalogue(JSON.parse(source.toString("utf8")));
if (!listings.length || source.length > 1_000_000 || listings.some(row => row.reviewStatus !== "approved")) {
  throw new Error("The public student guide must contain only reviewed organizer records within the mobile size budget.");
}
writeFileSync("out/student-opportunities.json", source);
console.log("Exported " + listings.length + " reviewed student records (" + source.length + " bytes).");
