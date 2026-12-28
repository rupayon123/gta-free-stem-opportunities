import { validLocalDate } from "./model";
import type { PlanItem } from "./planning";

// Store only the user's edits. Each visit resolves titles and links against the
// reviewed public catalogue, so withdrawing a listing also removes its link.
export const planKey = "gta-free-stem.student-plan.v1";
type PlanStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function readPlanItems(raw: unknown): PlanItem[] {
  if (!Array.isArray(raw)) throw new Error("Invalid plan.");
  const seen = new Set<string>();
  return raw.map(item => {
    if (!item || typeof item !== "object" || Object.keys(item).length !== 3 ||
      typeof item.id !== "string" || !/^[A-Za-z0-9_-]{1,120}$/.test(item.id) || seen.has(item.id) ||
      !["saved", "preparing", "applied"].includes(item.stage) ||
      !(item.reminder === null || validLocalDate(item.reminder))) {
      throw new Error("Invalid plan item.");
    }
    seen.add(item.id);
    return { id: item.id, stage: item.stage, reminder: item.reminder };
  });
}

export function readBrowserPlan(storage: PlanStorage): PlanItem[] {
  const value = storage.getItem(planKey);
  return value === null ? [] : readPlanItems(JSON.parse(value));
}

export function updateBrowserPlan(
  storage: PlanStorage,
  id: string,
  change: Omit<PlanItem, "id"> | null,
  previous: PlanItem | undefined,
): PlanItem[] {
  // Refresh before editing to keep unrelated changes made in another tab.
  const current = readBrowserPlan(storage);
  const saved = current.find(item => item.id === id);
  if (saved?.stage !== previous?.stage || saved?.reminder !== previous?.reminder) {
    throw new Error("Your plan changed in another tab. Reload it before editing.");
  }
  const next = current.filter(item => item.id !== id);
  if (change) {
    const [replacement] = readPlanItems([{ ...change, id }]);
    next.splice(saved ? current.indexOf(saved) : next.length, 0, replacement);
  }
  if (next.length) storage.setItem(planKey, JSON.stringify(next));
  else storage.removeItem(planKey);
  return next;
}
