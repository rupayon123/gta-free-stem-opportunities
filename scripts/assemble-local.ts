import {build} from "esbuild";
import {chmodSync,copyFileSync,existsSync,mkdirSync,readdirSync,readFileSync,statSync} from "node:fs";
import {join,resolve} from "node:path";
import {execFileSync} from "node:child_process";
import {sourceReport} from "../server/source-report";

// Assemble into an unused directory. No existing user data, local sessions,
// reports, private captures or caches should ever be copied into the bundle.
async function bundle() {
  const dest=resolve(process.argv[2]||".local-release/GTA-Free-STEM");
  if(existsSync(dest))throw new Error("Choose a new destination for this local release.");
  const web=resolve("out");
  if(dest.startsWith(web+"/")||dest===web)throw new Error("Package the preview outside the web root.");
  const main=JSON.parse(readFileSync(join(web,"library-catalog-v2.json"),"utf8"));
  const records=JSON.parse(readFileSync(join(web,"opportunities.json"),"utf8"));
  const expected=records.count+main.count;
  const pages=readdirSync(join(web,"programs")).filter(name=>/^(tpl|markham)-rss-[a-f0-9]{24}\.html$/.test(name));
  if(pages.length!==expected||expected<30||!readFileSync(join(web,"programs.html"),"utf8").includes('data-local-review="yes"'))
    throw new Error("Use npm run build:local to prepare the full local export first.");
  const runtime=join(dest,"runtime");
  mkdirSync(runtime,{recursive:true});
  await build({entryPoints:["server/start.ts","server/catalogue.ts","server/recheck.ts"],
    bundle:true, target:"node22", format:"cjs",platform:"node",outdir:runtime,outExtension:{".js":".cjs"}});
  for(const file of ["Open-GTA-Free-STEM.command","Recheck-Sources.command"]){
    copyFileSync(join("scripts",file),join(dest,file));
    chmodSync(join(dest,file),0o755);
  }
  copyFileSync("server/Mac-guide.md",join(dest,"README.md"));
  const archive=join(runtime,"site.zip");
  execFileSync("/usr/bin/zip",["-q","-r",archive,".","-x","*/.DS_Store",".DS_Store"],{cwd:web});
  execFileSync("/usr/bin/unzip",["-tq",archive],{stdio:"inherit"});
  sourceReport(web,join(dest,"Source-review.html"));
  console.log(pages.length+" activity pages, "+Math.ceil(statSync(archive).size/1048576)+" MiB compressed at "+dest);
}
bundle().catch(error=>{console.error(error.message);process.exitCode=1});
