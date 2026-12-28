"""Offline tests for rate limits, redirect safety, retries and checkpointing."""
from contextlib import redirect_stdout
from importlib.util import module_from_spec, spec_from_file_location
from io import StringIO
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

spec = spec_from_file_location("audit", Path(__file__).with_name("direct-audit.py"))
audit = module_from_spec(spec)
spec.loader.exec_module(audit)


def key(n, provider="tpl"):
    return provider + "-rss-" + ("%024x" % n)


ROBOTS = "User-agent: *\nCrawl-delay: 120\nDisallow: /private/\nAllow: /\n"
START = audit.epoch("2026-12-28T01:00:00Z")


def html(url):
    return '<title>Lego workshop</title><link rel="canonical" href="' + url + '">'


class TestDirectAudit(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.folder = Path(self.temp.name)
        self.state_file = self.folder / "state.json"
        self.state = audit.blank_state()
        self.now = START
        self.calls = []
        self.replies = []
        self.checkpoints = []
        (self.folder / "server").mkdir()
        for p in audit.PROVIDERS:
            (self.folder / (p + "-robots")).write_text(ROBOTS)
        for mock in [patch.object(audit, "ROOT", self.folder),
                     patch.object(audit.time, "time", lambda: self.now),
                     patch.object(audit.time, "sleep", self.advance),
                     patch.object(audit, "request", self.fake_request)]:
            mock.start()
            self.addCleanup(mock.stop)

    def advance(self, seconds):
        self.assertGreaterEqual(seconds, 0)
        self.now += seconds

    def fake_request(self, provider, path):
        self.calls.append((self.now, provider, path))
        if self.replies:
            return self.replies.pop(0)
        body = ROBOTS if path == "/robots.txt" else html("https://" + audit.host(provider) + path)
        return 200, body, "", ""

    def audit(self, ids, seconds, ci=False):
        with redirect_stdout(StringIO()):
            writer = lambda path: self.checkpoints.append(audit.load_state(path))
            audit.run(self.state, self.state_file, ids, ids, seconds, None if ci else self.folder, writer if ci else None)

    def test_current_replacements_wait_until_original_attempts(self):
        original = [key(0), key(1)]
        self.assertEqual(audit.queue(self.state, original, [key(30)], "tpl", START), original)
        audit.record(self.state, key(0), audit.stamp(START - 1), 404, ("dead", "http-404"))
        self.assertEqual(audit.queue(self.state, original, [key(30)], "tpl", START), [key(1)])
        audit.record(self.state, key(1), audit.stamp(START - 1), 200, ("matched", "identity"))
        self.assertEqual(audit.queue(self.state, original, [key(30)], "tpl", START), [key(30)])

    def test_robots_rules_win_over_default_spacing(self):
        self.assertEqual(audit.policy("markham", ROBOTS)[1], 121)
        self.assertEqual(audit.policy("tpl", ROBOTS.replace("120", "180"))[1], 181)
        for invalid in ["", "bad gateway", "User-agent: *\nDisallow: /events/"]:
            with self.assertRaises(ValueError):
                audit.policy("tpl", invalid)

    def test_publication_windows(self):
        self.assertEqual(audit.window(2880, 17400, True), 20280)
        self.assertEqual(audit.window(3600 * 5, 17400, True), 22200)
        for second in [600, 1020, 2400]:
            self.assertEqual(audit.window(second, 3600, True), second)
        with self.assertRaises(ValueError):
            audit.window(START, 17401, True)

    def test_independent_host_delays_include_index_requests_and_resume(self):
        previous = {"indexCheckedAt": {"tpl": audit.stamp(self.now - 5)}}
        (self.folder / "server/listing-review.json").write_text(json.dumps(previous))
        ids = [key(1), key(2), key(3, "markham"), key(4, "markham")]
        self.audit(ids, 119)
        self.assertEqual([x[:2] for x in self.calls], [(START, "markham"), (START + 116, "tpl")])
        self.state = audit.load_state(self.state_file)
        self.audit(ids, 240)
        self.assertEqual([x[:2] for x in self.calls[2:]], [(START + 121, "markham"), (START + 237, "tpl")])
        self.assertEqual(len(self.state["records"]), 4)

    def test_zero_budget_prepares_only(self):
        self.audit([key(1)], 0)
        self.assertEqual(self.calls, [])
        self.assertEqual(audit.load_state(self.state_file)["records"], {})

    def test_confirmed_failure_stays_withdrawn_on_transient_until_positive(self):
        for i, (status, expected) in enumerate([(410, [key(1)]), (503, [key(1)]), (200, [])]):
            verdict = audit.classify(key(1), status, html(audit.event_url(key(1))))
            audit.record(self.state, key(1), audit.stamp(self.now + i), status, verdict)
            self.assertEqual(self.state["withdrawnIds"], expected)
        audit.record(self.state, key(1), audit.stamp(self.now - 1), 404, ("dead", "http-404"))
        self.assertEqual(self.state["withdrawnIds"], [])

    def test_retry_after_and_retry_once_do_not_starve_new_urls(self):
        self.replies = [(429, "", "700", "")]
        self.audit([key(1), key(2)], 400)
        self.assertEqual(len(self.calls), 1)
        self.assertEqual(audit.epoch(self.state["retryAfter"]["tpl"]), self.now + 700)
        self.advance(430)
        self.audit([key(1), key(2)], 360)
        self.assertEqual(self.calls[1][0], START + 700)
        self.assertEqual(self.calls[1][2], self.calls[0][2])
        self.assertEqual(self.state["records"][key(1)]["state"], "matched")

    def test_only_same_event_same_host_redirect_may_be_followed_after_delay(self):
        path = "/v2/events/" + key(1).split("-")[-1]
        self.replies = [(302, "", "", path + "?private=1#ignored")]
        self.audit([key(1)], 100)
        self.assertTrue(self.state["records"][key(1)]["followPending"])
        self.assertNotIn("private", self.state_file.read_text())
        self.audit([key(1)], 130)
        self.assertEqual(self.calls[1], (START + 121, "tpl", path))
        row = self.state["records"][key(1)]
        self.assertEqual((row["initialStatus"], row["status"], row["state"]), (302, 200, "matched"))

    def test_redirect_to_untrusted_destination_is_never_fetched(self):
        self.replies = [(301, "", "", "https://example.invalid/profile/private?code=x")]
        self.audit([key(1)], 250)
        self.assertEqual(len(self.calls), 1)
        row = self.state["records"][key(1)]
        self.assertEqual(row["state"], "retry")
        self.assertEqual(row["redirect"], {"host": "example.invalid", "path": "/[other]"})

    def test_recheck_pacing_after_inconclusive_responses(self):
        self.replies = [(503, "", "", "")] * 3
        with self.assertRaises(RuntimeError):
            self.audit([key(i) for i in range(5)], 17400)
        self.assertEqual([tc - START for tc, _, _ in self.calls], [0, 300, 900])
        self.assertEqual(self.state["withdrawnIds"], [])
        self.assertEqual(len(audit.load_state(self.state_file)["records"]), 3)

    def test_ci_waits_before_robots_and_checkpoints(self):
        self.audit([key(i) for i in range(60)], 4500, ci=True)
        self.assertEqual(self.calls[0], (START + 121, "tpl", "/robots.txt"))
        self.assertEqual(self.calls[1][0], START + 242)
        self.assertEqual(len(self.checkpoints), 3)
        self.assertEqual(len(self.checkpoints[0]["records"]), 1)
        self.assertEqual(self.checkpoints[-1], self.state)

    def test_failed_robots_never_reads_event_pages_for_that_host(self):
        self.replies = [(502, "", "", "")]
        with self.assertRaises(RuntimeError):
            self.audit([key(1), key(1, "markham")], 700, ci=True)
        self.assertEqual([path for _, site, path in self.calls if site == "tpl"], ["/robots.txt"])
        self.assertIn(key(1, "markham"), self.checkpoints[-1]["records"])

    def test_cli_publishing_requires_trusted_hosted_job(self):
        with patch.dict(os.environ, {}, clear=True), self.assertRaises(RuntimeError):
            audit.ci_writer(self.state_file)

    def test_publication_checkpoint_can_only_touch_evidence_branch(self):
        env = dict(GITHUB_ACTIONS="true", RUNNER_ENVIRONMENT="github-hosted",
                   GITHUB_REPOSITORY="rupayon123/gta-free-stem-opportunities",
                   GITHUB_REF="refs/heads/main", RUNNER_TEMP=str(self.folder))
        fake = [b"", b"originTip", json.dumps(self.state).encode(), b"blob", b"tree", b"commit", b""]
        with patch.dict(os.environ, env, clear=True), patch.object(audit, "git", side_effect=fake) as git:
            writer = audit.ci_writer(self.state_file)
            writer(self.state_file)
        self.assertEqual(git.call_args_list[-1].args, ("push", "origin", "commit:refs/heads/listing-audit"))
        self.assertIn("originTip", git.call_args_list[-2].args)
        self.assertEqual(git.call_args_list[-3].kwargs["data"], b"100644 blob blob\tstate.json\n")


if __name__ == "__main__":
    unittest.main()
