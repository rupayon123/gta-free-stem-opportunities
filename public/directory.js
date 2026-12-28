// Progressive enhancement for both Next's directory and the smaller static detail pages.
(() => {
  "use strict";
  const root = document.querySelector(".programs-site");
  if (!root) return;
  const html = document.documentElement;
  const theme = root.querySelector(".programs-theme");
  const themeKey = "gta-stem-opportunities-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  function setTheme(choice) {
    const dark = choice === "dark" || (choice === "system" && system.matches);
    html.dataset.theme = dark ? "dark" : "light";
    html.dataset.themePreference = choice;
    theme.setAttribute("aria-pressed", String(dark));
  }
  let preference = html.dataset.themePreference || html.dataset.theme || "light";
  try { preference = localStorage.getItem(themeKey) || preference; } catch {}
  setTheme(preference);
  theme.hidden = false;
  theme.addEventListener("click", () => {
    setTheme(html.dataset.theme === "dark" ? "light" : "dark");
    try { localStorage.setItem(themeKey, html.dataset.theme); } catch {}
  });
  system.addEventListener("change", () => {
    if (html.dataset.themePreference === "system") setTheme("system");
  });
  root.addEventListener("keydown", event => {
    const disclosure = event.target.closest("details[open]");
    if (event.key === "Escape" && disclosure) {
      disclosure.open = false;
      disclosure.querySelector("summary").focus();
    }
  });
  root.addEventListener("focusout", event => {
    const menu = event.target.closest("details[open]");
    if (menu && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  document.addEventListener("click", event => {
    for (const menu of root.querySelectorAll("details[open]")) {
      if (!menu.contains(event.target)) menu.open = false;
    }
  });

  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit"
  });
  const look = new URLSearchParams(location.search).get("season");
  let season = "auto";
  try { season = sessionStorage.getItem("stem-season") || season; } catch {}
  if (["winter", "valentine", "classic", "auto"].includes(look)) {
    season = look;
    try { sessionStorage.setItem("stem-season", season); } catch {}
  }
  const reviewAge = Number(root.dataset.reviewDays) * 86400000;
  const cards = [...root.querySelectorAll("[data-checked]")];
  const summary = root.querySelector(".programs-summary");
  const countLabel = summary?.querySelector("p");
  const skip = root.querySelector('a[href="#program-results"]');
  const retry = root.querySelector(".programs-retry");
  const warning = root.querySelector(".programs-link-warning");
  const cityNav = root.querySelector(".programs-city-nav");
  const sections = [...root.querySelectorAll(".programs-city-section")];
  const localReview = root.dataset.localReview === "yes";
  let localState = localReview ? "loading" : "ready";
  let localHeld = new Set();
  let listingStatus;
  const withdrawnNotice = root.querySelector(".programs-withdrawn");
  if (withdrawnNotice && new URLSearchParams(location.search).get("notice") === "withdrawn") {
    withdrawnNotice.hidden = false;
  }
  const words = {
    loading: "Checking this listing…",
    unavailable: "We couldn’t confirm this listing. Try again or check the provider calendars.",
    withdrawn: "This session is no longer listed. Check the provider calendars for other dates.",
    ended: "This session has ended.",
    closed: "The listed registration deadline has passed.",
    past: "The listed start time has passed.",
    stale: "This listing needs a fresh source check."
  };

  function status(data, now, today, checks, readiness) {
    // Compare date-only cutoffs against the Toronto calendar. An exact time
    // remains exact, even when the browser is in another time zone.
    const passed = value => value && (value.length === 10 ? value < today : Date.parse(value) <= now);
    if (localHeld.has(data.entry) || checks?.withdrawnIds.has(data.entry)) return "withdrawn";
    if (passed(data.ends)) return "ended";
    if (passed(data.deadline)) return "closed";
    if (passed(data.startOnly)) return "past";
    // Match isOpportunityVerificationStale in lib/opportunityStatus.ts.
    const checked = Date.parse(data.checked.length === 10 ? data.checked + "T23:59:59.999Z" : data.checked);
    if (!Number.isFinite(checked) || checked > now + 86400000 || checked + reviewAge < now) return "stale";
    return readiness;
  }

  function replace(node, text) {
    if (node.textContent !== text) node.textContent = text;
  }
  function refresh() {
    const checks = listingStatus?.getSnapshot();
    const readiness = localState === "unavailable" || checks?.unavailable || (!checks && !localReview)
      ? "unavailable" : localState === "loading" || checks?.loading ? "loading" : "current";
    const now = Date.now();
    const today = day.format(now);
    const month = today.slice(5, 7);
    html.dataset.season = ["winter", "valentine", "classic"].includes(season) ? season :
      month === "02" ? "valentine" : month === "01" || month === "12" ? "winter" : "classic";

    let current = 0;
    const focused = document.activeElement;
    let moveFocus = false;
    for (const card of cards) {
      const state = status(card.dataset, now, today, checks, readiness);
      if (state === "current") current++;
      if (state === card.dataset.state) continue;
      card.dataset.state = state;
      if (summary) {
        // Adding a text node to an empty label before Next hydrates can
        // replace the entire directory and undo these hidden attributes.
        // Retired dates cannot be reintroduced by a toggle or a city hash.
        if (state !== "current" && card.contains(focused)) moveFocus = true;
        card.hidden = state !== "current";
      } else {
        const label = card.querySelector(".programs-status");
        replace(label, words[state] || "");
        // Inactive pages stay useful as bookmarks but have no provider CTA,
        // even when opened from a previously cached page.
        for (const link of card.querySelectorAll("[data-destination]")) {
          if (state === "current") link.setAttribute("href", link.dataset.destination);
          else link.removeAttribute("href");
        }
        if (retry) retry.hidden = state !== "unavailable";
        if (card.contains(focused) && !focused.getClientRects().length) {
          (state === "current" ? card.querySelector(".programs-current[href]") : label)?.focus();
        }
      }
    }
    if (!summary) return;
    warning.hidden = readiness !== "unavailable";
    for (const section of sections) {
      section.hidden = !section.querySelector("li:not([hidden])");
      const city = cityNav.querySelector('a[href="#' + section.getAttribute("aria-labelledby") + '"]');
      city.hidden = section.hidden;
      if (city.hidden && city === focused) moveFocus = true;
    }
    skip.hidden = !current;
    cityNav.hidden = !current;
    root.querySelector(".programs-empty").hidden = current > 0 || readiness === "loading";
    replace(countLabel, readiness === "loading" ? "Checking the latest schedules…" :
      current + (current === 1 ? " current listing" : " current listings") + " on this page");
    if (moveFocus || (focused === retry && warning.hidden) || (focused === skip && skip.hidden)) countLabel.focus();
  }

  let pending = false;
  let lastAttempt = 0;
  async function loadLocalChecks(force = false) {
    if (!localReview || pending || (!force && Date.now() - lastAttempt < 60000)) return;
    pending = true;
    lastAttempt = Date.now();
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 8000);
    try {
      const response = await fetch("/api/library/review", { cache: "no-store", signal: request.signal });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (!Array.isArray(data?.held) || !data.held.every(id => typeof id === "string")) throw new Error();
      localHeld = new Set(data.held);
      localState = "ready";
    } catch {
      localState = "unavailable";
    } finally {
      pending = false;
      clearTimeout(timeout);
      refresh();
    }
  }

  function connect() {
    if (listingStatus || !window.GTAListingStatus) return;
    listingStatus = window.GTAListingStatus;
    listingStatus.subscribe(refresh);
  }
  document.addEventListener("gta-listing-status-ready", connect, { once: true });
  connect();
  refresh();
  loadLocalChecks();
  retry?.addEventListener("click", () => {
    if (!listingStatus && !localReview) location.reload();
    else {
      listingStatus?.retry();
      loadLocalChecks(true);
    }
  });
  // Guard the time between the last timer tick and activating a link.
  function checkLink(event) {
    const item = event.target.closest("a")?.closest("[data-entry]");
    if (!item) return;
    refresh();
    if (item.dataset.state !== "current" && (summary || event.target.closest(".programs-current"))) event.preventDefault();
  }
  root.addEventListener("click", checkLink, true);
  root.addEventListener("auxclick", checkLink, true);
  if (localReview) {
    window.addEventListener("pageshow", event => { if (event.persisted) loadLocalChecks(true); });
    window.addEventListener("online", () => loadLocalChecks(true));
    document.addEventListener("visibilitychange", () => { if (!document.hidden) loadLocalChecks(); });
    window.setInterval(() => { if (!document.hidden) loadLocalChecks(); }, 60000);
  }
})();
