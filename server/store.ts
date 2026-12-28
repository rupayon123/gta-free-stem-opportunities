import { createHash, randomBytes } from "node:crypto";
import { closeSync, existsSync, mkdirSync, openSync, realpathSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { validLocalDate } from "../lib/highSchool/model";
import type { PlanItem } from "../lib/highSchool/planning";

export const retentionSeconds = 180 * 86_400;
export const validId = /^[A-Za-z0-9_-]{1,120}$/;

export function planItem(id: string, input: unknown): PlanItem | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const { stage, reminder } = input as Record<string, unknown>;
  if (!validId.test(id) || Object.keys(input).length !== 2 ||
      (stage !== "saved" && stage !== "preparing" && stage !== "applied") ||
      (reminder !== null && !validLocalDate(reminder))) return null;
  return { id, stage, reminder };
}

export function openStore(dataDir = process.env.STEM_DATA_DIR || ".local-data", webDir = "out") {
  mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  const directory = realpathSync(dataDir);
  for (const folder of [webDir, "public"]) {
    const root = existsSync(folder) ? realpathSync(folder) : resolve(folder);
    if (directory === root || directory.startsWith(root + sep)) {
      throw new Error("Choose a private data directory outside the web export and public assets.");
    }
  }
  const file = join(directory, "students.sqlite");
  closeSync(openSync(file, "a", 0o600));
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS browsers (
      owner TEXT PRIMARY KEY,
      expires INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS plan (
      owner TEXT NOT NULL REFERENCES browsers(owner) ON DELETE CASCADE,
      id TEXT NOT NULL,
      stage TEXT NOT NULL CHECK (stage IN ('saved','preparing','applied')),
      reminder TEXT,
      PRIMARY KEY (owner, id)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS link_checks (
      scope TEXT PRIMARY KEY,
      report TEXT NOT NULL CHECK(json_valid(report))
    ) STRICT;
    CREATE TABLE IF NOT EXISTS catalogue (
      slot INTEGER PRIMARY KEY CHECK (slot = 1),
      snapshot TEXT NOT NULL CHECK (json_valid(snapshot))
    ) STRICT;
  `);
  return db;
}

// The cookie is a bearer secret. Retain its digest only, never the browser's
// raw token, contact information, searches, ages or notebook contents.
function digest(token: string) { return createHash("sha256").update(token).digest("hex"); }

export function session(db: DatabaseSync, token: string | undefined, create: boolean, now: number) {
  db.prepare("DELETE FROM browsers WHERE expires <= ?").run(now);
  const expires = now + retentionSeconds * 1000;
  if (token && /^[a-f0-9]{64}$/.test(token)) {
    const owner = digest(token);
    const updated = db.prepare("UPDATE browsers SET expires = ? WHERE owner = ?").run(expires, owner);
    if (updated.changes) return { owner, token };
  }
  if (!create) return null;
  const key = randomBytes(32).toString("hex");
  const owner = digest(key);
  db.prepare("INSERT INTO browsers (owner, expires) VALUES (?, ?)").run(owner, expires);
  return { owner, token: key };
}

export function readPlan(db: DatabaseSync, owner: string) {
  return db.prepare("SELECT id, stage, reminder FROM plan WHERE owner = ? ORDER BY rowid").all(owner);
}

export function savePlan(db: DatabaseSync, owner: string, item: PlanItem) {
  db.prepare(`INSERT INTO plan (owner, id, stage, reminder) VALUES (?, ?, ?, ?)
              ON CONFLICT (owner, id) DO UPDATE SET stage = excluded.stage, reminder = excluded.reminder`)
    .run(owner, item.id, item.stage, item.reminder);
}

export function removePlan(db: DatabaseSync, owner: string, id: string) {
  db.prepare("DELETE FROM plan WHERE owner = ? AND id = ?").run(owner, id);
}
