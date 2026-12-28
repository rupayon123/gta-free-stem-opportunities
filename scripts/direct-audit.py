#!/usr/bin/env python3
"""Resumable, rate-limited direct GETs for the two library event catalogues.

No site-supplied URL is fetched. A separate evidence branch stores only
canonical IDs, times and verdicts. The scheduled catalogue refresh owns removal.
"""
import argparse
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
import http.client
import json
import math
import os
from pathlib import Path
import re
import subprocess
import time
from urllib.parse import urlparse, urljoin
from urllib.robotparser import RobotFileParser

ROOT = Path(__file__).resolve().parents[1]
PROVIDERS = ("tpl", "markham")
AGENT = "GTAFreeSTEM/1.0 event directory link review"
MIN_DELAY = 121
ID = re.compile(r"(tpl|markham)-rss-([0-9a-f]{24})")
AUDIT_REF = "refs/heads/listing-audit"


def stamp(now=None):
    t = time.time() if now is None else now
    return datetime.fromtimestamp(t, timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def epoch(when):
    if not when:
        return 0
    value = datetime.fromisoformat(when.replace("Z", "+00:00"))
    if value.tzinfo is None:
        raise ValueError("Timestamp must include a timezone")
    return value.timestamp()


def host(provider):
    if provider not in PROVIDERS:
        raise ValueError("Unknown publisher")
    return provider + ".bibliocommons.com"


def event_url(event_id):
    match = ID.fullmatch(event_id)
    if not match:
        raise ValueError("Invalid library ID")
    return "https://" + host(match[1]) + "/events/" + match[2]


def canonical_id(address):
    match = re.fullmatch(r"https://(tpl|markham)\.bibliocommons\.com/events/([0-9a-f]{24})", address)
    return match[1] + "-rss-" + match[2] if match else None


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = set()
        self.text = {"h1": [], "title": []}
        self.target = None
        self.headings = []
        self.unavailable = set()

    def handle_starttag(self, tag, attrs):
        attrs = {k: v or "" for k, v in attrs}
        if tag == "meta" and attrs.get("property", "").lower() == "og:url":
            self.references.add(attrs.get("content", ""))
        if tag == "link" and "canonical" in attrs.get("rel", "").lower().split():
            self.references.add(attrs.get("href", ""))
        for token in attrs.get("class", "").split():
            if token in {"event-notification-past", "event-notification-full",
                         "event-notification-canceled", "event-notification-cancelled"}:
                self.unavailable.add(token.split("-")[-1])
        if tag in self.text:
            self.target = tag

    def handle_endtag(self, tag):
        if tag == self.target:
            if tag == "h1":
                self.headings.append(self.label("h1"))
                self.text["h1"].clear()
            self.target = None

    def handle_data(self, data):
        if self.target:
            self.text[self.target].append(data)

    def label(self, field):
        return " ".join(" ".join(self.text[field]).lower().split())


def redirect_target(key, location):
    if not location:
        return None
    try:
        target = urlparse(urljoin(event_url(key), location))
        if target.scheme != "https" or target.username or target.password or target.port not in (None, 443):
            return None
        if not target.hostname or not re.fullmatch(r"[a-z0-9.-]{1,127}", target.hostname):
            return None
    except ValueError:
        return None
    # Keep no query, fragment, path parameters or arbitrary identifiers/tokens.
    path = target.path
    if not re.fullmatch(r"/(?:(?:v2/)?events(?:/(?:search|[0-9a-f]{24}))?|locations|login|user/login|not-found|404)?/?", path):
        path = "/[other]"
    return {"host": target.hostname, "path": path}


def second_path(key, redirect):
    p, event = key.split("-rss-")
    path = "/v2/events/" + event
    if redirect == {"host": host(p), "path": path}:
        return path
    return None


def classify(event_id, status, body, location="", *, followed=False):
    expected = event_url(event_id)
    if status in (404, 410):
        return "dead", "http-" + str(status)
    if 300 <= status <= 399:
        target = redirect_target(event_id, location)
        if target and target["host"] == host(event_id.split("-")[0]) and target["path"].rstrip("/") in (
                "/events", "/events/search", "/v2/events", "/v2/events/search", "/404", "/not-found"):
            return "dead", "directory-redirect"
        # A legitimate URL migration still requires a second paced, verified GET.
        return "retry", "redirect"
    if status != 200:
        return "retry", "http-" + str(status) if status else "network"
    doc = Metadata()
    doc.feed(body)
    doc.close()
    title, heading = doc.label("title"), " ".join(doc.headings)
    if re.search(r"\b(captcha|access denied|just a moment|sign in|too many requests|verify you are human)\b",
                 title + " " + heading):
        return "retry", "challenge"
    for text in (title, *doc.headings):
        if re.search(r"^(?:(?:error\s*)?404\b|(?:page|event|resource) (?:was |is )?(?:not found|no longer available|unavailable)|"
                     r"(?:this|the) (?:page|event) (?:is no longer available|does (?:not|n't) exist|has been removed))", text):
            return "dead", "soft-404"
    allowed = {expected}
    if followed:
        allowed.add(expected.replace("/events/", "/v2/events/"))
    if not doc.references or not doc.references.issubset(allowed) or not title or title == "events" or title.startswith("events |"):
        return "retry", "identity-mismatch"
    if doc.unavailable:
        return "dead", "event-" + sorted(doc.unavailable)[0]
    return "matched", "identity"


def blank_state():
    return {"schemaVersion": 1, "checkedAt": stamp(), "records": {}, "withdrawnIds": [],
            "lastRequests": {}, "retryAfter": {}}


def load_state(path):
    if not path.is_file():
        return blank_state()
    state = json.loads(path.read_text())
    if state.get("schemaVersion") != 1 or not isinstance(state.get("records"), dict):
        raise ValueError("Unsupported direct audit state")
    for key, row in state["records"].items():
        event_url(key)
        if row["state"] not in ("matched", "retry", "dead") or not epoch(row["checkedAt"]):
            raise ValueError("Invalid direct audit record")
    for key in state["withdrawnIds"]:
        event_url(key)
    state.setdefault("retryAfter", {})
    return state


def update_request(state, provider, when):
    if epoch(when) > epoch(state["lastRequests"].get(provider)):
        state["lastRequests"][provider] = when


def record(state, key, when, status, result, redirect=None):
    previous = state["records"].get(key)
    if previous and epoch(previous["checkedAt"]) >= epoch(when):
        return
    verdict, reason = result
    state["records"][key] = {"checkedAt": when, "status": status, "state": verdict, "reason": reason}
    if verdict == "retry":
        state["records"][key]["attempts"] = 1 + ((previous or {}).get("attempts", 1) if previous and previous["state"] == "retry" else 0)
    if redirect:
        state["records"][key]["redirect"] = redirect
    held = set(state["withdrawnIds"])
    if verdict == "dead":
        held.add(key)
    elif verdict == "matched":
        held.discard(key)
    state["withdrawnIds"] = sorted(held)
    update_request(state, key.split("-")[0], when)


def seed_local(state, initial, folder):
    """Import the recorded individual responses only, never infer GETs from indexes."""
    samples = json.loads((ROOT / "docs/local-review/library-sample.json").read_text())
    for sample in samples:
        key = canonical_id(sample["url"])
        if key in initial and sample["status"] == 200 and sample["containsId"] and not sample["softError"] \
                and not sample["redirection"] and sample["title"]:
            record(state, key, stamp(epoch(sample["at"])), 200, ("matched", "sample-identity"))
    for provider, filename in [("tpl", "tpl-h"), ("markham", "markham-h"), ("tpl", "test-headers")]:
        headers = (folder / filename).read_text()
        date = re.search(r"(?mi)^date: (.+)$", headers)[1]
        when = stamp(parsedate_to_datetime(date).timestamp())
        update_request(state, provider, when)
        if filename == "test-headers":
            body = (folder / "test-page").read_text()
            doc = Metadata()
            doc.feed(body)
            if len(doc.references) != 1 or not headers.startswith("HTTP/2 200"):
                raise ValueError("Invalid direct page capture")
            key = canonical_id(next(iter(doc.references)))
            if key not in initial:
                raise ValueError("Unexpected page capture")
            record(state, key, when, 200, classify(key, 200, body))


def save(path, state):
    state["checkedAt"] = stamp()
    path.parent.mkdir(exist_ok=True, parents=True)
    temp = path.with_suffix(".part")
    temp.write_text(json.dumps(state, sort_keys=True, separators=(",", ":")) + "\n")
    temp.replace(path)


def read_keys():
    keys = json.loads((ROOT / "scripts/initial-audit-ids.json").read_text())
    if len(keys) != 9636 or len(set(keys)) != 9636 or not all(ID.fullmatch(k) for k in keys):
        raise ValueError("The original 9,636-session audit cohort is incomplete")
    master = ROOT / "lib/generatedLibraryOpportunities.ts"
    current = []
    with master.open() as source:
        for line in source:
            if '"id"' in line:
                match = re.fullmatch(r'\s*"id":\s*"((?:tpl|markham)-rss-[0-9a-f]{24})",\s*', line)
                if match:
                    current.append(match[1])
    if not current or len(set(current)) != len(current):
        raise ValueError("Cannot resolve unique current event IDs")
    return keys, current


def queue(state, initial, current, provider, now):
    prefix = provider + "-rss-"
    records = state["records"]
    pending = [key for key, row in records.items() if key.startswith(prefix)
               and row.get("followPending") and second_path(key, row.get("redirect"))]
    outstanding = [key for key in initial if key.startswith(prefix) and key not in records]
    if outstanding:
        # Revisit inconclusive first attempts on the next job, without
        # starving the untouched cohort on recurring failures.
        retry_once = [key for key, row in records.items() if key.startswith(prefix)
                      and row["state"] == "retry" and row.get("attempts", 1) == 1
                      and key not in pending and now - epoch(row["checkedAt"]) >= 240]
        return pending + retry_once[:10] + outstanding
    # Recheck unresolved errors between rotations. Exited IDs remain in the
    # first-pass ledger, even when their library has since withdrawn them.
    fresh = [k for k in current if k.startswith(prefix) and k not in records]
    retry = []
    rotation = []
    seen = set(current)
    for key, row in records.items():
        if not key.startswith(prefix) or key in pending:
            continue
        age = now - epoch(row["checkedAt"])
        if row["state"] == "retry" and age >= 6 * 3600 and (key in seen or key in initial):
            retry.append(key)
        elif key in seen and age >= 24 * 3600:
            rotation.append(key)
    return pending + fresh + sorted(retry, key=lambda k: records[k]["checkedAt"]) + sorted(
        rotation, key=lambda k: records[k]["checkedAt"])


def request(provider, path):
    """Only permit one GET to the fixed publisher. http.client does not follow redirects."""
    if path != "/robots.txt" and not re.fullmatch("/(?:v2/)?events/[0-9a-f]{24}", path):
        raise ValueError("Invalid request path")
    conn = http.client.HTTPSConnection(host(provider), timeout=18)
    try:
        conn.request("GET", path, headers={"User-Agent": AGENT, "Accept-Encoding": "identity",
                                         "Accept": "*/*", "Accept-Language": "en-CA,en;q=0.9"})
        response = conn.getresponse()
        status = response.status
        delay = response.getheader("Retry-After", "")
        body = response.read(2_000_001) if status == 200 else b""
        if len(body) > 2_000_000:
            body = b""
        return status, body.decode("utf-8", errors="replace"), delay, response.getheader("Location", "")
    except (OSError, http.client.HTTPException):
        return 0, "", "", ""
    finally:
        conn.close()


def policy(provider, text):
    if not re.search(r"(?mi)^\s*user-agent:\s*\*", text):
        raise ValueError("Publisher robots policy unavailable")
    robots = RobotFileParser()
    robots.parse(text.splitlines())
    sample = "https://" + host(provider) + "/events/" + "0" * 24
    if not robots.can_fetch(AGENT, sample):
        raise ValueError("Event links disallowed")
    rate = robots.request_rate(AGENT)
    minimum = rate.seconds / rate.requests if rate and rate.requests else 0
    return robots, max(MIN_DELAY, (robots.crawl_delay(AGENT) or 0) + 1, math.ceil(minimum) + 1)


def retry_at(text, now):
    if text.strip().isdigit():
        return now + int(text)
    try:
        return parsedate_to_datetime(text).timestamp()
    except (ValueError, TypeError, OverflowError):
        return 0


def window(now, budget, ci):
    if not 0 <= budget <= 17400:
        raise ValueError("Use a budget of 0 to 17400 seconds")
    if not ci:
        return now + budget
    cycle = now % 21600
    # The publisher starts at :17 every sixth hour. End by :10 UTC,
    # leaving >2 minutes for the final response and the publisher's next GET.
    if 600 <= cycle < 48 * 60:
        return now
    cutoff = 600 if cycle < 600 else 21600 + 600
    return min(now + budget, now + cutoff - cycle)


def run(state, path, initial, current, seconds, seed=None, publish=None):
    started = time.time()
    until = window(started, seconds, publish is not None)
    last_save = started
    candidates = {}
    ready = {}
    delays = {}
    policies = {}
    problems = []
    failures = {provider: 0 for provider in PROVIDERS}
    review = ROOT / "server/listing-review.json"
    if review.exists():
        for provider, when in json.loads(review.read_text()).get("indexCheckedAt", {}).items():
            if provider in PROVIDERS:
                update_request(state, provider, when)
    for provider in PROVIDERS:
        candidates[provider] = list(reversed(queue(state, initial, current, provider, started)))
        ready[provider] = max(epoch(state["lastRequests"].get(provider)) + MIN_DELAY,
                              epoch(state["retryAfter"].get(provider)),
                              started + MIN_DELAY if publish is not None else started)
        if seed:
            policies[provider], delays[provider] = policy(provider, (seed / (provider + "-robots")).read_text())
            ready[provider] = max(ready[provider], epoch(state["lastRequests"].get(provider)) + delays[provider])
    save(path, state)
    count = 0
    try:
        while time.time() < until:
            active = [p for p in PROVIDERS if candidates[p] and ready[p] < until]
            if not active:
                break
            p = min(active, key=ready.get)
            if ready[p] > time.time():
                time.sleep(max(0, min(ready[p], until) - time.time()))
                continue
            robots = p not in delays
            key = candidates[p][-1]
            prior = state["records"].get(key, {})
            hop = second_path(key, prior.get("redirect")) if prior.get("followPending") else None
            address = "/robots.txt" if robots else hop or urlparse(event_url(key)).path
            if not robots and not policies[p].can_fetch(AGENT, "https://" + host(p) + address):
                candidates[p].pop()
                problems.append("Publisher policy disallows event " + key)
                continue
            # Persist a reservation before sending each request locally.
            state["lastRequests"][p] = stamp()
            save(path, state)
            status, body, after, location = request(p, address)
            finished = time.time()
            when = stamp(finished)
            update_request(state, p, when)
            if robots:
                try:
                    if status != 200:
                        raise ValueError("HTTP " + str(status))
                    policies[p], delays[p] = policy(p, body)
                except ValueError as exc:
                    problems.append(host(p) + " robots check failed (" + str(exc) + ")")
                    ready[p] = max(finished + 3600, retry_at(after, finished))
                    state["retryAfter"][p] = stamp(math.ceil(ready[p]))
                    candidates[p].clear()
                    continue
                print(p, "minimum spacing", delays[p], "seconds", flush=True)
            else:
                candidates[p].pop()
                target = redirect_target(key, location) if 300 <= status < 400 else None
                result = classify(key, status, body, location, followed=bool(hop))
                record(state, key, when, status, result, prior.get("redirect") if hop else target)
                item = state["records"][key]
                if hop:
                    item["initialStatus"] = prior["status"]
                elif target and second_path(key, target):
                    item["followPending"] = True
                    candidates[p].append(key)
                count += 1
                print(when, key, status, *result, target or "", flush=True)
                failed = result[0] == "retry" and not item.get("followPending")
                failures[p] = failures[p] + 1 if failed else 0
            ready[p] = max(finished + delays[p], retry_at(after, finished))
            if failures[p]:
                ready[p] = max(ready[p], finished + 300 * 2 ** (failures[p] - 1))
            if failures[p] >= 3:
                problems.append(host(p) + " repeated inconclusive responses")
                ready[p] = max(ready[p], finished + 6 * 3600)
            state["retryAfter"][p] = stamp(math.ceil(ready[p]))
            save(path, state)
            # Show the first real response early so a stalled worker is visible.
            if publish and ((count and last_save == started) or finished - last_save >= 3600):
                publish(path)
                last_save = finished
    finally:
        save(path, state)
        if publish:
            publish(path)
    print("Direct requests this run", count, "original URLs visited",
          len(set(initial).intersection(state["records"])), "of", len(initial),
          "currently withheld", len(state["withdrawnIds"]), flush=True)
    if problems:
        raise RuntimeError(" | ".join(problems[:4]))


def git(*args, data=None):
    return subprocess.check_output(["git", *args], input=data, cwd=ROOT, timeout=90).strip()


def ci_writer(path):
    if (os.environ.get("GITHUB_ACTIONS") != "true" or os.environ.get("RUNNER_ENVIRONMENT") != "github-hosted" or
            os.environ.get("GITHUB_REPOSITORY") != "rupayon123/gta-free-stem-opportunities" or
            os.environ.get("GITHUB_REF") != "refs/heads/main" or
            path.parent.resolve() != Path(os.environ["RUNNER_TEMP"]).resolve() or path.name != "state.json"):
        raise RuntimeError("Direct evidence publication requires the dedicated GitHub Actions workflow")
    # A shallow fetch deliberately fails closed when the evidence branch
    # is unavailable. Never replace missing history with an empty ledger.
    git("fetch", "--no-tags", "--depth=1", "origin", AUDIT_REF)
    tip = git("rev-parse", "FETCH_HEAD").decode()
    path.write_bytes(git("show", tip + ":state.json") + b"\n")

    def publish(current):
        nonlocal tip
        data = current.read_bytes()
        blob = git("hash-object", "-w", "--stdin", data=data).decode()
        tree = git("mktree", data=("100644 blob " + blob + "\tstate.json\n").encode()).decode()
        commit = git("-c", "user.name=github-actions[bot]", "-c",
                     "user.email=41898282+github-actions[bot]@users.noreply.github.com", "commit-tree",
                     tree, "-p", tip, "-m", "Checkpoint direct library link checks").decode()
        git("push", "origin", commit + ":" + AUDIT_REF)
        tip = commit
        print("Evidence checkpoint", tip, flush=True)

    return publish


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--state", type=Path, required=True)
    args.add_argument("--seed", type=Path, help="Local capture directory for the initial run")
    args.add_argument("--seconds", type=int, default=0, help="Wall-clock budget, maximum 17,400 seconds")
    args.add_argument("--ci", action="store_true", help="Read and checkpoint only the listing-audit branch")
    options = args.parse_args()
    if options.ci and options.seed:
        args.error("CI must use the existing evidence branch")
    initial, current = read_keys()
    writer = ci_writer(options.state) if options.ci else None
    state = load_state(options.state)
    if options.seed:
        seed_local(state, set(initial), options.seed)
    run(state, options.state, initial, current, options.seconds, options.seed, writer)


if __name__ == "__main__":
    main()
