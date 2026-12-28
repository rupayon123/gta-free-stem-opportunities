#!/usr/bin/env python3
"""Offline regression tests for public library event link checks."""

import importlib.util
from pathlib import Path
import sys
import unittest


spec = importlib.util.spec_from_file_location(
    "direct_audit", Path(__file__).with_name("direct-audit.py")
)
audit = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = audit
spec.loader.exec_module(audit)

KEY = "0123456789abcdef01234567"
ID = "tpl-rss-" + KEY
URL = "https://tpl.bibliocommons.com/events/" + KEY
CANONICAL = f'<link href="{URL}" rel="canonical">'
OPEN_GRAPH = f'<meta property="og:url" content="{URL}">'


def page(title="Build a weather station", metadata=CANONICAL, body=""):
    return (
        f"<html><head><title>{title}</title>{metadata}</head>"
        f'<body><h1>Events</h1><div class="event-main">{body}</div></body></html>'
    )


class EventURLTests(unittest.TestCase):
    def test_only_supported_publishers(self):
        for host in ("tpl", "markham"):
            self.assertEqual(
                audit.event_url(f"{host}-rss-{KEY}"),
                f"https://{host}.bibliocommons.com/events/{KEY}",
            )

    def test_bad_inputs_do_not_become_destinations(self):
        for value in (
            "", KEY, URL, ID[:-1], ID + "0", ID + "/other", ID + "?next=1",
            ID + "#details", ID + "\n", "other-rss-" + KEY,
            "tpl-rss-" + "g" * 24, "markham-rss-../" + KEY,
        ):
            with self.subTest(value=value), self.assertRaises(ValueError):
                audit.event_url(value)


class ClassifierTests(unittest.TestCase):
    def check(self, expected, body, status=200, location="", event_id=ID):
        state, reason = audit.classify(event_id, status, body, location)
        self.assertEqual(state, expected, reason)
        self.assertTrue(reason)

    def test_exact_identity_from_canonical_or_open_graph(self):
        for metadata in (CANONICAL, OPEN_GRAPH, CANONICAL + OPEN_GRAPH):
            with self.subTest(metadata=metadata):
                self.check("matched", page(metadata=metadata))
        self.check(
            "matched", page(metadata=OPEN_GRAPH.replace("tpl.", "markham.")),
            event_id="markham-rss-" + KEY,
        )

    def test_template_comments_and_scripts_do_not_cancel_an_event(self):
        body = (
            "<!-- Cancelled notification --><!-- Full notification -->"
            '<script>const messages = ["404", "Event not found"]</script>'
            "<p>Make a model bridge and measure the load it can carry.</p>"
        )
        self.check("matched", page(body=body))

    def test_missing_wrong_or_conflicting_identity_is_inconclusive(self):
        other = OPEN_GRAPH.replace(KEY, "f" * 24)
        for metadata in (
            "", other, CANONICAL + other, CANONICAL.replace("tpl.", "markham."),
            CANONICAL.replace(".com/", ".com.example.invalid/"),
            CANONICAL.replace(KEY, KEY + "0"),
        ):
            with self.subTest(metadata=metadata):
                self.check("retry", page(metadata=metadata, body=f'<a href="{URL}">Link</a>'))
        self.check("retry", page(title=""))

    def test_missing_http_status_wins_over_stale_page_data(self):
        for status in (404, 410):
            with self.subTest(status=status):
                self.check("dead", page(), status)

    def test_soft_404s_even_with_valid_metadata(self):
        for heading in ("Page not found", "404 - Not Found", "Event not found"):
            with self.subTest(heading=heading):
                self.check("dead", page(title=heading))
        self.check("dead", page().replace("<h1>Events</h1>", "<h1>Event not found</h1>"))
        # Keep the standard Events breadcrumb before the page-specific error.
        self.check("dead", page(body="<h1>Event not found</h1>"))

    def test_explicit_event_banners(self):
        for status in ("past", "cancelled", "canceled", "full"):
            with self.subTest(status=status):
                banner = f'<div class="notification event-notification-{status}"><strong>Notice</strong></div>'
                self.check("dead", page(body=banner))

    def test_challenges_are_not_evidence_of_a_removed_listing(self):
        for heading in ("Just a moment...", "Verify you are human", "Access denied"):
            with self.subTest(heading=heading):
                self.check("retry", page(title=heading))

    def test_transient_status_and_redirect_never_validate_a_listing(self):
        for status in (403, 429, 500, 503):
            with self.subTest(status=status):
                self.check("retry", page(), status)
        for status in (301, 302, 307, 308):
            with self.subTest(status=status):
                self.check("retry", page(), status, "https://example.invalid/login")


if __name__ == "__main__":
    unittest.main()
