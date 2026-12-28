import type { Category, Opportunity } from "./types";

export type LibraryOpportunityClassificationInput = {
  title: string;
  description: string;
  categories: readonly string[];
};

export type LibraryOpportunityAgeRange = {
  min: number;
  max?: number;
  ageLabel?: string;
};

type PublishedLibraryOpportunityClassificationInput = {
  title?: unknown;
  description?: unknown;
  tags?: unknown;
  categories?: unknown;
};

const trustedStemSourceCategories = new Set([
  "3d printing",
  "artificial intelligence",
  "coding & robotics",
  "computer basics & office software",
  "digital literacy",
  "let's learn tech",
  "makerspace",
  "science & engineering",
  "steam"
]);

// A named robotics kit is evidence even when the calendar omits the
// "Coding & Robotics" umbrella tag and lists only the activity for the day.
const robotDevices = /\b(?:spheros?|(?:blue|bee)[ -]?bots?|ozobots?|lego spike|dash (?:and|&) dot|dash robots?)\b/i;
const programmingActivity = /\b(?:computer|block|software|game|web|robot|python) programming\b|\bprogramming (?:language|concepts?|skills?|class|lab|workshop|basics|for (?:kids|teens))\b/i;

const obviousNonStemFormats =
  /\b(?:board game|book club|concert|craft(?:ing)?|crafternoon|creative writing|crochet|family time|film|game night|gaming night|karaoke|knit(?:ting)?|movie|painting|poetry|storytime|watch party|writing club)\b/i;

const titleStemSignals =
  /\b(?:3d (?:design|model(?:ing|ling)|print(?:er|ing)?)|adobe|ai|animat(?:e|ion)|app development|arduino|artificial intelligence|astronomy|blocks? challenges?|build with (?:blocks?|duplo|keva|lego)|builders? club|canva|circuit(?:ry|s)?|climate|code|coder|coding|computer|conservation|cricut|cyber ?security|data science|digital|ecology|electronics?|engineering|experiment(?:s)?|fabrication|game design|graphic design|illustrator|laser engrav(?:e|er|ing)|makedo|math(?:ematics)?|makerspace|programming|python|robot(?:ics|s)?|science|scratch|screen ?print(?:er|ing)?|steam|stem|stop[ -]motion|sublimation print(?:er|ing)|technology|tinkercad|virtual reality|vr|wacom|web design)\b/i;

const descriptionStemSignals =
  /\b(?:3d (?:design|model(?:ing|ling)|print(?:er|ing)?)|adobe|arduino|artificial intelligence|astronomy|circuit(?:ry|s)?|climate action|climate science|coding|conservation|cricut|cyber ?security|data science|digital literacy|duplo|ecology|electronics?|engineering|experiment(?:s)?|fabrication|game design|illustrator|keva|laser engrav(?:e|er|ing)|lego|machine learning|makedo|math(?:ematics)?|makerspace|python|robotics|science|scratch|screen ?print(?:er|ing)?|steam|stem|stop[ -]motion|sublimation print(?:er|ing)|tinkercad|virtual reality|vr|wacom)\b|\b(?:computer|robot|software) programming\b|\bprogramming (?:concepts?|language|skills?)\b/i;

const learningActivitySignals =
  /\b(?:analy[sz]e|build|challenge|class|construct|course|create|demonstration|design|develop|experiment|explore|hands-on|introduction|lab|learn|operate|practice|program|skills?|teach|test|training|workshop)\b/i;

const educationalTechnologyDescription =
  /\b(?:build|class|course|create|design|develop|explore|introduction|learn|program|skills?|training|workshop)\b[\s\S]{0,120}\b(?:animation|computer|digital|technology)\b|\b(?:animation|computer|digital|technology)\b[\s\S]{0,120}\b(?:build|class|course|create|design|develop|explore|introduction|learn|program|skills?|training|workshop)\b/i;

const aiAndDigitalSignals =
  /\b(?:adobe|ai|animat(?:e|ion)|artificial intelligence|canva|computer|cyber ?security|data science|digital|game design|graphic design|illustrator|machine learning|stop[ -]motion|technology|virtual reality|vr|wacom|web design)\b/i;
const fabricationSignals =
  /\b(?:3d (?:design|model(?:ing|ling)|print(?:er|ing)?)|cricut|fabrication|laser engrav(?:e|er|ing)|makedo|makerspace|screen ?print(?:er|ing)?|sublimation print(?:er|ing)|tinkercad)\b/i;
const scienceSignals =
  /\b(?:astronomy|blocks? challenges?|builders? club|circuit(?:ry|s)?|climate|conservation|duplo|ecology|electronics?|engineering|experiment(?:s)?|keva|lego|math(?:ematics)?|science|steam|stem)\b/i;

function normalized(value: string) {
  return value
    .normalize("NFKC")
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function hasTrustedStemSourceCategory(categories: readonly string[]) {
  return categories.some((category) => trustedStemSourceCategories.has(normalized(category)));
}

function signalsAppearNearby(value: string, first: RegExp, second: RegExp, maximumDistance: number) {
  const indexesFor = (pattern: RegExp) =>
    [...value.matchAll(new RegExp(pattern.source, `${pattern.flags.replace("g", "")}g`))].map(
      (match) => match.index
    );
  const firstIndexes = indexesFor(first);
  const secondIndexes = indexesFor(second);
  return firstIndexes.some((firstIndex) =>
    secondIndexes.some((secondIndex) => Math.abs(firstIndex - secondIndex) <= maximumDistance)
  );
}

/**
 * Treat the official event categories as evidence only when they name a
 * specific STEM discipline. Generic library categories such as crafts,
 * storytimes, careers, or lifelong learning are not enough by themselves.
 */
export function isLibraryOpportunityStemRelevant(input: LibraryOpportunityClassificationInput) {
  const title = normalized(input.title);
  const description = normalized(input.description);
  const trustedSourceCategory = hasTrustedStemSourceCategory(input.categories);

  if (trustedSourceCategory) return true;
  if (robotDevices.test(title) || programmingActivity.test(title) ||
      (!obviousNonStemFormats.test(title) && (robotDevices.test(description) || programmingActivity.test(description)))) return true;

  const descriptionHasStemEvidence =
    signalsAppearNearby(description, descriptionStemSignals, learningActivitySignals, 180) ||
    educationalTechnologyDescription.test(description);

  // An event with a generic entertainment/craft title needs STEM evidence in
  // that title (for example, "Circuit Craft" or "Stop-Motion Movie Lab").
  // This blocks plot/schedule mentions such as "The Wild Robot" and a craft
  // series whose later calendar merely mentions "Robot Basketball".
  if (obviousNonStemFormats.test(title)) return titleStemSignals.test(title);

  return titleStemSignals.test(title) || descriptionHasStemEvidence;
}

/** Preserve publisher grade labels. Do not convert a grade into a hard age cutoff. */
export function explicitLibraryGrades(input: LibraryOpportunityClassificationInput) {
  for (const value of [input.title, input.description]) {
    // A mixed audience like "Kindergarten, Grades 1 and 2, and children with
    // IEPs" cannot be represented as a single inclusive grade range.
    if (/\bkindergarten\b/i.test(value)) continue;
    const grade = /\b(?:grades?|gr\.?)\s*(\d{1,2})\b(?:\s*(through|to|and|[-–—&])\s*(\d{1,2})\b)?/i.exec(value);
    if (!grade || /^(?:\s*[,/]\s*(?:grade\s*)?\d|\s*\+)/i.test(value.slice(grade.index + grade[0].length))) continue;
    const first = Number(grade[1]);
    const last = Number(grade[3] ?? first);
    if (first < 1 || last > 12 || first > last) continue;
    const grades = /^(?:and|&)$/i.test(grade[2]) && first !== last
      ? [String(first), String(last)]
      : Array.from({length: last - first + 1}, (_, i) => String(first + i));
    return { label: grade[0], grades };
  }
}

export function gradesFromAges(min: number, max?: number) {
  if (max === undefined || max < 4) return [];
  const gradeMin = Math.max(0, min - 5);
  const gradeMax = Math.max(0, Math.min(12, max - 5));
  return Array.from({ length: gradeMax - gradeMin + 1 }, (_value, index) => String(gradeMin + index));
}

// The web can read a previously published snapshot until the next successful
// harvest. Use the full provider description before creating shorter excerpts.
export function withPublishedLibraryAges(row: Opportunity): Opportunity {
  if (!row.id.includes("-rss-") || row.ageLabel || !/\baged\s*:?\s*\d{1,2}\s*(?:-|to|–|—)\s*\d{1,2}/i.test(row.description ?? "")) return row;
  const { min, max, ageLabel } = inferLibraryOpportunityAges({
    title: row.title, description: row.description ?? "", categories: row.tags
  });
  if (ageLabel || max === undefined || (min === row.ages.min && max === row.ages.max)) return row;
  return { ...row, ageMin: min, ageMax: max, ages: { min, max }, grades: gradesFromAges(min, max) };
}

/**
 * Prefer a valid explicit age range, then fall back to structured audience
 * categories when a source publishes malformed prose such as "ages 6-1".
 */
export function inferLibraryOpportunityAges(
  input: LibraryOpportunityClassificationInput
): LibraryOpportunityAgeRange {
  const text = normalized(`${input.title} ${input.description} ${input.categories.join(" ")}`);
  const structuredAudience = normalized(input.categories.join(" "));
  const adultsOnly = /\badults?\b/.test(structuredAudience) &&
    !/\b(?:teens?|youth|children|infants?|bab(?:y|ies)|preschool|birth|all ages)\b/.test(structuredAudience);
  // Keep source month wording intact for display while storing age filters in
  // years. A course lasting 6-24 months is not an infant audience restriction.
  if (!adultsOnly) {
    for (const [value, structured] of [[input.title, false], [input.categories.join(" "), true], [input.description, false]] as const) {
      const ranges = value.matchAll(/\b(?:age[sd]?\s*:?\s*)?(birth|\d{1,3}(?:\.\d+)?)\s*(months?|mos?\.?|years?|yrs?\.?)?\s*(?:-|to|through|–|—)\s*(\d{1,3}(?:\.\d+)?)\s*(months?|mos?\.?|years?|yrs?\.?)(?!\w)/gi);
      for (const match of ranges) {
        const context = value.slice(Math.max(0, (match.index ?? 0) - 70), match.index);
        const audience = structured || match[1].toLowerCase() === "birth" || /\bage/i.test(match[0]) ||
          /\b(?:ages?|bab(?:y|ies)|infants?|toddlers?|children|preschool(?:ers)?|newborns?)\b/i.test(context);
        const lowerUnit = (match[2] || match[4]).toLowerCase();
        const upperUnit = match[4].toLowerCase();
        const monthRange = lowerUnit.startsWith("mo") || upperUnit.startsWith("mo");
        const min = match[1].toLowerCase() === "birth" ? 0 : Number(match[1]) / (lowerUnit.startsWith("mo") ? 12 : 1);
        const max = Number(match[3]) / (upperUnit.startsWith("mo") ? 12 : 1);
        if (audience && monthRange && max >= min && max <= 130) return { min, max, ageLabel: match[0] };
      }
    }
  }
  const explicitRange = text.match(/\bage[sd]?\s*:?\s*(\d{1,2})\s*(?:-|to|–|—)\s*(\d{1,2})(?!\d|\.\d)/);
  if (explicitRange) {
    const min = Number(explicitRange[1]);
    const max = Number(explicitRange[2]);
    const followingUnit = text.slice((explicitRange.index ?? 0) + explicitRange[0].length);
    const nonYearUnit = /^\s*(?:months?|mos?\.?|weeks?|days?)\b/.test(followingUnit);
    if (!nonYearUnit && max >= min && (!adultsOnly || min >= 18)) return { min, max };
  }

  const grade = explicitLibraryGrades(input);
  const youth = input.categories.some(category => normalized(category) === "youth");
  const adults = /\badults?\b/.test(structuredAudience);
  const numericAudience = /\b(?:teens?|children|preschool)\s*\(\d/.test(structuredAudience);
  if (!adultsOnly && !numericAudience && (grade || youth)) {
    // Zero is the catalogue's unbounded lower sentinel. Keep the provider's
    // actual audience visible instead of guessing a numerical age for youth.
    const label = grade?.label ?? (adults ? "Youth and adults" : "Youth");
    return { min: 0, ageLabel: label };
  }

  // Official audience categories identify who attends. Narrative mentions of
  // children in a parenting workshop describe its subject, not its audience.
  const audienceText = /\b(?:birth to five|preschool|infants?|school age|children|teens?|adults?|all ages)\b/.test(structuredAudience)
    ? structuredAudience
    : text;
  const mins: number[] = [];
  const maxes: number[] = [];
  const preschoolAudience = audienceText.includes("birth to five") || audienceText.includes("preschool") || audienceText.includes("infants");
  if (preschoolAudience) {
    mins.push(0);
    maxes.push(5);
  }
  if (audienceText.includes("school age") || (!preschoolAudience && audienceText.includes("children"))) {
    mins.push(6);
    maxes.push(12);
  }
  if (audienceText.includes("teen")) {
    mins.push(13);
    maxes.push(17);
  }
  const includesAdults = audienceText.includes("adult");
  const includesAllAges = audienceText.includes("all ages");
  if (includesAdults) mins.push(18);
  if (includesAllAges) mins.push(0);

  return {
    min: mins.length ? Math.min(...mins) : 0,
    max: !includesAdults && !includesAllAges && maxes.length ? Math.max(...maxes) : undefined,
    ...(!adultsOnly && grade ? { ageLabel: grade.label } : {})
  };
}

function stringValues(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

/**
 * Count previously published rows against the same relevance policy used for a
 * new refresh. Source tags take precedence because generated categories may
 * contain an older inferred STEM label that the current classifier rejects.
 */
export function countClassifierRelevantLibraryOpportunities(inputs: readonly unknown[]) {
  return inputs.reduce<number>((count, input) => {
    if (!input || typeof input !== "object") return count;

    const candidate = input as PublishedLibraryOpportunityClassificationInput;
    if (typeof candidate.title !== "string" || typeof candidate.description !== "string") return count;

    const categories = Array.isArray(candidate.tags)
      ? stringValues(candidate.tags)
      : stringValues(candidate.categories);

    return count +
      (isLibraryOpportunityStemRelevant({
        title: candidate.title,
        description: candidate.description,
        categories
      })
        ? 1
        : 0);
  }, 0);
}

export function inferLibraryOpportunityCategory(input: LibraryOpportunityClassificationInput): Category {
  const title = normalized(input.title);
  const description = normalized(input.description);
  const titleAndDescription = `${title} ${description}`;
  const sourceCategories = normalized(input.categories.join(" "));
  const allEvidence = `${titleAndDescription} ${sourceCategories}`;
  const hasCodingEvidence =
    /\b(?:coding & robotics|arduino|code|coder|coding|python|robotics|scratch)\b/i.test(`${title} ${sourceCategories}`) ||
    /\b(?:arduino|coding|computer programming|programming (?:concepts?|language|skills?)|python|robotics|scratch)\b/i.test(
      description
    );

  if (hasCodingEvidence || robotDevices.test(titleAndDescription) || programmingActivity.test(titleAndDescription)) return "Coding & Robotics";
  if (/\b(?:ai|artificial intelligence|machine learning)\b/i.test(titleAndDescription)) return "AI & Digital Media";
  if (fabricationSignals.test(allEvidence)) return "Makerspace & Fabrication";
  if (scienceSignals.test(allEvidence)) return "Science & Engineering";
  if (aiAndDigitalSignals.test(allEvidence)) return "AI & Digital Media";

  // Relevance is checked before classification. This fallback is therefore a
  // conservative STEM label, never a generic family/craft classification.
  return "STEM";
}
