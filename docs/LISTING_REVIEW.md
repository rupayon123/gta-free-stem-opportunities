# How GTA Free STEM retires listings

## The checks

Every six hours the publisher collects the library feeds, compares each address with the library’s event sitemap, applies the eligibility and time checks and excludes confirmed direct withdrawals. It reads individual student and organizer pages separately. Missing pages, changed evidence, closures or expired deadlines can make a listing unavailable. A temporary service failure gets one short grace period when prior evidence is recent. A new response cannot extend a manual eligibility review date.

The [individual library check](https://github.com/rupayon123/gta-free-stem-opportunities/actions/workflows/direct-audit.yml) has its own queue. The initial set contains 9,636 distinct [event IDs](../scripts/initial-audit-ids.json). The two publisher sites request at least 120 seconds between visits per host. The checker respects that spacing, backs off on throttling and records inconclusive responses for retry. It uses an allowlist of two HTTPS hosts and verifies the event identity and page state. A generic directory, cancellation or missing page is insufficient evidence. Once the original checks are covered it rotates through the current collection.

The [evidence ledger](https://github.com/rupayon123/gta-free-stem-opportunities/blob/listing-audit/state.json) has a record for each attempted direct check. A missing key means the page has yet to be checked. A retry is inconclusive. A matched page does not confirm seats or guarantee the organizer will leave the link up. The URL for an ID such as `tpl-rss-<id>` is `https://tpl.bibliocommons.com/events/<id>`. Markham uses `markham` in place of `tpl`.

## When changes become visible

The [refresh workflow](https://github.com/rupayon123/gta-free-stem-opportunities/actions/workflows/refresh-opportunities.yml) reads the last completed direct checkpoint, records withdrawals and runs checks before updating the published data. The [hosting workflow](https://github.com/rupayon123/rupayon123.github.io/actions/workflows/publish.yml) publishes approved changes. Network access, queue delays and hosting caches affect timing. Confirm both the source revision and current data on the [public receipt](https://gta-free-stem.pages.dev/hosting-release.json).

The [status file](https://gta-free-stem.pages.dev/listing-status.json) records withdrawn IDs, approved guide IDs and a validity deadline. The web client and updated apps recheck the status and time locally. Older responses cannot restore known withdrawals. The client’s status lease lasts up to 48 hours, limited by the older library index check. After expiry, reconnect to obtain a valid review before using a listing. Saved progress stays on the device. An older app version without these checks needs an update.

The site has expanded library activities in addition to the smaller [mobile feed](https://gta-free-stem.pages.dev/opportunities.json). The [student and community guide](https://gta-free-stem.pages.dev/guide.json) is shared. Provider websites control availability. Schools decide whether volunteer hours count.
