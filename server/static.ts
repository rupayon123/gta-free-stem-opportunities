import { createReadStream } from "node:fs";
import { realpath, stat } from "node:fs/promises";
import type { ServerResponse } from "node:http";
import { extname, join, sep } from "node:path";
import { pipeline } from "node:stream/promises";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".webmanifest": "application/manifest+json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".gif": "image/gif",
  ".ico": "image/x-icon", ".avif": "image/avif", ".ttf": "font/ttf",
  ".woff2": "font/woff2", ".woff": "font/woff", ".wasm": "application/wasm",
  ".pbf": "application/x-protobuf", ".map": "application/json"
};

// Keep external production services out of this preview. MapLibre still
// uses the public OpenFreeMap tiles, glyphs and sprites on the Browse page.
export function previewHeaders(res: ServerResponse) {
  res.setHeader("Content-Security-Policy", [
    "default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline' https://*.openfreemap.org",
    "img-src 'self' data: blob: https://*.openfreemap.org", "font-src 'self' data: https://*.openfreemap.org",
    "connect-src 'self' https://*.openfreemap.org", "worker-src 'self' blob:", "object-src 'none'",
    "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"
  ].join("; "));
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Permissions-Policy", "geolocation=(self), camera=(), microphone=(), payment=()");
  res.setHeader("Cache-Control", "private, no-store");
}

export async function serveStatic(root: string, path: string, head: boolean, res: ServerResponse) {
  const name = path.replace(/^\/+|\/+$/g, "");
  const hidden = name.split("/").some(part => part.startsWith(".")) || ["_headers", "_redirects", "vercel.json"].includes(name);
  const candidates = hidden ? [] : name ? [name, name + ".html", name + "/index.html"] : ["index.html"];
  for (const candidate of [...candidates, "404.html"]) {
    const file = await realpath(join(root, candidate)).catch(() => null);
    if (!file || !file.startsWith(root + sep)) continue;
    const info = await stat(file).catch(() => null);
    if (!info?.isFile()) continue;
    res.statusCode = candidate === "404.html" ? 404 : 200;
    res.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream");
    res.setHeader("Content-Length", info.size);
    if (candidate.startsWith("_next/static/")) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    if (head) res.end();
    else await pipeline(createReadStream(file), res);
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
}
