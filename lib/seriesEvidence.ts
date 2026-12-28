const months = "January|February|March|April|May|June|July|August|September|October|November|December";
const dayLabel = new RegExp(
  "(?:\\b(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\\s+)?\\b(" + months +
  ")\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(20\\d\\d))?\\s*[:|–—-]\\s*", "gi"
);
const monthLabel = new RegExp("\\b(" + months + "):\\s+", "gi");
const activityDates = new RegExp(
  "([a-z][a-z &'-]{0,38}):\\s*((?:(?:(?:" + months + ")\\s+)?\\d{1,2}\\b(?:,\\s*)?)+)", "gi"
);
const toronto = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Toronto", month: "long", day: "numeric", year: "numeric"
});
const rotation = /\b(?:rotat(?:ing|ion) (?:of |weekly )?(?:different )?activities|(?:programs?|activities) (?:cycle between|(?:change|vary) (?:each|every) week)|different [^.!?]{0,50}activit(?:y|ies)(?: (?:each|every) [^.!?]{0,56})?[.!?]\s*(?:topics|activities) include)\b/i;

/**
 * Return subject evidence for this occurrence only. Undefined means the
 * original description applies. Empty means a rotation has no confirmed topic.
 * Keep provider prose intact for the full description and eligibility checks.
 */
export function seriesEvidence(description: string, startDate: string): string | undefined {
  const dated = [...description.matchAll(dayLabel)];
  const monthly = [...description.matchAll(monthLabel)];
  const reverse = [...description.matchAll(activityDates)].filter(match => /^[a-z]/i.test(match[2]));
  if (dated.length < 2 && monthly.length < 2 && reverse.length < 2) {
    return rotation.test(description) ? "" : undefined;
  }
  const stamp = new Date(/^\d{4}-\d\d-\d\d$/.test(startDate) ? startDate + "T12:00:00Z" : startDate);
  if (!Number.isFinite(stamp.getTime())) return "";
  const parts = toronto.formatToParts(stamp);
  const value = (type: string) => parts.find(part => part.type === type)?.value?.toLowerCase();
  const month = value("month"), day = Number(value("day")), year = value("year");
  if (reverse.length >= 2 && dated.length < 2) {
    // "Lego: April 3, 17, May 4 Sphero: April 10, 24"
    return reverse.filter(match => {
      let activeMonth = "";
      return match[2].split(",").some(cell => {
        const date = cell.trim().match(/^(?:([a-z]+)\s+)?(\d{1,2})$/i);
        if (!date) return false;
        if (date[1]) activeMonth = date[1].toLowerCase();
        return activeMonth === month && Number(date[2]) === day;
      });
    }).map(match => match[1]).join(" ");
  }
  const labels = dated.length >= 2 ? dated : monthly;
  return labels.flatMap((match, index) => {
    if (match[1].toLowerCase() !== month || (match[2] && Number(match[2]) !== day) ||
        (match[3] && match[3] !== year)) return [];
    return [description.slice(match.index! + match[0].length, labels[index + 1]?.index).trim()];
  }).join(" ");
}
