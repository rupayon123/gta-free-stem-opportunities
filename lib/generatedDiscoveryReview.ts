import type { DiscoveredOpportunity } from "./discovery";

export const generatedDiscoverySummary = {
  "mode": "deterministic",
  "sourcesChecked": 34,
  "candidatesFound": 398,
  "newCandidates": 203,
  "duplicatesSkipped": 194,
  "warnings": [
    "Could not check Ontario Science Centre pop-up events: No recognizable event cards; retained previous review candidates pending source check.",
    "Could not check Royal Ontario Museum public programs: 403 Forbidden.",
    "Could not check Mississauga Library volunteer opportunities: No review candidates remain; retained previous records pending source check.",
    "Could not check Milton Public Library programs: No review candidates remain; retained previous records pending source check.",
    "Could not check Credit Valley Conservation youth opportunities: 403 Forbidden.",
    "Could not check TRCA youth volunteer opportunities: 503 Service Unavailable.",
    "Could not check Volunteer MBC youth opportunities: 403 Forbidden.",
    "Could not check University of Toronto Engineering Outreach: No review candidates remain; retained previous records pending source check."
  ],
  "sourceHealth": {
    "schemaVersion": 1,
    "generatedAt": "2026-12-31T19:59:23.063Z",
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
        "accepted": 17,
        "retained": 21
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
        "candidates": 31,
        "accepted": 31,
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
        "candidates": 14,
        "accepted": 13,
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
        "candidates": 21,
        "accepted": 19,
        "retained": 0
      },
      {
        "sourceId": "clarington-library-programs",
        "status": "ok",
        "candidates": 33,
        "accepted": 33,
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
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 11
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
        "status": "failed",
        "candidates": 0,
        "accepted": 0,
        "retained": 1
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
        "status": "ok",
        "candidates": 26,
        "accepted": 26,
        "retained": 0
      },
      {
        "sourceId": "eventbrite-free-online-science-tech",
        "status": "ok",
        "candidates": 24,
        "accepted": 0,
        "retained": 0
      }
    ]
  }
} as const;

export const generatedDiscoveryReviewCandidates = [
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-autism-ontario-index-toronto-adaptive-karate-age-6-60370592c175",
    "title": "Toronto – Adaptive Karate (age 6+)",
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
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13399",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-autism-ontario-index-central-west-mississauga-learn-4a1d1079c799",
    "title": "Central West - Mississauga - Learn…",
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
    "deadline": "2027-01-31",
    "startDate": "2027-01-31",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13445",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-autism-ontario-index-central-east-markham-artshine-0d2f539ea508",
    "title": "Central East - Markham - Artshine…",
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
    "deadline": "2027-02-03",
    "startDate": "2027-02-03",
    "sourceUrl": "https://www.autismontario.com/civicrm/event/info?id=13457",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-finding-recovery-through-exercise-skills-a-7ba00fb2fcf3",
    "title": "Finding Recovery Through Exercise Skills and Hope (FRESH)",
    "organization": "Toronto Public Library",
    "description": "This program helps people stay active, make friends, learn new skills, and have fun. It involves peer-led group activities which can include crafts, games, walking, yoga, and more. Meet new folks, build social connections, and tell us about programs and services you would like to see in the neighbourhood! On Fridays, join us for crafts (11am - 1pm), exercise (11:30am - 12:30pm), and Ozzy the therapy dog (alternate Fridays). Snacks and refreshments are provided for all participants. Ingredient lists will be available at the program. This program is in collaboration with Gerstein Crisis Centre's F.R.E.S.H. initiative .",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-01T11:00:00-04:00",
    "startDate": "2027-01-01T11:00:00-04:00",
    "endDate": "2027-01-01T13:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6aff970f04009d003389cd34",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-arctic-scavenger-hunt-cae1bbc8ab94",
    "title": "Arctic Scavenger Hunt",
    "organization": "Toronto Public Library",
    "description": "Brrr....! There's a chill in the air! Can you spot the arctic fox? Or the snowy owl? This scavenger hunt will have you searching through the snow drifts at Fort York Branch! Find all (10) items on the scavenger hunt list and receive a small 3D printed token, while supplies last! Bring your mitts, hats and scarves!",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02",
    "startDate": "2027-01-02",
    "endDate": "2027-01-02",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b05b05e682b471c94d12a09",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-works-on-cardboard-by-v-ccd82fb9dc90",
    "title": "Branch Art Exhibit: Works on Cardboard by Victoria Moote",
    "organization": "Toronto Public Library",
    "description": "Through the month of January, works on Cardboard by Victoria Moote are on display at Albion Branch. Victoria Moote is a Toronto-based artist working primarily in oil pastel and oil painting. Her work draws from found imagery and everyday scenes, transforming the ordinary through texture, light, and color. She explores materials like charcoal, oil pastel, and cardboard to create layered, expressive compositions. Her process is intuitive and experimental, often revealing unexpected moments. Through her art, she invites viewers to experience unexpected beauty. \"Drawing is a way for me to explore the balance between color, texture, and light. I work slowly, layering and scraping until the image feels whole. I’m drawn to the rawness of materials like charcoal, oil pastels, and cardboard, which ",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-01",
    "startDate": "2027-01-01",
    "endDate": "2027-01-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b0b2497c3c08a0033681cce",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-branch-art-exhibit-works-by-mchicky-5e5eba5693d9",
    "title": "Branch Art Exhibit: Works by MChicky",
    "organization": "Toronto Public Library",
    "description": "Throughout the month of January the works of MChicky are on display at the Forest Hill Library. Melanie Kushner is a mixed-media artist who creates under the signature MChicky, an artistic extension of herself and a reflection of her imaginative, unconventional approach to creativity. Her work is an exploration of colour, texture, dimension, and perception. Drawn to experimentation, Melanie brings together an eclectic range of materials, including resin, mica and diamond powders, gemstones, acrylic paints, broken mirrors, and stained glass. Through these elements, she creates expressive, multidimensional pieces that challenge traditional boundaries between painting, sculpture, and mixed media. Her artistic style is bold, playful, surreal, and unapologetically unconventional. Fascinated by ",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-31",
    "startDate": "2026-12-31",
    "endDate": "2027-01-31",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6a1893e290cc4e3a7909bac5",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-40th-anniversary-of-franklin-in-the-dark-6c5130c95245",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/695eed5276261f2800631eb7",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-finding-recovery-through-exercise-skills-a-f46ec39c6a62",
    "title": "Finding Recovery Through Exercise Skills and Hope (FRESH): Music Appreciation",
    "organization": "Toronto Public Library",
    "description": "Due to the closure of Sanderson Library for Branch Repairs Finding Recovery Through Exercise Skills and Hope (FRESH): Music Appreciation is on pause until reopening. Check branch page for more information Finding Recovery Through Exercise Skills and Hope (FRESH): Music Appreciation will be moving to Fort York Library located at :190 Fort York Boulevard, Toronto, ON M5V 0E7 Please see here for a full schedule This program helps people stay active, make friends, learn new skills, and have fun. Meet new folks, build connections, and tell us about programs and services you would like to see in the neighbourhood! Join us and share your favourite song of the moment, or a song that means something to you. Discover new music, and meet other folks that share your love of music. Drop-in, all are wel",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-31T14:00:00-04:00",
    "startDate": "2026-12-31T14:00:00-04:00",
    "endDate": "2026-12-31T15:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ab68ff786d845003118ab72",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-lost-mitten-scavenger-hunt-9665cb74b0dd",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6aea225e30b4d5b2f42ba80d",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-housing-help-da6a653dd5a6",
    "title": "Housing Help",
    "organization": "Toronto Public Library",
    "description": "Drop in and work one-on-one with staff from The Housing Help Centre (THHC) to determine your housing needs, connect you to other government services, and to match you with landlords across the city. THHC works with both individuals and families in the City of Toronto to find and maintain affordable, safe housing. The Housing Help Centre can be contacted at 416-285-8070 or at shhc.ca",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2026-12-31T13:00:00-04:00",
    "startDate": "2026-12-31T13:00:00-04:00",
    "endDate": "2026-12-31T16:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b2b0f004fc05a4fbf48b983",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-month-long-scavenger-hunt-christmas-1b11bbad58c2",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b3511497f817b9f7700e2a9",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-winter-penguin-seek-find-1b1315be2a45",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b2989903c44772f5f57d6d2",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-robotics-ozbot-evo-c00a3bb134a2",
    "title": "Robotics: Ozbot Evo",
    "organization": "Toronto Public Library",
    "description": "Meet Ozobot, a mini robot that makes learning fun! Use markers and colourful codes on paper to program Ozobot. Through hands-on play, explore coding, patterns, and problem-solving. Information Collection Notice: The personal information on this form is collected by the Toronto Public Library under the Public Libraries Act, sections 20(a), 20(c), and 20(d). The information will only be used for event and program registration, delivery and evaluation. Questions about how the library handles your information can be directed to Answerline staff at answerline@tpl.ca , 416-397-5981, 789 Yonge Street, Toronto ON M4W 2G8.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Coding & Robotics",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02T10:00:00-04:00",
    "startDate": "2027-01-02T10:00:00-04:00",
    "endDate": "2027-01-02T11:00:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6af205ff901b02002cc897b8",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
    "status": "needs_review",
    "tags": [
      "coding & robotics",
      "coding",
      "robotics"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-winter-wonderland-scavenger-hunt-869f46bfc718",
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
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6ad29f61a85a2c00338008fb",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-game-on-board-game-playtime-5e38c70b6566",
    "title": "Game on! Board Game Playtime",
    "organization": "Toronto Public Library",
    "description": "Join us for a fun-filled day of board games and puzzles! Play your favourites or try something new! Brings your friends and family or meet new people at the library. Games available for use in the Children's Area. Available games include: Ball Fall Jumbo (Ages 3+), STEM Pretend Flower Garden Toy Set (Ages 3-6), Operation (Ages 6+), STEM Road Builder Game (Ages 4-8), Dinosaur Tetra Tower Balance Stacking Blocks Game (Ages 6+) Available puzzles include: Giant World Map Puzzle (Ages 4+), Canada Map Jigsaw Puzzle (Ages 4-12), ABC Puzzle (Ages 3+)",
    "city": "Toronto",
    "region": "Toronto",
    "ageMin": 3,
    "ageMax": 6,
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02",
    "startDate": "2027-01-02",
    "endDate": "2027-01-02",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b183ace46eae020a0a2ecbc",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
    "status": "needs_review",
    "tags": [
      "science & engineering",
      "stem"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Toronto Public Library events",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-tpl-events-stem-craft-erday-c230e7247639",
    "title": "Craft-erday",
    "organization": "Toronto Public Library",
    "description": "Join us for a day of fun and crafts. Partake in a new and engaging craft every Saturday from 9:30am - 4:30pm. Drop-in and self-serve. For pre-school and school-aged children and their caregivers.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02T09:30:00-04:00",
    "startDate": "2027-01-02T09:30:00-04:00",
    "endDate": "2027-01-02T16:30:00-04:00",
    "sourceUrl": "https://tpl.bibliocommons.com/v2/events/6b14414f92adca12d1831c6d",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-markham-events-stem-flex-and-stretch-yoga-fbc9970c5112",
    "title": "Flex and Stretch Yoga",
    "organization": "Markham Public Library",
    "description": "Discover greater flexibility and ease in this gentle stretching and yoga class , where you’ll use mindful movement and breathing to release tension and reconnect with your body. Led by a recent graduate of the Markham Yoga Teacher Training program , this welcoming community class gives you an opportunity to move, breathe, and explore simple stretching practices in a supportive environment. You will: Practise gentle stretches and mindful movement to explore flexibility, mobility, and ease. Explore mindful breathing and body awareness as you move through guided stretches. Format: Instructor-led gentle stretching and yoga class featuring mindful movement, breathing, and guided stretches. Registrants will receive a confirmation email upon registration, 24 hours prior to the program, registrant",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-04T19:00:00-04:00",
    "startDate": "2027-01-04T19:00:00-04:00",
    "endDate": "2027-01-04T19:30:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6adf582f377296003a4ea9f2",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-mandarin-storytime-335fb7a0ef83",
    "title": "Mandarin Storytime (中文故事會)",
    "organization": "Markham Public Library",
    "description": "Join us for a delightful and interactive Mandarin storytime! Each month, we carefully select picture books in Mandarin inspired by the seasons and cultural festivities. We’ll sing children’s songs, dance, and play games related to the theme, providing an enriching experience that helps children engage with the language and culture. This program is designed for children aged 0 to 8, but all ages are welcome. It takes place in the Children’s Area of the Thornhill Community Centre Library and is conducted entirely in Mandarin. 大手牽小手，來聽故事囉！每個月我們會依節氣與生活主題，精選多本中文繪本，搭配朗朗 上口的兒歌、趣味小遊戲和身體律動，讓孩子在歡笑中愛上閱讀！透過繪本，帶孩子走進中 華文化的世界，感受語言的魅力，認識節慶與傳統，開啟無限的想像力！ 這個活動適合0-8歲孩童，也歡迎所有喜歡故事與繪本的大朋友、小朋友一起參加！ 地點在圖書館兒童區，全程以中文進行。",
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
    "deadline": "2027-01-03T15:30:00-04:00",
    "startDate": "2027-01-03T15:30:00-04:00",
    "endDate": "2027-01-03T16:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6adf5558de685359098b9ac0",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-storytime-a29db920a49c",
    "title": "Storytime",
    "organization": "Markham Public Library",
    "description": "Bring your little one to a fun storytime with books and songs that help children learn and grow. You and your child will explore reading, singing, talking, writing, and playing, which help build language and reading skills for school. This is a drop-in program for young children and their caregivers.",
    "city": "Markham",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02T10:30:00-04:00",
    "startDate": "2027-01-02T10:30:00-04:00",
    "endDate": "2027-01-02T11:00:00-04:00",
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6af1e603035faf0033e26699",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-markham-events-stem-mpl-homepage-5a27a1c47a77",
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
    "sourceUrl": "https://markham.bibliocommons.com/v2/events/6af1e88b035faf0033e26803",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-vaughan-library-programs-winter-break-fun-at-the-library-7a79f429636f",
    "title": "Winter Break Fun at the Library!",
    "organization": "Vaughan Public Libraries",
    "description": "Winter Break Fun at the Library! listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3904",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-vaughan-library-programs-make-take-cricut-creations-4d213201ea1f",
    "title": "Make & Take: Cricut Creations",
    "organization": "Vaughan Public Libraries",
    "description": "Make & Take: Cricut Creations listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3818",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-vaughan-library-programs-sensory-social-a234261cbb87",
    "title": "Sensory Social",
    "organization": "Vaughan Public Libraries",
    "description": "Sensory Social listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2425",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-vaughan-library-programs-the-human-touch-book-club-6594133c0097",
    "title": "The Human Touch Book Club",
    "organization": "Vaughan Public Libraries",
    "description": "The Human Touch Book Club listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/3253",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-vaughan-library-programs-steam-club-2f89f6e0e686",
    "title": "STEAM Club",
    "organization": "Vaughan Public Libraries",
    "description": "STEAM Club listed by Vaughan Public Libraries programs.",
    "city": "Vaughan",
    "region": "York",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.vaughanpl.info/programs/view/2278",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "sourceName": "Vaughan Public Libraries programs",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-aurora-library-stem-canadian-philharmonic-multicultural-associ-be4f1217d9dc",
    "title": "Canadian Philharmonic Multicultural Association (Feng Hua)",
    "organization": "Aurora Public Library",
    "description": "Feng Hua Choir | 風華 Feng Hua singing & dancing troupe welcomes all Mandarin-speaking seniors to join in for a day of socializing and entertainment. Drop-in; no registration required. 免费, 无需注册 Location: Magna Room 地点： 奥罗拉图书馆 Magna Room，在图书馆入口左手边 Winter 2027 Dates | 2027年冬季日期: 周日 1:30-5:00 1月3日、1月17日、1月31日 2月14日 3月14日、3月21日",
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
    "deadline": "2027-01-03T13:30:00-04:00",
    "startDate": "2027-01-03T13:30:00-04:00",
    "endDate": "2027-01-03T17:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/69a451c5491b809c6f1d4a1b",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-creative-studio-for-seniors-29acc92401c4",
    "title": "Creative Studio for Seniors",
    "organization": "Aurora Public Library",
    "description": "Are you a senior and want to learn more about the cool technology APL has in the Creative Studio? Drop-in for demos on how to use the tech and maybe even make something to bring home. No registration required, however, limited supplies are available. Tuesdays | Jan 5, Feb 2, March 2",
    "city": "Aurora",
    "region": "York",
    "category": "STEM",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-05T14:30:00-04:00",
    "startDate": "2027-01-05T14:30:00-04:00",
    "endDate": "2027-01-05T16:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b1841dd14ad16002cb9518a",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
    "status": "needs_review",
    "tags": [
      "stem",
      "creative studio",
      "technology"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-3d-printing-lithopanes-c7a7087f9263",
    "title": "3D printing: Lithopanes",
    "organization": "Aurora Public Library",
    "description": "In this creative library program, patrons will discover the art of photo lithophanes—3D prints that transform photographs into detailed images that come to life when illuminated by light. Bring a cherished memory, a favourite family photo, a beloved pet, or a meaningful moment, and we’ll use our library’s 3D printer to turn it into a one-of-a-kind creation. Turn your favourite photographs into unique 3D-printed keepsakes! Participants can create a personalized ornament, a memorial keepsake, or a display piece to celebrate the people, places, and memories that matter most. Whether you’re making a heartfelt gift or preserving a special moment for yourself, this hands-on program offers a creative way to combine technology, photography, and personal storytelling.",
    "city": "Aurora",
    "region": "York",
    "category": "Makerspace & Fabrication",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02T14:00:00-04:00",
    "startDate": "2027-01-02T14:00:00-04:00",
    "endDate": "2027-01-02T15:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b1836036aa6bd003a3380a9",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
    "status": "needs_review",
    "tags": [
      "makerspace & fabrication",
      "technology"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-apl-scrabble-club-84d200033d81",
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
    "deadline": "2027-01-06T13:30:00-04:00",
    "startDate": "2027-01-06T13:30:00-04:00",
    "endDate": "2027-01-06T16:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b26d698bcb4835af67b6724",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-mandarin-community-mom-baby-club-f92b374fa38c",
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
    "deadline": "2027-01-02T09:30:00-04:00",
    "startDate": "2027-01-02T09:30:00-04:00",
    "endDate": "2027-01-02T11:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b3558d8c3c08a00336fcc6a",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-entrepreneurship-startup-help-apex-program-2add66b639aa",
    "title": "Entrepreneurship | Startup Help APEX Program",
    "organization": "Aurora Public Library",
    "description": "Entrepreneurial Incubation & Growth Accelerator Seminar and Workshop Series The Startup Help Apex P rogram is a dynamic, hands-on initiative designed to empower aspiring entrepreneurs with the knowledge, skills, and resources needed to build and scale successful businesses. This comprehensive seminar and workshop series combines expert-led sessions, interactive workshops, and personalized mentorship to provide a structured pathway for business success. A certificate of completion will be issued to participants who fulfill attendance of at least 80% of the program sessions . In partnership with Startup Help. Register at bit.ly/3OaP18C Topics: January 6: Financing Options and Capital Raises A deep dive into funding sources, including bootstrapping, venture capital, crowdfunding, loans, and g",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-06T19:00:00-04:00",
    "startDate": "2027-01-06T19:00:00-04:00",
    "endDate": "2027-01-06T20:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6ad27f8e29c3d60033306c15",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-learning-together-laptop-donation-drive-6fce8a28d7a0",
    "title": "Learning Together: Laptop Donation Drive",
    "organization": "Aurora Public Library",
    "description": "Have an old laptop or Chromebook you no longer use? Stop by our booth at the Aurora Public Library on January 4 and 5 to give it a second life. Tech for Learners of York Region is a local student-led, volunteer-run non-profit initiative supporting digital equity in Aurora and Newmarket. We collect clean, working laptops and Chromebooks from residents to donate to local non-profit education centres, in partnership with the Learning Disabilities Association of York-Simcoe, NewMakeIt, and the Newmarket African Canadian Caribbean Association. Drop off your unwanted devices to help keep electronics out of landfills and put technology into the hands of local learners. Please delete all your accounts and personal information before donating a laptop.",
    "city": "Aurora",
    "region": "York",
    "category": "Volunteer Hours",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-05T15:00:00-04:00",
    "startDate": "2027-01-05T15:00:00-04:00",
    "endDate": "2027-01-05T18:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b342aae357d162f6abf8682",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
    "status": "needs_review",
    "tags": [
      "volunteer hours",
      "technology"
    ],
    "confidence": "medium",
    "reviewReasons": [
      "Cost is unknown; check the official listing.",
      "Numeric eligibility is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-lego-build-day-0722c5662c49",
    "title": "LEGO Build Day",
    "organization": "Aurora Public Library",
    "description": "Build something amazing, get creative, and challenge yourself to make something fun! Drop in program, no registration required.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-02T14:30:00-04:00",
    "startDate": "2027-01-02T14:30:00-04:00",
    "endDate": "2027-01-02T16:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b070a09b2246f00333627d2",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-improving-your-listening-and-speaking-3a66646c5a69",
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
    "deadline": "2027-01-05T13:30:00-04:00",
    "startDate": "2027-01-05T13:30:00-04:00",
    "endDate": "2027-01-05T15:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6ad281ade06996003a83fe6f",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-cricut-for-kids-13853e491a0f",
    "title": "Cricut for Kids",
    "organization": "Aurora Public Library",
    "description": "Get creative with the Cricut! In this program, kids will learn to design and create fun projects using the Cricut cutting machine. Ages 5+ This is just a reminder that if you are unable to attend any of our programs at APL , to please unregister , or else you will be marked as a \"no-show\", and your ability to register for programs in the future may be impacted, due to high waitlists. Unregistering when you are unable to make it to a program, allows there to be space for others who are on the waitlist to attend. We appreciate your consideration. APL Creative Studio",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-06T19:00:00-04:00",
    "startDate": "2027-01-06T19:00:00-04:00",
    "endDate": "2027-01-06T20:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b1d877ac3c08a00336b8b0d",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-tales-for-twos-and-threes-bf18707680d2",
    "title": "Tales for Twos and Threes",
    "organization": "Aurora Public Library",
    "description": "Join us for books, songs, and playtime! This is a perfect place for kids to start to practice group behaviour. Best for ages 2-4, but all are welcome.",
    "city": "Aurora",
    "region": "York",
    "ageMin": 2,
    "ageMax": 4,
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "explicit-ages",
    "language": [
      "en"
    ],
    "deadline": "2027-01-04T10:30:00-04:00",
    "startDate": "2027-01-04T10:30:00-04:00",
    "endDate": "2027-01-04T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b1afd876c2ff6003a14199b",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
    "status": "needs_review",
    "tags": [
      "family learning"
    ],
    "confidence": "high",
    "reviewReasons": [
      "Cost is unknown; check the official listing."
    ],
    "sourceName": "Aurora Public Library STEM events",
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-baby-and-toddler-storytime-c6fdf5f79b23",
    "title": "Baby and Toddler Storytime",
    "organization": "Aurora Public Library",
    "description": "Get ready to bounce, giggle, and read!",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-05T10:30:00-04:00",
    "startDate": "2027-01-05T10:30:00-04:00",
    "endDate": "2027-01-05T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b342aae357d162f6abf8683",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-walking-wednesdays-b08ff559f7aa",
    "title": "Walking Wednesdays",
    "organization": "Aurora Public Library",
    "description": "Get active and engaged with APL! Join us for Walking Wednesdays, happening the first and third Wednesdays of each month! Wear good walking shoes and bring a water bottle. In the case of inclement weather, we will walk around APL, Aurora Town Square (ATS) and the Aurora Cultural Centre. Please register and be prepared to complete the PAR-Q and waiver before attending the event. We will meet outside the Lebovic Room for light stretching.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-06T14:00:00-04:00",
    "startDate": "2027-01-06T14:00:00-04:00",
    "endDate": "2027-01-06T15:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b33e345357d162f6abf667f",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-saturday-family-storytime-c2271b7cee5a",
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
    "deadline": "2027-01-02T10:30:00-04:00",
    "startDate": "2027-01-02T10:30:00-04:00",
    "endDate": "2027-01-02T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6ad281edfee2d21deb23c05e",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-stitch-happens-crochet-knit-group-f3efae3bc11b",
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
    "deadline": "2027-01-06T19:00:00-04:00",
    "startDate": "2027-01-06T19:00:00-04:00",
    "endDate": "2027-01-06T20:30:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b10c11f821b6e002c0dd297",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-vision-boards-28263fd6bdfe",
    "title": "Vision Boards",
    "organization": "Aurora Public Library",
    "description": "Start your year off right and make a vision board! Help to envision your goals and dreams for the future, and drop in to meet some like-minded people. All supplies included.",
    "city": "Aurora",
    "region": "York",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "deadline": "2027-01-04T19:00:00-04:00",
    "startDate": "2027-01-04T19:00:00-04:00",
    "endDate": "2027-01-04T20:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b317ca8c3c08a00336ef8e4",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-apl-s-stuffed-animal-hospital-18ad686224c3",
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
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6acbb9479d27a00045503132",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-aurora-library-stem-baby-storytime-29cb3e60627f",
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
    "deadline": "2027-01-06T10:30:00-04:00",
    "startDate": "2027-01-06T10:30:00-04:00",
    "endDate": "2027-01-06T11:00:00-04:00",
    "sourceUrl": "https://aurora.bibliocommons.com/v2/events/6b22d695c3c08a00336c7b55",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-oshawa-library-stem-oshawa-celebrates-83d694982f47",
    "title": "Oshawa Celebrates",
    "organization": "Oshawa Public Libraries",
    "description": "Oshawa Celebrates from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/v2/events/6ad6385f29c3d6003330f3cd",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-french-steam-story-time-french-steam-story-f8c216f4829d",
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
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad636a8de300e00451b6652",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-crafty-teens-crafty-teens-part-of-a-series-dfb25b0976f0",
    "title": "Crafty Teens Crafty Teens, part of a series",
    "organization": "Oshawa Public Libraries",
    "description": "Crafty Teens Crafty Teens, part of a series from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad6272c29c3d6003330ed50",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-steam-saturday-bc45dba8aa2f",
    "title": "STEAM Saturday",
    "organization": "Oshawa Public Libraries",
    "description": "STEAM Saturday from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad62da5fee2d21deb244769",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-creation-station-8ad303fe2f4b",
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
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad62e4d29c3d6003330f03f",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-neighbourhood-play-date-3ae2b702f331",
    "title": "Neighbourhood Play Date",
    "organization": "Oshawa Public Libraries",
    "description": "Neighbourhood Play Date from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad62d14e06996003a847f2b",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-oshawa-library-stem-family-music-and-movement-with-earlyon-3f41a6d2e979",
    "title": "Family Music and Movement with EarlyON",
    "organization": "Oshawa Public Libraries",
    "description": "Family Music and Movement with EarlyON from Oshawa Public Libraries STEM events.",
    "city": "Oshawa",
    "region": "Durham",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://oshlib.bibliocommons.com/events/6ad62b03de300e00451b616d",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-clarington-library-programs-march-break-48f7c67303f6",
    "title": "March Break",
    "organization": "Clarington Library, Museums & Archives",
    "description": "March Break listed by Clarington Library programs.",
    "city": "Clarington",
    "region": "Durham",
    "category": "Family Learning",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.cplma.ca/programs-services/march-break",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "id": "discovered-oakville-library-programs-battle-of-the-books-76e0d3839c17",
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
    "sourceUrl": "https://opl.ca/Programs-and-Events/Battle-of-the-Books-(1)",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "changeKind": "source_unavailable"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "source_unavailable"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-sri-seminar-series-henry-farrell-hybrid-ev-6771efe4c0aa",
    "title": "SRI Seminar Series: Henry Farrell [HYBRID EVENT]",
    "organization": "Eventbrite public event search",
    "description": "SRI Seminar Series: Henry Farrell [HYBRID EVENT] listed by Eventbrite free science and technology events.",
    "city": "Toronto",
    "region": "Toronto",
    "category": "Science & Engineering",
    "cost": "Unknown",
    "costEvidence": "unknown",
    "eligibilityEvidence": "unknown",
    "language": [
      "en"
    ],
    "sourceUrl": "https://www.eventbrite.ca/e/sri-seminar-series-henry-farrell-hybrid-event-tickets-2004389899145?aff=ebdssbdestsearch",
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
  },
  {
    "id": "discovered-eventbrite-free-science-tech-8-christmas-events-e970ff932f5a",
    "title": "8 . Christmas events",
    "organization": "Eventbrite public event search",
    "description": "8 . Christmas events listed by Eventbrite free science and technology events.",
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "firstSeen": "2026-12-31",
    "lastChanged": "2026-12-31",
    "changeKind": "new"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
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
    "lastChecked": "2026-12-31",
    "lastSeen": "2026-12-31",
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
    "changeKind": "unchanged"
  }
] satisfies DiscoveredOpportunity[];
