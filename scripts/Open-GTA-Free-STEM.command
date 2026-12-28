#!/bin/zsh
set -eu
cd "${0:A:h}/runtime"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! node --no-warnings -e 'require("node:sqlite")' >/dev/null 2>&1; then
  print -u2 "This preview requires Node.js with built-in SQLite. Use Node 22.13 or newer."
  exit 1
fi
export PORT="${PORT:-4327}"
url="http://127.0.0.1:$PORT"
if [[ "${1:-}" != "--check" ]] && /usr/bin/curl --max-time 1 -fsS "$url/api/health" 2>/dev/null | /usr/bin/grep -q '"milestonesIn30Days"'; then
  print "GTA Free STEM is already open. Stop it in the original Terminal window."
  if [[ "${STEM_NO_OPEN:-0}" != 1 ]]; then /usr/bin/open "$url/"; fi
  exit 0
fi
# Each snapshot gets a clean directory, so a withdrawn listing cannot
# survive an update. Keep the private database outside the web directory.
export STEM_SITE_BUILD="$(/usr/bin/shasum -a 256 site.zip | /usr/bin/cut -c1-20)"
if [[ ! "${STEM_SITE_BUILD}" =~ ^[0-9a-f]{20}$ ]]; then
  print -u2 "Could not read the local site package."
  exit 1
fi
export_root="site-$STEM_SITE_BUILD"
if [[ ! -f "$export_root/.ready" || ! -f "$export_root/index.html" ]]; then
  print "Preparing the website and activity pages…"
  /bin/mkdir -p "$export_root"
  /usr/bin/unzip -oq site.zip -d "$export_root"
  /usr/bin/touch "$export_root/.ready"
fi
if [[ "${1:-}" == "--check" ]]; then
  exec node --disable-warning=ExperimentalWarning recheck.cjs
fi
node --disable-warning=ExperimentalWarning start.cjs &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
trap 'exit 0' INT TERM HUP
for n in {1..100}; do
  if ! kill -0 "$server" 2>/dev/null; then
    print -u2 "Could not start the preview. Check whether port $PORT is in use."
    exit 1
  fi
  if /usr/bin/curl --max-time 1 -fsS "$url/api/health" 2>/dev/null | /usr/bin/grep -q '"status":"ok"'; then
    print "Leave this window open while browsing. Press Control-C here to stop."
    if [[ "${STEM_NO_OPEN:-0}" != 1 ]]; then /usr/bin/open "$url/"; fi
    wait "$server" || true
    exit 0
  fi
  sleep .1
done
print -u2 "The local service did not start in time."
exit 1
