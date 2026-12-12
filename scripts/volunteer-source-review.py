"""Read-only public organizer watch. Run python3 scripts/volunteer-source-review.py [--summary].

Compare to fixed review fingerprints, never yesterday's run. After human verification,
--fingerprints prints only digest values for manually updating WATCH. No catalog writes,
no browser, no form submissions. Source outages are advisory and never close a role.
"""
import argparse
import hashlib
from html.parser import HTMLParser
import http.client
import json
import os
from pathlib import Path
import re
import signal
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener


# Reviewed 2026-12-12. Digest order: heading count, headings, eligibility, cost, intake, closure.
# Fixed destinations, independent of any unreviewed URL added to the catalogue.
# A page landmark guards against consent walls and soft errors returning HTTP 200.
WATCH = (
    ("Newmarket Library", "https://www.newmarketpl.ca/community/volunteering",
     "teen volunteer opportunities",
     "10:7523b3978d9d233b:07c3e5b34159c23b:e3b0c44298fc1c14:87697a1702e13405:e3b0c44298fc1c14"),
    ("Peel Health", "https://peelregion.ca/careers/volunteering/volunteer-health/health-volunteer-opportunities",
     "health volunteer opportunities",
     "28:d35fbc6d59d1a968:d5bd077ac26aaf29:e3b0c44298fc1c14:8ee0095401c6e266:e3b0c44298fc1c14"),
    ("Richmond Hill", "https://www.richmondhill.ca/parks-recreation-culture/volunteering/",
     "how to become a volunteer",
     "21:42f850342b184854:4a3607723461333c:9350872d712a127c:ca23d3ec3eb80865:e3b0c44298fc1c14"),
    ("Toronto History Museums", "https://www.toronto.ca/community-people/get-involved/volunteer-with-the-city/toronto-history-museums-youth-volunteer/",
     "youth volunteer opportunities",
     "11:b3d3f4f8007ab713:998947835cd248f3:e3b0c44298fc1c14:b21b7da9cdb7e6a5:e3b0c44298fc1c14"),
    ("Seniors Connected", "https://www.seniorsconnected.ca/volunteer.html",
     "community involvement hours",
     "20:9d8c1f9a9ff8b446:8fffbea866246a44:a7041db54a3077f1:72f63211f8696ebf:e3b0c44298fc1c14"),
    ("Ontario Tech", "https://engineering.ontariotechu.ca/outreach/about-us/volunteer.php",
     "volunteer with engineering outreach",
     "8:7039377a5c56cb20:d656362adb9e7583:e3b0c44298fc1c14:35db38ad60e7adff:e3b0c44298fc1c14"),
    ("Ripple Foundation", "https://www.ripplefoundation.ca/wave-blog-application/",
     "wave blog application form",
     "2:26f2b0adf0c233ec:99f20d1fa2d92cba:9b24840b5de12ac2:7ebeed09cdd06d91:e3b0c44298fc1c14"),
    ("Halton Seniors", "https://www.halton.ca/for-residents/older-adults/long-term-care-homes/volunteering-with-services-for-seniors",
     "services for seniors volunteer opportunities",
     "8:63dea51567ad3528:808dca049d24669b:e3b0c44298fc1c14:8f400b726620e40f:e3b0c44298fc1c14"),
)
CATALOGUE = Path(__file__).resolve().parents[1] / "lib/highSchool/curatedListings.json"
MAX_BYTES = 1_000_000
HEADINGS = set("h1 h2 h3 h4 h5 h6 summary dt".split())
BLOCKS = HEADINGS | set("p div li ul ol section tr td br hr main article button".split())
IGNORE = set("script style noscript template nav footer svg".split())
FIELDS = {
    "eligibility": r"\b(?:age[ds]?|teen\w*|youth|grades?|high school|secondary school|"
                   r"students?|minimum|must|required?|requirements?|consent|resident|waiver|screening|police|certificat\w*|years? old|years? of age|"
                   r"eligib\w*|qualifications?|prerequisites?)\b|\b1\d\s*\+",
    "cost": r"\$\s*\d|\b(?:fees?|costs?|charges?|expenses?|free|payment|pay|purchase|reimburs\w*)\b",
    "intake": r"\b(?:apply|applications?|register|registration|sign[ -]?up|recruit\w*|"
              r"accept\w*|open\w*|closed?|closing|deadline|available|wait[ -]?list\w*|suspend\w*|paused?|20\d\d)\b",
}
CLOSURE = re.compile(r"\b(?:closed|(?:spots|places|positions|applications|program|roster|team|roles|shifts|registration|intake) (?:are |is )?(?:now )?(?:full|filled)|"
                     r"suspended|paused|cancelled|canceled|no vacancies|no openings|"
                     r"(?:no longer|not)(?: currently)? (?:accepting|recruiting|taking)|wait[ -]?list only)\b")


class Page(HTMLParser):
    """Read headings, accordion labels and visible text blocks, ignoring markup noise."""
    def __init__(self):
        super().__init__()
        self.skip = []
        self.label = None
        self.buffer = []
        self.headings = []
        self.blocks = []

    def flush(self):
        line = " ".join("".join(self.buffer).casefold().split())
        self.buffer.clear()
        if line:
            self.blocks.append(line)
            if self.label:
                self.headings.append(line)

    def handle_starttag(self, tag, attrs):
        if tag in IGNORE:
            self.skip.append(tag)
        if self.skip:
            return
        if tag in BLOCKS:
            self.flush()
        if tag in HEADINGS or (tag == "button" and "accordion__trigger" in (dict(attrs).get("class") or "").split()):
            self.label = tag

    def handle_endtag(self, tag):
        if self.skip:
            if tag == self.skip[-1]:
                self.skip.pop()
            return
        if tag in BLOCKS:
            self.flush()
        if tag == self.label:
            self.label = None

    def handle_data(self, data):
        if not self.skip:
            self.buffer.append(data)


def digest(values):
    return hashlib.sha256("\n".join(sorted(values)).encode()).hexdigest()[:16]


def snapshot(body, landmark):
    page = Page()
    page.feed(body)
    page.close()
    page.flush()
    if not page.headings or not any(landmark in item for item in page.blocks):
        raise ValueError("missing page landmark")
    # This site publishes its specific roles as list items before the training section.
    if landmark == "how to become a volunteer":
        first = page.blocks.index("richmond hill volunteer opportunities include:") + 1
        last = page.blocks.index(landmark)
        if last <= first:
            raise ValueError("role list missing")
        page.headings.extend(page.blocks[first:last])
    if landmark == "volunteer with engineering outreach":
        # The university uses bold paragraph labels rather than heading tags.
        page.headings.extend(b for b in page.blocks if b.endswith((" program", " volunteer", " mentor")))
    hashes = [str(len(page.headings)), digest(page.headings)]
    for rule in FIELDS.values():
        hashes.append(digest(b for b in page.blocks if re.search(rule, b)))
    hashes.append(digest(b for b in page.blocks if CLOSURE.search(b)))
    return ":".join(hashes)


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def request_timeout(*_):
    raise TimeoutError("source timeout")


def fetch(url):
    if url not in {entry[1] for entry in WATCH}:
        raise ValueError("outside watch list")
    request = Request(url, headers={"User-Agent": "GTAFreeSTEM/1.0 volunteer source review", "Accept": "text/html"})
    with build_opener(NoRedirect()).open(request, timeout=7) as response:
        if response.status != 200 or response.headers.get_content_type() != "text/html":
            raise ValueError("unexpected response")
        data = response.read(MAX_BYTES + 1)
        if len(data) > MAX_BYTES:
            raise ValueError("response too large")
        return data.decode(response.headers.get_content_charset() or "utf-8")


def timed_fetch(url):
    # Bound even a very slow streaming response on the Linux CI runner.
    if not hasattr(signal, "SIGALRM"):
        return fetch(url)
    old = signal.signal(signal.SIGALRM, request_timeout)
    signal.alarm(10)
    try:
        return fetch(url)
    finally:
        signal.alarm(0)
        signal.signal(signal.SIGALRM, old)


def changes(before, after):
    old, new = before.split(":"), after.split(":")
    notes = []
    if old[:2] != new[:2]:
        delta = int(new[0]) - int(old[0])
        notes.append(f"heading count {old[0]} → {new[0]} (check for added roles)" if delta > 0 else
                     "missing headings" if delta < 0 else "headings changed")
    for i, label in enumerate(FIELDS, 2):
        if old[i] != new[i]:
            notes.append(label)
    if old[-1] != new[-1]:
        notes.append("possible closure notice" if new[-1] != digest([]) else "closure wording removed")
    return notes


def review(rows, load=fetch, fingerprints=False):
    active = {r["sourceUrl"] for r in rows if r["pathway"] == "volunteer" and r["listingKind"] == "role"}
    items, unchanged, unavailable = [], 0, 0
    for name, url, landmark, baseline in WATCH:
        if url not in active:
            items.append(f"- **Check configuration** — {name} has no matching role URL")
            unavailable += 1
            continue
        try:
            current = snapshot(load(url), landmark)
        except HTTPError as error:
            reason = f"HTTP {error.code}"
        except (ValueError, LookupError, OSError, http.client.HTTPException):
            reason = "connection or page format"
        else:
            if fingerprints:
                print(name, current)
                continue
            notes = changes(baseline, current)
            if not notes:
                unchanged += 1
                continue
            items.append(f"- **Review** [{name}]({url}) — " + ", ".join(notes))
            continue
        unavailable += 1
        items.append(f"- **Unavailable** [{name}]({url}) — {reason}. Retry before editing.")
    return "\n".join([
        "### Teen volunteer source review",
        f"{unchanged} unchanged · {len(items) - unavailable} flagged for review · {unavailable} unavailable",
        "Check the linked pages for affected roles. A signal alone cannot confirm a closure or renew a listing.",
        "", *items, "",
    ])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--summary", action="store_true", help="Also append to GITHUB_STEP_SUMMARY when set")
    mode.add_argument("--fingerprints", action="store_true", help="Print one digest set per reachable source")
    args = parser.parse_args()
    rows = json.loads(CATALOGUE.read_text(encoding="utf-8"))
    report = review(rows, load=timed_fetch, fingerprints=args.fingerprints)
    if args.fingerprints:
        return
    print(report)
    if args.summary and os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
            summary.write(report + "\n")


if __name__ == "__main__":
    main()
