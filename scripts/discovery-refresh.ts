import { spawnSync } from "node:child_process";
import { runGuardedDiscovery } from "./discovery-refresh-guard";

const succeeded = runGuardedDiscovery("lib/generatedDiscoveryReview.ts", () => {
  const result = spawnSync(process.execPath, ["--import", "tsx", "scripts/discover-opportunities.ts", "--summary", "--write-review"], { stdio: "inherit" });
  return !result.error && result.status === 0;
});
if (!succeeded) console.warn("::warning::Discovery refresh failed; prior review queue and source-check times retained. Library and youth health checks remain independent.");

// Use just the midday UTC window of the existing six-hour refresh. No extra
// scheduled job and no automatic renewal of student eligibility or fee claims.
const hour = new Date().getUTCHours();
if (process.env.GITHUB_EVENT_NAME === "schedule" && hour >= 12 && hour < 18) {
  const review = spawnSync("python3", ["-B", "scripts/volunteer-source-review.py", "--summary"],
    { stdio: "inherit", timeout: 100_000 });
  if (review.error || review.status !== 0) {
    console.warn("::warning::Volunteer organizer comparison unavailable. Review dates are unchanged.");
  }
}
