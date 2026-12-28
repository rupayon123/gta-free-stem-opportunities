import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { publicationSnapshotTime, sourceOpportunities } from "../lib/data";
import { generatedLibraryOpportunities } from "../lib/generatedLibraryOpportunities";
import { publicOpportunities } from "../lib/opportunityStatus";

// Verify the actual exported HTML against the complete accepted source, including
// its ending. A preview, translated template or escaped markup cannot stand in
// for the provider's full text.
const entities: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#39;": "'"
};
let longest = 0;
const acceptedSources = new Map([...sourceOpportunities, ...generatedLibraryOpportunities].map(program => [program.id, program]));
const expectedPrograms = publicOpportunities([...acceptedSources.values()], publicationSnapshotTime());
for (const program of expectedPrograms) {
  assert(program.description.length > 0, `Empty source description: ${program.id}`);
  const path=join("out", "programs", encodeURIComponent(program.id));
  const html = readFileSync(existsSync(path+".html") ? path+".html" : join(path,"index.html"), "utf8");
  if(program.locationDetails) {
    const room=html.match(/<dt>Room or floor<\/dt><dd>([^<]+)<\/dd>/)?.[1];
    assert.equal(room?.replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, entity=>entities[entity]),program.locationDetails,program.id);
  }
  const matches = [...html.matchAll(/<div class="programs-original-description"[^>]*>([\s\S]*?)<\/div>/g)];
  assert.equal(matches.length, 1, `Missing or repeated full description: ${program.id}`);
  const rendered = matches[0][1].replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, entity => entities[entity]);
  assert.equal(rendered, program.description, `Provider text changed or truncated: ${program.id}`);
  assert(html.includes('id="provider-description"'), `Missing direct-link target: ${program.id}`);
  longest = Math.max(longest, rendered.length);
}
console.log(`Verified complete original descriptions on ${expectedPrograms.length} exported program pages; longest ${longest} characters.`);
