import { timeAdvisory } from "../lib/scheduleReview";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import ProgramsLayout from "../app/programs/layout";
import ProgramPage from "../app/programs/[id]/page";
import { publicProgramPages, programMetadataTitle, programSummary, programUrl } from "../lib/programPages";

async function render() {
  const trailing = existsSync("out/programs/index.html");
  const local = process.env.NEXT_PUBLIC_STEM_LOCAL === "1";
  const programFile = (id: string) => join("out", "programs", encodeURIComponent(id) + (trailing ? "/index.html" : ".html"));
  const sample = readFileSync(programFile(publicProgramPages[0].id), "utf8");
  const styles = [...sample.matchAll(/<link [^>]*rel="stylesheet"[^>]*>/g)].map(([link]) => link).join("");
  assert(styles.includes(".css"), "Missing exported styles");
  // Preserve the same startup guard, branding and canonical metadata as Next
  // while omitting the per-route JS data files on the static host.
  const recovery = sample.match(/<script\b[^>]*id="gta-asset-recovery"[^>]*>[\s\S]*?<\/script>/)?.[0];
  assert(recovery, "Missing startup recovery script on the template page");
  const theme = '<script>try{const t=localStorage.getItem("gta-stem-opportunities-theme");if(t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.dataset.theme="dark"}catch{}</script>';
  const supportScript = sample.match(/<script\b[^>]*src="\/mission-control\.js(?:\?[^"]*)?"[^>]*><\/script>/)?.[0];
  assert(supportScript, "Missing support script on the template page");
  const scripts = supportScript + '<script src="/listing-status.js" data-local-review="' +
    (local ? "yes" : "no") + '" defer></script>';
  const entities: Record<string,string> = {"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#x27;":"'", "&#39;":"'"};
  for (const program of publicProgramPages) {
    const content = await ProgramPage({params:Promise.resolve({id:program.id})});
    const body = renderToStaticMarkup(<ProgramsLayout>{content}</ProgramsLayout>);
    const url = programUrl(program);
    const title = programMetadataTitle(program);
    const description = programSummary(program);
    const metadata = renderToStaticMarkup(<>
      <title>{title}</title>
      <link rel="canonical" href={url} />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <meta name="description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </>);
    const html = '<!doctype html><html lang="en"><head><meta charset="utf-8">' + recovery +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' + metadata + theme + styles +
      scripts + '</head><body>' + body + '</body></html>';
    const file = programFile(program.id);
    if (trailing) mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file,html);
    const text = readFileSync(file,"utf8").match(/<div class="programs-original-description"[^>]*>([\s\S]*?)<\/div>/)?.[1];
    assert.equal(text?.replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, entity=>entities[entity]),program.description,program.id);
  }
  const conflicts = publicProgramPages.filter(timeAdvisory).map(row => ({id:row.id,provider:row.provider,source:row.sourceUrl}));
  writeFileSync(".next/schedule-review.json",JSON.stringify(conflicts,null,2));
  console.log(conflicts.length+" ambiguous starts flagged in .next/schedule-review.json");
  console.log("Rendered and verified complete descriptions on "+publicProgramPages.length+" standalone activity pages.");
}
render().catch(error=>{console.error(error);process.exitCode=1;});
