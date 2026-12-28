import { latest, publishedIndex } from "./checks";
import { communityCatalogue } from "./community";
import { realpathSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { DatabaseSync } from "node:sqlite";
import { activeCatalogue, reviewReport } from "./review";
import { previewHeaders, serveStatic } from "./static";
import { openStore, planItem, readPlan, removePlan, retentionSeconds, savePlan, session, validId } from "./store";

const planPath = "/api/student/plan";

class Problem extends Error {
  constructor(readonly code: number, message: string) { super(message); }
}
function respond(res: ServerResponse, body: unknown, code = 200) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage) {
  if (req.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new Problem(415, "Expected application/json.");
  }
  const limit = 1024;
  if (Number(req.headers["content-length"]) > limit) throw new Problem(413, "Request too large.");
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > limit) { req.resume(); throw new Problem(413, "Request too large."); }
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { throw new Problem(400, "Expected a JSON object."); }
}

function checkRequest(req: IncomingMessage) {
  const port = req.socket.localPort;
  const host = req.headers.host;
  if (host !== "127.0.0.1:" + port && host !== "localhost:" + port) throw new Problem(403, "Local requests only.");
  const raw = req.url?.split("?")[0] ?? "";
  let path: string;
  try { path = decodeURIComponent(raw); }
  catch { throw new Problem(400, "Invalid URL."); }
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || path.includes("\0")) {
    throw new Problem(400, "Invalid path.");
  }
  if (path.startsWith("/api/")) {
    const site = req.headers["sec-fetch-site"];
    const origin = req.headers.origin;
    const write = req.method !== "GET" && req.method !== "HEAD";
    if ((site && site !== "same-origin" && site !== "none") || ((write || origin) && origin !== "http://" + host)) {
      throw new Problem(403, "Use this preview's own origin.");
    }
  }
  return path;
}

async function plan(db: DatabaseSync, req: IncomingMessage, res: ServerResponse, path: string, now: number) {
  const id = path.slice(planPath.length + 1);
  const reading = path === planPath;
  if (!reading && !validId.test(id)) throw new Problem(404, "Unknown item.");
  if (reading ? req.method !== "GET" : req.method !== "PUT" && req.method !== "DELETE") {
    res.setHeader("Allow", reading ? "GET" : "PUT, DELETE");
    throw new Problem(405, "Method not allowed.");
  }
  const key = "stem_plan_" + req.socket.localPort + "=";
  const token = req.headers.cookie?.split(/;\s*/).find(c => c.startsWith(key))?.slice(key.length);
  const input = req.method === "PUT" ? await readBody(req) : null;
  const browser = session(db, token, reading, now);
  if (!browser) throw new Problem(428, "Allow local cookies and reopen your plan.");
  res.setHeader("Set-Cookie", key + browser.token + "; HttpOnly; SameSite=Strict; Path=" + planPath + "; Max-Age=" + retentionSeconds);
  if (req.method === "PUT") {
    const item = planItem(id, input);
    if (!item) throw new Problem(400, "Check the stage and reminder date.");
    if (!activeCatalogue(db, now).listings.some(row => row.id === id)) throw new Problem(404, "Unknown listing.");
    savePlan(db, browser.owner, item);
  }
  // Removed or held listings can still be cleared from an existing plan.
  if (req.method === "DELETE") removePlan(db, browser.owner, id);
  respond(res, { items: readPlan(db, browser.owner) });
}

export function previewServer(options: { dataDir?: string; webDir?: string; clock?: () => number } = {}) {
  const root = realpathSync(options.webDir ?? "out");
  const db = openStore(options.dataDir, root);
  const clock = options.clock ?? Date.now;
  async function route(req: IncomingMessage, res: ServerResponse) {
    previewHeaders(res);
    const path = checkRequest(req);
    const now = clock();
    if (path === planPath || path.startsWith(planPath + "/")) return plan(db, req, res, path, now);
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.setHeader("Allow", "GET, HEAD");
      throw new Problem(405, "Method not allowed.");
    }
    if (path === "/api/community" || path === "/organizer-programs.json") return respond(res, communityCatalogue(now,latest(db,"community")));
    if (path === "/api/library/review") return respond(res, publishedIndex(db));
    if (path === "/api/health" || path === "/api/student/review") {
      const report = reviewReport(activeCatalogue(db, now));
      if (path === "/api/health") return respond(res, { status: "ok", asOf: report.asOf, source: report.source, counts: report.counts });
      return respond(res, report);
    }
    if (path === "/api/student/catalogue" || path === "/student-opportunities.json") {
      const { listings, asOf } = activeCatalogue(db, now);
      return respond(res, path.endsWith(".json") ? listings : { listings, asOf });
    }
    if (path.startsWith("/api/")) throw new Problem(404, "Unknown endpoint.");
    const program=path.match(/^\/programs\/((?:tpl|markham)-rss-[a-f0-9]{24})(?:\.html|\/)?$/)?.[1];
    if(program && publishedIndex(db).held.includes(program)) {
      res.writeHead(303,{Location:"/programs/?notice=withdrawn"}).end();
      return;
    }
    await serveStatic(root, path, req.method === "HEAD", res);
  }
  const server = createServer({ requestTimeout: 15_000, headersTimeout: 10_000 }, (req, res) => {
    route(req, res).catch(error => {
      if (res.headersSent || res.destroyed) return res.destroy();
      if (error instanceof Problem) respond(res, { error: error.message }, error.code);
      else respond(res, { error: "Local service unavailable." }, 500);
    });
  });
  server.once("close", () => db.close());
  return server;
}
