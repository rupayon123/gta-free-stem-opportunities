import type { DiscoveredOpportunity } from "./discovery";

export const generatedDiscoverySummary = {
  "mode": "deterministic",
  "sourcesChecked": 34,
  "candidatesFound": 408,
  "newCandidates": 225,
  "duplicatesSkipped": 214,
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
    "generatedAt": "2026-12-10T22:53:16.314Z",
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
        "candidates": 17,
        "accepted": 13,
        "retained": 22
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
        "candidates": 64,
        "accepted": 64,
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
        "candidates": 13,
        "accepted": 12,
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
        "candidates": 20,
        "accepted": 18,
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-autism-ontario-index-toronto-interactive-kitchen-d9c7bb672eb9",
    "title": "Toronto - Interactive Kitchen…",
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
    "deadline": "2027-01-24",
    "startDate": "2027-01-24",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13398",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-autism-ontario-index-central-east-markham-adult-0d116d8e8a22",
    "title": "Central East - Markham – Adult…",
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
    "deadline": "2027-01-27",
    "startDate": "2027-01-27",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13364",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-autism-ontario-index-toronto-fun-with-gelli-printing-b1079ef4eeb1",
    "title": "Toronto - Fun with Gelli Printing…",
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
    "deadline": "2027-01-30",
    "startDate": "2027-01-30",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13437",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-vaughan-chuck-e-ff6481a28bc5",
    "title": "Central East - Vaughan - Chuck E…",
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
    "deadline": "2027-01-31",
    "startDate": "2027-01-31",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13361",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-autism-ontario-index-toronto-adult-social-dungeons-be9fcea99b69",
    "title": "Toronto - Adult Social: Dungeons…",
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
    "deadline": "2027-01-31",
    "startDate": "2027-01-31",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13438",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-autism-ontario-index-central-east-markham-caregiver-7e7073c5a0db",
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
    "deadline": "2026-12-16",
    "startDate": "2026-12-16",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13077",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-autism-ontario-index-central-west-oakville-adult-0fb3fd52493c",
    "title": "Central West - Oakville - Adult…",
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
    "deadline": "2027-01-23",
    "startDate": "2027-01-23",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13439",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-tpl-events-stem-youth-hub-pomodoro-study-hall-fd24f8a11bfa",
    "title": "Youth Hub: Pomodoro Study Hall",
    "organization": "Toronto Public Library",
    "description": "Join us for a focused study session using the Pomodoro Technique. Perfect for teens looking to boost productivity and stay on track with their schoolwork. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6a89c44b29a7dd0d6745c19b",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-winter-event-karaoke-and-photobo-275e6c3cbe22",
    "title": "Youth Hub: Winter Event: Karaoke and Photobooth",
    "organization": "Toronto Public Library",
    "description": "Celebrate the upcoming winter break with an afternoon of karaoke, photo booth fun, and music! Sing your favourite songs, snap fun photos with friends, and enjoy a festive winter celebration! This event is part of Teen Social Health and Wellness programming. Generously supported by: The Estate of Claudia Krawchuk.​ This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T18:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ae9ebfe9b955d531f7caf6c",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-crafty-thursdays-94935ba4d2c9",
    "title": "Youth Hub: Crafty Thursdays",
    "organization": "Toronto Public Library",
    "description": "Join us in the Youth Hub every Thursday for a series of crafting activities like painting, clay sculpting, sewing and embroidery, resin art, jewelry making, perler beads, block printing, and more! Check tpl.ca or our monthly calendar for the activity of the week. All materials provided. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T16:00:00-04:00",
    "startDate": "2026-12-10T16:00:00-04:00",
    "endDate": "2026-12-10T18:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6aff970f04009d003389cd34",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-stuffed-felt-plushies-565615b7ec45",
    "title": "Youth Hub: Stuffed Felt Plushies",
    "organization": "Toronto Public Library",
    "description": "Join us in the Youth Hub to make your own stuffed felt plushie! Customize your cuddly creature just the way you like it! Makes a great gift for the holidays! This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b05b05e682b471c94d12a09",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-works-by-funmilola-ades-cd706765f26e",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b17586ba2cc91003a54ccc2",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-fluffy-slime-6a61cb3cdf72",
    "title": "Youth Hub: Fluffy Slime",
    "organization": "Toronto Public Library",
    "description": "Make soft and fluffy slime with fun colors and textures. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6aea23f8ebad2200454a0318",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-winter-solstice-scavenger-hunt-d29cc3522d75",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ada431a9dbc2b002c905373",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-the-nature-isle-return--70a018710d7a",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ae8e2c8035faf0033e0d304",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-winter-penguin-seek-find-5be347621dbf",
    "title": "Winter Penguin Seek & Find",
    "organization": "Toronto Public Library",
    "description": "Join us for a cozy winter seek and find activity! Stop by our winter display board and put your counting skills to the test! Grab a scavenger hunt sheet at the front desk and look closely at the display to see how many penguins you can spot wearing scarves, mittens, or holding a book. Drop off your completed sheet at the desk for a chance to win a prize. For all ages! DROP-IN Winners will be notified in February! See you soon;)",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-09",
    "startDate": "2026-12-09",
    "endDate": "2027-01-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b0486e632ce6d08d54d037a",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-resume-homework-help-3710414836f1",
    "title": "Youth Hub: Resume & Homework Help",
    "organization": "Toronto Public Library",
    "description": "Get personalized support on your homework, strengthen your resume or practice your interview skills with a librarian! We're here to help. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more. The Mount Dennis Youth Hub is for youth that are 13-17 years old in grades 8-12.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b048d4de4f7a1002c09f220",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "School grades are stated; numeric ages are unknown and must be verified.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-gaming-caf-63ba79823359",
    "title": "Youth Hub: Gaming Café",
    "organization": "Toronto Public Library",
    "description": "Drop-in every Thursday to take part in video games and board games! Nintendo Switch and PS5 games available. All games available on a first come, first serve basis. All teens are welcome! Drop-in, no registration required. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ada3c528a335b6ae5c9f7a6",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-chain-jewelry-making-b61e3876d58f",
    "title": "Youth Hub: Chain Jewelry Making",
    "organization": "Toronto Public Library",
    "description": "Create your own chain jewelry piece using charms and pliers. Learn basic jewelry-making techniques and design a piece to take home. All materials will be provided. Drop-in only. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T16:00:00-04:00",
    "startDate": "2026-12-10T16:00:00-04:00",
    "endDate": "2026-12-10T18:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b0772a8614b8b0045fa4bd6",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-group-winter-banner-e722e6a2ec08",
    "title": "Youth Hub: Group Winter Banner",
    "organization": "Toronto Public Library",
    "description": "Join us as we say goodbye to fall and welcome winter by creating a group banner! All supplies provided. Drop in, no registration required. This is a program for teens . This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b04c37e3d53232988767432",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-youth-hub-group-study-hall-e8741837389d",
    "title": "Youth Hub: Group Study Hall",
    "organization": "Toronto Public Library",
    "description": "Bring your homework, connect with friends and enjoy a quiet environment with library resources, support and snacks provided. This program is part of Youth Hub service. Youth Hubs are a welcoming place for teens after school and in the summer, where helpful staff are always available. Free, nutritious snacks are offered daily. Drop by a branch with a Youth Hub or call the branch to find out more.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-10T15:30:00-04:00",
    "startDate": "2026-12-10T15:30:00-04:00",
    "endDate": "2026-12-10T19:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/69711f61c967cb4120833b8b",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-40th-anniversary-of-franklin-in-the-dark-b247d5ad69d4",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ad8ec05377296003a4d8122",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-markham-events-stem-1-1-with-employment-consultant-e9c2689e6835",
    "title": "1:1 with Employment Consultant",
    "organization": "Markham Public Library",
    "description": "Get one-on-one help from an employment consultant! Book a 45 minute with an employment consultant and get help with career counselling, resume and cover letter help, practical interview skills, or job searching help. Requirement: Participants must be a Canadian citizens, PR, refugee status with work permit, or with work permit. Booking Process: This one-on-one sessions are facilitated by VPI Employment Services, a government funded employment service. The appointment booking process is completed via an intake form here . VPI Bio: Since 1988, VPI has been delivering employment services to help individuals, employers, and communities achieve their goals at no cost . Headquartered in Mississauga, VPI operate in multiple locations across Southern Ontario, including Etobicoke, Georgetown, Hamil",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Free to join",
    "costEvidence": "source-stated-free",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T13:00:00-04:00",
    "startDate": "2026-12-11T13:00:00-04:00",
    "endDate": "2026-12-11T13:45:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a5e659c9943bdf31ea0474f",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Markham Public Library events",
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-markham-events-stem-1-1-resume-coaching-0e84ba6ecc4f",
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
    "deadline": "2026-12-11T11:00:00-04:00",
    "startDate": "2026-12-11T11:00:00-04:00",
    "endDate": "2026-12-11T11:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbdf2de59a13000d3e1dff",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-storytime-dfdbbaf28d35",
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
    "deadline": "2026-12-11T10:30:00-04:00",
    "startDate": "2026-12-11T10:30:00-04:00",
    "endDate": "2026-12-11T11:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a5fb1a77b79214226aa20b1",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-alzheimers-society-york-region-active-livi-8973c715b030",
    "title": "Alzheimers Society York Region Active Living - Joy in Art",
    "organization": "Markham Public Library",
    "description": "Discover the joy of creativity in Joy in Art , a lighthearted four-week art program for people living with Alzheimer’s disease or other related dementias and their caregivers , offered as part of the Alzheimer Society of York Region’s Active Living programs. You’ll explore playful drawing and simple art activities while enjoying opportunities for creative self-expression, connection, and making art together in a welcoming setting. You will: Explore your creativity and self-expression through playful drawing and simple art activities. Enjoy connection and creativity while making art together in a relaxed and supportive environment. Format: Four-week interactive art program featuring guided drawing and simple creative activities.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T10:30:00-04:00",
    "startDate": "2026-12-11T10:30:00-04:00",
    "endDate": "2026-12-11T11:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbdc50e59a13000d3e1cb5",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-markham-events-stem-earlyon-drop-in-7331300e8547",
    "title": "EarlyON drop-in",
    "organization": "Markham Public Library",
    "description": "In partnership with Family Day Care Services, drop-in for welcoming, supportive and accessible EarlyOn program where children (birth to six years old) and their parents, grandparents, or caregivers can play and learn together. EarlyON Child and Family Centres (familydaycare.com)",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T09:30:00-04:00",
    "startDate": "2026-12-11T09:30:00-04:00",
    "endDate": "2026-12-11T11:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbd37875911f28001a2376",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-markham-events-stem-mpl-homepage-13255b42e240",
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
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a72597ccca66c2f00a838a7",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-baby-books-75660b25f369",
    "title": "Baby & Books",
    "organization": "Markham Public Library",
    "description": "Enjoy early literacy fun that focuses on sharing stories, rhymes, lap play, and songs with your baby. Please bring a blanket or mat for your baby. We will provide simple sensory toys for you to explore with your child, but feel free to bring your own! Drop-in program.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T10:30:00-04:00",
    "startDate": "2026-12-11T10:30:00-04:00",
    "endDate": "2026-12-11T11:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/68fbde97d272945e0068ee9f",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-markham-events-stem-yoga-and-meditation-914339a76d0c",
    "title": "Yoga and Meditation",
    "organization": "Markham Public Library",
    "description": "Take time to unwind and reconnect in this calming Yoga and Meditation class, where you’ll experience gentle movement, mindful breathing, and moments of stillness. Led by a recent graduate of the Markham Yoga Teacher Training program , this free community class gives you a welcoming space to move, breathe, and explore simple practices that encourage relaxation and mindfulness. You will: Explore gentle yoga movements and mindful breathing techniques that promote relaxation and body awareness. Practise meditation and mindfulness techniques to help you slow down, reset, and reconnect with the present moment. Format: Instructor-led yoga and meditation class featuring gentle movement, breathing, and guided mindfulness practices. This program is facilitated through Zoom. Registrants will receive ",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T09:30:00-04:00",
    "startDate": "2026-12-12T09:30:00-04:00",
    "endDate": "2026-12-12T10:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a4ea91e759e922f00d70c59",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-book-club-discussion-empire-of-ai-e0cd244b371b",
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
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a8f3731aafa6100295f54b0",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-unionville-english-conversation-circle-025e9db33c7a",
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
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6a91ae51660e510bf4404c7a",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-vaughan-library-programs-make-take-custom-gift-tags-2d518db166b0",
    "title": "Make & Take: Custom Gift Tags",
    "organization": "Vaughan Public Libraries",
    "description": "Make & Take: Custom Gift Tags listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3290",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-virtual-esl-caf-c6af434aad9a",
    "title": "Virtual ESL Café",
    "organization": "Vaughan Public Libraries",
    "description": "Virtual ESL Café listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2829",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "id": "discovered-richmond-hill-library-programs-program-guide-ac1cec1dbd6a",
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
    "sourceUrl": "https://www.rhpl.ca/Media/library-sites/rhpl/files/jan-feb-2027-program-guide-aoda",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-exploring-oobleck-children-s-stem-program-93db891664e2",
    "title": "Exploring Oobleck: Children's STEM Program",
    "organization": "Aurora Public Library",
    "description": "Give your child an enriching, hands-on experience of Oobleck! Through sensory play and discovery, children will experience science in a fun and unconventional way, beyond the traditional classroom. Ages 7-14 years. Magna Room",
    "city": "Aurora",
    "region": "York",
    "ageMin": 7,
    "ageMax": 14,
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T15:00:00-04:00",
    "startDate": "2026-12-12T15:00:00-04:00",
    "endDate": "2026-12-12T16:15:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/69a451c5491b809c6f1d4a1b",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
    "status": "needs_review",
    "tags": [
      "science & engineering",
      "stem",
      "science"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-good-food-connects-information-table-78e666dd4f54",
    "title": "Good Food Connects | Information Table",
    "organization": "Aurora Public Library",
    "description": "Stop by York Region Food Network's table and explore helpful tools, meal-planning resources, food storage tips and creative ways to turn leftovers and pantry staples into nutritious meals. Learn how small changes can help save money, reduce food waste and make good food go further. Thursday, December 3 | 12:00 – 3:00 PM | Living Room Saturday, December 12 | 11:00 AM – 2:00 PM | Living Room Drop-In! No registration required. In partnership with York Region Food Network.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T11:00:00-04:00",
    "startDate": "2026-12-12T11:00:00-04:00",
    "endDate": "2026-12-12T14:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a99d1e657c264087ad60b42",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-fall-in-love-with-ya-reading-challenge-48249655fbe4",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b11e4a1bc2a23003352e5fe",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-saturday-family-storytime-23706e4ad704",
    "title": "Saturday Family Storytime",
    "organization": "Aurora Public Library",
    "description": "Join us for Saturday Family Storytime, where we have stories, rhymes, songs, and lots of fun! Best for ages 5 and younger with a parent, but everyone is welcome.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T10:30:00-04:00",
    "startDate": "2026-12-12T10:30:00-04:00",
    "endDate": "2026-12-12T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a0c8164278f7c2f008e1e4b",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-crass-stitch-club-24ae9066a490",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a7e1a49be14820029872b4e",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-cricut-for-kids-a4de4f8a1c55",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a3d8efde5f29d2667fe4334",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-paws-to-read-0795b22a7206",
    "title": "Paws to Read",
    "organization": "Aurora Public Library",
    "description": "Children can spend a Saturday morning reading to a Therapy Dog from St. John Ambulance. This is a drop-in program, no registration required!",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T11:00:00-04:00",
    "startDate": "2026-12-12T11:00:00-04:00",
    "endDate": "2026-12-12T12:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6995dbea8b29ea2800d0c96d",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-ready-for-kindergarten-9cf5629cbcf1",
    "title": "Ready for Kindergarten",
    "organization": "Aurora Public Library",
    "description": "Ready for Kindergarten is a program for children ages 3–5 who are entering school for the first time. Through engaging storytimes, creative crafts, and fun hands-on activities, children will develop important skills such as fine motor coordination, listening, following instructions, and socializing with peers. Register on Eventbrite: https://www.eventbrite.ca/e/re...",
    "city": "Aurora",
    "region": "York",
    "ageMin": 3,
    "ageMax": 5,
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T12:00:00-04:00",
    "startDate": "2026-12-11T12:00:00-04:00",
    "endDate": "2026-12-11T12:45:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6ad2844b29c3d60033306e03",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-iranian-gathering-549e594d5302",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a5923bc82c03c5c17d87abd",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-financial-security-early-years-what-does-i-73b4b5b1921d",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a676dcba41369ab2c690ee0",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-chinese-singing-lessons-f0b7619f3d44",
    "title": "Chinese Singing Lessons",
    "organization": "Aurora Public Library",
    "description": "Do you love singing? Would you like to improve your vocal method and singing techniques? Join us to enhance your singing skills through vocal and breathing techniques taught by our experienced vocal instructor! In Cantonese. 喜歡唱歌的你，是否想改善發聲方法及歌唱技巧？ 由資深聲樂老師教授發聲與運氣方法。 歡迎參加 Location: Magna Room 地點： 奧羅拉圖書館 Magna Room，在圖書館入口左手邊 Drop in, no registration required 免費, 無需註冊",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "yue"
    ],
    "deadline": "2026-12-12T14:00:00-04:00",
    "startDate": "2026-12-12T14:00:00-04:00",
    "endDate": "2026-12-12T16:45:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a7f551960ccaf01c01e40c1",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-mandarin-community-mom-baby-club-06df3b3044b5",
    "title": "Mandarin Community Mom & Baby Club",
    "organization": "Aurora Public Library",
    "description": "Join us for a welcoming and supportive meet-up for Mandarin-speaking moms and their babies! Our sessions may include discussion time, baby-and-mom interactive play, story time, baby food recipe sharing, and more. It’s a great opportunity to connect with other moms, share experiences, and build friendships in a relaxed environment. 欢迎华人妈妈和宝贝加入我们的 “Mandarin Mom and Babies Club”！在这里，我们将一起分享育儿心得、体验趣味亲子游戏、共读温馨绘本、交流宝宝辅食秘籍等。我们期待为妈妈们打造一个温暖的交流平台，让大家结识志同道合的伙伴，在育儿路上互相支持、共同成长，享受与宝贝们相处的美好时光！（活动以普通话为主）",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "zh"
    ],
    "deadline": "2026-12-12T09:30:00-04:00",
    "startDate": "2026-12-12T09:30:00-04:00",
    "endDate": "2026-12-12T11:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6aa045d8d94765189bb9f509",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-financial-security-middle-years-what-does--0676a8b12b07",
    "title": "Financial Security - Middle Years: What does it really mean to be financially secure?",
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
    "deadline": "2026-12-12T11:00:00-04:00",
    "startDate": "2026-12-12T11:00:00-04:00",
    "endDate": "2026-12-12T12:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6ac521f2de300e00451897a8",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-apl-hobby-swap-d4d9f23c9759",
    "title": "APL Hobby Swap",
    "organization": "Aurora Public Library",
    "description": "Do you have old puzzles or board games that you haven't enjoyed in a long time? How about old art and craft supplies for the cozy hobby you never had the chance to start? Why not bring it to our cozy hobby swap? Drop off items that are in excellent condition, and feel free to trade for something new. Here is a list of items we accept : stationery and journaling supplies Art supplies (paint, charcoal, watercolour, canvases, clean brushes) Knitting and crochet supplies Puzzles (if opened, please check the number of pieces) Board games (check that it has all their parts) Sewing supplies (thread, needles, old patterns, fabric)",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T10:00:00-04:00",
    "startDate": "2026-12-12T10:00:00-04:00",
    "endDate": "2026-12-12T12:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6aecdd4196ec3a003adf9a39",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-apl-s-stuffed-animal-hospital-63fa69581a28",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a8f32cb1c197d11325b02d4",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-friday-family-storytime-a933fec7c058",
    "title": "Friday Family Storytime",
    "organization": "Aurora Public Library",
    "description": "Join us for Friday Family Storytime, where we have stories, rhymes, songs, and lots of fun! Best for ages 5 and younger with a parent, but everyone is welcome.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-11T10:30:00-04:00",
    "startDate": "2026-12-11T10:30:00-04:00",
    "endDate": "2026-12-11T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b12eb5012cb5700450c30dd",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-puzzle-party-a96beb56e520",
    "title": "Puzzle Party",
    "organization": "Aurora Public Library",
    "description": "Time for some fun and maybe a bit more. Let’s puzzle and puzzle until our puzzlers are sore! Best for ages 6+. - Optimist Room - In Person - Drop In",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T14:30:00-04:00",
    "startDate": "2026-12-12T14:30:00-04:00",
    "endDate": "2026-12-12T16:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a9db8bf5ecd9e1b553214d5",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-french-classes-for-beginners-b5aa188883f2",
    "title": "French Classes for Beginners",
    "organization": "Aurora Public Library",
    "description": "Join our Introduction to French class at the library! This fun and interactive program is designed for beginners who want to learn basic French words and phrases. Sessions are led by a professional French teacher. This is a series program, and participants are expected to attend all scheduled sessions. By registering, you are committing to participate in the full program to ensure the best learning experience for everyone.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en",
      "fr"
    ],
    "deadline": "2026-12-10T19:00:00-04:00",
    "startDate": "2026-12-10T19:00:00-04:00",
    "endDate": "2026-12-10T20:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a78c76986ec588db26f9fa8",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-philosophy-cafe-in-person-ab89b017f209",
    "title": "Philosophy Cafe - In Person",
    "organization": "Aurora Public Library",
    "description": "Come for the coffee, stay for the conversation. Share ideas, question assumptions, and explore life’s big questions in a relaxed, welcoming atmosphere. No philosophy degree required—just curiosity.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-12T10:00:00-04:00",
    "startDate": "2026-12-12T10:00:00-04:00",
    "endDate": "2026-12-12T12:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6a3dadb5f3bd131b675ff79b",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-oshawa-library-stem-meditation-group-ab05002b51af",
    "title": "Meditation Group",
    "organization": "Oshawa Public Libraries",
    "description": "Meditation Group from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad61dbbfee2d21deb24420c",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-sensory-zone-f99dd0f65c4c",
    "title": "Sensory Zone",
    "organization": "Oshawa Public Libraries",
    "description": "Sensory Zone from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad62bc6fee2d21deb244664",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-creation-station-aa9ce33101aa",
    "title": "Creation Station",
    "organization": "Oshawa Public Libraries",
    "description": "Creation Station from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad62e4d29c3d6003330f03e",
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "firstSeen": "2026-12-10",
    "lastChanged": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
    "lastChecked": "2026-12-10",
    "lastSeen": "2026-12-10",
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
