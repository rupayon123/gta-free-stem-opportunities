import {createHash as publicAssetHash} from "node:crypto";
import { getCuratedYouthCatalogue } from "../lib/highSchool/curatedCatalogue";
import { readFileSync, readdirSync } from "node:fs";
import { isLegacyNativeSource } from "./native-feed-projection";
import {
  communityFormFields,
  communityFormKinds,
  type CommunityFormFieldName,
  type CommunityFormKind
} from "../lib/communityForms";
import {
  categories,
  cityOptions,
  curatedOpportunityIds,
  curatedVerificationMaximumAgeDays,
  languagePreferenceOrder,
  opportunities,
  publicationSnapshotAt,
  publicationSnapshotTime,
  sourceOpportunities
} from "../lib/data";
import { languageMeta, t, translatedSummary } from "../lib/i18n";
import { legalConfig, listingReportUrl } from "../lib/legal";
import { generatedDiscoveryReviewCandidates } from "../lib/generatedDiscoveryReview";
import { generatedLibraryOpportunities as allLibraryOpportunities } from "../lib/generatedLibraryOpportunities";
import {
  countClassifierRelevantLibraryOpportunities,
  inferLibraryOpportunityAges,
  inferLibraryOpportunityCategory,
  isLibraryOpportunityStemRelevant,
  type LibraryOpportunityClassificationInput
} from "../lib/libraryOpportunityClassification";
import {
  discoverySourceRequiresSpecificStemEvidence,
  evidenceBackedDiscoveryTags,
  inferDiscoveryCategory,
  isGeneratedDiscoveryOpportunityId
} from "../lib/discoveryClassification";
import {
  computedOpportunityStatus,
  isOpportunityDateExpired,
  isOpportunityVerificationStale,
  isPublicOpportunity,
  publicOpportunities
} from "../lib/opportunityStatus";
import { evaluateDiscoverySourceHealth, evaluateLibraryRefreshHealth } from "../lib/refreshHealth";
import type { Filters, LanguageCode, Opportunity } from "../lib/types";
import { coordinatesFromPostal, createCalendarFile, filterOpportunities } from "../lib/utils";

const failures: string[] = [];

function assert(condition: boolean, message: string) {
  if (!condition) failures.push(message);
}

const privacyPolicySource = readFileSync("app/privacy/page.tsx", "utf8");
const termsSource = readFileSync("app/terms/page.tsx", "utf8");
const supportSource = readFileSync("app/support/page.tsx", "utf8");
const sitemapSource = readFileSync("public/sitemap.xml", "utf8");
const publicBrowserSources = readdirSync("components")
  .filter((filename) => filename.endsWith(".tsx"))
  .map((filename) => readFileSync(`components/${filename}`, "utf8"))
  .join("\n");

assert(/\b(?:window\.)?location\.reload\(\)/.test(publicBrowserSources), "Public Refresh must reload the latest published data.");
assert(
  !publicBrowserSources.includes("research-refresh=${Date.now()}"),
  "Public Refresh must not fake a research run by refetching the current homepage."
);
assert(
  !publicBrowserSources.includes("RESEARCH_REFRESH_ENDPOINT") && !publicBrowserSources.includes("RESEARCH_WORKFLOW_OWNER"),
  "The public browser must not expose an unauthenticated hunting-engine trigger."
);

for (const requiredPrivacyTopic of [
  "What the Apple app stores on your device",
  "Public feed services and technical request data",
  "Coarse Location",
  "Other Diagnostic Data",
  "page loads and ticket form openings",
  "five-minute intervals for 30 days",
  "Global Privacy Control or Do Not Track",
  "counters store no IP addresses or device details",
  "separately from the website counts",
  "submit a report through the project support form",
  "GitHub's public issue tracker",
  "Your choices, consent withdrawal, and deletion",
  "Children and families",
  "Changes and contact"
]) {
  assert(privacyPolicySource.includes(requiredPrivacyTopic), `Privacy policy is missing: ${requiredPrivacyTopic}.`);
}
for (const requiredTermsTopic of [
  "Apple app licence",
  "Listing accuracy and “free” status",
  "Acceptable use",
  "Limitation of liability",
  "Governing law"
]) {
  assert(termsSource.includes(requiredTermsTopic), `Terms of Use are missing: ${requiredTermsTopic}.`);
}
const reportUrl = new URL(legalConfig.reportUrl);
assert(supportSource.includes("legalConfig.reportUrl"), "Support page must expose the configured project report form.");
assert(
  reportUrl.origin === "https://rupayon-mission-control.rupayon123.chatgpt.site" &&
  reportUrl.pathname === "/report" &&
  reportUrl.searchParams.get("project") === "gta-free-stem" &&
  reportUrl.searchParams.get("source") === "web",
  "Project reports must open Mission Control with GTA Free STEM and the web platform selected."
);
const listingReport = new URL(listingReportUrl("listing with spaces"));
assert(
  listingReport.searchParams.get("context") === `${legalConfig.siteUrl}/programs/listing%20with%20spaces/`,
  "Listing reports must retain the canonical public listing URL."
);
const rootLayout = readFileSync("app/layout.tsx", "utf8");
const recoveryScriptPosition = rootLayout.indexOf('id="gta-asset-recovery"');
const supportVersion = publicAssetHash('sha256').update(readFileSync('public/mission-control.js')).digest('hex').slice(0,12);
const reportScriptPosition = rootLayout.indexOf(`<script src={process.env.STEM_LOCAL_BUILD === "1" ? "/mission-control.js" : "/mission-control.js?v=${supportVersion}"} defer />`);
// The static exporter moves recovery ahead of loadable assets. React must expect the same order.
assert(recoveryScriptPosition >= 0 && reportScriptPosition > recoveryScriptPosition,
  "The local and versioned public support dialog must both load with defer after startup recovery.");
for (const policyPath of ["public/_headers", "hosting/static-vercel.json"]) {
  const connectPolicy = readFileSync(policyPath, "utf8").match(/connect-src [^;]+/)?.[0] ?? "";
  assert(connectPolicy.split(" ").includes(reportUrl.origin), `${policyPath} must allow ticket submission to Mission Control.`);
}
assert(supportSource.includes("legalConfig.supportIssueUrl"), "Support page must expose the configured public GitHub route.");
assert(supportSource.includes("your ticket and GitHub profile are public"), "Support page must warn that GitHub tickets are public.");
assert(supportSource.includes("supportContactEmail"), "Support page must expose the configured direct support contact.");
assert(supportSource.includes("Public App Store release is blocked"), "Support page must block release when direct contact is absent.");
for (const route of ["/privacy/", "/terms/", "/support/"]) {
  assert(sitemapSource.includes(`https://gta-free-stem.pages.dev${route}`), `Sitemap is missing ${route}.`);
}

const baseFilters: Filters = {
  query: "",
  region: "All",
  city: "",
  category: "All",
  age: "",
  language: "all",
  distanceKm: 25,
  postalCode: "",
  nearMe: false,
  blackFocused: false,
  girlsFocused: false,
  indigenousFocused: false,
  volunteerHours: false,
  coop: false,
  mentorship: false,
  leadership: false
};

const rejectedLibraryClassificationFixtures: LibraryOpportunityClassificationInput[] = [
  {
    title: "Fun Friday's!",
    description:
      "Join us for fun summer programming! Each Friday will feature a fun craft. August 7: DIY Slime. September 4: Robot Basketball.",
    categories: ["Summer Wonder", "Crafts & Hobbies", "School Age Children (6-12)"]
  },
  {
    title: "Saturday Morning Movies",
    description: "Bring your own snacks and enjoy Zootopia, Home, The Wild Robot, and Sing.",
    categories: ["Culture, Arts & Entertainment", "School Age Children (6-12)"]
  },
  {
    title: "Family Movies - Hero Mode",
    description: "A family movie about a teenage coding genius who creates a video game.",
    categories: ["Culture, Arts & Entertainment", "School Age Children (6-12)"]
  },
  {
    title: "Youth Hub: Fun Friday",
    description: "Drop in to make beaded creations and charm bracelets.",
    categories: ["Crafts & Hobbies", "Teens (13-17)"]
  },
  {
    title: "Storytime",
    description: "An interactive storytime full of books, songs, and activities for little ones.",
    categories: ["Storytime", "Birth to Five"]
  },
  {
    title: "Family Time",
    description:
      "Join us for stories, songs, and rhymes. A different astronomy-themed Family Time is advertised for a later date.",
    categories: ["Ready for Reading Storytimes", "Preschool Children (0-5)"]
  },
  {
    title: "Knitting and Crochet Circle",
    description: "Bring your yarn, needles, or hooks and work on a craft with other knitters.",
    categories: ["Crafts & Hobbies", "Adults (18+)"]
  },
  {
    title: "Creative Writing Club: Positive Poetry and Insightful Literature",
    description:
      "What happens when the art of the story meets the science of the mind? A psychologist in supervised practice leads a poetry and expressive-writing group.",
    categories: ["Writing Groups", "Adults (18+)"]
  },
  {
    title: "Game on! Board Game Playtime",
    description: "Play board games including a STEM Road Builder Game and stacking blocks.",
    categories: ["Games & Sports", "School Age Children (6-12)"]
  },
  {
    title: "Crafternoon: Button Making",
    description: "A multi-date craft series had a Makedo session last month; today's activity is button making.",
    categories: ["Crafts & Hobbies", "School Age Children (6-12)"]
  },
  {
    title: "Summer Camp for Newcomer Youth",
    description: "Art activities, employment workshops, field trips, and volunteer hours for newcomer youth.",
    categories: ["Newcomer", "Teens (13-17)"]
  }
];
assert(
  rejectedLibraryClassificationFixtures.every((fixture) => !isLibraryOpportunityStemRelevant(fixture)),
  "Library relevance must reject generic crafts, entertainment, storytimes, and literary/fibre-arts clubs."
);

const acceptedLibraryClassificationFixtures: Array<
  LibraryOpportunityClassificationInput & { expectedCategory: string }
> = [
  {
    title: "Circuit Craft: Light-up Greeting Card",
    description: "Build an electrical circuit with LEDs and conductive tape, then test your design.",
    categories: ["Crafts & Hobbies"],
    expectedCategory: "Science & Engineering"
  },
  {
    title: "Stop-Motion Movie Lab",
    description: "Learn digital animation skills and create a stop-motion sequence using an iPad.",
    categories: ["Culture, Arts & Entertainment"],
    expectedCategory: "AI & Digital Media"
  },
  {
    title: "STEAM Club",
    description: "Explore science, technology, engineering, art, and math through hands-on projects.",
    categories: ["Coding & Robotics", "Crafts & Hobbies", "Science & Engineering"],
    expectedCategory: "Coding & Robotics"
  },
  {
    title: "Introduction to Cricut",
    description: "Learn to prepare a design for a digital cutting machine.",
    categories: ["Makerspace"],
    expectedCategory: "Makerspace & Fabrication"
  },
  {
    title: "Virtual Reality Demo for Teens",
    description: "Explore interactive 360-degree environments using a Meta Quest VR headset.",
    categories: ["Pop Up Learning Labs", "Games & Sports"],
    expectedCategory: "AI & Digital Media"
  },
  {
    title: "Blocks Challenges",
    description: "Design and build structures with LEGO, DUPLO, and KEVA blocks.",
    categories: ["Games & Sports"],
    expectedCategory: "Science & Engineering"
  },
  {
    title: "Creative Screenprinting for Young Adults",
    description: "Learn the screen-printing process and make an original printed design.",
    categories: ["Culture, Arts & Entertainment"],
    expectedCategory: "Makerspace & Fabrication"
  },
  {
    title: "Saturday Family Club",
    description: "Work together on a guided LEGO construction challenge.",
    categories: ["Family Programs"],
    expectedCategory: "Science & Engineering"
  }
];
assert(
  acceptedLibraryClassificationFixtures.every(
    (fixture) =>
      isLibraryOpportunityStemRelevant(fixture) &&
      inferLibraryOpportunityCategory(fixture) === fixture.expectedCategory
  ),
  "Library relevance must preserve interdisciplinary and explicitly categorized STEM programs."
);

const malformedSourceAgeFixture = inferLibraryOpportunityAges({
  title: "Makedo Wonder Workshop",
  description: "Design and construct a Rube Goldberg machine. For kids ages 6-1.",
  categories: ["Science & Engineering", "School Age Children (6-12)"]
});
assert(
  malformedSourceAgeFixture.min === 6 && malformedSourceAgeFixture.max === 12,
  "Malformed source age prose must fall back to the structured audience category."
);
const parentAudienceFixture = inferLibraryOpportunityAges({
  title: "Parenting in the Digital Age",
  description: "Parents learn to help children build healthy online habits.",
  categories: ["Digital Literacy", "Adult"]
});
assert(
  parentAudienceFixture.min === 18 && parentAudienceFixture.max === undefined,
  "Structured adult audiences must take precedence over narrative mentions of children."
);
const mixedAudienceFixture = inferLibraryOpportunityAges({
  title: "Introduction to Python",
  description: "Learn basic programming concepts.",
  categories: ["Teens (13-17)", "Adult"]
});
assert(
  mixedAudienceFixture.min === 13 && mixedAudienceFixture.max === undefined,
  "Programs for teens and adults must remain available to adult age filters."
);

const classifierAwarePublishedLibraryCount = countClassifierRelevantLibraryOpportunities([
  {
    title: "Python Coding Club",
    description: "Learn Python through hands-on programming challenges.",
    tags: ["Coding & Robotics", "Teens (13-17)"],
    categories: ["STEM", "Coding & Robotics"]
  },
  {
    title: "Saturday Morning Movies",
    description: "Bring your own snacks and enjoy The Wild Robot.",
    tags: ["Culture, Arts & Entertainment", "School Age Children (6-12)"],
    categories: ["STEM", "AI & Digital Media"]
  },
  { title: null, description: "Malformed legacy row", tags: [] }
]);
assert(
  classifierAwarePublishedLibraryCount === 1,
  "The refresh baseline must count only rows accepted by the current classifier, using source tags ahead of stale inferred categories."
);

const auroraSculptingDiscoveryFixture = {
  title: "Intro to 3D Sculpting",
  description:
    "Learn how to create basic 3D models with SculptGL, a free web-based sculpting tool. Listed by Aurora Public Library STEM events.",
  sourceName: "Aurora Public Library STEM events",
  sourceOrganization: "Aurora Public Library",
  sourceKeywords: ["stem", "creative studio", "maker", "coding", "technology", "science"]
} as const;
assert(
  isGeneratedDiscoveryOpportunityId("discovered-source-event-123") &&
    !isGeneratedDiscoveryOpportunityId("tpl-rss-event-123"),
  "Discovery refreshes must distinguish their own prior output from external duplicate sources."
);
assert(
  discoverySourceRequiresSpecificStemEvidence({ id: "tpl-events-stem", sourceType: "library" }) &&
    !discoverySourceRequiresSpecificStemEvidence({ id: "tpl-events-volunteer", sourceType: "library" }),
  "STEM-focused library discovery sources must require event-specific STEM evidence."
);
const auroraSculptingCategory = inferDiscoveryCategory(
  `${auroraSculptingDiscoveryFixture.title} ${auroraSculptingDiscoveryFixture.description}`
);
const auroraSculptingTags = evidenceBackedDiscoveryTags({
  ...auroraSculptingDiscoveryFixture,
  category: auroraSculptingCategory
});
assert(
  auroraSculptingCategory === "Makerspace & Fabrication" &&
    auroraSculptingTags.includes("makerspace & fabrication") &&
    !auroraSculptingTags.some((tag) => ["coding", "robotics", "science"].includes(tag)),
  "Discovery tags must describe the event, not every keyword configured on its source."
);
const evidencedCodingTags = evidenceBackedDiscoveryTags({
  category: "Coding & Robotics",
  title: "Python Coding Club",
  description: "Learn Python coding through weekly programming challenges.",
  sourceName: "Aurora Public Library STEM events",
  sourceOrganization: "Aurora Public Library",
  sourceKeywords: auroraSculptingDiscoveryFixture.sourceKeywords
});
assert(
  evidencedCodingTags.includes("coding") && !evidencedCodingTags.includes("science"),
  "Discovery must retain a source keyword when the individual event supplies matching evidence."
);

const requiredUiKeys = [
  "brand",
  "mission",
  "headerTagline",
  "beta",
  "search",
  "searchPlaceholder",
  "filters",
  "list",
  "map",
  "siteLanguage",
  "programLanguage",
  "theme",
  "light",
  "dark",
  "system",
  "auto",
  "region",
  "city",
  "category",
  "age",
  "distance",
  "postal",
  "nearMe",
  "highSchool",
  "verifiedFree",
  "calendar",
  "save",
  "saved",
  "directions",
  "results",
  "freeOnly",
  "translationNote",
  "allGta",
  "allCities",
  "allCategories",
  "any",
  "showFilters",
  "hideFilters",
  "refreshResearch",
  "registerApply",
  "date",
  "deadline",
  "ages",
  "grades",
  "commitment",
  "access",
  "equipment",
  "food",
  "capacity",
  "sourceScoutMiniText",
  "opportunityPin",
  "yourArea",
  "selectedListingInfo",
  "viewMode",
  "searchEngineAuto",
  "expiredHidden"
] as const;

const requiredLocalFormUiKeys = ["saveOnThisDevice", "localFormNotice", "localSubmissionsBrowser"] as const;

const expectedCommunityFormFieldNames: Record<CommunityFormKind, readonly CommunityFormFieldName[]> = {
  host: ["organizationName", "website", "contactEmail", "cityRegion", "hostIdea"],
  suggest: ["officialOpportunityLink", "contactEmail", "cityRegion", "whyFreeUseful"],
  report: ["listingTitle", "contactEmail", "whatNeedsFixing", "sourceLink"]
};

assert(languagePreferenceOrder.length === 18, "Expected 18 launch languages.");
for (const code of languagePreferenceOrder) {
  assert(Boolean(languageMeta[code]), `Missing language metadata for ${code}.`);
  for (const key of requiredUiKeys) {
    assert(t(code, key).length > 0, `Missing ${key} label for ${code}.`);
  }
  for (const key of requiredLocalFormUiKeys) {
    assert(t(code, key).length > 0, `Missing ${key} local-form label for ${code}.`);
    assert(code === "en" || t(code, key) !== t("en", key), `Missing localized ${key} label for ${code}.`);
  }
  assert(t(code, "localSubmissionsBrowser").includes("{count}"), `Missing local-form count placeholder for ${code}.`);
  const translated = translatedSummary(opportunities[0], code);
  assert(translated.length > 20, `Translated summary too short for ${code}.`);

  const forms = communityFormFields(code);
  for (const kind of communityFormKinds) {
    const fields = forms[kind];
    const expectedNames = expectedCommunityFormFieldNames[kind];
    assert(
      fields.map((field) => field.name).join(",") === expectedNames.join(","),
      `${code} ${kind} form must keep stable internal field names.`
    );
    assert(fields.every((field) => field.label.trim().length > 0), `${code} ${kind} form needs visible translated labels.`);
    assert(new Set(fields.map((field) => field.name)).size === fields.length, `${code} ${kind} form has duplicate field names.`);
  }
}

assert(opportunities.length >= 10, "Expected at least 10 seed opportunities.");
assert(!(categories as string[]).includes("Tutoring"), "Tutoring category must not be present.");
for (const opportunity of opportunities) {
  const proof = opportunity.freeStatusProof.toLowerCase();
  const publicText = [
    opportunity.title,
    opportunity.summary,
    opportunity.provider,
    opportunity.registrationUrl,
    opportunity.providerContact,
    opportunity.freeStatusProof,
    ...opportunity.categories,
    ...opportunity.tags,
    ...opportunity.sources.map((source) => source.url)
  ]
    .join(" ")
    .toLowerCase();

  assert(proof.includes("free") || proof.includes("no"), `${opportunity.title} needs stronger free-status proof.`);
  assert(opportunity.registrationUrl.startsWith("http"), `${opportunity.title} needs a registration URL.`);
  assert(!publicText.includes("example.org"), `${opportunity.title} still points to placeholder source data.`);
  // Original library program text may mention a tutor or tutorial. Free,
  // source-backed events remain eligible; no tutoring marketplace is added.
  assert(opportunity.sources.length > 0, `${opportunity.title} needs source evidence.`);
  if (opportunity.status === "active") {
    assert(opportunity.sources.some((source) => source.confidence === "high"), `${opportunity.title} needs high-confidence evidence.`);
  }
  assert(opportunity.organization.length > 0, `${opportunity.title} needs organization.`);
  assert(opportunity.description.length > 0, `${opportunity.title} needs description.`);
  assert(opportunity.category.length > 0, `${opportunity.title} needs primary category.`);
  assert(opportunity.cost === "Free to join", `${opportunity.title} must use simple free-access wording.`);
  assert(opportunity.sourceUrl.startsWith("http"), `${opportunity.title} needs sourceUrl.`);
  assert(opportunity.lastChecked.length > 0, `${opportunity.title} needs lastChecked.`);
  assert(opportunity.lastSeen.length > 0, `${opportunity.title} needs lastSeen.`);
  assert(["active", "expired", "needs_review", "hidden"].includes(opportunity.status), `${opportunity.title} has invalid status.`);
  assert(opportunity.latitude >= 42 && opportunity.latitude <= 45, `${opportunity.title} latitude is outside GTA bounds.`);
  assert(opportunity.longitude >= -81 && opportunity.longitude <= -77, `${opportunity.title} longitude is outside GTA bounds.`);
  assert(opportunity.ages.min >= 0, `${opportunity.title} has invalid min age.`);
  assert(!opportunity.ages.max || opportunity.ages.max >= opportunity.ages.min, `${opportunity.title} has invalid max age.`);
  assert(opportunity.categories.every((category) => categories.includes(category)), `${opportunity.title} has unknown category.`);
}

const curatedIds = new Set(curatedOpportunityIds);
const activeCuratedListings = opportunities.filter(
  (opportunity) => curatedIds.has(opportunity.id) && opportunity.status === "active"
);
assert(
  activeCuratedListings.every(
    (opportunity) =>
      !isOpportunityVerificationStale(
        opportunity.lastChecked,
        new Date(),
        curatedVerificationMaximumAgeDays
      )
  ),
  `Active manually curated listings must be verified within ${curatedVerificationMaximumAgeDays} days.`
);
assert(
  isOpportunityVerificationStale("2026-05-26", new Date("2026-08-06T12:00:00Z"), curatedVerificationMaximumAgeDays),
  "Stale curated verification dates must be quarantined."
);

const publicListings = publicOpportunities(opportunities);
assert(publicListings.length > 0, "Expected at least one public active listing.");
const snapshotTime = publicationSnapshotTime();
const snapshotListings = publicOpportunities(sourceOpportunities, snapshotTime).filter(isLegacyNativeSource);
assert(!isOpportunityVerificationStale(publicationSnapshotAt), "The publication snapshot must still have a fresh source check at QA time.");
assert(snapshotTime.getTime() <= Date.now() + 86400000, "The publication snapshot must not be materially in the future.");
assert(allLibraryOpportunities.every((opportunity) => cityOptions.includes(opportunity.city)), "Every collected library city must be selectable and accepted in shared links.");
const publicLibraryListings = publicListings.filter((opportunity) =>
  opportunity.id.startsWith("tpl-rss-") || opportunity.id.startsWith("markham-rss-")
);
assert(
  publicLibraryListings.every((opportunity) =>
    isLibraryOpportunityStemRelevant({
      title: opportunity.title,
      description: opportunity.description,
      categories: opportunity.tags
    })
  ),
  "Every published library listing must retain auditable STEM evidence."
);
assert(
  publicListings.every((opportunity) => opportunity.status === "active"),
  "Public listings must be active, not pending review."
);
assert(publicListings.every((opportunity) => isPublicOpportunity(opportunity)), "Public listings must be browseable and unexpired.");
assert(
  publicListings.every((opportunity) => !isOpportunityVerificationStale(opportunity.lastChecked)),
  "Every public listing, including generated feeds, must have current verification evidence."
);
assert(
  generatedDiscoveryReviewCandidates.every((opportunity) => opportunity.status === "needs_review"),
  "Discovery scans must keep candidates in review until a reviewer confirms their evidence."
);
assert(
  publicListings.every((opportunity) => !opportunity.tags.includes("date-to-confirm")),
  "Public listings must not include dates that still need confirmation."
);
const expiredClone = {
  ...publicListings[0],
  id: `${publicListings[0].id}-qa-expired`,
  startDate: "2024-01-01T09:00:00-05:00",
  endDate: "2024-01-01T10:00:00-05:00",
  deadline: "2024-01-01T09:00:00-05:00",
  status: "active" as const
};
assert(!isPublicOpportunity(expiredClone), "Date-expired active listings must be hidden from public search.");
assert(!publicOpportunities([...opportunities, expiredClone]).some((opportunity) => opportunity.id === expiredClone.id), "Expired listings must not appear in public results.");

const sameDaySession = {
  ...publicListings[0],
  startDate: "2026-10-22T10:00:00-04:00",
  endDate: "2026-10-22T11:00:00-04:00",
  deadline: "2026-10-22T10:00:00-04:00"
};
assert(
  isOpportunityDateExpired(sameDaySession, new Date("2026-10-22T12:00:00-04:00")),
  "A session that ended earlier today must disappear at its source end time."
);
assert(
  !isOpportunityDateExpired(sameDaySession, new Date("2026-10-22T10:30:00-04:00")),
  "An ongoing session must remain available until its source end time."
);
const dateOnlySession = { ...sameDaySession, startDate: "2026-10-22", endDate: "2026-10-22", deadline: "2026-10-22" };
assert(
  !isOpportunityDateExpired(dateOnlySession, new Date("2026-10-23T02:00:00Z")) &&
    isOpportunityDateExpired(dateOnlySession, new Date("2026-10-23T04:00:00Z")),
  "Date-only listings must expire at the GTA day boundary regardless of the server timezone."
);

const staleGeneratedClone = {
  ...publicListings[0],
  id: "tpl-rss-qa-stale-verification",
  status: "active" as const,
  lastChecked: "2026-09-30",
  startDate: "2026-10-29T10:00:00-04:00",
  endDate: "2026-10-29T12:00:00-04:00",
  deadline: "2026-10-29T10:00:00-04:00"
};
const freshnessCheckTime = new Date("2026-10-22T12:00:00-04:00");
assert(
  !isPublicOpportunity(staleGeneratedClone, freshnessCheckTime) &&
    computedOpportunityStatus(staleGeneratedClone, freshnessCheckTime) === "needs_review",
  "An upcoming generated listing with stale evidence must leave public search and enter review."
);
assert(
  isPublicOpportunity({ ...staleGeneratedClone, lastChecked: "2026-10-22" }, freshnessCheckTime),
  "A fresh successful source check must make the same upcoming listing eligible again."
);
assert(
  !isPublicOpportunity({ ...staleGeneratedClone, lastChecked: "invalid-date" }, freshnessCheckTime),
  "Invalid verification dates must not enter public search."
);

const enrollmentClosedClone = {
  ...publicListings[0],
  id: `${publicListings[0].id}-qa-enrollment-closed`,
  startDate: "2026-07-06T08:00:00-04:00",
  endDate: "2026-08-28T15:00:00-04:00",
  deadline: "2026-07-01T23:59:00-04:00",
  status: "active" as const
};
assert(
  !isPublicOpportunity(enrollmentClosedClone, new Date("2026-08-06T12:00:00-04:00")),
  "A closed enrollment deadline must hide a program even when its program end date is later."
);

const ongoingDropInClone = {
  ...publicListings[0],
  id: `${publicListings[0].id}-qa-ongoing-drop-in`,
  startDate: "2026-06-20T04:00:00.000Z",
  endDate: "2026-09-01T03:59:59.000Z",
  deadline: "2026-06-20T04:00:00.000Z",
  status: "active" as const
};
assert(
  isPublicOpportunity(ongoingDropInClone, new Date("2026-08-06T12:00:00Z")),
  "A calendar start mirrored into deadline must not hide an ongoing drop-in before its end date."
);

const undatedReviewClone = {
  ...publicListings[0],
  id: `${publicListings[0].id}-qa-undated-review`,
  startDate: "",
  endDate: undefined,
  deadline: undefined,
  status: "needs_review" as const,
  tags: [...publicListings[0].tags, "date-to-confirm"]
};
assert(!isPublicOpportunity(undatedReviewClone), "Undated needs-review listings must stay out of public search.");
assert(
  !publicOpportunities([...opportunities, undatedReviewClone]).some((opportunity) => opportunity.id === undatedReviewClone.id),
  "Undated needs-review listings must not appear in public results."
);

const healthyRefresh = evaluateLibraryRefreshHealth({
  generatedAt: "2026-08-06T00:00:00.000Z",
  sources: [
    { sourceId: "source-a", organization: "Source A", attemptedPages: 12, successfulPages: 12, acceptedListings: 90 },
    { sourceId: "source-b", organization: "Source B", attemptedPages: 12, successfulPages: 12, acceptedListings: 90 }
  ],
  acceptedListings: 180,
  previousPublishedListings: 200
});
assert(healthyRefresh.healthy, "Healthy source coverage and output must be publishable.");

const rejectedRefresh = evaluateLibraryRefreshHealth({
  generatedAt: "2026-08-06T00:00:00.000Z",
  sources: [
    { sourceId: "source-a", organization: "Source A", attemptedPages: 12, successfulPages: 1, acceptedListings: 10 },
    { sourceId: "source-b", organization: "Source B", attemptedPages: 12, successfulPages: 1, acceptedListings: 10 }
  ],
  acceptedListings: 20,
  previousPublishedListings: 200
});
assert(!rejectedRefresh.healthy, "Material source failures or a degraded output must reject publication.");
assert(rejectedRefresh.health.failureReasons.length >= 2, "Rejected refreshes must record why publication was blocked.");

const healthyDiscoveryRefresh = evaluateDiscoverySourceHealth({
  generatedAt: "2026-08-06T00:00:00.000Z",
  sourcesChecked: 30,
  successfulSources: 30
});
assert(healthyDiscoveryRefresh.healthy, "Healthy discovery coverage must be publishable.");

const rejectedDiscoveryRefresh = evaluateDiscoverySourceHealth({
  generatedAt: "2026-08-06T00:00:00.000Z",
  sourcesChecked: 30,
  successfulSources: 20
});
assert(!rejectedDiscoveryRefresh.healthy, "Material discovery-source failures must reject publication.");

const exportedFeedText = readFileSync("public/opportunities.json", "utf8");
const exportedFeed = JSON.parse(exportedFeedText) as {
  count?: number;
  coverage?: { regions?: string[]; cities?: string[]; organizations?: string[] };
  sourceHealth?: {
    library?: {
      scope?: string;
      status?: string;
      sourceCount?: number;
      attemptedPages?: number;
      successfulPages?: number;
      acceptedListings?: number;
      minimumAcceptedListings?: number;
    };
    libraryCollection?: { status?: string; acceptedListings?: number; generatedAt?: string };
    discovery?: {
      status?: string;
      sourcesChecked?: number;
      successfulSources?: number;
    };
  };
  opportunities?: Array<{
    id?: string;
    title?: string;
    description?: string;
    summary?: string;
    category?: string;
    categories?: string[];
    cost?: string;
    status?: string;
    tags?: string[];
    translations?: Record<
      string,
      {
        title?: string;
        summary?: string;
        description?: string;
        category?: string;
        cost?: string;
        tags?: string[];
      }
    >;
  }>;
};
const exportedListings = exportedFeed.opportunities ?? [];
const sourceByID = new Map(snapshotListings.map((opportunity) => [opportunity.id, opportunity]));
const sourceForExport = (opportunity: { id?: string }) => (opportunity.id ? sourceByID.get(opportunity.id) : undefined);

assert(exportedFeed.count === exportedListings.length, "Exported feed count must match exported opportunities.");
assert(exportedListings.length === snapshotListings.length, "Exported feed must match the fixed source-check snapshot count, independently of the current-clock browser count.");
assert(exportedListings.every((opportunity) => Boolean(opportunity.id && sourceByID.has(opportunity.id))) && new Set(exportedListings.map((opportunity) => opportunity.id)).size === exportedListings.length, "Exported IDs must match the fixed snapshot without duplicates or unexpected rows.");
assert(exportedListings.length <= 4999 && Buffer.byteLength(exportedFeedText, "utf8") <= 10000000, "Native feed must respect both clients' record and 10 MB UTF-8 limits.");
for (const field of ["region", "city", "organization"] as const) {
  const coverageField = field === "city" ? "cities" : field === "region" ? "regions" : "organizations";
  assert(
    JSON.stringify(exportedFeed.coverage?.[coverageField]) ===
      JSON.stringify([...new Set(snapshotListings.map((opportunity) => opportunity[field]))].sort()),
    `Exported ${coverageField} coverage must describe actual published listings.`
  );
}
assert(exportedFeed.sourceHealth?.library?.status === "healthy", "Exported feed must expose healthy library source metadata.");
assert(exportedFeed.sourceHealth?.library?.scope === "stem-core-publication", "Native publication health must describe the separate STEM core.");
assert(exportedFeed.sourceHealth?.libraryCollection?.status === "healthy", "Native feed must preserve the full library collection health evidence.");
assert(exportedFeed.sourceHealth?.libraryCollection?.generatedAt === publicationSnapshotAt, "Native export and static pages must use the same collection snapshot timestamp.");
assert(
  (exportedFeed.sourceHealth?.library?.successfulPages ?? 0) >= (exportedFeed.sourceHealth?.library?.attemptedPages ?? 1) * 0.75,
  "Exported feed must record adequate library source coverage."
);
assert(
  (exportedFeed.sourceHealth?.library?.acceptedListings ?? 0) >= (exportedFeed.sourceHealth?.library?.minimumAcceptedListings ?? 1),
  "Exported feed must record a non-degraded library output."
);
assert(exportedFeed.sourceHealth?.discovery?.status === "healthy", "Exported feed must expose healthy discovery source metadata.");
assert(
  (exportedFeed.sourceHealth?.discovery?.successfulSources ?? 0) >=
    (exportedFeed.sourceHealth?.discovery?.sourcesChecked ?? 1) * 0.75,
  "Exported feed must record adequate discovery source coverage."
);
assert(
  exportedListings.every((opportunity) => opportunity.status === "active" && !opportunity.tags?.includes("date-to-confirm")),
  "Exported feed must exclude pending-review and date-to-confirm entries."
);
const originalTitleCoverage = exportedListings.filter((opportunity) => opportunity.title === sourceForExport(opportunity)?.title).length;
const originalDescriptionCoverage = exportedListings.filter((opportunity) => opportunity.description === sourceForExport(opportunity)?.description).length;
const originalCategoryCoverage = exportedListings.filter((opportunity) => opportunity.category === sourceForExport(opportunity)?.category).length;
const originalCostCoverage = exportedListings.filter((opportunity) => opportunity.cost === sourceForExport(opportunity)?.cost).length;
assert(originalTitleCoverage === exportedListings.length && originalDescriptionCoverage === exportedListings.length, "Every native export must preserve the provider's factual original title and description.");
assert(originalCategoryCoverage === exportedListings.length && originalCostCoverage === exportedListings.length, "Every native export must preserve its verified category and free status.");
assert(exportedListings.every((opportunity) => opportunity.translations === undefined), "Native feed omits optional generated record translations to stay within both clients' size limits; UI languages are verified separately.");

const allResults = filterOpportunities(opportunities, baseFilters, null);
assert(allResults.length === publicListings.length, "Default search should return only public active opportunities.");

const knownNonStemLibraryIds = new Set([
  "tpl-rss-6a1079b28ea300e26317c282",
  "tpl-rss-6a1f2d212ea730c17ab3bff2",
  "tpl-rss-6a4fef8988e9bf28002fb439",
  "tpl-rss-6a56af7bc7e02e3d006928be",
  "tpl-rss-6a64b636f213992f00c6e5df",
  "tpl-rss-6a569f8ec7e02e3d0069238c"
]);
assert(
  !publicListings.some((opportunity) => knownNonStemLibraryIds.has(opportunity.id)),
  "Generic crafts and movie screenings must not be published as STEM opportunities."
);
const roboticsResults = filterOpportunities(opportunities, { ...baseFilters, query: "robotics" }, null);
assert(
  !roboticsResults.some((opportunity) => knownNonStemLibraryIds.has(opportunity.id)),
  "Robotics search must not match unrelated crafts or movie screenings."
);
const auroraSculptingSearchFixture = {
  ...publicListings[0],
  id: "qa-aurora-3d-sculpting",
  title: auroraSculptingDiscoveryFixture.title,
  organization: auroraSculptingDiscoveryFixture.sourceOrganization,
  provider: auroraSculptingDiscoveryFixture.sourceOrganization,
  description: auroraSculptingDiscoveryFixture.description,
  summary: auroraSculptingDiscoveryFixture.description,
  category: auroraSculptingCategory,
  categories: ["STEM", auroraSculptingCategory],
  city: "Aurora",
  region: "York",
  address: "Aurora, York",
  tags: auroraSculptingTags
} satisfies Opportunity;
const codingResults = filterOpportunities(
  [auroraSculptingSearchFixture],
  { ...baseFilters, query: "coding" },
  null,
  { includeNonPublic: true }
);
assert(
  codingResults.length === 0,
  "Discovery source keywords must not make a 3D-sculpting event match coding."
);

// Filter behavior must remain testable when seasonal co-op listings expire.
// These fixtures are private to QA and are never exported as opportunities.
const coopFixture: Opportunity = {
  ...publicListings[0],
  id: "qa-coop",
  title: "Engineering co-op",
  coopEligible: true
};
const nonCoopFixture: Opportunity = { ...coopFixture, id: "qa-not-coop", coopEligible: false };
const coopResults = filterOpportunities(
  [coopFixture, nonCoopFixture],
  { ...baseFilters, query: "co-op", coop: true },
  null
);
assert(coopResults.length === 1 && coopResults[0].id === coopFixture.id, "Co-op filter must include the eligible fixture and exclude the control.");
assert(coopResults.every((opportunity) => opportunity.coopEligible === true), "Co-op filter returned a non-co-op opportunity.");

const blackFocused = filterOpportunities(opportunities, { ...baseFilters, blackFocused: true }, null);
assert(
  blackFocused.every((opportunity) => opportunity.communityFocus.includes("Black-focused")),
  "Black-focused filter returned an unrelated listing."
);

const girlsFocused = filterOpportunities(opportunities, { ...baseFilters, girlsFocused: true }, null);
assert(
  girlsFocused.every((opportunity) => opportunity.communityFocus.includes("Girls/women-focused")),
  "Girls/women-focused filter returned an unrelated listing."
);

const indigenousFocused = filterOpportunities(opportunities, { ...baseFilters, indigenousFocused: true }, null);
assert(
  indigenousFocused.every((opportunity) => opportunity.communityFocus.includes("Indigenous-focused")),
  "Indigenous-focused filter returned an unrelated listing."
);

for (const language of languagePreferenceOrder) {
  const languageResults = filterOpportunities(opportunities, { ...baseFilters, language }, null);
  assert(JSON.stringify(languageResults.map((item) => item.id)) === JSON.stringify(allResults.map((item) => item.id)), `Legacy program-language ${language} must not hide listings.`);
}

const postalLocation = coordinatesFromPostal("L5B 0A1");
assert(Boolean(postalLocation), "Known GTA postal FSA should resolve.");
const nearbyFixture: Opportunity = {
  ...publicListings[0],
  id: "qa-nearby",
  city: "Mississauga",
  virtual: false,
  latitude: postalLocation!.latitude,
  longitude: postalLocation!.longitude
};
const distantFixture: Opportunity = {
  ...nearbyFixture, id: "qa-distant", city: "Toronto", latitude: 43.6532, longitude: -79.3832
};
const nearbyResults = filterOpportunities(
  [nearbyFixture, distantFixture], { ...baseFilters, distanceKm: 10 }, postalLocation
);
assert(nearbyResults.length === 1 && nearbyResults[0].id === nearbyFixture.id, "Distance filter must include the nearby fixture and exclude the distant control.");
assert(nearbyResults.some((opportunity) => opportunity.city === "Mississauga"), "Postal-distance search should find Mississauga listings.");

for (const opportunity of opportunities.slice(0, 3)) {
  const calendar = createCalendarFile(opportunity).replace(/\r\n[ \t]/g, "");
  assert(calendar.includes("BEGIN:VCALENDAR"), `${opportunity.title} calendar is missing BEGIN.`);
  assert(calendar.includes("END:VCALENDAR"), `${opportunity.title} calendar is missing END.`);
  assert(calendar.includes(opportunity.registrationUrl), `${opportunity.title} calendar is missing registration URL.`);
}


// RFC 5545 imports unfold content lines before decoding TEXT values. Exercise
// paragraphs, literal backslashes, delimiters, and UTF-8 across fold boundaries.
const calendarFixture: Opportunity = {
  ...opportunities[0],
  title: "Curious minds ".padEnd(66, ".") + "🧪 — विज्ञान, 科学; apprendre ".repeat(6),
  summary: "First paragraph.\r\nSecond line with a literal \\n marker and C:\\STEM; bring tools, please.\rThird line.",
  provider: "Community Lab; GTA",
  freeStatusProof: "Free, including kit; confirm with provider.",
  address: "100 Science Way, Toronto; North Wing",
  registrationUrl: `https://example.org/program?source=${"long-source-reference-".repeat(10)}`
};
// Round-trip through downloaded UTF-8 bytes: splitting an emoji's surrogate
// pair at the 75-octet boundary must not turn it into replacement characters.
const calendarFixtureFile = Buffer.from(createCalendarFile(calendarFixture), "utf8").toString("utf8");
const calendarFixtureUnfolded = calendarFixtureFile.replace(/\r\n[ \t]/g, "");
const calendarFixtureProperty = (name: string) => calendarFixtureUnfolded.split("\r\n")
  .find((line) => line.startsWith(`${name}:`))?.slice(name.length + 1) ?? "";
const decodeCalendarText = (value: string) => value.replace(/\\([nN\\;,])/g,
  (_match, escaped: string) => escaped === "n" || escaped === "N" ? "\n" : escaped);
const expectedCalendarDescription = `${calendarFixture.summary.replace(/\r\n|\r/g, "\n")}\n\nProvider: ${calendarFixture.provider}\nFree status: ${calendarFixture.freeStatusProof}\nRegister: ${calendarFixture.registrationUrl}`;
assert(
  decodeCalendarText(calendarFixtureProperty("DESCRIPTION")) === expectedCalendarDescription,
  "Imported calendar description must retain real paragraphs, normalize CRLF/CR, and preserve literal backslashes and delimiters."
);
assert(
  decodeCalendarText(calendarFixtureProperty("SUMMARY")) === calendarFixture.title,
  "Imported calendar title must preserve multilingual text, emoji, commas, and semicolons across folded lines."
);
assert(
  decodeCalendarText(calendarFixtureProperty("LOCATION")) === calendarFixture.address,
  "Imported calendar location must preserve punctuation."
);
assert(calendarFixtureProperty("URL") === calendarFixture.registrationUrl, "Unfolding must restore the complete calendar registration URL.");
assert(calendarFixtureFile.endsWith("\r\n"), "Calendar content lines must terminate with CRLF.");
const calendarPhysicalLines = calendarFixtureFile.split("\r\n");
assert(calendarPhysicalLines.every((line) => Buffer.byteLength(line, "utf8") <= 75), "Calendar physical lines must stay within 75 UTF-8 octets, including continuation whitespace.");
assert(calendarPhysicalLines.some((line) => line.startsWith(" ")), "Long calendar properties must use RFC 5545 line folding.");
assert(!/[\r\n]/.test(calendarFixtureProperty("DESCRIPTION")), "Calendar TEXT must escape embedded newlines rather than emit raw CR or LF inside a property.");

if (failures.length) {
  console.error("QA check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("QA check passed");
console.log(`UI languages: ${languagePreferenceOrder.length}; provider text remains in its original language.`);
console.log(`Opportunities: ${opportunities.length}`);
console.log(`Default results: ${allResults.length}`);
console.log(`Static publication snapshot: ${publicationSnapshotAt}; native snapshot records: ${snapshotListings.length}; current browser records: ${publicListings.length}`);
console.log(`Co-op results: ${coopResults.length}`);
console.log(`Nearby L5B results: ${nearbyResults.length}`);
console.log(`Exported original title/description coverage: ${originalTitleCoverage}/${exportedListings.length}, ${originalDescriptionCoverage}/${exportedListings.length}`);
console.log(`Exported verified category/cost coverage: ${originalCategoryCoverage}/${exportedListings.length}, ${originalCostCoverage}/${exportedListings.length}`);
console.log(`Native UTF-8 feed bytes: ${Buffer.byteLength(exportedFeedText, "utf8")}/10000000`);

// The student catalogue has its own evidence clock. Surface ageing sources in
// the existing publication run without taking the unrelated live feed offline.
const studentCatalogue = getCuratedYouthCatalogue();
if (studentCatalogue.state !== "ready") throw new Error("Invalid student catalogue");
const dueStudentReviews = studentCatalogue.listings.filter(row => row.reviewStatus === "approved" &&
  Date.now() - Date.parse(row.checkedAt) >= 21 * 86_400_000);
if (dueStudentReviews.length) {
  const prefix = process.env.GITHUB_ACTIONS ? "::warning file=lib/highSchool/curatedListings.json::" : "";
  console.warn(prefix + "Recheck student organizer dates, costs and eligibility before day 30. " +
    dueStudentReviews.map(row => row.id).join(", "));
}
