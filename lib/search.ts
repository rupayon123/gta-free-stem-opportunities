import Fuse from "fuse.js";
import { seriesEvidence } from "./seriesEvidence";
import { languageMeta, translatedCategory } from "./i18n";
import { activitySearchTerms, activitySourceSignals, type ActivitySearchTerm, categorySearchAliases, librarySearchTerms, libraryTopicTerms, proximitySearchPhrases, searchFillerTerms, searchRequestMarkers, sourceTopicSearchAliases } from "./searchLexicon";
import type { LanguageCode, Opportunity } from "./types";

/** Fold Latin accents without deleting the vowel signs used by Indic scripts. */
export function normalizeSearchText(value: string): string {
  return value.normalize("NFKC").normalize("NFD").replace(/(\p{Script=Latin})\p{M}+/gu, "$1").normalize("NFC").toLowerCase();
}

const wordSegmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter(undefined, { granularity: "word" })
  : undefined;

const tokenizedText = new Map<string, string[]>();
function tokenize(value: string): string[] {
  const cached = tokenizedText.get(value);
  if (cached) return cached;
  const chunks = normalizeSearchText(value).match(/\d{4}-\d{2}-\d{2}|[\p{L}\p{M}\p{N}]+/gu) ?? [];
  const tokens = chunks.flatMap((chunk) => {
    if (!wordSegmenter || !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(chunk)) return [chunk];
    return Array.from(wordSegmenter.segment(chunk)).filter((part) => part.isWordLike).map((part) => part.segment);
  });
  // Providers, categories and many recurring event fields repeat across the
  // catalog. Fuse's tokenizer and the strict term check can reuse those words.
  if (value.length <= 640) {
    tokenizedText.set(value, tokens);
    if (tokenizedText.size > 4096) tokenizedText.delete(tokenizedText.keys().next().value!);
  }
  return tokens;
}

function escapePattern(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const libraryAliases = Array.from(new Set(Object.values(librarySearchTerms).flat().map(normalizeSearchText)))
  .sort((a, b) => b.length - a.length);
const sourceTopicPatterns = sourceTopicSearchAliases.map(({ signals, aliases }) => ({
  aliases,
  pattern: new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])(?:${signals.map((signal) => escapePattern(normalizeSearchText(signal)).replace(/ +/g, "\\s+")).join("|")})(?![\\p{L}\\p{M}\\p{N}])`, "u")
}));
const libraryPatterns = libraryAliases.map((alias) => {
  const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(alias);
  return new RegExp(`${cjk ? "" : "(?<![\\p{L}\\p{M}\\p{N}])"}${escapePattern(alias)}${cjk ? "" : "(?![\\p{L}\\p{M}\\p{N}])"}`, "gu");
});
const proximityPatterns = proximitySearchPhrases.map((phrase) => {
  const normalized = normalizeSearchText(phrase);
  const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(normalized);
  return new RegExp(`${cjk ? "" : "(?<![\\p{L}\\p{M}\\p{N}])"}${escapePattern(normalized)}${cjk ? "" : "(?![\\p{L}\\p{M}\\p{N}])"}`, "gu");
});
const fillerByLanguage = Object.fromEntries(Object.entries(searchFillerTerms).map(([language, terms]) => [
  language,
  new Set([...searchFillerTerms.en, ...terms].flatMap(tokenize))
])) as Record<LanguageCode, Set<string>>;
const requestLanguagePatterns = Object.entries(searchRequestMarkers).map(([language, markers]) => ({
  language: language as LanguageCode,
  patterns: markers.map((marker) => {
    const normalized = normalizeSearchText(marker);
    const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(normalized);
    const phrase = escapePattern(normalized).replace(/ +/g, "\\s+");
    return new RegExp(`${cjk ? "" : "(?<![\\p{L}\\p{M}\\p{N}])"}${phrase}${cjk ? "" : "(?![\\p{L}\\p{M}\\p{N}])"}`, "u");
  })
}));

function requestLanguage(query: string, fallback: LanguageCode): LanguageCode {
  const normalized = normalizeSearchText(query);
  const matches = requestLanguagePatterns.filter(({ patterns }) => patterns.some((pattern) => pattern.test(normalized)));
  // Ambiguous mixed requests keep the selected language rather than merging
  // stopword lists and accidentally discarding another language's topic.
  return matches.length === 1 ? matches[0].language : fallback;
}

/** Text search has no location fix. The UI can direct this request to its location controls. */
export function hasUnresolvedProximityQuery(query: string): boolean {
  const normalized = normalizeSearchText(query);
  return proximityPatterns.some((pattern) => {
    pattern.lastIndex = 0;
    return pattern.test(normalized);
  });
}

function canonicalizeLibraries(value: string): string {
  return libraryPatterns.reduce((text, pattern) => text.replace(pattern, " library "), normalizeSearchText(value));
}

// Damerau-Levenshtein is used only as a final bound on Fuse's fuzzy matches.
// It never fuzzes short words, numbers, dates or text from different scripts.
function editDistanceWithin(a: string, b: string, maximum: number): boolean {
  const left = Array.from(a);
  const right = Array.from(b);
  if (Math.abs(left.length - right.length) > maximum) return false;
  let previousPrevious: number[] | undefined;
  let previous = right.map((_, index) => index + 1);
  previous.unshift(0);
  for (let row = 1; row <= left.length; row += 1) {
    const current = [row];
    for (let column = 1; column <= right.length; column += 1) {
      current[column] = Math.min(
        current[column - 1] + 1,
        previous[column] + 1,
        previous[column - 1] + (left[row - 1] === right[column - 1] ? 0 : 1)
      );
      if (previousPrevious && row > 1 && column > 1 && left[row - 1] === right[column - 2] && left[row - 2] === right[column - 1]) {
        current[column] = Math.min(current[column], previousPrevious[column - 2] + 1);
      }
    }
    if (Math.min(...current) > maximum) return false;
    previousPrevious = previous;
    previous = current;
  }
  return previous[right.length] <= maximum;
}

const scripts = ["Latin", "Han", "Hiragana", "Katakana", "Hangul", "Arabic", "Devanagari", "Gurmukhi", "Tamil", "Gujarati", "Bengali"]
  .map((name) => new RegExp(`\\p{Script=${name}}`, "u"));
function sameScript(a: string, b: string): boolean {
  return scripts.some((script) => script.test(a) && script.test(b));
}

// Reviewed activity requests already have source-backed canonical aliases in
// the index. Require that exact token so e.g. reading cannot match leading,
// crafts cannot match drafts, or conversation cannot match conservation.
const activityTerms = Object.keys(activitySearchTerms) as ActivitySearchTerm[];
const exactLibraryTopicTokens = new Set([...Object.keys(libraryTopicTerms.en), ...activityTerms, "stem"]);

function tokenMatches(query: string, candidate: string): boolean {
  if (query === candidate) return true;
  if (exactLibraryTopicTokens.has(query)) return false;
  if (/\p{N}/u.test(query) || /\p{N}/u.test(candidate)) return false;
  const length = Array.from(query).length;
  if (length < 4) return false;
  if (candidate.startsWith(query)) return true;
  if (length < 5 || !sameScript(query, candidate)) return false;
  const maximum = Math.min(2, Math.floor(length * 0.2));
  return editDistanceWithin(query, candidate, maximum);
}

// Long phrases come first so "science fiction" and "data science" do not
// inherit the much broader science topic. Preserve unrecognized query terms.
const activityAliases = new Map(activityTerms.flatMap(key =>
  activitySearchTerms[key].map(alias => [normalizeSearchText(alias), key] as const)
));
const activityAliasPattern = new RegExp(Array.from(activityAliases.keys()).sort((a, b) => b.length - a.length).map(alias => {
  const attached = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(alias);
  const boundary = "[\\p{L}\\p{M}\\p{N}]";
  return attached ? escapePattern(alias) : `(?<!${boundary})${escapePattern(alias)}(?!${boundary})`;
}).join("|"), "gu");
function normalizeActivities(value: string): string {
  return value.replace(activityAliasPattern, alias => ` ${activityAliases.get(alias)} `);
}

function queryTokens(query: string, language: LanguageCode): string[] {
  const effectiveLanguage = requestLanguage(query, language);
  const fillers = fillerByLanguage[effectiveLanguage] ?? fillerByLanguage.en;
  let canonical = normalizeActivities(canonicalizeLibraries(query));
  // Resolve reviewed activity words in the request's language before ranking.
  // French "lecture" means reading; an English astronomy lecture must not
  // become a match just because the same spelling appears in its description.
  for (const [topic, phrase] of Object.entries(libraryTopicTerms[effectiveLanguage]).sort((a, b) => b[1].length - a[1].length)) {
    const normalized = normalizeSearchText(phrase);
    const attached = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(normalized);
    const boundary = "[\\p{L}\\p{M}\\p{N}]";
    const pattern = new RegExp(`${attached ? "" : `(?<!${boundary})`}${escapePattern(normalized)}${attached ? "" : `(?!${boundary})`}`, "gu");
    canonical = canonical.replace(pattern, ` ${topic} `);
  }
  if (["zh", "yue", "ja", "ko"].includes(effectiveLanguage)) {
    // Protect reviewed activity names before removing attached request
    // particles: Japanese おはなし会 contains は as part of the noun.
    // Use only the effective language so e.g. 工作 is not translated across
    // languages with different meanings.
    // These languages routinely attach request particles without spaces.
    for (const filler of [...searchFillerTerms[effectiveLanguage]].sort((a, b) => b.length - a.length)) {
      canonical = canonical.replaceAll(normalizeSearchText(filler), " ");
    }
  }
  return Array.from(new Set(tokenize(canonical).filter((token) => !fillers.has(token)).map((token) => {
    // Preserve the same reviewed concept when a library name has a small typo.
    if (libraryAliases.some((alias) => !alias.includes(" ") && tokenMatches(token, alias))) return "library";
    return token;
  })));
}

type SearchDocument = {
  item: Opportunity;
  title: string;
  categories: string[];
  provider: string[];
  description: string[];
  tags: string[];
  place: string[];
  dates: string[];
  terms: string[];
  titleTerms: string[];
};

const languages = Object.keys(languageMeta) as LanguageCode[];
const categoryTerms = new Map<Opportunity["category"], string[]>();
function categoryTermsFor(category: Opportunity["category"]) {
  const cached = categoryTerms.get(category);
  if (cached) return cached;
  const terms = [category, ...languages.map(language => translatedCategory(category, language)), ...(categorySearchAliases[category] ?? [])].map(normalizeSearchText);
  categoryTerms.set(category, terms);
  return terms;
}
const documentCache = new WeakMap<Opportunity, SearchDocument>();
function documentFor(item: Opportunity): SearchDocument {
  const cached = documentCache.get(item);
  if (cached) return cached;
  const categories = Array.from(new Set([item.category, ...item.categories]));
  const provider = [item.provider, item.organization];
  const providerText = normalizeSearchText(provider.join(" "));
  const isLibrary = libraryPatterns.some((pattern) => {
    pattern.lastIndex = 0;
    return pattern.test(providerText);
  });
  // Provider notices and broad paired tags are not evidence of a subject.
  const title = normalizeSearchText(item.title);
  const fullProse = normalizeSearchText(item.description).split("information collection notice:")[0]
    .replace(/\bexploring the world of science and technology\b/g, "");
  const slot = seriesEvidence(fullProse, item.startDate);
  const prose = slot ?? fullProse;
  const screening = /\b(?:movies?|films?|screening)\b/.test(title)
    && !/\b(?:workshop|stop[- ]motion|filmmaking|editing|lab|animation|coding|robotics)\b/.test(title);
  // "3D printing" also labels modelling-only sessions in the library feed.
  const specificTags = item.tags.filter(tag =>
    !/^(coding & robotics|science & engineering|ai & digital media|3d printing|culture, arts & entertainment)$/i.test(tag.trim()) &&
    (slot === undefined || !/^(crafts & hobbies|steam|makerspace)$/i.test(tag.trim())));
  const sourceTopicText = [title, prose, ...specificTags.map(normalizeSearchText)].join("\n");
  const evidence = new Set<string>(activityTerms.filter(key => activitySourceSignals[key].test(sourceTopicText)));
  if (screening) {
    for (const topic of ["coding", "robotics", "science", "ai", "printing3d"]) evidence.delete(topic);
  }
  // A rotating calendar can still specify its audience in the introduction.
  if (slot !== undefined) {
    for (const term of ["kids", "teens", "family"] as const) {
      if (activitySourceSignals[term].test(fullProse)) evidence.add(term);
    }
  }
  if (item.tags.some(tag => tag.toLowerCase() === "youth")) evidence.add("teens");
  // Explicit age bands can establish audience even when the summary only
  // says "ages 8–12". Missing upper bounds are not evidence of a kids' event.
  if (item.ages.max !== undefined && item.ages.max <= 12) evidence.add("kids");
  if (item.ages.min >= 13 && item.ages.min <= 17) evidence.add("teens");
  if (item.ages.min > 12) evidence.delete("kids");
  if (item.ages.min >= 18) evidence.delete("family");
  if (item.ages.min > 17 || (item.ages.max ?? 99) < 13) evidence.delete("teens");
  const subject = ["coding", "robotics", "science", "ai", "printing3d"].some(term => evidence.has(term));
  const technology = /\b(?:3d|computer|digital|technology|makerspace|fabrication|math(?:ematics)?|electronics?|steam|lego|virtual reality|laser cutting|web design|animation)\b/.test(sourceTopicText);
  if (!screening && (/\bstem\b/.test(sourceTopicText) || (categories.includes("STEM") && (subject || technology)))) evidence.add("stem");
  const topicAliases = sourceTopicPatterns.flatMap(({ pattern, aliases }) => pattern.test(sourceTopicText) ? aliases : []);
  const fields = {
    title,
    categories: categories.flatMap(categoryTermsFor),
    provider: [...provider, ...(isLibrary ? ["library"] : [])].map(normalizeSearchText),
    description: slot === undefined ? [prose, normalizeSearchText(item.summary).split("information collection notice:")[0]] : [prose],
    tags: [...specificTags, ...topicAliases, ...evidence].map(normalizeSearchText),
    place: [item.city, item.region, item.address].map(normalizeSearchText),
    dates: [item.startDate, item.endDate ?? "", item.deadline ?? ""].map(normalizeSearchText)
  };
  // Keep full multilingual category labels searchable. For an individual
  // topic, a category alias by itself cannot satisfy the mandatory token.
  const terms = Array.from(new Set(Object.values(fields).flat().flatMap(tokenize)))
    .filter(term => (!Object.hasOwn(activitySearchTerms, term) && term !== "stem") || evidence.has(term));
  const titleTerms = tokenize(normalizeActivities(title)).filter(term => !fillerByLanguage.en.has(term));
  const document = { item, ...fields, terms, titleTerms };
  documentCache.set(item, document);
  return document;
}

type CachedIndex = {
  items: readonly Opportunity[];
  documents: SearchDocument[];
  fuse: Fuse<SearchDocument>;
  results: Map<string, readonly Opportunity[]>;
};
const maximumCachedQueries = 32;
const indexes: CachedIndex[] = [];
function indexFor(items: readonly Opportunity[]): CachedIndex {
  const cachedIndex = indexes.findIndex((entry) => entry.items.length === items.length && entry.items.every((item, index) => item === items[index]));
  if (cachedIndex >= 0) {
    const [cached] = indexes.splice(cachedIndex, 1);
    indexes.unshift(cached);
    return cached;
  }
  const documents = items.map(documentFor);
  const entry: CachedIndex = {
    items: Array.from(items),
    documents,
    results: new Map(),
    fuse: new Fuse(documents, {
      useTokenSearch: true,
      tokenMatch: "all",
      tokenize,
      ignoreDiacritics: false,
      ignoreLocation: true,
      // Bitap counts a swapped pair as two edits. The whole-token guard below
      // still requires at most one Damerau edit for words shorter than 10 letters.
      threshold: 0.4,
      includeScore: true,
      keys: [
        { name: "title", weight: 0.32 },
        { name: "categories", weight: 0.25 },
        { name: "provider", weight: 0.18 },
        { name: "description", weight: 0.12 },
        { name: "tags", weight: 0.07 },
        { name: "place", weight: 0.05 },
        { name: "dates", weight: 0.01 }
      ]
    })
  };
  indexes.unshift(entry);
  if (indexes.length > 4) indexes.pop();
  return entry;
}

function rankMatchingDocuments(index: CachedIndex, tokens: string[]): Opportunity[] {
  const matchers = tokens.map(token => {
    const seen = new Map<string, boolean>();
    return (candidate: string) => {
      const previous = seen.get(candidate);
      if (previous !== undefined) return previous;
      const matches = tokenMatches(token, candidate);
      seen.set(candidate, matches);
      return matches;
    };
  });
  const fuseIndex = index.fuse.getIndex();
  const allRecords = fuseIndex.records;
  const relevantRecords = allRecords.filter(({ i }) => {
    const document = index.documents[i];
    // The title of a film can be found by its name without turning that
    // screening into a robotics, programming or science workshop.
    return matchers.every(matches => document.terms.some(matches)) ||
      (tokens.length > 1 && !tokens.some(token => ["kids", "teens", "family"].includes(token)) &&
        document.titleTerms.join(" ") === tokens.join(" "));
  });
  if (!relevantRecords.length) return [];
  // Use the same mandatory whole-token test before fuzzy ranking. Keep the
  // complete corpus's token frequencies and original record positions: making
  // a new Fuse instance from these candidates would change their scores.
  if (relevantRecords.length !== allRecords.length) fuseIndex.setIndexRecords(relevantRecords);
  try {
    const phrase = tokens.join(" ");
    // Prefer a direct title match over metadata or scattered body words.
    // Stable sorting keeps Fuse ranking within each evidence tier.
    return index.fuse.search(phrase).map(({ item }) => {
      const title = item.titleTerms.join(" ");
      const coverage = tokens.filter(term => item.titleTerms.includes(term)).length;
      const priority = title === phrase ? 3 : (` ${title} `).includes(` ${phrase} `) ? 2 : coverage / tokens.length;
      return { item: item.item, priority };
    }).sort((a, b) => b.priority - a.priority).map(result => result.item);
  } finally {
    if (relevantRecords.length !== allRecords.length) fuseIndex.setIndexRecords(allRecords);
  }
}

// Keep organization names and explicitly quoted phrases exact. Fuzzy matching
// alone can turn "Civic Tech" into a lecture mentioning "civil society".
function requiredPhrases(query:string) {
  const normal=normalizeSearchText(query);
  const phrases=Array.from(normal.matchAll(/["“]([^"”]{2,120})["”]/g),m=>m[1].trim());
  for(const name of ["civic tech","black boys code","rasc toronto"]) if(normal.includes(name))phrases.push(name);
  if (/\bontario\s+tech\b/.test(normal)) phrases.push("ontario tech");
  return phrases;
}
function includesPhrases(terms:string[],content:string) {
  const text=normalizeSearchText(content).replace(/\s+/g," ");
  return terms.every(term=>term==="ontario tech" ? /\bontario tech\b/.test(text) : text.includes(term));
}

export type OpportunitySearchOptions = { proximityResolved?: boolean };

/** Search only the supplied records; public/age/distance filters remain the caller's responsibility. */
export function searchOpportunities(items: readonly Opportunity[], query: string, language: LanguageCode = "en", options: OpportunitySearchOptions = {}): Opportunity[] {
  if (query.length > 500 || (hasUnresolvedProximityQuery(query) && !options.proximityResolved)) return [];
  const effectiveQuery = options.proximityResolved
    ? proximityPatterns.reduce((value, pattern) => value.replace(pattern, " "), normalizeSearchText(query))
    : query;
  const phrases=requiredPhrases(effectiveQuery);
  if(phrases.length)items=items.filter(row=>includesPhrases(phrases,[row.title,row.provider,row.description,row.address].join(" ")));
  const tokens = queryTokens(effectiveQuery, language);
  if (!tokens.length) return Array.from(items);
  const index = indexFor(items);
  // Ranking and whole-token eligibility depend only on this exact ordered
  // token list and the index's record references/order. Keep a small LRU per
  // index, including empty matches, and never expose its mutable array.
  const key = JSON.stringify(tokens);
  const cached = index.results.get(key);
  if (cached) {
    index.results.delete(key);
    index.results.set(key, cached);
    return Array.from(cached);
  }
  const result = rankMatchingDocuments(index, tokens);
  index.results.set(key, result);
  if (index.results.size > maximumCachedQueries) index.results.delete(index.results.keys().next().value!);
  return Array.from(result);
}

/** The same query language for reviewed events without an inferred street address or age. */
export function matchesOrganizerText(query:string,language:LanguageCode,content:string,proximityResolved=false) {
  if(!query.trim()) return true;
  if(query.length>500 || (hasUnresolvedProximityQuery(query) && !proximityResolved))return false;
  const value=proximityResolved?proximityPatterns.reduce((v,p)=>v.replace(p," "), normalizeSearchText(query)):query;
  if(!includesPhrases(requiredPhrases(query),content))return false;
  const words=queryTokens(value,language);
  const prose=normalizeSearchText(content);
  const evidence=activityTerms.filter(key=>activitySourceSignals[key].test(prose));
  const text=[...tokenize(normalizeActivities(canonicalizeLibraries(prose))),...evidence];
  return words.every(word=>text.some(candidate=>tokenMatches(word,candidate)));
}
