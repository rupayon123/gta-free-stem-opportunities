import type { DiscoveredOpportunity } from "./discovery";

export const generatedDiscoverySummary = {
  "mode": "deterministic",
  "sourcesChecked": 34,
  "candidatesFound": 419,
  "newCandidates": 216,
  "duplicatesSkipped": 228,
  "warnings": [
    "Could not check Ontario Science Centre pop-up events: No recognizable event cards; retained previous review candidates pending source check.",
    "Could not check Royal Ontario Museum public programs: 403 Forbidden.",
    "Could not check Mississauga Library volunteer opportunities: No review candidates remain; retained previous records pending source check.",
    "Could not check Milton Public Library programs: No review candidates remain; retained previous records pending source check.",
    "Could not check Credit Valley Conservation youth opportunities: 403 Forbidden.",
    "Could not check Volunteer MBC youth opportunities: 403 Forbidden.",
    "Could not check Eventbrite free science and technology events: 405 Not Allowed.",
    "Could not check Eventbrite free online science and technology events: 405 Not Allowed."
  ],
  "sourceHealth": {
    "schemaVersion": 1,
    "generatedAt": "2026-12-09T11:30:32.402Z",
    "status": "healthy",
    "failureReasons": [],
    "sourcesChecked": 34,
    "successfulSources": 26,
    "failedSources": 8,
    "sourceSuccessRatio": 0.7647,
    "minimumSourceSuccessRatio": 0.75,
    "sources": [
      {
        "sourceId": "autism-ontario-index",
        "status": "ok",
        "candidates": 19,
        "accepted": 15,
        "retained": 16
      },
      {
        "sourceId": "autism-ontario-quiet-time",
        "status": "ok",
        "candidates": 1,
        "accepted": 0,
        "retained": 0
      },
      {
        "sourceId": "ontario-science-centre-events",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 1
      },
      {
        "sourceId": "rom-public-programs",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 3
      },
      {
        "sourceId": "tpl-events-stem",
        "status": "ok",
        "candidates": 21,
        "accepted": 19,
        "retained": 0
      },
      {
        "sourceId": "tpl-events-coding",
        "status": "ok",
        "candidates": 21,
        "accepted": 19,
        "retained": 0
      },
      {
        "sourceId": "tpl-events-volunteer",
        "status": "ok",
        "candidates": 21,
        "accepted": 19,
        "retained": 0
      },
      {
        "sourceId": "brampton-library-stem",
        "status": "ok",
        "candidates": 4,
        "accepted": 4,
        "retained": 0
      },
      {
        "sourceId": "brampton-library-teen-volunteer",
        "status": "ok",
        "candidates": 4,
        "accepted": 4,
        "retained": 0
      },
      {
        "sourceId": "markham-events-stem",
        "status": "ok",
        "candidates": 21,
        "accepted": 20,
        "retained": 0
      },
      {
        "sourceId": "markham-events-volunteer",
        "status": "ok",
        "candidates": 21,
        "accepted": 20,
        "retained": 0
      },
      {
        "sourceId": "vaughan-library-programs",
        "status": "ok",
        "candidates": 72,
        "accepted": 72,
        "retained": 0
      },
      {
        "sourceId": "richmond-hill-library-programs",
        "status": "ok",
        "candidates": 17,
        "accepted": 17,
        "retained": 0
      },
      {
        "sourceId": "aurora-library-stem",
        "status": "ok",
        "candidates": 21,
        "accepted": 19,
        "retained": 0
      },
      {
        "sourceId": "aurora-library-volunteers",
        "status": "ok",
        "candidates": 2,
        "accepted": 1,
        "retained": 0
      },
      {
        "sourceId": "whitby-programs",
        "status": "ok",
        "candidates": 16,
        "accepted": 15,
        "retained": 0
      },
      {
        "sourceId": "ajax-library-stem",
        "status": "ok",
        "candidates": 12,
        "accepted": 10,
        "retained": 0
      },
      {
        "sourceId": "pickering-library-tech",
        "status": "ok",
        "candidates": 2,
        "accepted": 2,
        "retained": 0
      },
      {
        "sourceId": "oshawa-library-stem",
        "status": "ok",
        "candidates": 18,
        "accepted": 16,
        "retained": 0
      },
      {
        "sourceId": "clarington-library-programs",
        "status": "ok",
        "candidates": 31,
        "accepted": 31,
        "retained": 0
      },
      {
        "sourceId": "mississauga-library-events",
        "status": "ok",
        "candidates": 3,
        "accepted": 1,
        "retained": 0
      },
      {
        "sourceId": "mississauga-library-volunteers",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 2
      },
      {
        "sourceId": "oakville-library-programs",
        "status": "ok",
        "candidates": 11,
        "accepted": 11,
        "retained": 0
      },
      {
        "sourceId": "burlington-library-stem",
        "status": "ok",
        "candidates": 3,
        "accepted": 3,
        "retained": 0
      },
      {
        "sourceId": "milton-library-programs",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 3
      },
      {
        "sourceId": "halton-hills-library-programs",
        "status": "ok",
        "candidates": 19,
        "accepted": 19,
        "retained": 0
      },
      {
        "sourceId": "cvc-youth",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 0
      },
      {
        "sourceId": "trca-youth",
        "status": "ok",
        "candidates": 30,
        "accepted": 30,
        "retained": 0
      },
      {
        "sourceId": "uhn-stem-pathways",
        "status": "ok",
        "candidates": 10,
        "accepted": 10,
        "retained": 0
      },
      {
        "sourceId": "volunteer-mbc-youth",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 0
      },
      {
        "sourceId": "uoft-engineering-outreach",
        "status": "ok",
        "candidates": 1,
        "accepted": 1,
        "retained": 0
      },
      {
        "sourceId": "ontario-tech-engineering-outreach",
        "status": "ok",
        "candidates": 18,
        "accepted": 18,
        "retained": 0
      },
      {
        "sourceId": "eventbrite-free-science-tech",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 23
      },
      {
        "sourceId": "eventbrite-free-online-science-tech",
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 0
      }
    ]
  }
} as const;

export const generatedDiscoveryReviewCandidates = [
  {
    "id": "discovered-autism-ontario-index-central-east-markham-59efee441c9f",
    "title": "Central East - Markham -…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09",
    "startDate": "2026-12-09",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=12973",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-04",
    "lastChanged": "2026-12-04",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-markham-caregiver-e1a2a69324d3",
    "title": "Central East – Markham – Caregiver…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09",
    "startDate": "2026-12-09",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13078",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-06",
    "lastChanged": "2026-12-06",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-richmond-hill-c133caf4394f",
    "title": "Central East – Richmond Hill -…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12",
    "startDate": "2026-12-12",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=12994",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-vaughan-legoland-1a63e107ea59",
    "title": "Central East – Vaughan – LEGOLAND…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-13",
    "startDate": "2026-12-13",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13223",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-17",
    "lastChanged": "2026-11-17",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-adult-social-quesadilla-46253938b6af",
    "title": "Toronto - Adult Social: Quesadilla…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-13",
    "startDate": "2026-12-13",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13292",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-17",
    "lastChanged": "2026-11-17",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-went-oakville-autistic-72aab06cf0dc",
    "title": "Central Went - Oakville - Autistic…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-18",
    "startDate": "2026-12-18",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13348",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-02",
    "lastChanged": "2026-12-02",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-west-oakville-photos-ea62f1d139b0",
    "title": "Central West - Oakville - Photos…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-20",
    "startDate": "2026-12-20",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13350",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-20",
    "lastChanged": "2026-11-20",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-holiday-party-afa6a8a5e241",
    "title": "Toronto - Holiday Party",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-20",
    "startDate": "2026-12-20",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13262",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-17",
    "lastChanged": "2026-11-17",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-whitby-adult-8f5f793e91b7",
    "title": "Central East, Whitby – Adult…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-20",
    "startDate": "2026-12-20",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13279",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-17",
    "lastChanged": "2026-11-17",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-whitby-lacrossing-3e2ed80a58d2",
    "title": "Central East, Whitby - Lacrossing…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-11",
    "startDate": "2027-01-11",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13408",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-04",
    "lastChanged": "2026-12-04",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-first-tech-challenge-a7323eec9d84",
    "title": "Toronto – First Tech Challenge:…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-13",
    "startDate": "2027-01-13",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13337",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-whitby-girlzone-7fc3d3e5ebcd",
    "title": "Central East, Whitby – GirlZone",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-20",
    "startDate": "2027-01-20",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13397",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-04",
    "lastChanged": "2026-12-04",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-newmarket-the-c910b1cc39cf",
    "title": "Central East - Newmarket - The…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Newmarket",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-22",
    "startDate": "2027-01-22",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13429",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-04",
    "lastChanged": "2026-12-04",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-autistic-adults-liquid-fa2ce96bebaf",
    "title": "Toronto - Autistic Adults: Liquid…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-06",
    "startDate": "2026-12-06",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13216",
    "lastChecked": "2026-12-06",
    "lastSeen": "2026-12-06",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-18",
    "lastChanged": "2026-11-18",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-whitby-reptilia-72036ccf2ea0",
    "title": "Central East, Whitby – Reptilia…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-06",
    "startDate": "2026-12-06",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13277",
    "lastChecked": "2026-12-06",
    "lastSeen": "2026-12-06",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-18",
    "lastChanged": "2026-11-18",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-west-brampton-glow-in-9c75c72e088b",
    "title": "Central West - Brampton - Glow in…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Brampton",
    "region": "Peel",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-24",
    "startDate": "2027-01-24",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13432",
    "lastChecked": "2026-12-06",
    "lastSeen": "2026-12-06",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-05",
    "lastChanged": "2026-12-05",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-ajax-teen-dungeons-ab95770abe8c",
    "title": "Central East, Ajax - Teen Dungeons…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Ajax",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-27",
    "startDate": "2027-01-27",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13406",
    "lastChecked": "2026-12-06",
    "lastSeen": "2026-12-06",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-05",
    "lastChanged": "2026-12-05",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-region-ajax-crock-480426a7ed32",
    "title": "Central East Region, Ajax - Crock…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Ajax",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-30",
    "startDate": "2027-01-30",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13373",
    "lastChecked": "2026-12-06",
    "lastSeen": "2026-12-06",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-05",
    "lastChanged": "2026-12-05",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-pickering-65df6dce591e",
    "title": "Central East, Pickering -…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Pickering",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-05",
    "startDate": "2026-12-05",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13352",
    "lastChecked": "2026-12-05",
    "lastSeen": "2026-12-05",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-30",
    "lastChanged": "2026-11-30",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-vaughan-adult-eca41774561d",
    "title": "Central East - Vaughan - Adult…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-03",
    "startDate": "2026-12-03",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13001",
    "lastChecked": "2026-12-03",
    "lastSeen": "2026-12-03",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-18",
    "lastChanged": "2026-11-18",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-west-mississauga-0cc4c13195f9",
    "title": "Central West - Mississauga -…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Mississauga",
    "region": "Peel",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-03",
    "startDate": "2026-12-03",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13346",
    "lastChecked": "2026-12-03",
    "lastSeen": "2026-12-03",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-12-03",
    "lastChanged": "2026-12-03",
    "changeKind": "new"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-newmarket-cooking-c79532df5e7a",
    "title": "Central East - Newmarket - Cooking…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Newmarket",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-02",
    "startDate": "2026-12-02",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=12999",
    "lastChecked": "2026-12-02",
    "lastSeen": "2026-12-02",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-30",
    "lastChanged": "2026-11-30",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-oshawa-relaxed-853a259ecca8",
    "title": "Central East, Oshawa – Relaxed…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-02",
    "startDate": "2026-12-02",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13278",
    "lastChecked": "2026-12-02",
    "lastSeen": "2026-12-02",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-whitby-preschool-d20723ded6ab",
    "title": "Central East, Whitby – Preschool…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-08",
    "startDate": "2026-12-08",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13186",
    "lastChecked": "2026-12-01",
    "lastSeen": "2026-12-01",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-18",
    "lastChanged": "2026-11-18",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-whitby-sensory-b598c0169078",
    "title": "Central East, Whitby - Sensory…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-11-28",
    "startDate": "2026-11-28",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13244",
    "lastChecked": "2026-11-19",
    "lastSeen": "2026-11-19",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-autistic-adults-social-6a61450fb34e",
    "title": "Toronto – Autistic Adults Social:…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-11-28",
    "startDate": "2026-11-28",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13166",
    "lastChecked": "2026-11-19",
    "lastSeen": "2026-11-19",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-central-west-mississauga-chuck-78bb6fe4025a",
    "title": "Central West - Mississauga - Chuck…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Mississauga",
    "region": "Peel",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-11-29",
    "startDate": "2026-11-29",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13288",
    "lastChecked": "2026-11-19",
    "lastSeen": "2026-11-19",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-glow-in-the-dark-paint-4ad54fb9ff5a",
    "title": "Toronto – Glow in the Dark Paint…",
    "organization": "Autism Ontario",
    "description": "An Autism Ontario event is listed. Check its official page for cost, eligibility and availability.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-11-18",
    "startDate": "2026-11-18",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13215",
    "lastChecked": "2026-11-18",
    "lastSeen": "2026-11-18",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Autism Ontario event index",
    "firstSeen": "2026-11-17",
    "lastChanged": "2026-11-17",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ontario-science-centre-events-13d44acd984f1167",
    "title": "Meet Oscar the Dog",
    "organization": "Ontario Science Centre",
    "description": "Meet Oscar the Dog December 06, 2026 Visit the pretend vet clinic in KidSpark to get up close with a larger-than-life plush pup and learn all about pet health.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-06",
    "startDate": "2026-12-06",
    "sourceUrl": "https://www.ontariosciencecentre.ca/whats-on/pop-ups-plus-events/meet-oscar-the-dog-2026",
    "lastChecked": "2026-12-06",
    "lastSeen": "2026-12-06",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ontario Science Centre pop-up events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-06",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-rom-public-programs-skip-to-main-content-32a4a352c2ad",
    "title": "Skip to main content",
    "organization": "Royal Ontario Museum",
    "description": "Skip to main content listed by Royal Ontario Museum public programs.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rom.on.ca/whats-on/programs",
    "lastChecked": "2026-12-07",
    "lastSeen": "2026-12-07",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Royal Ontario Museum public programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-rom-public-programs-next-page-b22a2adc026b",
    "title": "Next page",
    "organization": "Royal Ontario Museum",
    "description": "Next page listed by Royal Ontario Museum public programs.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rom.on.ca/whats-on/programs?page=1",
    "lastChecked": "2026-12-07",
    "lastSeen": "2026-12-07",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Royal Ontario Museum public programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-rom-public-programs-rom-youth-cabinet-a320f32f472d",
    "title": "ROM Youth Cabinet",
    "organization": "Royal Ontario Museum",
    "description": "ROM Youth Cabinet listed by Royal Ontario Museum public programs.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rom.on.ca/whats-on/special-programs/youth-cabinet",
    "lastChecked": "2026-12-07",
    "lastSeen": "2026-12-07",
    "status": "needs_review",
    "tags": [
      "family learning",
      "youth"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Royal Ontario Museum public programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-tpl-events-stem-winter-solstice-scavenger-hunt-7e930ebc7ffc",
    "title": "Winter Solstice Scavenger Hunt",
    "organization": "Toronto Public Library",
    "description": "Join us for our Winter Solstice Scavenger Hunt! Search far and wide on the ground floor of the library to locate all the hidden images. Check them off as you go! Scavenger Hunt sheets are available at the front desk. Obtain a prize while supplies last when you complete your scavenger hunt! Hope to see you there!",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-01",
    "startDate": "2026-12-01",
    "endDate": "2026-12-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6a89c44b29a7dd0d6745c19b",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-06",
    "lastChanged": "2026-12-06",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-tpl-events-stem-baby-time-67cc64520658",
    "title": "Baby Time",
    "organization": "Toronto Public Library",
    "description": "Join us for bouncing rhymes, songs and stories in this program for babies, birth to 18 months, and their parents or caregivers. Drop-in. No registration required.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:00:00-04:00",
    "startDate": "2026-12-09T10:00:00-04:00",
    "endDate": "2026-12-09T10:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ae9ebfe9b955d531f7caf6c",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-toddler-time-39fd7dd9f829",
    "title": "Toddler Time",
    "organization": "Toronto Public Library",
    "description": "Join us for stories, songs and rhymes in this program for children, 19 months to 3 years, and their parents or caregivers. Drop in. No registration required.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:00:00-04:00",
    "startDate": "2026-12-09T10:00:00-04:00",
    "endDate": "2026-12-09T10:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b00869f95b0491ca00421e7",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-earlyon-together-time-ac2a864d6f01",
    "title": "EarlyON Together Time",
    "organization": "Toronto Public Library",
    "description": "This is a program for parents and caregivers with children from birth - 6 years. Families have the opportunity to socialize while children develop new skills in an early learning environment. This program is offered in partnership with the Malvern Family Resource Centre (MFRC) . This is a drop-in program. No registration required.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T09:30:00-04:00",
    "startDate": "2026-12-09T09:30:00-04:00",
    "endDate": "2026-12-09T11:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b0e1ce1bc2a230033523207",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-the-nature-isle-return--8a82fb2c3f68",
    "title": "Branch Art Exhibit: The Nature Isle': Return to the Commonwealth of Dominica by Powys Dewhurst",
    "organization": "Toronto Public Library",
    "description": "Throughout the month of December, The Nature Isle': Return to the Commonwealth of Dominica by artist Powys Dewhurst is on display at North York Central Library branch. At age 10 in Barbados, Powys grew interest in world issues, science, movies, geekdom, and access for all. He and a friend, Matthew, created a comic book library for kids his age. A former photojournalist, his work ran in WIRED, Toronto Star, WHO/PAHO, and LA Times. He has produced events at Toronto Reference Library, University of Toronto, and Hot Docs. His work, held in TPL collections, was chosen to represent Canada at EXPO. He has mentored and advocated for students in Canada, Chicago, Kenya. \"In 2000, I returned to Dominica to connect with my family roots. Alone, with an old motorcycle, manual cameras, and 35mm film, I e",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Career & Mentorship",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-02",
    "startDate": "2026-12-02",
    "endDate": "2026-12-30",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b0083598b254c003adab8c1",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "career & mentorship",
      "science"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-06",
    "lastChanged": "2026-12-06",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-tpl-events-stem-letters-to-santa-77218f955d0e",
    "title": "Letters to Santa",
    "organization": "Toronto Public Library",
    "description": "Dear Santa... Get ready for the holiday season by writing your own letter to Santa! All materials will be provided. This program is intended for all children.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-01",
    "startDate": "2026-12-01",
    "endDate": "2026-12-09",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b05b05e682b471c94d12a09",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-works-by-funmilola-ades-f1894b8ee573",
    "title": "Branch Art Exhibit: Works by Funmilola Adessun",
    "organization": "Toronto Public Library",
    "description": "Throughout the month of December, the works of artist Funmilola Adessun will be on display at Mimico Public library. Funmilola Adessun is an architect and mixed-media artist, creating as byAjike--her alias and ode to joy, culture, and storytelling. Her work is a growing legacy: a celebration of memory, meaning, and what it feels like to belong. Inspired by the opulence, kinship, and spirited community of her Nigerian culture, Funmilola draws, paints, and sculpts with tactile techniques, energetic colours, and rich textures to express her perception of what happiness means in our world. Theme: Root to Bloom Life is one big garden, and we are the Blossoms--Seeds popping, Children budding, Teens blooming, Adults Flowering, Ripening, Striving, Thriving--Then, we return to earth, Regenerating, ",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-07",
    "startDate": "2026-12-07",
    "endDate": "2026-12-30",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b01d311c58b38184c086d37",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Cost-related words appeared near the listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-06",
    "lastChanged": "2026-12-06",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-tpl-events-stem-month-long-scavenger-hunt-christmas-384872ce1771",
    "title": "Month long Scavenger Hunt: Christmas!",
    "organization": "Toronto Public Library",
    "description": "Jones Branch would like to invite you to find all 10 Christmas themed posters hidden around the library! Ask staff for a sheet to begin. Once completed, we will stamp it! For children of all ages and their caregivers. Drop-in.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-01",
    "startDate": "2026-12-01",
    "endDate": "2026-12-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6af61ea80ad4ed003a02c2d7",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-05",
    "lastChanged": "2026-12-05",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-works-by-shana-talebpou-bdc9f275e260",
    "title": "Branch Art Exhibit: Works by Shana Talebpour",
    "organization": "Toronto Public Library",
    "description": "Throughout the month of December, the works of artist Shana Talebpour are on display at Northern District library . Shana is a self-taught artist working mainly with oil on canvas. Her style is modern impressionism, inspired by the great outdoors of Ontario lakes especially Lake Huron, where she often kayaks and camps for days at a time. \"Shana works to recreate freshness and vitality of nature. She would like to invite the viewers to step into the moment as though looking through a window into the living landscape.\" This exhibit is part of TPL's Art Exhibit Space program. Toronto Public Library provides space for local artists to exhibit their work at locations across the city. These exhibits aim to reflect the diverse cultural interests of the city and its neighborhoods. The exhibit can ",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-02",
    "startDate": "2026-12-02",
    "endDate": "2026-12-30",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b08614ac225ba002c108b3d",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-07",
    "lastChanged": "2026-12-07",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-tpl-events-stem-winter-wonderland-scavenger-hunt-ba61093902d5",
    "title": "Winter Wonderland Scavenger Hunt",
    "organization": "Toronto Public Library",
    "description": "Let it Snow! Stop by the library to find winter related images hidden around the children's area. Find them all and win a fun prize! This program is intended for children aged 4 to 12 years .",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-01",
    "startDate": "2026-12-01",
    "endDate": "2026-12-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b106307dd9a8c0062776080",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-03",
    "lastChanged": "2026-12-03",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-tpl-events-stem-lost-mitten-scavenger-hunt-8db737eae3ac",
    "title": "Lost mitten scavenger hunt",
    "organization": "Toronto Public Library",
    "description": "Eight little mittens have lost their pairs at Spadina Road branch! Come help us find them. The Lost Mittens scavenger hunt is a self-guided activity around the children's section of the branch. Come to the front desk for a sheet of all the missing mittens, and find them all for a prize!",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-02",
    "startDate": "2026-12-02",
    "endDate": "2027-01-09",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b0088b7ec8cc5003a256369",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-family-time-dcce4b0fd52e",
    "title": "Family Time",
    "organization": "Toronto Public Library",
    "description": "Join us for stories, songs, rhymes and activities in this program for children ages 5 and under and their parents or caregivers. Family Time runs from 10:00 to 10:30 . Children, parents and caregivers are invited to Stay and Play from 10:30 to 11:00 .",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:00:00-04:00",
    "startDate": "2026-12-09T10:00:00-04:00",
    "endDate": "2026-12-09T10:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6a31aff572ddb736008171af",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-40th-anniversary-of-franklin-in-the-dark-d0d21a2f91eb",
    "title": "40th Anniversary of Franklin in the Dark",
    "organization": "Toronto Public Library",
    "description": "First published in 1986, join us in celebrating 40 years of the beloved Canadian turtle, Franklin. Discover the series’ original drafts by author Paulette Bourgeois and illustrator Brenda Clark, alongside other terrific turtle tales! Visit the Osborne Collection to experience our exhibit.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-09-13",
    "startDate": "2026-09-13",
    "endDate": "2027-01-03",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b109b456c2ff6003a123299",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-rescheduled-livingworks-safetalk-27518dae2f2b",
    "title": "Rescheduled -- LivingWorks safeTALK",
    "organization": "Toronto Public Library",
    "description": "LivingWorks safeTALK is a half-day workshop that prepares participants to recognize when someone might be having thoughts of suicide and how to connect them to life-saving support. Learn practical skills to help someone keep safe and guide them toward further help. Who should attend? Individuals aged 15 and up People who want to support suicide safety in their community No previous training or experience is required. All participants will receive a LivingWorks safeTALK certificate upon workshop completion. This program is in collaboration with Gerstein Crisis Centre’s safeTALK initiative . Gerstein Crisis Centre is solely responsible for the protection of personal information collected through the program registration process.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T09:30:00-04:00",
    "startDate": "2026-12-09T09:30:00-04:00",
    "endDate": "2026-12-09T13:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6a775b32b3bdcec4a667252c",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-works-by-basma-abou-ass-a5c6a2e51f96",
    "title": "Branch Art Exhibit: Works by Basma Abou Assaf",
    "organization": "Toronto Public Library",
    "description": "Throughout the month of December, the works by Basma Abou Assaf are on display at Albion Branch. Basma is a visual artist whose work is inspired by the beauty of landscapes. Her art blends realism, abstraction, and symbolism to capture the harmony of nature across seasons. Through vibrant colors she invites viewers into a world of peace, reflection, and connection. Basma studied at the Faculty of Fine Arts and worked as an art teacher before moving to Canada. She later studied Early Childhood Education and now works in a daycare. \"Landscapes are my inspiration, endless, wonderful, and peaceful scenes. I created an art wort that carries a deep feelin, hoping to reflect a positive reaction to the recipients. Through my work, I hope to spark joy, reflection, and a sense of belonging.\" The exh",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-01",
    "startDate": "2026-12-01",
    "endDate": "2027-01-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ad142a3295d793e2d178667",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-brampton-library-stem-skip-to-main-content-116049eed336",
    "title": "Skip to main content",
    "organization": "Brampton Library",
    "description": "Skip to main content listed by Brampton Library STEM events.",
    "city": "Brampton",
    "region": "Peel",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://bramlib.libnet.info/events?term=STEM",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Brampton Library STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-brampton-library-stem-events-calendar-57b3676ef9b5",
    "title": "Events Calendar",
    "organization": "Brampton Library",
    "description": "Events Calendar listed by Brampton Library STEM events.",
    "city": "Brampton",
    "region": "Peel",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://bramlib.libnet.info/events",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Brampton Library STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-markham-events-stem-cornell-library-community-social-making-sp-a1495622be05",
    "title": "Cornell Library Community Social: Making Spirits Bright",
    "organization": "Markham Public Library",
    "description": "Come and join the Cornell Library Community Social! Connect with your community through engaging and interactive conversation - from sharing garden stories and exploring Markham's parks and trails, to swapping staycation ideas and rediscovering the joy of the Holidays. Each gathering offers a warm and welcoming space to share, learn and be inspired. Light snack will be provided. Putting Your Garden to Bed (Thursday, October 8) Share your favourite garden photos and helpful tips for fall gardening. Discover ideas on getting your garden ready for the winter. Explore More, Travel Less (Thursday, November 12) Explore the beauty of Markham's outdoor spaces! Discover staycation ideas and nearby day trip destinations that offer adventure, relaxation and everything in between. Making Spirits Brigh",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T10:30:00-04:00",
    "startDate": "2026-12-10T10:30:00-04:00",
    "endDate": "2026-12-10T11:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a61080a7b79214226aa68d2",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-french-reading-club-ages-9-15-c803f704a124",
    "title": "French Reading Club (Ages 9 - 15)",
    "organization": "Markham Public Library",
    "description": "Join U+ Education and Markham Library every month for our live French Reading Club from the comfort of your home! This virtual program will be held over Zoom on a monthly basis and will be led by professional language instructors. Together, we will practice our French reading and comprehension skills in a group setting by reading along to classic books selected by the library. Students (9 - 15 years old) can join our intermediate storytime where we will read more advanced French books and aim to foster conversations in French! *Beginner/Intermediate French is recommended. _________________ Registrants will receive an email with the Zoom link 1 day prior to the program. If you do not receive the Zoom link the day before the program: Check your email inbox and spam folders. If you still cann",
    "city": "Markham",
    "region": "York",
    "ageMin": 9,
    "ageMax": 15,
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en",
      "fr"
    ],
    "deadline": "2026-12-09T16:30:00-04:00",
    "startDate": "2026-12-09T16:30:00-04:00",
    "endDate": "2026-12-09T17:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6adb60a596ec3a003adc67ac",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-storytime-0162fdab557f",
    "title": "Storytime",
    "organization": "Markham Public Library",
    "description": "Join us on for an interactive storytime full of books, songs and activities for little ones and their caregivers. Drop-in program.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T11:00:00-04:00",
    "startDate": "2026-12-09T11:00:00-04:00",
    "endDate": "2026-12-09T11:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a6108979943bdf31ea0c5a1",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-unionville-english-conversation-circle-f637c505ffe4",
    "title": "Unionville English Conversation Circle",
    "organization": "Markham Public Library",
    "description": "Join this casual English Conversation Circle where small groups will practice speaking English through guided conversations on topics that are organized around real-life themes, such as friendship, communication, daily routines, helping others, family life, community life, work, and personal growth. The goal is to help participants build confidence while discussing practical everyday topics as well as to build community and connection with neighbors. We hope to see you there!",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T18:00:00-04:00",
    "startDate": "2026-12-10T18:00:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbdc8bd272945e0068ed6c",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-mpl-homepage-bc5e46e76745",
    "title": "MPL Homepage",
    "organization": "Markham Public Library",
    "description": "MPL Homepage from Markham Public Library events.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbde97d272945e0068ee9e",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-earlyon-drop-in-e56ae2702593",
    "title": "EarlyON Drop-in",
    "organization": "Markham Public Library",
    "description": "In partnership with Family Day's EarlyON Child & Family Centres, drop-in for welcoming, supportive and accessible sessions where children (birth to six years of age) and their parents, grandparents, or caregivers can play and learn together. EarlyON Child and Family Centres (familydaycare.com)",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:00:00-04:00",
    "startDate": "2026-12-09T10:00:00-04:00",
    "endDate": "2026-12-09T12:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6aa0a00ee1fb8f13578c53e0",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-1-1-resume-coaching-f6034953667b",
    "title": "1:1 Resume Coaching",
    "organization": "Markham Public Library",
    "description": "Get one-on-one help with your resume! Book a 25 minute with an employment consultant and get help with your resume. Requirement: Participants must be a Canadian citizens, PR, refugee status with work permit, or with work permit. Job Skills Bio: This one-on-one sessions are facilitated by Job Skills, a government funded employment service. Job Skills, a non-profit charitable community-based employment, and training organization has successfully delivered employment solutions since 1988 across the Greater Toronto Area (GTA) and neighbouring regions. Today, the agency provides employment, employer, business, and newcomer services and programs in the York and Peel Regions. For more information, please visit their website - https://www.jobskills.org/",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T10:00:00-04:00",
    "startDate": "2026-12-11T10:00:00-04:00",
    "endDate": "2026-12-11T10:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/692dbdf9d923da4200b317b3",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-chair-yoga-4874143bc7c9",
    "title": "Chair Yoga",
    "organization": "Markham Public Library",
    "description": "Take a gentle approach to movement in this 30-minute Chair Yoga class , where you’ll explore meditation, breathing techniques, and seated stretches for your arms, legs, shoulders, and back. Designed with older adults in mind but open to all ages, this accessible class will help you build body awareness and practise mindful movement at a comfortable pace. You will: Practise chair yoga stretches and breathing techniques that encourage gentle movement, flexibility, and body awareness. Explore meditation and mindful breathing to cultivate greater awareness and presence in your body and mind. Format: 30-minute instructor-led Chair Yoga class featuring meditation, breathing exercises, and gentle seated stretches. This program is facilitated through Zoom. Registrants will receive an email with th",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:00:00-04:00",
    "startDate": "2026-12-09T10:00:00-04:00",
    "endDate": "2026-12-09T10:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a4bfd9a541102b7fa8ac62b",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-yoga-for-older-adults-c6bdadcba01e",
    "title": "Yoga for Older Adults",
    "organization": "Markham Public Library",
    "description": "Move, breathe, and reconnect in this 30-minute Yoga for Older Adults class , where you’ll explore gentle stretches, meditation, and breathing techniques designed to encourage mindful movement and body awareness. Geared toward older adults but open to all ages , this welcoming class will guide you through gentle movements for the arms, legs, shoulders, and back at a comfortable pace. You will: Practise gentle yoga stretches and breathing techniques to explore flexibility, movement, and body awareness. Learn meditation and mindful breathing practices that encourage awareness and presence in your body and mind. Format: 30-minute instructor-led yoga class featuring meditation, breathing exercises, and gentle stretching. This program is facilitated through Zoom. Registrants will receive an emai",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:30:00-04:00",
    "startDate": "2026-12-09T10:30:00-04:00",
    "endDate": "2026-12-09T11:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a72559f88e9bf280035830a",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-meditation-9af084bd611f",
    "title": "Meditation",
    "organization": "Markham Public Library",
    "description": "Find a moment of calm from the comfort of home in this virtual guided meditation , where you’ll practise mindfulness and breathing techniques to encourage relaxation, focus, and greater awareness. Led by a graduate of the Markham Yoga Teacher Training program , this beginner-friendly session welcomes all ages and can be enjoyed from a mat, chair, or couch in a comfortable upright position. You will: Practise guided meditation and mindful breathing techniques to encourage relaxation and present-moment awareness. Explore simple mindfulness practices that can support focus and help you create moments of calm in your day. Format: Virtual instructor-led guided meditation suitable for beginners and all ages.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T20:15:00-04:00",
    "startDate": "2026-12-09T20:15:00-04:00",
    "endDate": "2026-12-09T20:45:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a9b2dc44995480655ed9cc6",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-introduction-to-renting-and-tenant-rights-ed194d9fb8c2",
    "title": "Introduction to Renting and Tenant Rights",
    "organization": "Markham Public Library",
    "description": "Renting a home in Ontario comes with rights, responsibilities, and protections that many tenants are not fully aware of until a problem arises. Whether it’s issues with repairs, rent increases, evictions, or communication with a landlord, misunderstandings can quickly turn into stressful and costly situations. This workshop with CICS is designed to empower tenants with practical knowledge of their rights under Ontario’s Residential Tenancies Act. We will break down complex legal information into plain language. Participants will learn: What landlords can and cannot do. What your responsibilities are as a tenant. Whatsteps you can take when issues arise. Our goal is to ensure you leave this session feeling informed, confident, and better equipped to advocate for yourself in the rental housi",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T18:30:00-04:00",
    "startDate": "2026-12-10T18:30:00-04:00",
    "endDate": "2026-12-10T20:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6903a107fbf38a2800213989",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Cost-related words appeared near the listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-french-reading-club-ages-4-8-b28506ff6884",
    "title": "French Reading Club (Ages 4 - 8)",
    "organization": "Markham Public Library",
    "description": "Join U+ Education and Markham Library every month for our live French Reading Club from the comfort of your home! This virtual program will be held over Zoom on a monthly basis and will be led by professional language instructors. Together, we will practice our French reading and comprehension skills in a group setting by reading along to classic books selected by the library. Children (4 - 8 years old) can join our beginner storytime where we will focus on introductory concepts such as the French alphabet, colours, and other basic vocabulary. _____________ Registrants will receive an email with the Zoom link 1 day prior to the program. If you do not receive the Zoom link the day before the program: Check your email inbox and spam folders. If you still cannot find the email, please contact",
    "city": "Markham",
    "region": "York",
    "ageMin": 4,
    "ageMax": 8,
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en",
      "fr"
    ],
    "deadline": "2026-12-09T16:00:00-04:00",
    "startDate": "2026-12-09T16:00:00-04:00",
    "endDate": "2026-12-09T16:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbdf2de59a13000d3e1dff",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-welcome-to-canada-your-essential-new-immig-14e5a925fbdc",
    "title": "普通话讲座: 新移民安居指南 Welcome to Canada: Your Essential New Immigrant Checklist (Mandarin session)",
    "organization": "Markham Public Library",
    "description": "刚来加拿大，满脑子问号，不知道该从哪下手？或者已经来了一段时间，想知道是否重要的事项尚有遗漏？别慌！欢迎参加讲座”新移民的安居指南”！ 重点介绍永久居民来到加拿大后，生活的10个重要方面，包括身份文件、语言学习、医疗、财务和社区。我们将提供概述，并引导您找到每个步骤所需的具体支持和资源。 联系各类社区服务，遇事不再一个人扛 。 Are you a new Permanent Resident in Canada? Or have you been in Canada for a while and want a quick check-in? This session offers an overview of 10 key areas for PR card holders. CCSYR will guide you and connect you with the resources you need for deeper support in each area. Get a clear starting point or ensure you're on the right path. This session will be provided in Mandarin. Learning Outcomes: Participants will gain confidence by learning about Newcomer resources and supports available. Participants will gain a deeper understanding about all aspects of their status as a PR Card holder.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "zh"
    ],
    "deadline": "2026-12-09T18:30:00-04:00",
    "startDate": "2026-12-09T18:30:00-04:00",
    "endDate": "2026-12-09T20:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a5fb1a77b79214226aa20b1",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-book-club-discussion-empire-of-ai-555a9110a8ed",
    "title": "Book Club Discussion - Empire of AI",
    "organization": "Markham Public Library",
    "description": "Want to connect with others over the love of reading? Join our book club to discuss Karen Hao`s Empire of AI: Dreams and Nightmares in Sam Altman's OpenAI. This title should be on shelves and ready to borrow approximately 5 weeks prior to the discussion date. Check with a staff member if you have questions on how to access a copy. Book Description \"From a brilliant longtime AI Insider with intimate access to the world of Sam Altman's OpenAI, an eye-opening account of arguably the most fateful tech arms race in history, reshaping the planet in real time, from the cockpit of the company that is driving the frenzy\"--Dust jacket.",
    "city": "Markham",
    "region": "York",
    "category": "AI & Digital Media",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T18:30:00-04:00",
    "startDate": "2026-12-10T18:30:00-04:00",
    "endDate": "2026-12-10T20:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6abad20f96ec3a003ad6d5c0",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "ai & digital media"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-programs-events-bb9bb93d52f1",
    "title": "Programs & Events",
    "organization": "Vaughan Public Libraries",
    "description": "Programs & Events listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-books-movies-music-6fae69baadc2",
    "title": "BOOKS, MOVIES, MUSIC",
    "organization": "Vaughan Public Libraries",
    "description": "BOOKS, MOVIES, MUSIC listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/index",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-l-heure-du-conte-french-storytime-3f675bcb1aff",
    "title": "L'Heure du conte / French Storytime",
    "organization": "Vaughan Public Libraries",
    "description": "L'Heure du conte / French Storytime listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "fr"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2321",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-07",
    "lastChanged": "2026-12-07",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-pre-school-programs-5a3286a4ce59",
    "title": "Pre-school Programs",
    "organization": "Vaughan Public Libraries",
    "description": "Pre-school Programs listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/1",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-little-kitchen-time-40873a2cbe48",
    "title": "Little Kitchen Time",
    "organization": "Vaughan Public Libraries",
    "description": "Little Kitchen Time listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3508",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-hebrew-storytime-d138c66aec8b",
    "title": "שעת סיפור בעברית / Hebrew Storytime",
    "organization": "Vaughan Public Libraries",
    "description": "שעת סיפור בעברית / Hebrew Storytime listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3004",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-07",
    "lastChanged": "2026-12-07",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-reading-buddies-f1b27ca211f7",
    "title": "Reading Buddies",
    "organization": "Vaughan Public Libraries",
    "description": "Reading Buddies listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3240",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-children-s-programs-d160879203a4",
    "title": "Children's Programs",
    "organization": "Vaughan Public Libraries",
    "description": "Children's Programs listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/34",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-minecrafters-club-753cd2572320",
    "title": "Minecrafters Club",
    "organization": "Vaughan Public Libraries",
    "description": "Minecrafters Club listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2214",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-07",
    "lastChanged": "2026-12-07",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-study-hall-60992e934c7e",
    "title": "Study Hall",
    "organization": "Vaughan Public Libraries",
    "description": "Study Hall listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/1118",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-03",
    "lastChanged": "2026-12-03",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-adult-programs-e483d91b812b",
    "title": "Adult Programs",
    "organization": "Vaughan Public Libraries",
    "description": "Adult Programs listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/7",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-vpl-food-drive-9e1a3f3d4eab",
    "title": "VPL Food Drive",
    "organization": "Vaughan Public Libraries",
    "description": "VPL Food Drive listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2543",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-30",
    "lastChanged": "2026-11-30",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-special-events-e7b3506893da",
    "title": "Special Events",
    "organization": "Vaughan Public Libraries",
    "description": "Special Events listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/36",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-30",
    "lastChanged": "2026-11-30",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-baby-adventures-storytime-16e641ffafb5",
    "title": "Baby Adventures Storytime",
    "organization": "Vaughan Public Libraries",
    "description": "Baby Adventures Storytime listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2865",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-coffee-conversation-9509f6a816d8",
    "title": "Coffee & Conversation",
    "organization": "Vaughan Public Libraries",
    "description": "Coffee & Conversation listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3974",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Cost-related words appeared near the listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-little-explorers-storytime-9c75653e2e3c",
    "title": "Little Explorers Storytime",
    "organization": "Vaughan Public Libraries",
    "description": "Little Explorers Storytime listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2924",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-scholars-hub-home-26d187531bf2",
    "title": "Scholars' Hub @ Home",
    "organization": "Vaughan Public Libraries",
    "description": "Scholars' Hub @ Home listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3531",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-chess-club-d69e7bd75980",
    "title": "Chess Club",
    "organization": "Vaughan Public Libraries",
    "description": "Chess Club listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/735",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-for-children-families-9e538386dd0e",
    "title": "For Children & Families",
    "organization": "Vaughan Public Libraries",
    "description": "For Children & Families listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/23",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-baby-music-and-movement-c22d773ae38f",
    "title": "Baby Music and Movement",
    "organization": "Vaughan Public Libraries",
    "description": "Baby Music and Movement listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/1810",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-let-s-go-to-the-movies-b7cc8b7dc0e2",
    "title": "Let's Go to the Movies",
    "organization": "Vaughan Public Libraries",
    "description": "Let's Go to the Movies listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/832",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-mini-robotics-club-4b63efc79fb0",
    "title": "Mini Robotics Club",
    "organization": "Vaughan Public Libraries",
    "description": "Mini Robotics Club listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Coding & Robotics",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3971",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "coding & robotics",
      "robotics"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-05",
    "lastChanged": "2026-12-05",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-make-it-create-it-learn-it-8a70b79616a2",
    "title": "Make It! Create It! Learn It!",
    "organization": "Vaughan Public Libraries",
    "description": "Make It! Create It! Learn It! listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/37",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-chess-club-for-teens-c3090e798242",
    "title": "Chess Club for Teens",
    "organization": "Vaughan Public Libraries",
    "description": "Chess Club for Teens listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3547",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-teen-programs-83d26ea33179",
    "title": "Teen Programs",
    "organization": "Vaughan Public Libraries",
    "description": "Teen Programs listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/category/2",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-english-conversation-circle-17ba67cf66b1",
    "title": "English Conversation Circle",
    "organization": "Vaughan Public Libraries",
    "description": "English Conversation Circle listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2377",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-cercle-de-discussion-virtuel-virtual-frenc-d60e0bac9fc6",
    "title": "Cercle de discussion virtuel / Virtual French Conversation Circle",
    "organization": "Vaughan Public Libraries",
    "description": "Cercle de discussion virtuel / Virtual French Conversation Circle listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "fr"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2830",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-11-30",
    "lastChanged": "2026-11-30",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-jingle-bell-bash-f869b7103e36",
    "title": "Jingle Bell Bash",
    "organization": "Vaughan Public Libraries",
    "description": "Jingle Bell Bash listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3556",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-pok-mon-league-529eb61f9e77",
    "title": "Pokémon League",
    "organization": "Vaughan Public Libraries",
    "description": "Pokémon League listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2279",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-visit-the-therapy-dogs-0ddfd11e9781",
    "title": "Visit the Therapy Dogs",
    "organization": "Vaughan Public Libraries",
    "description": "Visit the Therapy Dogs listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2397",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-d-d-club-516802a29c38",
    "title": "D&D Club",
    "organization": "Vaughan Public Libraries",
    "description": "D&D Club listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2528",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-06",
    "lastChanged": "2026-12-06",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-mini-makers-de6d1d8c0abc",
    "title": "Mini Makers",
    "organization": "Vaughan Public Libraries",
    "description": "Mini Makers listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3981",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-cardboard-fort-fun-0c84bcf048ad",
    "title": "Cardboard Fort Fun",
    "organization": "Vaughan Public Libraries",
    "description": "Cardboard Fort Fun listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2320",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-korean-storytime-366db6f9f5a0",
    "title": "(한국어 스토리타임) / Korean Storytime",
    "organization": "Vaughan Public Libraries",
    "description": "(한국어 스토리타임) / Korean Storytime listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "ko"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2753",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-more-programs-during-january-1-2027-to-feb-1da155b70b80",
    "title": "More programs during January 1, 2027 to February 28, 2027",
    "organization": "Vaughan Public Libraries",
    "description": "More programs during January 1, 2027 to February 28, 2027 listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-01",
    "startDate": "2027-01-01",
    "sourceUrl": "https://www.vaughanpl.info/programs/index/schedule/98",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-02",
    "lastChanged": "2026-12-02",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-skip-to-content-6ae9b30acbf4",
    "title": "Skip to Content",
    "organization": "Richmond Hill Public Library",
    "description": "Skip to Content listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rhpl.ca/programs-and-events/program-guide",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-english-english-79080fdd1be4",
    "title": "English (English)",
    "organization": "Richmond Hill Public Library",
    "description": "English (English) listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rhpl.ca/programs-and-events/program-information/program-guide",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-fran-ais-french-b98dbcfe3fc8",
    "title": "Français (French)",
    "organization": "Richmond Hill Public Library",
    "description": "Français (French) listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "fr"
    ],
    "sourceUrl": "https://www.rhpl.ca/fr/programmes-et-evenements/informations-sur-le-programme/guide-du-programme",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-happening-now-517e06febb3c",
    "title": "Happening Now",
    "organization": "Richmond Hill Public Library",
    "description": "Happening Now listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rhpl.ca/programs-and-events",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-program-information-76f385f4e702",
    "title": "Program Information",
    "organization": "Richmond Hill Public Library",
    "description": "Program Information listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rhpl.ca/programs-and-events/program-information",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-exhibits-and-displays-f96f0c23147a",
    "title": "Exhibits and Displays",
    "organization": "Richmond Hill Public Library",
    "description": "Exhibits and Displays listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rhpl.ca/programs-and-events/exhibits-and-displays",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-richmond-hill-library-programs-program-guide-44ef1492bedc",
    "title": "Program Guide",
    "organization": "Richmond Hill Public Library",
    "description": "Program Guide listed by Richmond Hill Public Library programs.",
    "city": "Richmond Hill",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.rhpl.ca/Media/library-sites/rhpl/files/program-guide-jan-feb-2027",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Richmond Hill Public Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-song-and-dance-time-3e3237e8fd2a",
    "title": "Song and Dance Time",
    "organization": "Aurora Public Library",
    "description": "Join us for preschool music and movement! We’ll sing, dance, learn about rhythm, and have a lot of fun! Best for ages 2-5.",
    "city": "Aurora",
    "region": "York",
    "ageMin": 2,
    "ageMax": 5,
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T11:00:00-04:00",
    "startDate": "2026-12-10T11:00:00-04:00",
    "endDate": "2026-12-10T11:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/69a451c5491b809c6f1d4a1b",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-pflag-support-night-c3b3eab51e8d",
    "title": "Pflag Support Night",
    "organization": "Aurora Public Library",
    "description": "Looking for a safe and supportive space to share your journey? Whether you're coming out, exploring gender identity, or simply seeking support, we’re here for you! Join our online Support Night for an open conversation with PFLAG York Region facilitators, community members, parents, and allies. Offered every second Wednesday of the month. In partnership with Pflag York Region. Register at bit.ly/4hqbjfV",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T19:00:00-04:00",
    "startDate": "2026-12-09T19:00:00-04:00",
    "endDate": "2026-12-09T20:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a99d1e657c264087ad60b42",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-cs-intro-to-cricut-ae770b92d250",
    "title": "CS Intro to Cricut",
    "organization": "Aurora Public Library",
    "description": "Learn the basics of the Cricut cutting machine in this introductory course. Create a custom vinyl sticker to take home! This program is for ages 13+ . This is just a reminder that if you are unable to attend any of our programs at APL , to please unregister , or else you will be marked as a \"no-show\", and your ability to register for programs in the future may be impacted, due to high waitlists. Unregistering when you are unable to make it to a program, allows there to be space for others who are on the waitlist to attend. We appreciate your consideration. APL Creative Studio",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T19:00:00-04:00",
    "startDate": "2026-12-09T19:00:00-04:00",
    "endDate": "2026-12-09T20:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/69f8a684caf934360059a3fd",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "creative studio"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-cricut-for-kids-d10b20fda7b4",
    "title": "Cricut for Kids",
    "organization": "Aurora Public Library",
    "description": "Get creative with the Cricut! In this program, kids will learn to design and create fun projects using the Cricut cutting machine.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T19:00:00-04:00",
    "startDate": "2026-12-10T19:00:00-04:00",
    "endDate": "2026-12-10T20:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a563c28aa34e23600ef0163",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-improving-your-listening-and-speaking-cb92843f2e49",
    "title": "Improving Your Listening and Speaking",
    "organization": "Aurora Public Library",
    "description": "In partnership with YCDSB, this course will allow students to explore and develop their language skills through various documentaries, parts of films, current news and talk shows. Students will be given the opportunity to explore ideas, use everyday language and develop their knowledge on real world lingo. New students will need to have a registration/assessment completed. The assessment centre number is 1-855-330-8655.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T13:30:00-04:00",
    "startDate": "2026-12-10T13:30:00-04:00",
    "endDate": "2026-12-10T15:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/69bd932881b67dfe32adef90",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-korean-seniors-meetup-55-68e11c7d132d",
    "title": "Korean Seniors Meetup (55+)",
    "organization": "Aurora Public Library",
    "description": "Join us for a warm and welcoming weekly meetup designed to support Korean seniors. Each session features engaging activities such as art workshops, music, language lessons, dancing, and the sharing of Korean cuisine. Drop-in! No registration required.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "ko"
    ],
    "deadline": "2026-12-09T10:00:00-04:00",
    "startDate": "2026-12-09T10:00:00-04:00",
    "endDate": "2026-12-09T12:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a6b624be30fe48459659862",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-baby-storytime-f2d97b1e97c7",
    "title": "Baby Storytime",
    "organization": "Aurora Public Library",
    "description": "Join us for songs, stories, rhymes and more in this storytime just for babies!",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T10:30:00-04:00",
    "startDate": "2026-12-09T10:30:00-04:00",
    "endDate": "2026-12-09T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a78ca1df213992f00cacd0d",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-stitch-happens-crochet-knit-group-1c5f5c7ae3e9",
    "title": "Stitch Happens (Crochet & Knit Group)",
    "organization": "Aurora Public Library",
    "description": "Wednesdays | 7:00-8:30pm (Drop-in) Join us every Wednesday evening to work on your yarn-based projects! All skill levels are welcome; supplies are available for all participants, but feel free to bring your own as well!",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T19:00:00-04:00",
    "startDate": "2026-12-09T19:00:00-04:00",
    "endDate": "2026-12-09T20:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a8f1f114cb69d003e23894f",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-my-first-book-club-3d31f48cf03f",
    "title": "My First Book Club",
    "organization": "Aurora Public Library",
    "description": "Drop in for your first book club! Read a story and do book-related activities. Best for kids ages 4-7!",
    "city": "Aurora",
    "region": "York",
    "ageMin": 4,
    "ageMax": 7,
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T16:00:00-04:00",
    "startDate": "2026-12-09T16:00:00-04:00",
    "endDate": "2026-12-09T16:45:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6966b07c8b29ea2800c93fb6",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-financial-security-early-years-what-does-i-c75754f08cdf",
    "title": "Financial Security - Early Years: What does it really mean to be financially secure?",
    "organization": "Aurora Public Library",
    "description": "Financial Security is a dynamic balance of having enough money, while also mastering the strategies to preserve and grow it over time. Join us for an insightful series as we explore the stages of life and the financial decisions that shape each one. From early planning to retirement, we’ll discuss key financial considerations and the tools available to help you build a secure future for yourself and your loved ones. Presented by Jamil Khushal, independent financial broker.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T17:00:00-04:00",
    "startDate": "2026-12-10T17:00:00-04:00",
    "endDate": "2026-12-10T18:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a986c1260ccaf01c022e1b8",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-movie-night-89617ba768b2",
    "title": "Movie Night",
    "organization": "Aurora Public Library",
    "description": "Join us for a movie night (movie shown in English) followed by a discussion in Persian (Farsi) lead by Ghazal Fatehrad after the film. Drop-in, free!",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "fa"
    ],
    "deadline": "2026-12-09T18:30:00-04:00",
    "startDate": "2026-12-09T18:30:00-04:00",
    "endDate": "2026-12-09T20:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a7e1bce452bb101b574fdc8",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-fall-in-love-with-ya-reading-challenge-ccce6ec1c99f",
    "title": "Fall in Love with YA Reading Challenge",
    "organization": "Aurora Public Library",
    "description": "Track the books you read, complete activities, write reviews, and earn digital badges to win prizes. To register, please see the link below: Online Reading Challenge",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-09-01T08:00:00-04:00",
    "startDate": "2026-09-01T08:00:00-04:00",
    "endDate": "2026-12-31T09:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a563c6cfb418a28009ad688",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-apl-scrabble-club-b0cbb1639a61",
    "title": "APL Scrabble Club",
    "organization": "Aurora Public Library",
    "description": "Join other wordsmiths for a fun, friendly game of Scrabble. Drop-in, boards provided or bring your own.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09T13:30:00-04:00",
    "startDate": "2026-12-09T13:30:00-04:00",
    "endDate": "2026-12-09T16:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6aaac94da5dbde002aa5089b",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-crass-stitch-club-30d922bd6ac1",
    "title": "Crass Stitch Club",
    "organization": "Aurora Public Library",
    "description": "Every Thursday | 7:00-8:45 Express your frustrations through the art of cross-stitching! Join us in the Creative Studio for some profane cross-stitching. All skill levels are welcome, no supplies needed! *WARNING - this program is intended for older teens/adults, and as such, contains coarse language/curse words; please be advised.* In-person MA Room Drop-in",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T19:00:00-04:00",
    "startDate": "2026-12-10T19:00:00-04:00",
    "endDate": "2026-12-10T20:45:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a7cc4e1386764026a16c264",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "creative studio"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-iranian-gathering-c30a78063c5a",
    "title": "Iranian Gathering",
    "organization": "Aurora Public Library",
    "description": "Join this workshop that celebrates Iranian culture and brings community members together. Meets every other Friday. No registration required.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T10:00:00-04:00",
    "startDate": "2026-12-11T10:00:00-04:00",
    "endDate": "2026-12-11T13:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6933515b94297d36009e7d79",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-time-for-toddlers-096c1c7a131f",
    "title": "Time for Toddlers",
    "organization": "Aurora Public Library",
    "description": "Come join us for a fun session of movement, rhythm, and reading that's perfect for little ones.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T10:00:00-04:00",
    "startDate": "2026-12-10T10:00:00-04:00",
    "endDate": "2026-12-10T10:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b11e4a1bc2a23003352e5fe",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-financial-empowerment-for-women-d320221bc57c",
    "title": "Financial Empowerment for Women",
    "organization": "Aurora Public Library",
    "description": "Financial Empowerment is a four-week financial education workshop designed specifically for women. The program takes a comprehensive and practical approach to building financial well-being. WEEK 1 | Nov 19 Discover Your Relationship With Money and Where It Comes From WEEK 2 | Nov 26 Build Your Budget & Expense Tracker WEEK 3 | Dec 3 Trust New Financial Habits WEEK 4 | Dec 10 Align Your Values With Your Financial Decisions For women 18+ living in York Region. In partnership with Women’s Centre of York Region. Please note: Registration is for the full four-week program. Register at wcyr.ca/registration",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T10:00:00-04:00",
    "startDate": "2026-12-10T10:00:00-04:00",
    "endDate": "2026-12-10T12:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a0c8164278f7c2f008e1e4b",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-diy-baby-onesie-a548c0567f10",
    "title": "DIY Baby: Onesie",
    "organization": "Aurora Public Library",
    "description": "Create a custom baby onesie for a little one! Design and transfer a personalized design onto the onesie. All required materials will be provided. Please note that spots will be prioritized for first-time attendees. adult program 18+",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T11:30:00-04:00",
    "startDate": "2026-12-10T11:30:00-04:00",
    "endDate": "2026-12-10T13:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a7e1a49be14820029872b4e",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-apl-s-stuffed-animal-hospital-c81cbfc6a275",
    "title": "APL's Stuffed Animal Hospital",
    "organization": "Aurora Public Library",
    "description": "Children's Desk on 2nd Floor | All Day Is your stuffed animal sick or injured? Worry not! APL’s Stuffed Animal Hospital is here to help! Drop off your stuffie needing repairs at the children’s desk on the 2nd floor of the library, then our “doctors” will fix them up and send them home with instructions for YOU to help your stuffies next time! Please drop your stuffie off at the 2nd floor Children's Desk and fill out our stuffie patient intake form!",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2025-09-18",
    "startDate": "2025-09-18",
    "endDate": "2026-12-31",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6995dbea8b29ea2800d0c96d",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-volunteers-click-here-45d4b498ca1f",
    "title": "Click Here",
    "organization": "Aurora Public Library",
    "description": "Click Here listed by Aurora Public Library volunteer opportunities.",
    "city": "Aurora",
    "region": "York",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://aurorapl.ca/form-event-volunteer-form",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-whitby-programs-skip-to-main-content-2390f8b1098c",
    "title": "Skip to Main Content",
    "organization": "Whitby Public Library",
    "description": "Skip to Main Content listed by Whitby Public Library programs.",
    "city": "Whitby",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.whitbylibrary.ca/programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Whitby Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ajax-library-stem-skip-to-main-content-95f4e6fe118a",
    "title": "Skip to main content",
    "organization": "Ajax Public Library",
    "description": "Skip to main content listed by Ajax Public Library STEM events.",
    "city": "Ajax",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://ajaxlibrary.libnet.info/events?term=STEM",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ajax Public Library STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-pickering-library-tech-asl-event-interpreter-1ebc8c4c2754",
    "title": "ASL Event Interpreter",
    "organization": "Pickering Public Library",
    "description": "ASL Event Interpreter listed by Pickering Public Library technology events.",
    "city": "Pickering",
    "region": "Durham",
    "category": "STEM",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://pickeringlibrary.ca/assistive-services/asl-event-interpreter",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "stem"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Pickering Public Library technology events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-pickering-library-tech-propose-an-event-2e923f825ea5",
    "title": "Propose an Event",
    "organization": "Pickering Public Library",
    "description": "Propose an Event listed by Pickering Public Library technology events.",
    "city": "Pickering",
    "region": "Durham",
    "category": "STEM",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://pickeringlibrary.ca/event-proposal",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "stem"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Pickering Public Library technology events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oshawa-library-stem-trivia-night-holiday-movies-f0e624265a97",
    "title": "Trivia Night: Holiday Movies",
    "organization": "Oshawa Public Libraries",
    "description": "Trivia Night: Holiday Movies from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/v2/events/6ad63203de300e00451b6441",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-12-03",
    "lastChanged": "2026-12-03",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oshawa-library-stem-grab-go-bags-451e50ff97c2",
    "title": "Grab & Go Bags",
    "organization": "Oshawa Public Libraries",
    "description": "Grab & Go Bags from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/v2/events/6ad626cd29c3d6003330ed2a",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-11-30",
    "lastChanged": "2026-11-30",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oshawa-library-stem-french-steam-story-time-french-steam-story-840d23c2d428",
    "title": "French STEAM Story Time French STEAM Story Time, part of a series",
    "organization": "Oshawa Public Libraries",
    "description": "French STEAM Story Time French STEAM Story Time, part of a series from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "fr"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad636a8de300e00451b6651",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-the-big-gingerbread-build-c3a7e34b95bc",
    "title": "The Big Gingerbread Build",
    "organization": "Oshawa Public Libraries",
    "description": "The Big Gingerbread Build from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/v2/events/6ad636d3fee2d21deb244aa3",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-skip-to-main-navigation-da4e031c2af8",
    "title": "Skip to main navigation",
    "organization": "Oshawa Public Libraries",
    "description": "Skip to main navigation listed by Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.ca/events/?tribe-bar-search=STEM",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oshawa-library-stem-name-ee1e87e03a66",
    "title": "{{name}}",
    "organization": "Oshawa Public Libraries",
    "description": "{{name}} listed by Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.ca/events/%7B%7Burl%7D%7D",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oshawa-library-stem-title-e079ef32b663",
    "title": "{{title}}",
    "organization": "Oshawa Public Libraries",
    "description": "{{title}} listed by Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.ca/events/%7B%7Blink%7D%7D",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oshawa Public Libraries STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-clarington-library-programs-news-and-press-releases-stay-updated-with--3e7082056896",
    "title": "News and Press Releases Stay updated with the latest news, events, and announcements through our informative press releases.",
    "organization": "Clarington Library, Museums & Archives",
    "description": "News and Press Releases Stay updated with the latest news, events, and announcements through our informative press releases. listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/news-and-press-releases",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-program-calendar-explore-our-dynamic-progr-3cf07599336d",
    "title": "Program Calendar Explore our dynamic program calendar, filled with a wide range of events and activities for all ages and interests.",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Program Calendar Explore our dynamic program calendar, filled with a wide range of events and activities for all ages and interests. listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/program-calendar",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-battle-of-the-books-join-the-literary-comp-7639ffd0c4c1",
    "title": "Battle of the Books Join the literary competition in our exciting Battle of the Books, where teams test their knowledge and celebrate the joy of reading.",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Battle of the Books Join the literary competition in our exciting Battle of the Books, where teams test their knowledge and celebrate the joy of reading. listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/battle-of-the-books",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-good-neighbours-if-you-or-someone-you-know-2681c394c186",
    "title": "Good Neighbours If you or someone you know if physically unable to visit the Library, the Good Neighbours program can help!",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Good Neighbours If you or someone you know if physically unable to visit the Library, the Good Neighbours program can help! listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/good-neighbours",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-newsletters-subscribe-to-our-newsletters-f-0a83033fdd35",
    "title": "Newsletters Subscribe to our newsletters for a regular dose of highlights, upcoming events, and literary inspiration.",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Newsletters Subscribe to our newsletters for a regular dose of highlights, upcoming events, and literary inspiration. listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/newsletters",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-room-bookings-reserve-the-ideal-space-for--1bdb4af719d5",
    "title": "Room Bookings Reserve the ideal space for your needs with our room booking system, making event planning a breeze.",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Room Bookings Reserve the ideal space for your needs with our room booking system, making event planning a breeze. listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/room-bookings",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-programs-services-f980134a3283",
    "title": "Programs & Services",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Programs & Services listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "programs"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-clarington-library-programs-community-resources-5c7cea028641",
    "title": "Community Resources",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Community Resources listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/community-resources",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-clarington-library-programs-curious-communities-discount-program-0685c8dc984c",
    "title": "Curious Communities Discount Program",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Curious Communities Discount Program listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/curious-communities-discount-program",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-clarington-library-programs-program-guide-a3377cc4e934",
    "title": "Program Guide",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Program Guide listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/program-guide",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-clarington-library-programs-reading-and-math-buddies-3e183b053cf3",
    "title": "Reading and Math Buddies",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Reading and Math Buddies listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/reading-and-math-buddies",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-clarington-library-programs-storywalks-a9476f4e2e14",
    "title": "StoryWalks",
    "organization": "Clarington Library, Museums & Archives",
    "description": "StoryWalks listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/storywalks",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-clarington-library-programs-tours-and-group-visits-46d7e8c9e41b",
    "title": "Tours and Group Visits",
    "organization": "Clarington Library, Museums & Archives",
    "description": "Tours and Group Visits listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/tours-and-group-visits",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Clarington Library programs",
    "firstSeen": "2026-12-09",
    "lastChanged": "2026-12-09",
    "changeKind": "new"
  },
  {
    "id": "discovered-mississauga-library-events-view-all-programs-6e64e0c8effd",
    "title": "View all programs",
    "organization": "Mississauga Library",
    "description": "View all programs listed by Mississauga Library events.",
    "city": "Mississauga",
    "region": "Peel",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.mississauga.ca/library/programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Mississauga Library events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-mississauga-library-volunteers-library-jobs-and-volunteer-4e330c1fa4cc",
    "title": "Library jobs and volunteer",
    "organization": "Mississauga Library",
    "description": "View current job opportunities and volunteer information for people who want to work at the Mississauga Library or volunteer with the Friends of the Library.",
    "city": "Mississauga",
    "region": "Peel",
    "ageMin": 1,
    "ageMax": 18,
    "category": "Volunteer Hours",
    "cost": "Free to join",
    "language": [
      "en"
    ],
    "startDate": "2026-11-10T09:00:00-04:00",
    "sourceUrl": "https://www.mississauga.ca/library/library-jobs-and-volunteer",
    "lastChecked": "2026-11-10",
    "lastSeen": "2026-11-10",
    "status": "needs_review",
    "tags": [
      "volunteer hours",
      "volunteer"
    ],
    "confidence": "high",
    "reviewReasons": [
      "No clear future date found on the crawled page."
    ],
    "sourceName": "Mississauga Library volunteer opportunities",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-mississauga-library-volunteers-volunteer-at-the-library-teens-can-join-a--b5bb104e9e9a",
    "title": "Volunteer at the library Teens can join a teen advisory group. Adults can volunteer for special events and more.",
    "organization": "Mississauga Library",
    "description": "Volunteer at the library Teens can join a teen advisory group. Adults can volunteer for special events and more. listed by Mississauga Library volunteer opportunities.",
    "city": "Mississauga",
    "region": "Peel",
    "ageMin": 13,
    "ageMax": 18,
    "category": "Volunteer Hours",
    "cost": "Free to join",
    "language": [
      "en"
    ],
    "startDate": "2026-11-10T09:00:00-04:00",
    "sourceUrl": "https://app.betterimpact.com/PublicEnterprise/EnterpriseSearch?EnterpriseGuid=e3200288-2b64-4ed8-a26d-5bd0f4c5170b&SearchType=OrganizationClassification&SearchId=9624",
    "lastChecked": "2026-11-10",
    "lastSeen": "2026-11-10",
    "status": "needs_review",
    "tags": [
      "volunteer hours",
      "volunteer",
      "teen"
    ],
    "confidence": "high",
    "reviewReasons": [
      "No clear future date found on the crawled page."
    ],
    "sourceName": "Mississauga Library volunteer opportunities",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-oakville-library-programs-skip-to-main-content-5e43854d8acd",
    "title": "Skip to main content",
    "organization": "Oakville Public Library",
    "description": "Skip to main content listed by Oakville Public Library programs.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://opl.ca/Programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oakville Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oakville-library-programs-opl-programs-and-events-search-a69e8415b605",
    "title": "OPL Programs and Events Search",
    "organization": "Oakville Public Library",
    "description": "OPL Programs and Events Search listed by Oakville Public Library programs.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://opl.ca/Programs-and-Events",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oakville Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oakville-library-programs-book-clubs-153120550fd8",
    "title": "Book Clubs",
    "organization": "Oakville Public Library",
    "description": "Book Clubs listed by Oakville Public Library programs.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://opl.ca/Programs-and-Events/Book-Clubs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oakville Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oakville-library-programs-summer-reading-club-2e15ceae9e89",
    "title": "Summer Reading Club",
    "organization": "Oakville Public Library",
    "description": "Summer Reading Club listed by Oakville Public Library programs.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://opl.ca/programs-and-events/summer-reading-challenge",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oakville Public Library programs",
    "firstSeen": "2026-11-17",
    "lastChanged": "2026-11-17",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oakville-library-programs-battle-of-the-books-5cfe3516bdb2",
    "title": "Battle of the Books",
    "organization": "Oakville Public Library",
    "description": "Battle of the Books listed by Oakville Public Library programs.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://opl.ca/Programs-and-Events/Battle-of-the-Books",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oakville Public Library programs",
    "firstSeen": "2026-11-19",
    "lastChanged": "2026-11-19",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oakville-library-programs-programs-faq-fb4b1e3842ef",
    "title": "Programs FAQ",
    "organization": "Oakville Public Library",
    "description": "Programs FAQ listed by Oakville Public Library programs.",
    "city": "Oakville",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://opl.ca/Programs-and-Events/Programming-FAQ",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Oakville Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-burlington-library-stem-skip-to-main-content-5dd96a0ee364",
    "title": "Skip to main content",
    "organization": "Burlington Public Library",
    "description": "Skip to main content listed by Burlington Public Library STEM events.",
    "city": "Burlington",
    "region": "Halton",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://attend.bpl.on.ca/events?term=STEM",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Burlington Public Library STEM events",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-milton-library-programs-volunteer-opportunities-b6ad7428d58f",
    "title": "Volunteer Opportunities",
    "organization": "Milton Public Library",
    "description": "Volunteer Opportunities listed by Milton Public Library programs.",
    "city": "Milton",
    "region": "Halton",
    "ageMin": 1,
    "ageMax": 18,
    "category": "Volunteer Hours",
    "cost": "Free to join",
    "language": [
      "en"
    ],
    "startDate": "2026-11-10T09:00:00-04:00",
    "sourceUrl": "https://beinspired.ca/volunteer-opportunities",
    "lastChecked": "2026-11-10",
    "lastSeen": "2026-11-10",
    "status": "needs_review",
    "tags": [
      "volunteer hours",
      "volunteer"
    ],
    "confidence": "high",
    "reviewReasons": [
      "No clear future date found on the crawled page."
    ],
    "sourceName": "Milton Public Library programs",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-milton-library-programs-computer-services-02850eef3932",
    "title": "Computer Services",
    "organization": "Milton Public Library",
    "description": "Computer Services listed by Milton Public Library programs.",
    "city": "Milton",
    "region": "Halton",
    "ageMin": 1,
    "ageMax": 18,
    "category": "STEM",
    "cost": "Free to join",
    "language": [
      "en"
    ],
    "startDate": "2026-11-10T09:00:00-04:00",
    "sourceUrl": "https://beinspired.ca",
    "lastChecked": "2026-11-10",
    "lastSeen": "2026-11-10",
    "status": "needs_review",
    "tags": [
      "stem"
    ],
    "confidence": "high",
    "reviewReasons": [
      "No clear future date found on the crawled page."
    ],
    "sourceName": "Milton Public Library programs",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-milton-library-programs-public-access-computers-wireless-access-bo-9651b4edfb4b",
    "title": "Public Access Computers, Wireless Access, Borrow Laptops",
    "organization": "Milton Public Library",
    "description": "Public Access Computers, Wireless Access, Borrow Laptops listed by Milton Public Library programs.",
    "city": "Milton",
    "region": "Halton",
    "ageMin": 1,
    "ageMax": 18,
    "category": "STEM",
    "cost": "Free to join",
    "language": [
      "en"
    ],
    "startDate": "2026-11-10T09:00:00-04:00",
    "sourceUrl": "https://beinspired.ca/computer-services",
    "lastChecked": "2026-11-10",
    "lastSeen": "2026-11-10",
    "status": "needs_review",
    "tags": [
      "stem"
    ],
    "confidence": "high",
    "reviewReasons": [
      "No clear future date found on the crawled page."
    ],
    "sourceName": "Milton Public Library programs",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-halton-hills-library-programs-all-programs-b236443eaf40",
    "title": "All Programs",
    "organization": "Halton Hills Public Library",
    "description": "All Programs listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "programs"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-cultural-programs-cdf6946d8c99",
    "title": "Cultural Programs",
    "organization": "Halton Hills Public Library",
    "description": "Cultural Programs listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs/cultural-programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "programs"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-children-s-programs-b721f2a2f29c",
    "title": "Children's Programs",
    "organization": "Halton Hills Public Library",
    "description": "Children's Programs listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/childrens-programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "programs"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-youth-programs-13d3fcafea17",
    "title": "Youth Programs",
    "organization": "Halton Hills Public Library",
    "description": "Youth Programs listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/youth-programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "programs"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-adult-programs-dbdd4a8d1275",
    "title": "Adult Programs",
    "organization": "Halton Hills Public Library",
    "description": "Adult Programs listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/adult-programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning",
      "programs"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-suggest-a-program-8ff90b0adedb",
    "title": "Suggest a Program",
    "organization": "Halton Hills Public Library",
    "description": "Suggest a Program listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs/suggest-a-program",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-battle-of-the-books-bf9b33a93019",
    "title": "Battle of the Books",
    "organization": "Halton Hills Public Library",
    "description": "Battle of the Books listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs/battle-of-the-books",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-early-literacy-2b971c148c62",
    "title": "Early Literacy",
    "organization": "Halton Hills Public Library",
    "description": "Early Literacy listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs/ealry-literacy",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-summer-reading-challenge-e44ed6376e0f",
    "title": "Summer Reading Challenge",
    "organization": "Halton Hills Public Library",
    "description": "Summer Reading Challenge listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs/summer-reading-challenge",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-halton-hills-library-programs-halton-hills-lecture-series-3108fee161c4",
    "title": "Halton Hills Lecture Series",
    "organization": "Halton Hills Public Library",
    "description": "Halton Hills Lecture Series listed by Halton Hills Public Library programs.",
    "city": "Halton Hills",
    "region": "Halton",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.hhpl.ca/all-programs/halton-hills-lecture-series",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Halton Hills Public Library programs",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-events-calendar-fa42437c8c89",
    "title": "Events Calendar",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Events Calendar listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/events-calendar",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-host-an-event-a0b1d26008f8",
    "title": "Host an Event",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Host an Event listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/host-an-event",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-weddings-47d188b05138",
    "title": "Weddings",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Weddings listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/host-an-event/weddings",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-recreational-activities-396e33de425b",
    "title": "Recreational Activities",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Recreational Activities listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/activities",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-cross-country-skiing-opens-january-2-9e88e8eebe35",
    "title": "Cross-Country Skiing (Opens January 2)",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Cross-Country Skiing (Opens January 2) listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/activities/cross-country-skiing",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-19",
    "lastChanged": "2026-11-19",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-on-leash-dog-walking-542f82e8bfde",
    "title": "On-Leash Dog Walking",
    "organization": "Toronto and Region Conservation Authority",
    "description": "On-Leash Dog Walking listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/activities/dog-walking",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-19",
    "lastChanged": "2026-11-19",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-community-events-32f975a0ccf8",
    "title": "Community Events",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Community Events listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/get-involved/events",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-community-stewardship-program-99b1d30186d4",
    "title": "Community Stewardship Program",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Community Stewardship Program listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/get-involved/community-stewardship-program",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-hiking-walking-3bb84c0eebf3",
    "title": "Hiking/Walking",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Hiking/Walking listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/activities/hiking",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-19",
    "lastChanged": "2026-11-19",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-corporate-functions-459f3d290cf8",
    "title": "Corporate Functions",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Corporate Functions listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/host-an-event/corporate-functions",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-trca-youth-host-a-community-event-80b67e5aa208",
    "title": "Host a Community Event",
    "organization": "Toronto and Region Conservation Authority",
    "description": "Host a Community Event listed by TRCA youth volunteer opportunities.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://trca.ca/host-an-event/host-a-large-scale-community-event",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "volunteer hours"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "TRCA youth volunteer opportunities",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-uhn-stem-pathways-program-update-d82e225d9965",
    "title": "Program Update",
    "organization": "UHN STEM Pathways",
    "description": "Program Update listed by UHN STEM Pathways.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://uhnstempathways.ca/program-update",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "UHN STEM Pathways",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-uhn-stem-pathways-request-an-event-56aaeea0b5b2",
    "title": "Request an Event",
    "organization": "UHN STEM Pathways",
    "description": "Request an Event listed by UHN STEM Pathways.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://uhnstempathways.ca/request-an-event",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "UHN STEM Pathways",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-uhn-stem-pathways-certificate-of-participation-program-a160621342d7",
    "title": "Certificate of Participation Program",
    "organization": "UHN STEM Pathways",
    "description": "Certificate of Participation Program listed by UHN STEM Pathways.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://uhnstempathways.ca/certificate-of-participation-program",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "UHN STEM Pathways",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-uhn-stem-pathways-folder-programs-91d3244a4258",
    "title": "Folder: Programs",
    "organization": "UHN STEM Pathways",
    "description": "Folder: Programs listed by UHN STEM Pathways.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://uhnstempathways.ca/programs",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "UHN STEM Pathways",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-uoft-engineering-outreach-introduction-to-u-of-t-engineering-9135220a8b72",
    "title": "Introduction to U of T Engineering",
    "organization": "University of Toronto Engineering Outreach",
    "description": "Introduction to U of T Engineering Grade 9–12 | Free Offered multiple times from September–December Join U of T Engineering Recruitment staff for this special online presentation designed for high school students and their families to learn more about studying engineering at the University of Toronto. The session begins with a 30-minute overview of our [&hellip;] Admission: Free.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Free to join",
    "costEvidence": "source-stated-free",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T01:00:00.000Z",
    "startDate": "2026-12-10T01:00:00.000Z",
    "endDate": "2026-12-10T02:00:00.000Z",
    "sourceUrl": "https://outreach.engineering.utoronto.ca/event/introduction-to-u-of-t-engineering-4/2026-12-09",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering",
      "engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "School grades are stated; numeric ages are unknown and must be verified.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "University of Toronto Engineering Outreach",
    "firstSeen": "2026-12-02",
    "lastChanged": "2026-12-02",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ontario-tech-engineering-outreach-elementary-programs-6f5963f19b66",
    "title": "Elementary Programs",
    "organization": "Ontario Tech University Engineering Outreach",
    "description": "Elementary Programs listed by Ontario Tech Engineering Outreach.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://engineering.ontariotechu.ca/outreach/elementary-programs/index.php",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ontario Tech Engineering Outreach",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ontario-tech-engineering-outreach-high-school-programs-f64b56b0b0c5",
    "title": "High School Programs",
    "organization": "Ontario Tech University Engineering Outreach",
    "description": "High School Programs listed by Ontario Tech Engineering Outreach.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://engineering.ontariotechu.ca/outreach/high-school-programs/index.php",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ontario Tech Engineering Outreach",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ontario-tech-engineering-outreach-edi-programs-46daec202d56",
    "title": "EDI Programs",
    "organization": "Ontario Tech University Engineering Outreach",
    "description": "EDI Programs listed by Ontario Tech Engineering Outreach.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://engineering.ontariotechu.ca/outreach/edi-programs/index.php",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ontario Tech Engineering Outreach",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ontario-tech-engineering-outreach-teacher-programs-62fa411225dc",
    "title": "Teacher Programs",
    "organization": "Ontario Tech University Engineering Outreach",
    "description": "Teacher Programs listed by Ontario Tech Engineering Outreach.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://engineering.ontariotechu.ca/outreach/teacher-programs/index.php",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ontario Tech Engineering Outreach",
    "firstSeen": "2026-11-10",
    "lastChanged": "2026-11-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-ontario-tech-engineering-outreach-shsm-experiential-learning-a8c203b47adb",
    "title": "SHSM Experiential Learning",
    "organization": "Ontario Tech University Engineering Outreach",
    "description": "SHSM Experiential Learning listed by Ontario Tech Engineering Outreach.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Co-op & SHSM",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://engineering.ontariotechu.ca/outreach/teacher-programs/shsm-experiential-learning.php",
    "lastChecked": "2026-12-09",
    "lastSeen": "2026-12-09",
    "status": "needs_review",
    "tags": [
      "co-op & shsm"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Ontario Tech Engineering Outreach",
    "firstSeen": "2026-11-19",
    "lastChanged": "2026-11-19",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-contact-your-event-organizer-c8b483f3cedf",
    "title": "Contact your event organizer",
    "organization": "Eventbrite public event search",
    "description": "Contact your event organizer listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/help/en-ca/articles/647151/how-to-contact-the-event-organizer",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-find-events-8c7ea0bc86a1",
    "title": "Find Events",
    "organization": "Eventbrite public event search",
    "description": "Find Events listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/local/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-11-christmas-events-31b53f2cdd9b",
    "title": "11 . Christmas events",
    "organization": "Eventbrite public event search",
    "description": "11 . Christmas events listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--toronto/christmas-events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-04",
    "lastChanged": "2026-12-04",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-event-marketing-platform-c7db9b264f0f",
    "title": "Event Marketing Platform",
    "organization": "Eventbrite public event search",
    "description": "Event Marketing Platform listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/features/event-marketing-platform",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-performing-arts-ticketing-software-2e16d0f5df12",
    "title": "Performing Arts Ticketing Software",
    "organization": "Eventbrite public event search",
    "description": "Performing Arts Ticketing Software listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/event-industry/performing-arts",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-sell-concert-tickets-online-8609750db0a4",
    "title": "Sell Concert Tickets Online",
    "organization": "Eventbrite public event search",
    "description": "Sell Concert Tickets Online listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/event-type/music-venues",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-event-payment-system-7d090cdec73b",
    "title": "Event Payment System",
    "organization": "Eventbrite public event search",
    "description": "Event Payment System listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/features/event-payment",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-solutions-for-professional-services-9a050450a0cf",
    "title": "Solutions for Professional Services",
    "organization": "Eventbrite public event search",
    "description": "Solutions for Professional Services listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/event-industry/professional-services",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-event-management-software-3d31919cfef8",
    "title": "Event Management Software",
    "organization": "Eventbrite public event search",
    "description": "Event Management Software listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/features/event-management-software",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-halloween-party-planning-9b091ff294ef",
    "title": "Halloween Party Planning",
    "organization": "Eventbrite public event search",
    "description": "Halloween Party Planning listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/event-type/halloween-event",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-virtual-events-platform-995bb9b96f29",
    "title": "Virtual Events Platform",
    "organization": "Eventbrite public event search",
    "description": "Virtual Events Platform listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/event-type/virtual-events-platform",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-qr-codes-for-event-check-in-7fe03025745b",
    "title": "QR Codes for Event Check-In",
    "organization": "Eventbrite public event search",
    "description": "QR Codes for Event Check-In listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/features/how-to-use-qr-codes-for-events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-post-your-event-online-3d0095b0bb38",
    "title": "Post your event online",
    "organization": "Eventbrite public event search",
    "description": "Post your event online listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/organizer/features/post-events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-montreal-health-events-4e466993e62a",
    "title": "Montreal Health Events",
    "organization": "Eventbrite public event search",
    "description": "Montreal Health Events listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--toronto/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-ontario-holiday-events-b8d2d6c115f9",
    "title": "Ontario Holiday Events",
    "organization": "Eventbrite public event search",
    "description": "Ontario Holiday Events listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--vancouver/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-vancouver-music-events-57df4fb3031f",
    "title": "Vancouver Music Events",
    "organization": "Eventbrite public event search",
    "description": "Vancouver Music Events listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--calgary/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-things-to-do-in-ottawa-e87486da6143",
    "title": "Things to do in Ottawa",
    "organization": "Eventbrite public event search",
    "description": "Things to do in Ottawa listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--ottawa/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-things-to-do-in-montreal-9dab4e03dfa1",
    "title": "Things to do in Montreal",
    "organization": "Eventbrite public event search",
    "description": "Things to do in Montreal listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--montreal/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-things-to-do-in-edmonton-5c63b1655b4c",
    "title": "Things to do in Edmonton",
    "organization": "Eventbrite public event search",
    "description": "Things to do in Edmonton listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--edmonton/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-things-to-do-in-london-2937b5535bb9",
    "title": "Things to do in London",
    "organization": "Eventbrite public event search",
    "description": "Things to do in London listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--london/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-things-to-do-in-halifax-59d1a6c7dad8",
    "title": "Things to do in Halifax",
    "organization": "Eventbrite public event search",
    "description": "Things to do in Halifax listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--halifax/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-virtual-events-37845b42057e",
    "title": "Virtual Events",
    "organization": "Eventbrite public event search",
    "description": "Virtual Events listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/online/events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-privacy-preferences-e717705ad381",
    "title": "Privacy Preferences",
    "organization": "Eventbrite public event search",
    "description": "Privacy Preferences listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/d/canada--toronto/free--science-and-tech--events",
    "lastChecked": "2026-12-04",
    "lastSeen": "2026-12-04",
    "status": "needs_review",
    "tags": [
      "science & engineering"
    ],
    "confidence": "needs_review",
    "reviewReasons": [
      "No clear future date found on the crawled page.",
      "Cost is unknown; check the official listing.",
      "Source is a broad public event index, so official provider confirmation is needed.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Eventbrite free science and technology events",
    "firstSeen": "2026-12-01",
    "lastChanged": "2026-12-01",
    "changeKind": "source_unavailable"
  }
] satisfies DiscoveredOpportunity[];
