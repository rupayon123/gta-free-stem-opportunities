import { build } from "esbuild";
import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";

// Load the project's actual server component and layout with Node, outside
// Next's bundler. Their CSS is already in the app's hashed production assets.
async function main() {
  const file = resolve(".next/render-programs.cjs");
  // Read the real export mode, even when the build flags applied only to
  // the preceding Next process. Do not ship the loopback support route.
  const trailing = existsSync("out/programs/index.html");
  const directory = readFileSync(trailing ? "out/programs/index.html" : "out/programs.html", "utf8");
  const local = directory.includes('data-local-review="yes"');
  if ((process.env.STEM_STANDALONE === "1" || process.env.GTA_HOST_TARGET === "github-pages") && local) {
    throw new Error("A public export cannot use the local review service.");
  }
  // A simulated receipt belongs exclusively to the isolated loopback preview.
  const support = readFileSync(trailing ? "out/support/index.html" : "out/support.html", "utf8");
  if (local !== support.includes('id="ticket-notice"')) {
    throw new Error("The ticket page and the program directory must use the same build mode.");
  }
  if (local) copyFileSync("scripts/mission-control-preview.js", "out/mission-control.js");
  await build({
    entryPoints:["scripts/render-programs.tsx"], outfile:file, bundle:true,
    target:"node22", format:"cjs", platform:"node", packages:"external",
    loader:{ ".css":"empty" }, define:{"process.env.NODE_ENV":'"production"', "process.env.NEXT_PUBLIC_STEM_LOCAL":JSON.stringify(local ? "1" : "0")},
    plugins:[{name:"server-component-marker",setup(b) {
      b.onResolve({filter:/^server-only$/},()=>({path:"server-only",namespace:"server"}));
      b.onLoad({filter:/.*/,namespace:"server"},()=>({contents:"",loader:"empty"}));
    }}]
  });
  execFileSync(process.execPath,[file],{stdio:"inherit",env:{...process.env,NODE_ENV:"production",STEM_LOCAL_BUILD:local ? "1" : "0"}});
}
main().catch(error=>{console.error(error); process.exitCode=1;});
