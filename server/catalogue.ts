import { readFileSync, statSync } from "node:fs";
import { openStore } from "./store";
import { activeCatalogue, replaceCatalogue, reviewReport } from "./review";

const [operation = "review", file, ...extra] = process.argv.slice(2);
const db = openStore();
try {
  if (operation === "import" && file && !extra.length) {
    const stats = statSync(file);
    if (!stats.isFile() || stats.size > 1_000_000) throw new Error("Expected a JSON file under one megabyte.");
    replaceCatalogue(db, readFileSync(file, "utf8"));
  } else if (operation === "reset" && !file) {
    db.exec("DELETE FROM catalogue WHERE slot = 1");
  } else if (operation !== "review" || file) {
    throw new Error("Use review, import <snapshot.json>, or reset.");
  }
  console.log(JSON.stringify(reviewReport(activeCatalogue(db, Date.now())), null, 2));
} finally {
  db.close();
}
