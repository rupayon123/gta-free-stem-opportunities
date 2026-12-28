import { existsSync } from "node:fs";
import { previewServer } from "./http";

const port = Number(process.env.PORT ?? 4327);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT.");
const build = process.env.STEM_SITE_BUILD;
if (build && !/^[0-9a-f]{20}$/.test(build)) throw new Error("Invalid preview build.");
const webDir = build ? "site-" + build : "out";
if (!existsSync(webDir + "/index.html")) throw new Error("Missing the preview. Run the launcher or local build first.");
const server = previewServer({webDir});
server.listen(port, "127.0.0.1", () => console.log("GTA Free STEM local preview at http://127.0.0.1:" + port + "/"));
for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => server.close());
