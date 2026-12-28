import type { Opportunity } from "@/lib/types";

// Keep the data-only export useful as time moves on. The small client script
// applies the same cutoffs as lib/opportunityStatus, including the calendar
// convention where "deadline" repeats the event start.
export function directoryDates(program: Opportunity) {
  const deadline = program.deadline && Date.parse(program.deadline) !== Date.parse(program.startDate)
    ? program.deadline : undefined;
  return {
    "data-entry": program.id,
    "data-checked": program.lastChecked,
    "data-ends": program.endDate || undefined,
    "data-deadline": deadline,
    "data-start-only": !program.endDate && !deadline ? program.startDate : undefined
  };
}
