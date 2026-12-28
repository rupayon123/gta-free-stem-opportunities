# GTA Free STEM local preview

Use Node 22.13 or later in the Node 22 line. The preview uses Node's built-in SQLite module. Node 22 may print an experimental module warning. The existing Next.js export supplies the website, and the local Node process serves that export and the student API together.

From the project root, run the following commands.

```sh
npm ci
npm run build:local
npm run prototype
```

The preview binds to 127.0.0.1 on port 4327 by default. Set `PORT` to change it. Press Control-C to stop. The standalone build uses `node start.cjs` from its runtime directory. Use the launcher so it can verify the archive identity and select the matching site directory. Run `npm run qa:prototype` from the source tree to exercise the API using temporary directories and loopback ports.

## Local plans

The server keeps the browser's plan in `.local-data/students.sqlite` by default. To move it, set `STEM_DATA_DIR` to a private directory outside the website and public asset directories. Use the same directory for the server and catalogue commands. Keep the whole directory out of archives and source control.

The first request to `GET /api/student/plan` creates an HttpOnly, same-site cookie restricted to that path. Each browser profile has a separate plan. Use the same browser profile, host and port after restarting. Clearing cookies removes access to that plan. The server stores the identifier's digest, an expiry, listing IDs, stage and optional dates. Expired plans are purged on the next plan request after 180 days of inactivity. The local database is unencrypted. Treat other processes on this machine as trusted. The volunteer notebook remains in browser storage.

Use same-origin requests for changes. `PUT /api/student/plan/<id>` accepts JSON such as `{"stage":"preparing","reminder":"2027-01-08"}`. Stage can be `saved`, `preparing` or `applied`. A null reminder clears the date. `DELETE /api/student/plan/<id>` removes one item. Both return the full plan. A missing or expired cookie causes HTTP 428. Reopen the plan first. No application, notification or email is sent.

## Catalogue maintenance

`GET /api/student/catalogue` returns approved records and the server timestamp. The browser applies the same eligibility, closure and evidence-age rules to these records as to the bundled catalogue. Older records may supply past organizer contacts. `GET /api/health` gives counts, and `GET /api/student/review` adds the queue ordered by review expiry. A review lasts 30 days. The report separates expiring reviews, dated entries with an event start or application close, and individual date-only milestones in the next 30 days. These counts support review and do not imply that places remain available.

```sh
npm run review:student
./node_modules/.bin/tsx server/catalogue.ts import /path/to/reviewed-snapshot.json
./node_modules/.bin/tsx server/catalogue.ts reset
```

For a standalone bundle use `node catalogue.cjs review`, `node catalogue.cjs import <file>` or `node catalogue.cjs reset`. Rebuild the standalone bundle to change its bundled fallback.

Import a full array in the format of `lib/highSchool/curatedListings.json`, up to one megabyte. Check provider sources manually, preserve stable IDs, and supply the actual review time. The importer validates the complete snapshot before replacing the previous local override. Invalid or duplicate IDs, unknown fields and future reviews are rejected. Held entries stay out of the API catalogue. A valid import affects subsequent local API reads. Reload an open page to see changes. Reset restores the bundled catalogue without deleting plans. The commands leave source files, the exported site and production unchanged.

## Search and source checks

The Next.js export includes the main routes, the main feed and a compact secondary library catalogue. The local build uses the same page component to render each library detail and verifies that its complete source description survived export. The catalogue worker and the fallback search share the selected session, dates, category, age and place rules. A session choice carries through to the source link, calendar and saved record. The map uses online OpenFreeMap assets. The list remains available if tiles fail.

In the running preview, inspect `/api/community` for reviewed organizer programs and `/api/library/review` for withdrawn library IDs. The report compares the bundled catalogue with its provider evidence. A private catalogue import has its own review queue. Neither the public evidence report nor the source archive includes a personal plan.

After building, run `npm run recheck:local` with internet access for the same public checks as the Mac shortcut. The local database records the review and the command writes `.local-review/latest.json` and `.local-review/Source-review.html`. A nonzero status can mean that sessions were removed from a library index. Inspect the report, then reload the site. Checks are limited to one start per 15 minutes. A confirmed withdrawal can suppress an item even during a partial outage. The previous results may remain for unreachable sources during widespread failures. Provider checks do not reset the review clock for an opportunity.

### Refresh the source copy

Work in a separate local copy. Keep original review dates unless a person reviewed the terms again. Each command below is an explicit maintenance action. There is no background collection.

1. Run `npm run discover:social`. Inspect the public links in `.local-review/social.json`. Confirm the organizer, audience, location, actual dates, fees and application instructions. Record each decision in `docs/local-review/social-decisions.json`. Copy the reviewed feed metadata into `docs/local-review/social-feeds.json` when updating the report.
2. Update the approved programs and checks in `server/organizer-programs.ts` and `scripts/community-review.ts`. Run `npm run check:community -- --apply` within 24 hours of social collection. This reads the candidate file and updates the local organizer evidence.
3. Review the source registry, listing terms and any supplemental pages for students. Run `npm run check:sources -- --apply` to update the local link evidence. Inspect missing dates, conflicting eligibility and changed content before accepting a listing.
4. For a fresh library collection run `npm run generate:library`. It reads both RSS feeds and official event indexes. Review `.local-review/library-check.json`, then replace the copy in `docs/local-review/` with that report. Replace the page sample with checks for the same batch or use an empty JSON array. Run `npm run export:public-feed` to write the two local feed files. Its internal publish flag refers to accepting files on disk. These commands do not deploy anything.
5. Rebuild and check the copy. Verify identifiers, repeated dates, capacity notes, closed venues, original descriptions and a sample of actual organizer pages again. A successful URL check alone cannot confirm seats or school credit.

```sh
npm run build:local
npm run typecheck
npm run qa:prototype
npm run qa:worker
npm run qa
```

### Rebuild the Mac folder

Use an unused destination outside the exported site. The command creates the destination, bundles the Node entry points and writes a tested archive plus the offline source report.

```sh
dest="$(mktemp -d)/GTA-Free-STEM"
npm run package:local -- "$dest"
echo "$dest"
```

See the [Mac guide](Mac-guide.md) for the tour and the [dated review](../docs/local-review/README.md) for evidence and rollout limitations. The loopback API, unencrypted local database and support form preview are for local evaluation only.

## Local Android and iOS snapshots

Run `./node_modules/.bin/tsx scripts/native-guide.ts` from the source root to write `.local-review/native/guide.json` and `.local-review/native/opportunities.json`. The supplement includes reviewed student entries and approved community programs with a per-item expiry, plus the provider and any supporting links. The export reads the evidence files on disk. Before regenerating, resolve any subsequent runtime withdrawals in the source files and complete the source checks above. The mobile previews use static copies and cannot see withdrawals from the Mac server while offline.

Use both files together in the iOS target’s Resources folder and the Android preview’s debug raw resources. Keep the standard opportunity feed separate from the supplement. The companion files included in the December 28 previews have 1,748 core sessions and 81 supplemental entries with a matching cross-platform checksum.
