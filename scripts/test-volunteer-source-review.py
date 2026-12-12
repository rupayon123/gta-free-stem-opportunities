"""Offline regression fixtures for volunteer-source-review.py. No network or app tests."""
import importlib.util
import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch
from urllib.error import HTTPError

spec = importlib.util.spec_from_file_location("review", Path(__file__).with_name("volunteer-source-review.py"))
review = importlib.util.module_from_spec(spec)
spec.loader.exec_module(review)

URL = review.WATCH[0][1]
LANDMARK = review.WATCH[0][2]
PAGE = """<main><h2>Teen Volunteer Opportunities</h2>
<button class="accordion__trigger"><div>Chess mentors</div></button>
<p>Ages 14 and up. No fee.</p><p>Applications open.</p></main>"""
BASE = review.snapshot(PAGE, LANDMARK)
ROWS = [{"listingKind": "role", "pathway": "volunteer", "sourceUrl": URL}]


class VolunteerReviewTests(unittest.TestCase):
    def setUp(self):
        config = patch.object(review, "WATCH", (("Test Library", URL, LANDMARK, BASE),))
        config.start()
        self.addCleanup(config.stop)

    def report(self, body):
        return review.review(ROWS, lambda _: body)

    def test_added_role_without_exposing_source(self):
        new = PAGE + '<h3>Robotics mentor @recipient</h3><p>private@example.org</p>'
        summary = self.report(new)
        self.assertIn("1 flagged for review", summary)
        self.assertIn("check for added roles", summary)
        self.assertIn(URL, summary)
        self.assertNotIn("Robotics", summary)
        self.assertNotIn("@", summary)

    def test_accordion_rename_and_removal(self):
        self.assertIn("headings changed", self.report(PAGE.replace("Chess", "Science")))
        self.assertIn("missing headings", self.report(PAGE.replace("Chess mentors", "")))

    def test_age_fee_and_closure_reported_separately(self):
        body = PAGE.replace("14", "16").replace("No fee", "Fee $8").replace("open", "closed")
        summary = self.report(body)
        for change in ("eligibility", "cost", "intake", "possible closure notice"):
            self.assertIn(change, summary)
        self.assertNotIn("confirmed closed", summary)

    def test_fetch_failure_and_soft_error_are_not_closures(self):
        def fail(_):
            raise HTTPError(URL, 403, "arbitrary source text", {}, None)
        failed = review.review(ROWS, fail)
        self.assertIn("HTTP 403", failed)
        self.assertNotIn("arbitrary", failed)
        for result in (failed, self.report("<h1>Closed for maintenance</h1>")):
            self.assertIn("1 unavailable", result)
            self.assertNotIn("possible closure notice", result)

    def test_scripts_navigation_and_full_name_are_ignored(self):
        noise = "<nav><h3>New</h3></nav><script>closed</script><label>Full name</label>"
        self.assertIn("1 unchanged", self.report(PAGE.replace("Chess", "  CHESS ") + noise))

    def test_catalogue_cannot_add_a_url(self):
        target = "https://example.org/untrusted"
        with patch.object(review, "build_opener") as opener:
            with self.assertRaises(ValueError):
                review.fetch(target)
            changed = [dict(ROWS[0], sourceUrl=target)]
            self.assertIn("Check configuration", review.review(changed))
            self.assertIsNone(review.NoRedirect().redirect_request(None, None, 301, "", {}, target))
            opener.assert_not_called()

    def test_ci_summary_uses_same_sanitized_report_and_never_writes_catalogue(self):
        with patch.object(review, "timed_fetch", return_value=PAGE), \
             patch.object(review.Path, "read_text", return_value=json.dumps(ROWS)), \
             patch.dict(review.os.environ, {"GITHUB_STEP_SUMMARY": "job-summary"}), \
             patch("sys.argv", ["review", "--summary"]), patch("sys.stdout", new_callable=io.StringIO), \
             patch("builtins.open", unittest.mock.mock_open()) as output:
            review.main()
            output.assert_called_once_with("job-summary", "a", encoding="utf-8")
            output().write.assert_called_once_with(self.report(PAGE) + "\n")


if __name__ == "__main__":
    unittest.main()
