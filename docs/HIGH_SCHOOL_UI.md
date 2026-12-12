# High school and volunteering on the website

The [student page](https://gta-free-stem.pages.dev/high-school/) opens with four sections. [Volunteer hours](https://gta-free-stem.pages.dev/volunteer-hours/) goes straight to the volunteer section. Students can also [browse teen events](https://gta-free-stem.pages.dev/high-school/activities/) on the map. Attending an event does not automatically earn school hours.

## How listings work

The December 12, 2026 review covers 47 individual roles, two volunteer programs, one directory and one school guide. There are five learning options, six leadership and career options and five scholarship and funding resources. These are counts at review time. Organizers can change dates and availability.

- Choose an interest or search for a skill or activity such as “coding”, “wildlife” or “tutoring”. Interest counts include volunteer programs where tagged. A role can cover multiple interests and appears once in its section. Age and grade are independent. If the organizer gives no limit, the results keep the listing so students can check.
- “Taking applications” excludes uncertain or upcoming intakes. “Mentions volunteer hours” applies to entries with a statement about hours from the organizer. “Confirmed free only” requires reviewed evidence of no required fee and open or upcoming status. An invitation to apply does not guarantee a shift, school credit or zero expenses.
- The [Toronto Cares FAQ](https://toronto-cares.ca/faqs) documents expenses and signatures for the [Friday market](https://toronto-cares.ca/volunteer-opportunities). The [Ontario guide](https://www.ontario.ca/page/get-your-high-school-volunteer-hours) explains school requirements. Check eligibility and get the required forms before you start.
- Each row in [the student catalogue](../lib/highSchool/curatedListings.json) includes an organizer link and review date. The existing publisher warns maintainers after 21 days. At 30 days the availability review expires. Previously approved organizer contacts can remain in their own section without opportunity claims. Closed, conflicting, held and future-dated records are withheld.
- When rechecking a source, review the age and grade range, prerequisites, region, format, cost, commitment, deadlines and school-hours wording before changing the review date. An HTTP success alone cannot renew a record.
- English is currently used for the student content. The regular catalogue and saved teen activity filters are separate.

## Updating the volunteer catalogue

[Organizer review notes](research/high-school/volunteer-review.md) document sources and exclusions. Eight public organizer pages are compared to a reviewed baseline during the existing scheduled refresh in the 12–18 UTC window. The job summary flags changes to headings, eligibility, costs and applications. A change or failed fetch requires investigation. It cannot add an opening, close one or renew a review. The general ageing warning applies to the entire guide.

Run `python3 -B scripts/test-volunteer-source-review.py` for offline checks or `python3 -B scripts/volunteer-source-review.py --summary` to read those eight sources. After checking the actual changes and editing the affected records, use `--fingerprints` to obtain new comparison values. Update only the sources reviewed.

Each static build exports the public data to [student-opportunities.json](https://gta-free-stem.pages.dev/student-opportunities.json). This is a separate feed from the event map. Store public organizer details only. To withdraw a role, mark availability closed with a new evidence date and preserve the ID, provider, type, pathway and URL. Keep that row in the export so older clients can recognize the withdrawal. A new ID or changed source link may require a new native release.

## Personal hours notebook

Only actual completed integer minutes are recorded. No scheduled programme commitment is auto-credited. The notebook is local to this browser; it is not school approval, a signed form, a student account or cross-device sync. It collects no student identity or supervisor contact fields. Privacy copy explains IndexedDB and downloaded CSVs.

The browser adapter compares and replaces the raw archive inside one IndexedDB readwrite transaction, requests strict durability and resolves success only on transaction completion. Abort, blocked storage, unsupported strict durability and quota failures must not become Save success. Browser clearing/eviction can still remove local data.

Per-entry revisions and archive CAS prevent stale edits/deletes. Conflicting drafts remain visible, cannot overwrite the latest entry and can be displayed for copying. Cancel, reload and reopening the latest entry are explicit. Reload never silently rebases a draft. CSV comes from the model’s safe exporter and is labelled self-recorded, not school approval.

## Verification

`npm run qa:high-school` runs the model/notebook/curated and legacy-link cases. `npm run qa:high-school:browser -- <outside-export-directory>` bundles a purpose-built, button-operated test harness outside `out/`. It is restricted to dedicated localhost port8793 and must never be published. It uses real IndexedDB transactions, a separate same-origin realm for concurrent CAS, deliberate native transaction aborts, and explicit disposable-data controls for corrupt/version-mismatch UI checks. Browser automation operates its UI; it does not inject state through read-only evaluation.

Use `qa/student-opportunities.cjs`, `qa/high-school-pathways.cjs` and `qa/high-school-directory-eligibility.cjs` against an isolated website export. Set `GTA_QA_BASE_URL`, `GTA_QA_BROWSER` and `GTA_PLAYWRIGHT_MODULE` for a local export, browser executable and Playwright module. Keep personal notebook data out of captures.
