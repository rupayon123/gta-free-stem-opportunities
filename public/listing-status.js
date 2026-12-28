// Shared by the React app and the standalone program pages. No personal data.
(() => {
  "use strict";
  if (window.GTAListingStatus) return;
  const local = document.currentScript?.dataset.localReview === "yes";
  const cacheKey = "gta-stem-public-listing-status-v1";
  const clockMs = 60000;
  const pollMs = 15 * clockMs;
  const maxBytes = 4000000;
  const listeners = new Set();
  const empty = new Set();
  let current = null;
  let snapshot = { now: null, loading: true, unavailable: false, withdrawnIds: empty, activeGuideIds: null };
  let pending = false;
  let lastAttempt = null;
  let nextPoll = 0;
  let timer = 0;
  let resolved = false;
  let localWithoutManifest = false;

  function ids(items) {
    if (!Array.isArray(items) || items.length > 60000 ||
        items.some(item => typeof item !== "string" || !/^[a-zA-Z0-9_:-]{1,200}$/.test(item))) {
      throw new Error("Invalid listing IDs");
    }
    return new Set(items);
  }

  function decode(text) {
    if (!text || text.length > maxBytes) throw new Error("Invalid status size");
    const data = JSON.parse(text);
    const checked = Date.parse(data?.checkedAt);
    const until = Date.parse(data?.validUntil);
    if (data?.schemaVersion !== 1 || typeof data.revision !== "string" || !data.revision ||
        typeof data.checkedAt !== "string" || typeof data.validUntil !== "string" ||
        !Number.isFinite(checked) || !Number.isFinite(until) || checked >= until ||
        checked > Date.now() + 5 * clockMs) throw new Error("Invalid listing status");
    return { checked, until, withdrawnIds: ids(data.withdrawnIds), activeGuideIds: ids(data.activeGuideIds) };
  }

  function accept(text, persist) {
    const next = decode(text);
    // A delayed response or an old CDN replica must not restore an item.
    if (current && next.checked <= current.checked) return;
    current = next;
    if (persist) {
      try { localStorage.setItem(cacheKey, text); } catch { /* Private storage can be unavailable. */ }
    }
  }

  function publish() {
    const now = Date.now();
    const loading = !resolved && !current;
    const unavailable = current
      ? current.until <= now
      : !loading && !localWithoutManifest;
    snapshot = {
      now, loading, unavailable,
      withdrawnIds: current?.withdrawnIds ?? empty,
      activeGuideIds: current?.activeGuideIds ?? null
    };
    listeners.forEach(listener => listener());
    clearTimeout(timer);
    if (listeners.size && !document.hidden) {
      // Respect the precise manifest expiry, even between minute ticks.
      const untilExpiry = current && now < current.until ? current.until - now : clockMs;
      timer = setTimeout(wake, Math.min(clockMs - now % clockMs, untilExpiry));
    }
  }

  async function refresh() {
    if (pending) return;
    const now = Date.now();
    pending = true;
    lastAttempt = now;
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 8000);
    try {
      const response = await fetch("/listing-status.json", {
        cache: "no-store", credentials: "omit", redirect: "error", signal: request.signal
      });
      if (!response.ok || Number(response.headers.get("content-length")) > maxBytes) {
        // Earlier offline prototypes have only the local review API.
        if (local && response.status === 404 && !current) localWithoutManifest = true;
        throw new Error("Status unavailable");
      }
      accept(await response.text(), true);
    } catch { /* A failed request never erases previous withdrawal evidence. */ }
    finally {
      clearTimeout(timeout);
      pending = false;
      resolved = true;
      nextPoll = Date.now() + (current && current.until > Date.now() ? pollMs : clockMs);
      publish();
    }
  }

  function wake() {
    publish();
    if (document.hidden || pending) return;
    const now = Date.now();
    if (now >= nextPoll || (snapshot.unavailable && now - lastAttempt >= clockMs)) void refresh();
  }
  function resume(event) {
    if (!document.hidden && (event.type === "online" || event.persisted ||
        lastAttempt === null || Date.now() - lastAttempt >= clockMs)) nextPoll = 0;
    wake();
  }
  function storage(event) {
    if (event.key === cacheKey && event.newValue) {
      try { accept(event.newValue, false); publish(); } catch { /* Ignore malformed cache entries. */ }
    }
  }
  function subscribe(listener) {
    listeners.add(listener);
    if (listeners.size === 1) {
      try { accept(localStorage.getItem(cacheKey), false); } catch { /* No valid cache yet. */ }
      document.addEventListener("visibilitychange", resume);
      window.addEventListener("pageshow", resume);
      window.addEventListener("online", resume);
      window.addEventListener("storage", storage);
      wake();
    }
    return () => {
      listeners.delete(listener);
      if (listeners.size) return;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("online", resume);
      window.removeEventListener("storage", storage);
    };
  }

  window.GTAListingStatus = { subscribe, getSnapshot: () => snapshot, retry: refresh };
  document.dispatchEvent(new Event("gta-listing-status-ready"));
})();
