"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Bookmark, CalendarDays, CalendarPlus, Check, ChevronDown, Code2, Compass, ExternalLink, FlaskConical, List, LocateFixed, Map, MapPin, Search, SlidersHorizontal, RefreshCw, UsersRound, X } from "lucide-react";
import { categories, cityOptions, opportunities, regions } from "@/lib/data";
import { t, translatedCategory, translatedSummary } from "@/lib/i18n";
import { readSavedFilters, saveNamedFilter, deleteNamedFilter, SAVED_FILTERS_CHANGED, type SavedFilter } from "@/lib/savedFilters";
import { DEFAULT_FILTERS, filtersFromUrl, URL_TOGGLES } from "@/lib/explorerFilters";
import { listingReportUrl } from "@/lib/legal";
import { isOpportunityVerificationStale, publicOpportunities } from "@/lib/opportunityStatus";
import type { Filters, LanguageCode, Opportunity } from "@/lib/types";
import { groupSessions } from "@/lib/sessionGroups";
import { attendanceAddress, alsoOnline, branchLabel } from "@/lib/venue";
import { scheduleNote } from "@/lib/scheduleReview";
import { coordinatesFromPostal, createCalendarFile, filterOpportunities, formatDateRange, formatDeadline, sessionMonth, haversineKm, type Coordinates } from "@/lib/utils";
import { GtaArtwork } from "./GtaArtwork";
import { ExplorerMap } from "./ExplorerMap";
import { emptyAccessibilitySelection, matchesOpportunityAccessibility } from "@/lib/accessibilitySelection";
import { FamilyAgeFilter, ageSummary } from "./FamilyAgeFilter";
import { ageLink, withAges } from "@/lib/familyAges";
import { AccessibilityFilter } from "./AccessibilityFilter";
import { OrganizerPicks, usePrograms } from "./OrganizerPicks";
import { matchProgram,currentProgram } from "@/lib/community";
import { ActivityTimeline } from "./ActivityTimeline";
import { activityDay, indexActivityDays, readActivityWindow, type ActivityWindow } from "@/lib/activityTimeline";
import { ListingUpdates } from "./ListingUpdates";
import { hasUnresolvedProximityQuery } from "@/lib/search";
import { retryListingStatus, useListingStatus } from "./useListingStatus";
import { useLibraryCatalog } from "./useLibraryCatalog";
import { useOpportunitySearch } from "./useOpportunitySearch";
import "./OpportunityExplorer.css";

const SAVED_KEY = "gta-stem-opportunities-saved-anonymous";
const PAGE_SIZE = 12;

type ExplorerProps = {
  language: LanguageCode;
  initialFilters?: Partial<Filters>;
  highSchool?: boolean;
  savedOnly?: boolean;
  landing?: boolean;
  onSavedCountChange?: (count: number) => void;
};
type SortOrder = "relevance" | "soonest" | "recent" | "title" | "distance";

type ToggleFilter = "blackFocused" | "girlsFocused" | "indigenousFocused" | "volunteerHours" | "coop" | "mentorship" | "leadership";

function locationDistanceParameter(filters: Filters) { return filters.distanceKm !== 25 && (filters.nearMe || filters.postalCode) ? String(filters.distanceKm) : ""; }

function externalUrl(value: string) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch { return undefined; }
}
function shortDate(value: string, language: LanguageCode) {
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00Z` : value);
  return Number.isNaN(date.getTime()) ? "Date not confirmed" : new Intl.DateTimeFormat(language, { month: "short", day: "numeric", year: "numeric", timeZone: "America/Toronto" }).format(date);
}
function programExcerpt(item: Opportunity, limit = 320) {
  const text = (item.description || item.summary).replace(/\s+/g, " ").trim();
  if (text.length <= limit) return text;
  const sentence = text.slice(0, limit + 1).match(/[\s\S]*[.!?](?=\s|$)/)?.[0];
  if (sentence && sentence.length >= limit * 0.4) return sentence.trimEnd();
  const boundary = text.lastIndexOf(" ", limit);
  return `${text.slice(0, boundary > 0 ? boundary : limit).replace(/[,:;—–-]+$/, "")}…`;
}
const noFeeListed:Record<LanguageCode,string>={
  en:"No fee listed",fr:"Aucun tarif indiqué",zh:"未列明费用",yue:"未列明收費",pa:"ਫੀਸ ਨਹੀਂ ਦੱਸੀ",ur:"فیس درج نہیں",ta:"கட்டணம் குறிப்பிடப்படவில்லை",tl:"Walang nakalistang bayad",es:"Sin tarifa indicada",ar:"لا توجد رسوم مذكورة",fa:"هزینه ذکر نشده",hi:"शुल्क नहीं बताया गया",pt:"Sem preço indicado",gu:"ફી દર્શાવી નથી",bn:"ফি উল্লেখ নেই",ja:"料金の記載なし",ko:"비용 미기재",hu:"Nincs feltüntetett díj"
};
function costLabel(item: Opportunity, language:LanguageCode){
  return item.id.includes("-rss-") && item.freeStatusProof.includes("No participation fee was found") ? noFeeListed[language] : t(language,"verifiedFree");
}
function freeProgramNote(item: Opportunity) {
  const genericFeedProof = `Official ${item.organization} public event feed. No-cost library programs only; items with charges, full registration, cancellation, or exhibit-only pages are filtered out before publishing.`;
  if (item.freeStatusProof === genericFeedProof || item.freeStatusProof === genericFeedProof.replace(", cancellation, or exhibit-only pages", ", or cancellation")) return "Listed as free by the library. Check availability and registration details with the provider.";
  return item.freeStatusProof || "The provider lists this opportunity as free. Confirm eligibility and any equipment needs before registering.";
}
function originalSummary(item: Opportunity, language: LanguageCode) { return language === "en" || Boolean(item.ageLabel) || item.category === "Library & Community"; }
function generalAudience(item:Opportunity){return !!item.ageLabel && !/^(?:age[sd]?\s*)?(?:from |birth|\d)/i.test(item.ageLabel) || (!item.ageLabel && item.ageMin===0 && item.ageMax===undefined);}
function ageRange(item: Opportunity) { if(!item.ageLabel && item.ageMin===0 && item.ageMax===undefined)return item.tags.some(t=>/^all[ -]ages$/i.test(t))?"All ages":"Ask the provider"; if (item.ageLabel) return item.ageLabel.replace(/^ages?\s*/i, ""); return item.ages.max ? `${item.ages.min}–${item.ages.max}` : `${item.ages.min}+`; }

export function OpportunityExplorer({ language, initialFilters = {}, highSchool = false, savedOnly = false, landing = false, onSavedCountChange }: ExplorerProps) {
  const [filters, setFilters] = useState<Filters>(() => ({ ...DEFAULT_FILTERS, ...initialFilters, language: "all" }));
  const [urlReady, setUrlReady] = useState(false);
  const [namedFilters, setNamedFilters] = useState<SavedFilter[]>([]);
  const [selectedFilterId, setSelectedFilterId] = useState("");
  const [filterName, setFilterName] = useState("");
  const [filterNotice, setFilterNotice] = useState("");
  const [filterStorageError, setFilterStorageError] = useState("");
  const [communityRequested,setCommunityRequested]=useState(false);
  const [communityExpanded,setCommunityExpanded]=useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [support, setSupport] = useState(emptyAccessibilitySelection);
  const [view, setView] = useState<"list" | "map">("map");
  const [chosenDates, setChosenDates] = useState<ActivityWindow>(null);
  const [sort, setSort] = useState<SortOrder>("relevance");
  const [page, setPage] = useState(1);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [storageNotice, setStorageNotice] = useState("");
  const [saveAnnouncement, setSaveAnnouncement] = useState("");
  const [saveFeedback, setSaveFeedback] = useState<{ text: string; sequence: number } | null>(null);
  const feedbackSequence = useRef(0);
  const [deviceLocation, setDeviceLocation] = useState<Coordinates | null>(null);
  const [locationNotice, setLocationNotice] = useState("");
  const [nearbyInput, setNearbyInput] = useState("");
  const [nearbyError, setNearbyError] = useState("");
  const [locating, setLocating] = useState(false);
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const listingStatus = useListingStatus();
  const now = useMemo(() => listingStatus.now === null ? undefined : new Date(listingStatus.now), [listingStatus.now]);
  const filtersButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const savedCountCallback = useRef(onSavedCountChange);
  savedCountCallback.current = onSavedCountChange;
  const initialKey = JSON.stringify(initialFilters);
  const { events: libraryEvents, status: libraryStatus, retry: retryLibraryCatalog, revision: libraryRevision, review: indexReview } = useLibraryCatalog();
  const catalog = useMemo(() => {
    const merged = new globalThis.Map(opportunities.map(item => [item.id, item]));
    libraryEvents.forEach(item => { if (!merged.has(item.id)) merged.set(item.id, item); });
    return [...merged.values()];
  }, [libraryEvents]);

  useEffect(() => {
    const readUrl = () => {
      let next = filtersFromUrl(JSON.parse(initialKey), window.location.search, window.location.hash);
      setSelectedFilterId(""); setFilterName(""); setSupport(emptyAccessibilitySelection());
      try {
        const records = readSavedFilters(window.localStorage);
        setNamedFilters(records); setFilterStorageError("");
        const id = new URLSearchParams(window.location.search).get("savedFilter");
        const saved = records.find(item => item.id === id && item.highSchool === highSchool);
        if (saved) { next = { ...saved.filters }; setSelectedFilterId(saved.id); setFilterName(saved.name); setSupport(saved.support ?? emptyAccessibilitySelection()); }
        else if (id) setFilterNotice("This saved filter is unavailable in this browser or belongs to a different page. You can still browse.");
      } catch (error) { setFilterStorageError(error instanceof Error ? error.message : "Saved filters could not load. Your existing data has not been changed."); }
      const viewOptions=new URLSearchParams(window.location.search);
      const requestedView=viewOptions.get("view");
      setView(requestedView==="map" || requestedView==="list" ? requestedView :
        viewOptions.get("saved")==="1" || window.matchMedia("(max-width: 720px)").matches ? "list" : "map");
      setChosenDates(landing ? null : readActivityWindow(window.location.search, activityDay(new Date())));
      setCommunityRequested(window.location.hash.split("&")[0]==="#community");
      setCommunityExpanded(window.location.hash.split("&")[0]==="#community");
      if(window.location.hash.split("&")[0]==="#accessibility")setFilterOpen(true);
      setFilters(next); setDeviceLocation(null);
    };
    readUrl();
    setUrlReady(true);
    window.addEventListener("popstate", readUrl);
    return () => window.removeEventListener("popstate", readUrl);
  }, [initialKey, highSchool, landing]);
  useEffect(() => {
    if (!urlReady) return;
    const url = new URL(window.location.href);
    const family = ageLink(filters, url.hash);
    url.hash = family.hash;
    const values: Record<string, string> = {
      q: filters.query, category: filters.category === "All" ? "" : filters.category,
      region: filters.region === "All" ? "" : filters.region, city: filters.city,
      age: family.age, programLanguage: "",
      postal: filters.postalCode, distance: locationDistanceParameter(filters)
    };
    if (!landing) {
      values.view = view;
      values.day = chosenDates?.type === "day" ? chosenDates.start : "";
      values.week = chosenDates?.type === "week" ? chosenDates.start : "";
    }
    Object.entries(URL_TOGGLES).forEach(([param, key]) => { values[param] = filters[key] ? "1" : ""; });
    Object.entries(values).forEach(([key, value]) => { if (value) url.searchParams.set(key, value); else url.searchParams.delete(key); });
    const selectedPreset = namedFilters.find(item => item.id === selectedFilterId);
    if (selectedPreset && JSON.stringify(selectedPreset.filters) === JSON.stringify(filters) && JSON.stringify(selectedPreset.support ?? emptyAccessibilitySelection()) === JSON.stringify(support)) url.searchParams.set("savedFilter", selectedPreset.id);
    else url.searchParams.delete("savedFilter");
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  }, [filters, support, urlReady, selectedFilterId, namedFilters, chosenDates, landing, view]);
  useEffect(() => {
    function readSaves() {
      try {
        const stored: unknown = JSON.parse(window.localStorage.getItem(SAVED_KEY) ?? "[]");
        setSavedIds(Array.isArray(stored) ? [...new Set(stored.filter((id): id is string => typeof id === "string"))] : []);
      } catch { setStorageNotice("Your browser could not load saved opportunities. You can still browse everything."); }
    }
    readSaves();
    const handleStorage = (event: StorageEvent) => { if (event.key === SAVED_KEY || event.key === null) readSaves(); };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    const sync = () => {
      try { setNamedFilters(readSavedFilters(window.localStorage)); setFilterStorageError(""); }
      catch (error) { setFilterStorageError(error instanceof Error ? error.message : "Saved filters could not load."); }
    };
    window.addEventListener("storage", sync);
    window.addEventListener(SAVED_FILTERS_CHANGED, sync);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener(SAVED_FILTERS_CHANGED, sync); };
  }, []);
  useEffect(() => {
    if (urlReady && selectedFilterId && !namedFilters.some(item => item.id === selectedFilterId)) {
      setSelectedFilterId(""); setFilterName(""); setFilterNotice("This filter was removed in another tab. Your current search stays available.");
    }
  }, [namedFilters, selectedFilterId, urlReady]);
  const selectedPreset = namedFilters.find(item => item.id === selectedFilterId);
  const presetDirty = !!selectedPreset && (JSON.stringify(selectedPreset.filters) !== JSON.stringify(filters) || JSON.stringify(selectedPreset.support ?? emptyAccessibilitySelection()) !== JSON.stringify(support) || selectedPreset.name !== filterName.trim());
  const detachPreset = () => { setSelectedFilterId(""); setFilterName(""); setFilterNotice(""); };
  const applyPreset = (id: string) => {
    if (!id) { detachPreset(); return; }
    try {
      const current = readSavedFilters(window.localStorage);
      setNamedFilters(current);
      const preset = current.find(item => item.id === id && item.highSchool === highSchool);
      if (!preset) throw new Error("That saved filter is no longer available. Your current search has not changed.");
      setChosenDates(null);
      setFilters({ ...preset.filters }); setSupport(preset.support ?? emptyAccessibilitySelection()); setDeviceLocation(null); setSelectedFilterId(id); setFilterName(preset.name);
      setFilterNotice(`Applied “${preset.name}”. Results update immediately.`); setFilterStorageError("");
    } catch (error) { setFilterStorageError(error instanceof Error ? error.message : "The filter could not be applied."); }
  };
  const persistPreset = () => {
    try {
      const updated = saveNamedFilter(window.localStorage, { id: selectedFilterId || undefined, name: filterName, filters, highSchool, support });
      const saved = updated.find(item => selectedFilterId ? item.id === selectedFilterId : item.name === filterName.trim() && item.highSchool === highSchool);
      setNamedFilters(updated);
      if (saved) { setSelectedFilterId(saved.id); setFilterName(saved.name); }
      setFilterNotice(selectedFilterId ? "Saved filter updated on this browser." : "Filter saved on this browser."); setFilterStorageError("");
      window.dispatchEvent(new Event(SAVED_FILTERS_CHANGED));
    } catch (error) { setFilterNotice(error instanceof Error ? error.message : "The filter could not be saved. Existing data has not been changed."); }
  };
  const removePreset = () => {
    if (!selectedFilterId) return;
    try {
      setNamedFilters(deleteNamedFilter(window.localStorage, selectedFilterId)); detachPreset();
      setFilterNotice("Saved filter deleted. Your current search stays available."); setFilterStorageError("");
      window.dispatchEvent(new Event(SAVED_FILTERS_CHANGED));
    } catch (error) { setFilterNotice(error instanceof Error ? error.message : "The filter could not be deleted."); }
  };

  useEffect(()=>{
    if(!filterOpen || !urlReady || window.location.hash.split("&")[0]!=="#accessibility")return;
    const frame=window.requestAnimationFrame(()=>{
      const control=document.getElementById("accessibility");
      control?.querySelector("input")?.focus({preventScroll:true});
      control?.scrollIntoView({block:"start"});
    });
    return ()=>window.cancelAnimationFrame(frame);
  },[urlReady,filterOpen]);
  const organizers=usePrograms();
  const community=useMemo(()=>!now ? [] : organizers.programs.filter(row=>currentProgram(row,now.getTime())),[now,organizers.programs]);
  const programMatches=useMemo(()=>support.categories.length?[]:community.filter(row=>
    (!savedOnly || savedIds.includes(row.id)) && matchProgram(row,filters,language,highSchool)
  ),[support,community,savedOnly,savedIds,filters,language,highSchool]);
  const communityDays=useMemo(()=>indexActivityDays(programMatches),[programMatches]);
  const programResults=useMemo(()=>{
    const rows=communityDays.matching(chosenDates);
    if(sort==="title")rows.sort((a,b)=>a.title.localeCompare(b.title));
    if(sort==="recent")rows.sort((a,b)=>Date.parse(b.checkedAt)-Date.parse(a.checkedAt));
    return rows;
  },[communityDays,chosenDates,sort]);
  const programCount=programResults.length;
  useEffect(()=>{
    if(!communityRequested || !programCount)return;
    const frame=window.requestAnimationFrame(()=>{
      const target=document.querySelector<HTMLButtonElement>(".org-toggle");
      target?.focus({preventScroll:true});target?.scrollIntoView({block:"center"});
      setCommunityRequested(false);
    });
    return ()=>window.cancelAnimationFrame(frame);
  },[communityRequested,programCount]);
  const available = useMemo(() =>
    now && indexReview && !listingStatus.loading && !listingStatus.unavailable
      ? publicOpportunities(catalog, now).filter(row =>
          !indexReview.held.has(row.id) && !listingStatus.withdrawnIds.has(row.id))
      : [], [now, catalog, indexReview, listingStatus]);
  const coverage = useMemo(() => [...new Set(available.map((item) => item.city))].sort().join(" & "), [available]);
  const latestCheck = useMemo(() => available.reduce((latest, item) => Date.parse(item.lastVerified) > Date.parse(latest || "1970-01-01") ? item.lastVerified : latest, ""), [available]);
  const availableIds = useMemo(() => new Set([...available,...community].map(item=>item.id)), [available,community]);
  const catalogById = useMemo(() => new globalThis.Map(catalog.map((item) => [item.id, item])), [catalog]);
  const savedCount = savedIds.filter((id) => availableIds.has(id)).length;
  // A failed/delayed optional catalog cannot prove that a bookmark expired.
  const uncheckedSaved = savedIds.filter((id) => !listingStatus.withdrawnIds.has(id) &&
    (listingStatus.loading || listingStatus.unavailable ||
      (id.startsWith("community-") ? organizers.status !== "ready" : !indexReview || (libraryStatus !== "ready" && !catalogById.has(id)))));
  const unavailableSaved = savedIds.filter((id) => !availableIds.has(id) && !uncheckedSaved.includes(id));
  const pastSavedCount = unavailableSaved.length;
  useEffect(() => { savedCountCallback.current?.(savedIds.length); }, [savedIds]);
  const location = useMemo(() => filters.nearMe ? deviceLocation : coordinatesFromPostal(filters.postalCode), [filters.nearMe, filters.postalCode, deviceLocation]);
  useEffect(() => {
    setNearbyInput(filters.city || filters.postalCode);
    setNearbyError("");
  }, [filters.city, filters.postalCode]);

  const eligible = useMemo(() => {
    const candidates = available.filter((item) => (!savedOnly || savedIds.includes(item.id)) && (!highSchool || (
      item.ages.min <= 17 && (item.ages.max ?? 99) >= 14
    )));
    const scoped = filterOpportunities(candidates, { ...filters, query: "" }, null, { searchLanguage: language });
    const checkedAt = now?.toISOString();
    return scoped.filter(item =>
      (!location || item.virtual || haversineKm(location, item) <= filters.distanceKm)
      && (!checkedAt || matchesOpportunityAccessibility(item, support, checkedAt)),
    );
  }, [available, filters, location, savedIds, savedOnly, highSchool, language, now, support]);
  const { results: searchMatches, searching, error: searchError } = useOpportunitySearch(catalog, eligible, filters.query, language, Boolean(location || filters.city));
  const today = now ? activityDay(now) : "";
  useEffect(() => {
    if (chosenDates && chosenDates.start < today) setChosenDates(null);
  }, [chosenDates, today]);
  const calendar = useMemo(() => indexActivityDays(searchMatches), [searchMatches]);
  const dayCounts=useMemo(()=>{
    const counts=new globalThis.Map(calendar.counts);
    communityDays.counts.forEach((n,key)=>counts.set(key,(counts.get(key)??0)+n));
    return counts;
  },[communityDays,calendar]);
  const results = useMemo(() => {
    const result = calendar.matching(chosenDates);
    if (sort === "soonest" || (sort === "distance" && !location)) result.sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate));
    if (sort === "title") result.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "recent") result.sort((a, b) => Date.parse(b.lastVerified) - Date.parse(a.lastVerified));
    if (sort === "distance" && location) result.sort((a, b) => haversineKm(location, a) - haversineKm(location, b));
    return result;
  }, [calendar, chosenDates, sort, location]);
  const resultsPending = listingStatus.loading || searching || (libraryStatus === "loading" && results.length === 0);
  useEffect(()=>{
    if(programCount>0 && !resultsPending && !results.length)setView("list");
  },[programCount,resultsPending,results.length]);
  const staleCount = results.filter((item) => isOpportunityVerificationStale(item.lastVerified, now)).length;
  const groups=useMemo(()=>groupSessions(results,savedOnly),[results,savedOnly]);
  const visibleResults = groups.slice(0, PAGE_SIZE * page);
  useEffect(() => { setPage(1); }, [filters, sort, savedOnly, highSchool, support, chosenDates]);

  const updateFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => { setFilterNotice(""); setFilters((current) => ({ ...current, [key]: value })); };
  const closeFilters = () => {
    setFilterOpen(false);
    filtersButtonRef.current?.focus();
  };
  const clearFilters = () => { setChosenDates(null); detachPreset(); setFilters({ ...DEFAULT_FILTERS }); setSupport(emptyAccessibilitySelection()); setLocationNotice(""); setNearbyInput(""); setNearbyError(""); setDeviceLocation(null); };
  const applyNearbyLocation = () => {
    const entered = nearbyInput.trim();
    const city = cityOptions.find((option) => option.toLowerCase() === entered.toLowerCase());
    const postal = entered.replace(/\s+/g, "").toUpperCase();
    const validPostal = /^[A-Z]\d[A-Z](?:\d[A-Z]\d)?$/.test(postal) && coordinatesFromPostal(postal);
    if (entered && !city && !validPostal) {
      setNearbyError("Choose a GTA city from the suggestions, or use a supported postal area such as M5T. Your current results have not changed.");
      return;
    }
    setNearbyError("");
    setDeviceLocation(null);
    setFilters((current) => ({ ...current, region: "All", city: city ?? "", postalCode: validPostal ? postal : "", nearMe: false }));
  };
  const persistSaves = (updated: string[], announcement: string) => {
    setSavedIds(updated);
    const removing = updated.length < savedIds.length;
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(updated));
      setStorageNotice("");
      setSaveAnnouncement(announcement);
      setSaveFeedback({ text: removing ? "Removed from your saved ideas." : "Saved! A discovery to come back to.", sequence: ++feedbackSequence.current });
    } catch {
      const message = removing ? "Removed for this visit. Device storage is blocked." : "Saved for this visit only. Device storage is blocked.";
      setStorageNotice(message);
      // The visible storage notice already announces this status.
      setSaveAnnouncement("");
      setSaveFeedback({ text: message, sequence: ++feedbackSequence.current });
    }
  };
  useEffect(() => {
    if (!saveFeedback) return;
    const timeout = window.setTimeout(() => setSaveFeedback(null), 2800);
    return () => window.clearTimeout(timeout);
  }, [saveFeedback]);
  const toggleSave = (item: Pick<Opportunity,"id"|"title">) => {
    const isSaved = savedIds.includes(item.id);
    const updated = isSaved ? savedIds.filter((id) => id !== item.id) : [...savedIds, item.id];
    persistSaves(updated, `${item.title} ${isSaved ? "removed from saved opportunities" : "saved on this device"}.`);
  };
  const useLocation = () => {
    if (!navigator.geolocation) { setLocationNotice("Location is unavailable in this browser. Choose a city or enter a postal area instead."); return; }
    setLocating(true);
    setLocationNotice("");
    navigator.geolocation.getCurrentPosition((position) => {
      setDeviceLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude, label: "Your location" });
      setFilters((current) => ({ ...current, nearMe: true, postalCode: "" }));
      setLocating(false);
    }, () => {
      setLocating(false);
      setLocationNotice("We could not access your location. Choose a city or enter a postal area instead.");
    }, { timeout: 10000, maximumAge: 300000 });
  };
  const openDetail = useCallback((item: Opportunity) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelected(item);
  }, []);
  const closeDetail = useCallback(() => setSelected(null), []);
  const detailAvailable = selected && availableIds.has(selected.id);
  useEffect(() => {
    if (!selected || detailAvailable) return;
    setSelected(null);
    setSaveAnnouncement("This listing is no longer available. Your bookmarks are unchanged.");
    document.getElementById("oe-search")?.focus({ preventScroll: true });
  }, [selected, detailAvailable]);
  useEffect(() => {
    if (!selected || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [selected]);

  const chips: { key: keyof Filters | "support"; label: string; reset: () => void }[] = [];
  if (filters.query) chips.push({ key: "query", label: `“${filters.query}”`, reset: () => updateFilter("query", "") });
  if (filters.category !== "All") chips.push({ key: "category", label: translatedCategory(filters.category, language), reset: () => updateFilter("category", "All") });
  if (filters.region !== "All") chips.push({ key: "region", label: filters.region, reset: () => updateFilter("region", "All") });
  if (filters.city) chips.push({ key: "city", label: filters.city, reset: () => updateFilter("city", "") });
  const ageLabel = ageSummary(filters, language);
  if (ageLabel) chips.push({ key: "age", label: ageLabel, reset: () => {
    setFilterNotice("");
    setFilters(current => withAges(current, "", []));
  } });
  if (location) chips.push({ key: "distanceKm", label: `${filters.distanceKm} km · ${location.label ?? "your area"}`, reset: () => setFilters((current) => ({ ...current, nearMe: false, postalCode: "" })) });
  const toggles: [ToggleFilter, "black" | "girls" | "indigenous" | "volunteerHours" | "coop" | "mentorship" | "leadership"][] = [["blackFocused", "black"], ["girlsFocused", "girls"], ["indigenousFocused", "indigenous"], ["volunteerHours", "volunteerHours"], ["coop", "coop"], ["mentorship", "mentorship"], ["leadership", "leadership"]];
  toggles.forEach(([key, label]) => { if (filters[key]) chips.push({ key, label: t(language, label), reset: () => updateFilter(key, false) }); });
  if (support.categories.length) chips.push({ key: "support", label: t(language, "access"), reset: () => setSupport(emptyAccessibilitySelection()) });
  // The query is already visible and editable in Search. Filter counts
  // describe the controls behind the Filters button.
  const filterChips = chips.filter(chip=>chip.key!=="query");
  const browseParams = new URLSearchParams();
  const browseAge = ageLink(filters);
  const browseValues = {
    q: filters.query, category: filters.category === "All" ? "" : filters.category,
    region: filters.region === "All" ? "" : filters.region, city: filters.city,
    age: browseAge.age,
    postal: filters.postalCode, distance: locationDistanceParameter(filters)
  };
  Object.entries(browseValues).forEach(([key, value]) => { if (value) browseParams.set(key, value); });
  Object.entries(URL_TOGGLES).forEach(([param, key]) => { if (filters[key]) browseParams.set(param, "1"); });
  const browseHref = `/opportunities/${browseParams.size ? `?${browseParams}` : ""}${browseAge.hash}`;
  const volunteering=filters.category==="Volunteer Hours" || filters.volunteerHours || /\b(?:volunte(?:er|r)(?:s|ing)?|community (?:service|hours)|school hours)\b/i.test(filters.query);
  const funding=filters.category==="Scholarships" || /\b(?:scholarships?|scholorships?|awards?|bursar(?:ies|y)|financial aid)\b/i.test(filters.query);
  const studentLink=(pathway:string)=>{
    const value=filters.query.trim().replace(/\b(?:volunteers?|volunteering|volunter|school hours|community (?:service|hours)|scholarships?|scholorships?|awards?|financial aid|opportunities|for students|high school)\b/gi," ").trim().replace(/^(?:for|in|with|near|at)\s+/i,"").replace(/\s+/g," ");
    const params=new URLSearchParams({pathway});
    if(value)params.set("find",value);
    return "/high-school/?"+params;
  };
  if(savedOnly && now && urlReady && savedIds.length===0)return <section className="oe-explorer saved-start" lang="en" dir="ltr" aria-labelledby="saved-start-title">
    <GtaArtwork role="saved" illustration/>
    <h2 id="saved-start-title">Save an activity for later</h2>
    <p>Use the bookmark on a program to keep it here.</p>
    {storageNotice && <p role="status">{storageNotice}</p>}
    {saveAnnouncement && <span role="status" className="oe-sr-only">{saveAnnouncement}</span>}
    <a className="oe-primary" href="/opportunities/">Browse activities <ArrowRight size={18} aria-hidden /></a>
    <p>Looking for volunteer roles or scholarships? <a href="/high-school/?pathway=plan">Open My plan</a></p>
  </section>;
  const primaryInterests = ["Coding & Robotics", "Science & Engineering"] as const;

  return (
    <section className={`oe-explorer${landing ? " oe-landing" : ""}`} id="opportunities" aria-labelledby="oe-heading" data-library-status={libraryStatus} data-searching={resultsPending ? "true" : "false"}>
      <h2 id="oe-heading" className="oe-sr-only">{savedOnly ? t(language, "saved") : highSchool ? t(language, "highSchool") : t(language, "navOpportunities")}</h2>
      {!landing && <div className="oe-search-row">
        <div className="oe-search"><Search size={21} aria-hidden="true" /><label className="oe-sr-only" htmlFor="oe-search">{t(language, "search")}</label><input id="oe-search" type="search" disabled={!urlReady} value={filters.query} onChange={(event) => updateFilter("query", event.target.value)} placeholder={language==="en" ? "Search activities" : t(language, "searchPlaceholder")} autoComplete="off" maxLength={250} dir="auto" enterKeyHint="search" spellCheck aria-describedby="oe-search-help" /></div>
        <button ref={filtersButtonRef} data-science-press type="button" className="oe-filter-toggle" disabled={!urlReady} aria-expanded={filterOpen} aria-controls="oe-filters" onClick={() => setFilterOpen((open) => !open)}>
          <GtaArtwork role="filters" />
          {t(language, "filters")}
          {filterChips.length > 0 && <span className="oe-filter-count">{filterChips.length}</span>}
        </button>
      </div>}
      {!landing && <p className="search-help oe-search-help" id="oe-search-help" lang="en" dir="ltr">Search topics, libraries or cities. Small spelling mistakes are okay.</p>}
      {hasUnresolvedProximityQuery(filters.query) && !location && !filters.city && <p className="oe-inline-notice" lang="en" dir="ltr">For nearby results, choose a city or postal code in the location filters.</p>}
      {!savedOnly && (volunteering || funding) && <aside className="oe-student-link" lang="en" dir="ltr" aria-label="Student guide">
        <GtaArtwork role={funding?"school":"volunteer"} illustration />
        <div><strong>Looking for student opportunities?</strong>
        {volunteering && <a href={studentLink("volunteer")}>Find volunteer roles and school hours <ArrowRight size={17} aria-hidden /></a>}
        {funding && <a href={studentLink("funding")}>Explore scholarships and awards <ArrowRight size={17} aria-hidden /></a>}</div>
      </aside>}
      {organizers.status==="unavailable" && (!savedOnly || savedIds.some(id=>id.startsWith("community-"))) &&
        <div className="oe-catalog-notice" role="status" lang="en"><p>Community programs could not load. Library listings are separate.</p><button type="button" onClick={organizers.retry}>Retry community programs</button></div>}
      {listingStatus.unavailable && <div className="oe-catalog-notice" role="status" lang="en">
        <p>We couldn’t confirm which listings are current. Your bookmarks are safe.</p>
        <button type="button" onClick={retryListingStatus}>Check again</button>
      </div>}
      {libraryStatus === "loading" && <p className="oe-catalog-notice" role="status" lang="en">Loading more free library events…</p>}
      {libraryStatus === "error" && <div className="oe-catalog-notice" role="status" lang="en"><p>{"Library " + (indexReview ? "results are incomplete. You can still browse the available listings." : "listings are paused because the latest link checks could not load.")}</p><button data-science-press type="button" onClick={retryLibraryCatalog}>Try library events again</button><a href="/programs/#provider-calendars">Provider calendars</a></div>}
      <div className={`oe-layout${!landing && filterOpen ? " oe-layout-filter-open" : ""}`}>
        {landing ? <aside className="oe-interest-panel" aria-labelledby="oe-interest-heading">
          <h3 id="oe-interest-heading" lang="en">Start with your interests</h3>
          <p className="oe-interest-intro" lang="en">Choose what you’re curious about and find opportunities near you.</p>
          <fieldset>
            <legend className="oe-sr-only" lang="en">Choose one interest</legend>
            <label className="oe-interest-option"><input type="radio" name="oe-interest" value="All" checked={filters.category === "All"} onChange={() => updateFilter("category", "All")} /><span className="oe-interest-icon"><Compass size={21} aria-hidden="true" /></span><span>{t(language, "allCategories")}</span></label>
            {primaryInterests.map((category) => <label className="oe-interest-option" key={category}><input type="radio" name="oe-interest" value={category} checked={filters.category === category} onChange={() => updateFilter("category", category)} /><span className="oe-interest-icon">{category === "Coding & Robotics" ? <Code2 size={21} aria-hidden="true" /> : <FlaskConical size={21} aria-hidden="true" />}</span><span>{translatedCategory(category, language)}</span></label>)}
            <details className="oe-interest-more">
              <summary data-science-press><span lang={filters.category !== "All" && !primaryInterests.includes(filters.category as typeof primaryInterests[number]) ? language : "en"}>{filters.category !== "All" && !primaryInterests.includes(filters.category as typeof primaryInterests[number]) ? translatedCategory(filters.category, language) : "More interests"}</span><ChevronDown size={16} aria-hidden="true" /></summary>
              {categories.filter((category) => !primaryInterests.includes(category as typeof primaryInterests[number])).map((category) => <label className="oe-interest-option" key={category}><input type="radio" name="oe-interest" value={category} checked={filters.category === category} onChange={() => updateFilter("category", category)} /><span>{translatedCategory(category, language)}</span></label>)}
            </details>
          </fieldset>
          <form className="oe-nearby-form" onSubmit={(event) => { event.preventDefault(); applyNearbyLocation(); }}>
            <label htmlFor="oe-nearby-location" lang="en">City or postal code</label>
            <div className="oe-nearby-input"><MapPin size={19} aria-hidden="true" /><input id="oe-nearby-location" type="text" value={nearbyInput} onChange={(event) => { setNearbyInput(event.target.value); setNearbyError(""); }} placeholder="Enter a city or postal code" list="oe-city-suggestions" autoComplete="off" maxLength={60} aria-invalid={nearbyError ? true : undefined} aria-describedby={nearbyError ? "oe-nearby-error" : location && filters.postalCode ? "oe-nearby-help" : undefined} lang="en" /></div>
            <datalist id="oe-city-suggestions">{cityOptions.map((city) => <option key={city} value={city} />)}</datalist>
            {nearbyError && <p className="oe-nearby-error" id="oe-nearby-error" role="alert" lang="en">{nearbyError}</p>}
            {location && filters.postalCode && !nearbyError && <p className="oe-nearby-help" id="oe-nearby-help" lang="en">Within {filters.distanceKm} km of {location.label}. Postal-area distances are approximate.</p>}
            <button data-science-press className="oe-nearby-submit" type="submit" lang="en"><Search size={20} aria-hidden="true" />Find nearby opportunities</button>
          </form>
        </aside> : <aside id="oe-filters" className={`oe-filters${filterOpen ? " oe-filters-open" : ""}`} hidden={!filterOpen} aria-label={t(language, "filters")}>
          <div className="oe-filter-heading"><h3>{t(language, "filters")}</h3><button data-science-press type="button" onClick={clearFilters}>{t(language, "clearFilters")}</button></div>
          <section className="oe-named-filters" aria-labelledby="saved-filter-heading" lang="en">
            <h4 id="saved-filter-heading"><GtaArtwork role="saved" />Saved filters</h4>
            <div className="oe-field"><label htmlFor="saved-filter-picker">Choose a saved filter</label><select id="saved-filter-picker" value={selectedFilterId} onChange={event => applyPreset(event.target.value)}><option value="">New filter</option>{namedFilters.filter(item => item.highSchool === highSchool).map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select></div>
            {presetDirty && <p className="oe-preset-status">Unsaved changes</p>}
            <div className="oe-field"><label htmlFor="saved-filter-name">Filter name</label><input id="saved-filter-name" value={filterName} onChange={event => { setFilterName(event.target.value); setFilterNotice(""); }} maxLength={80} placeholder="e.g. Saturday science" /></div>
            <div className="oe-preset-actions"><button type="button" data-science-press onClick={persistPreset} disabled={!filterName.trim() || !!filterStorageError}>{selectedFilterId ? "Update filter" : "Save filter"}</button>{selectedFilterId && <><button type="button" onClick={detachPreset}>New filter</button><button type="button" onClick={removePreset}>Delete filter</button></>}</div>
            <p className="oe-preset-help">Stored only in this browser. Choosing a filter applies it immediately. Edits are saved only with Save or Update. Dates stay outside saved filters.</p>
            {filterNotice && <p className="oe-preset-status" role="status">{filterNotice}</p>}
            {filterStorageError && <p className="oe-preset-status" role="alert">{filterStorageError}</p>}
          </section>
          <div className="oe-field"><label htmlFor="oe-category">{t(language, "category")}</label><select id="oe-category" value={filters.category} onChange={(event) => updateFilter("category", event.target.value as Filters["category"])}><option value="All">{t(language, "allCategories")}</option>{categories.map((category) => <option key={category} value={category}>{translatedCategory(category, language)}</option>)}</select></div>
          <div className="oe-field"><label htmlFor="oe-region">{t(language, "region")}</label><select id="oe-region" value={filters.region} onChange={(event) => { setFilters((current) => ({ ...current, region: event.target.value as Filters["region"], city: "" })); }}><option value="All">{t(language, "allGta")}</option>{regions.map((region) => <option key={region}>{region}</option>)}</select></div>
          <div className="oe-field"><label htmlFor="oe-city">{t(language, "city")}</label><select id="oe-city" value={filters.city} onChange={(event) => updateFilter("city", event.target.value)}><option value="">{t(language, "allCities")}</option>{cityOptions.map((city) => <option key={city}>{city}</option>)}</select></div>
          <FamilyAgeFilter filters={filters} language={language} onChange={next => {
            setFilterNotice("");
            setFilters(next);
          }} />
          {/* A late native fragment jump can focus this wrapper after hydration. */}
          <div id="accessibility" tabIndex={-1} onFocus={event => {
            if (event.target === event.currentTarget) event.currentTarget.querySelector("input")?.focus({preventScroll:true});
          }}><AccessibilityFilter value={support} onChange={setSupport} hasReviewedSupport={available.length ? available.some(a=>!!a.accessibilitySupport) : undefined} /></div>
          <fieldset className="oe-community-filters">
            <legend>{t(language, "equity")}</legend>
            {toggles.slice(0, 3).map(([key, label]) => <label key={key} className="oe-check"><input type="checkbox" checked={filters[key]} onChange={(event) => updateFilter(key, event.target.checked)} /><span>{t(language, label)}</span></label>)}
          </fieldset>
          <details className="oe-more-filters"><summary data-science-press>{t(language, "showFilters")}<ChevronDown size={17} aria-hidden="true" /></summary><div>
            <fieldset><legend>{t(language, "highSchool")}</legend>{toggles.slice(3).map(([key, label]) => <label key={key} className="oe-check"><input type="checkbox" checked={filters[key]} onChange={(event) => updateFilter(key, event.target.checked)} /><span>{t(language, label)}</span></label>)}</fieldset>
            <fieldset><legend>{t(language, "distance")}</legend><div className="oe-field"><label htmlFor="oe-postal">{t(language, "postal")}</label><input id="oe-postal" type="text" value={filters.postalCode} onChange={(event) => setFilters((current) => ({ ...current, postalCode: event.target.value.toUpperCase(), nearMe: false }))} placeholder="M5T" maxLength={7} autoComplete="postal-code" aria-describedby="oe-postal-help" /></div><p className="oe-hint" id="oe-postal-help" lang="en">Enter the first 3 characters. Approximate distance from supported GTA postal areas.</p>{filters.postalCode.length >= 3 && !location && <p className="oe-inline-notice" role="status" lang="en">This postal area is not in our distance lookup. Choose a city instead.</p>}<button data-science-press className="oe-location-button" type="button" onClick={useLocation} disabled={locating}><LocateFixed size={16} aria-hidden="true" />{locating ? <span lang="en">Finding your location…</span> : t(language, "nearMe")}</button>{locationNotice && <p className="oe-inline-notice" role="status" lang="en">{locationNotice}</p>}<div className="oe-field"><label htmlFor="oe-distance">{t(language, "distance")}</label><select id="oe-distance" value={filters.distanceKm} onChange={(event) => updateFilter("distanceKm", Number(event.target.value))}>{[5, 10, 25, 50, 100].map((distance) => <option value={distance} key={distance} lang="en">Within {distance} km</option>)}</select></div></fieldset>
          </div></details>
          <button data-science-press type="button" className="oe-mobile-apply" onClick={closeFilters}>{t(language, "applyFilters")}<ArrowRight size={17} aria-hidden="true" /></button>
          <p className="oe-filter-note" lang="en"><Check size={17} aria-hidden="true" />We screen for participation fees.<br />Check materials and other costs with the provider.</p>
        </aside>}
        {landing && <div className="oe-discovery-map"><span className="oe-map-badge"><Map size={18} aria-hidden="true" /><span lang="en">Map preview</span></span><a className="oe-map-skip" href="#oe-results" lang="en">Skip map to opportunity list</a>{now ? <ExplorerMap items={results} onSelect={openDetail} language={language} /> : <div className="oe-map-placeholder" role="status" lang="en">Loading the neighbourhood…</div>}</div>}
        <div className="oe-results" id="oe-results" aria-busy={resultsPending}>
          {landing && <div className="oe-landing-results-heading" lang="en"><h3>Opportunities to explore</h3><a href={browseHref}>Browse all<ArrowRight size={17} aria-hidden="true" /></a></div>}
          {filterChips.length > 0 && <div className="oe-active-filters" role="group" aria-label={t(language, "filters")}>{filterChips.map((chip) => <button data-science-press type="button" key={chip.key} onClick={chip.reset} aria-label={`${t(language, "clearFilters")}: ${chip.label}`}>{chip.label}<X size={14} aria-hidden="true" /></button>)}<button data-science-press className="oe-clear-all" type="button" onClick={clearFilters}>{t(language, "clearFilters")}</button></div>}
          {!landing && today && <ActivityTimeline
            today={today}
            language={language}
            counts={dayCounts}
            last={communityDays.last>calendar.last?communityDays.last:calendar.last}
            chosen={chosenDates}
            onChange={setChosenDates}
          />}
          <div className="oe-result-toolbar"><p role="status" aria-live="polite" aria-atomic="true" lang={!now ? "en" : language}>{!now || resultsPending ? "Finding opportunities…" : searchError ? "Search is unavailable" : <><strong>{(results.length+programCount).toLocaleString("en-CA")}</strong> {language==="en"?(results.length+programCount===1?"session":"sessions"):t(language, "results")}</>}</p><div className="oe-result-actions"><div className="oe-sort" lang="en" dir="ltr"><label className="oe-sr-only" htmlFor="oe-sort">Sort opportunities</label><select id="oe-sort" value={sort} onChange={(event) => setSort(event.target.value as SortOrder)}><option value="relevance">Best match</option><option value="soonest">Starting soon</option><option value="recent">Recently checked</option><option value="title">A to Z</option>{location && <option value="distance">Nearest first</option>}</select></div>{!landing && <div className="oe-view-toggle" role="group" aria-label={t(language, "viewMode")}><button data-science-press type="button" aria-pressed={view === "list"} disabled={!urlReady} aria-label={t(language, "list")} onClick={() => setView("list")}><List size={18} aria-hidden="true" /><span>{t(language, "list")}</span></button><button data-science-press type="button" aria-pressed={view === "map"} disabled={!urlReady || (programCount>0 && !resultsPending && results.length===0)} aria-label={t(language, "map")} onClick={() => setView("map")}><Map size={18} aria-hidden="true" /><span>{t(language, "map")}</span></button></div>}</div></div>
          <OrganizerPicks items={programResults} saved={savedIds} onSave={toggleSave}
            expand={communityExpanded || savedOnly || !!filters.query.trim() || !!chosenDates || !results.length}/>
          {!landing && !savedOnly && !highSchool && !filters.query && !chosenDates && <ListingUpdates
            language={language}
            items={available}
            revision={listingStatus.unavailable || listingStatus.loading ? undefined : libraryRevision}
            savedFilters={namedFilters}
            onOpenOpportunity={openDetail}
          />}
          {!savedOnly && <details className="oe-source-status" lang="en">
            <summary>How we check listings <ChevronDown size={16} aria-hidden="true" /></summary>
            <div className="oe-source-content">
              <p>We match library links against the publishers’ event directories and check community programs on the organizers’ own pages. A social post can lead us to an event. The organizer must confirm the date and free admission.</p>
              <p>Registration can fill up or change. Check the organizer’s page before travelling.</p>
              <p className="oe-source-meta">{!now ? "Loading the published snapshot…" : available.length > 0 ? <>{available.length} library listings · {coverage}{community.length>0 && <> · {community.length} community programs</>}<br />Library data checked <bdi lang={language} dir="auto">{shortDate(latestCheck, language)}</bdi>.{indexReview?.checkedAt && <> Links rechecked against library directories on <bdi lang={language} dir="auto">{shortDate(indexReview.checkedAt, language)}</bdi>.</>}</> : "No current listings in this published snapshot."}</p>
              <button data-science-press type="button" onClick={() => window.location.reload()}><RefreshCw size={16} aria-hidden="true" />Reload listings</button>
            </div>
          </details>}
          {saveFeedback && !selected && <p key={saveFeedback.sequence} className="oe-bookmark-feedback" aria-hidden="true" lang="en" dir="auto"><Check size={18} aria-hidden="true" />{saveFeedback.text}</p>}
          {storageNotice && <p className="oe-inline-notice" role="status" lang="en">{storageNotice}</p>}
          {now && !resultsPending && !searchError && results.length === 0 && !programCount && !searchMatches.length && filters.query.trim() && <div className="oe-search-options" lang="en" dir="ltr"><button data-science-press type="button" className="oe-secondary" onClick={() => updateFilter("query", "")}>Clear search, keep filters</button><a href="/programs/">Browse the program directory</a><a href="/programs/#provider-calendars">Explore more provider calendars</a></div>}
          {savedOnly && now && <p className="oe-saved-note" lang="en"><Bookmark size={16} aria-hidden="true" />No account needed. Saved opportunities stay in this browser.{uncheckedSaved.length > 0 && ` ${uncheckedSaved.length} ${uncheckedSaved.length === 1 ? "save is" : "saves are"} waiting to be checked and remain stored.`}{pastSavedCount > 0 && ` ${pastSavedCount} past or unavailable ${pastSavedCount === 1 ? "listing is" : "listings are"} kept below.`}</p>}
          {staleCount > 0 && <p className="oe-data-note" lang="en">Some listings were last checked more than 14 days ago. Confirm dates and spaces with the provider.</p>}
          {!now || resultsPending ? <div className="oe-loading" role="status" lang="en"><Search size={24} aria-hidden="true" /><p>Finding your next opportunity…</p></div> : searchError ? <div className="oe-empty" lang="en"><h3>Search could not finish.</h3><p role="status">{searchError}</p><button data-science-press className="oe-primary" type="button" onClick={() => updateFilter("query", "")}>Clear search, keep filters</button></div> : !results.length && programCount ? null : savedOnly && !results.length && uncheckedSaved.length > 0 ? <div className="oe-empty" lang="en"><h3>Your saves are still here.</h3><p>Some saved listings are waiting for their source to load. Try again above.</p></div> : !available.length && !savedOnly ? <div className="oe-empty" lang="en">
            <h3>The activity list needs a fresh check.</h3>
            <p>Use the official calendars for current dates, registration and available places.</p>
            <div className="oe-search-options"><a href="https://tpl.bibliocommons.com/v2/events">Toronto Public Library</a><a href="https://markham.bibliocommons.com/v2/events">Markham Public Library</a><a href="/high-school/">Student opportunities</a></div>
          </div> : !results.length && chosenDates && (searchMatches.length > 0 || programMatches.length > 0) ? <div className="oe-empty" lang="en">
            <h3>{chosenDates.type === "day" ? "No activities start on this day." : "No activities start this week."}</h3>
            <p>Try another date or see all dates with your current search and filters.</p>
            <button type="button" className="oe-primary" onClick={() => {
              setChosenDates(null);
              document.getElementById("oe-dates-all")?.focus();
            }}>Show all dates<ArrowRight size={17} aria-hidden="true" /></button>
          </div> : !results.length && !savedOnly && (funding || volunteering) ? <p lang="en" className="oe-student-empty">No activities match these filters. Use the student guide above to check eligibility and application dates.</p> : !results.length ? <div className="oe-empty" lang="en"><div className="oe-empty-icon">{savedOnly ? <Bookmark size={27} aria-hidden="true" /> : <Search size={27} aria-hidden="true" />}</div><h3>{savedOnly && !savedCount ? pastSavedCount > 0 ? "Your saved listings are no longer current." : "Your next great find belongs here." : "A different search might open a door."}</h3><p>{savedOnly && !savedCount ? pastSavedCount > 0 ? "Your past or unavailable saves are kept below. Remove them when you’re ready, or explore something new." : "Tap the bookmark on any opportunity to keep it here. Past events are kept separately." : available.length === 0 ? "Our current listings have ended or are awaiting review. Explore the official provider calendars while new opportunities are checked." : support.categories.length ? "No current listing matches these options with reviewed accessibility information. Try fewer filters or check directly with the provider." : "Try a nearby city, another interest, or fewer filters. Only active listings appear here."}</p>{chips.length > 0 ? <button data-science-press className="oe-primary" type="button" onClick={clearFilters} lang={language}>{t(language, "clearFilters")}<ArrowRight size={17} aria-hidden="true" /></button> : <a className="oe-primary" href={savedOnly ? "/opportunities/" : "https://tpl.bibliocommons.com/v2/events"} {...(!savedOnly ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{savedOnly ? "Find opportunities" : "Browse library programs"}<ArrowRight size={17} aria-hidden="true" /></a>}</div> : <>
            {!landing && view === "map" && <ExplorerMap items={results} onSelect={openDetail} language={language} />}
            <div className={`oe-card-grid${view === "map" ? " oe-card-grid-map" : ""}`}>
              {visibleResults.map(sessions=><SessionCard key={sessions[0].id} sessions={sessions} language={language} savedIds={savedIds} onSave={toggleSave} onOpen={openDetail} location={location} now={now}/>)}
            </div>
            {visibleResults.length < groups.length && <div className="oe-load-more" lang="en"><p>Showing {visibleResults.length} of {groups.length} {savedOnly ? "bookmarks" : "library programs"}</p><button data-science-press type="button" onClick={() => setPage((current) => current + 1)}>Show more opportunities<ArrowDown size={17} aria-hidden="true" /></button></div>}
          </>}
          {savedOnly && now && unavailableSaved.length > 0 && <section className="oe-unavailable" lang="en" aria-labelledby="oe-unavailable-title"><div className="oe-unavailable-heading"><div><h3 id="oe-unavailable-title">Past & unavailable saves</h3><p>These listings have ended or are awaiting review. Your bookmarks stay here until you remove them.</p></div><button data-science-press type="button" onClick={() => persistSaves(savedIds.filter((id) => !unavailableSaved.includes(id)), "Past and unavailable saves removed.")}>Clear unavailable saves</button></div><ul>{unavailableSaved.map((id) => { const known = catalogById.get(id); return <li key={id}><div><strong>{known?.title ?? "Previously saved listing"}</strong><span>{known ? `${known.provider} · ${shortDate(known.startDate, language)}` : "This listing is no longer in the published directory."}</span></div><button data-science-press type="button" onClick={() => persistSaves(savedIds.filter((savedId) => savedId !== id), `${known?.title ?? "Previously saved listing"} removed from saved opportunities.`)} aria-label={`Remove ${known?.title ?? "previously saved listing"}`}><X size={16} aria-hidden="true" />Remove</button></li>; })}</ul></section>}
          {!savedOnly && <div className="oe-directory-end" lang="en"><p>Know a free opportunity we’re missing? <a href="/community-hosts/">Share it with the community<ArrowRight size={14} aria-hidden="true" /></a></p></div>}
        </div>
      </div>
      <span className="oe-sr-only" role="status" aria-live="polite" lang="en">{saveAnnouncement}</span>
      {selected && detailAvailable && <dialog ref={dialogRef} className="oe-detail" aria-labelledby="oe-detail-title" onCancel={(event) => { event.preventDefault(); closeDetail(); }} onClose={closeDetail} onClick={(event) => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDetail(); } }}><DetailContent item={selected} language={language} saved={savedIds.includes(selected.id)} onSave={() => toggleSave(selected)} onClose={closeDetail} now={now} /></dialog>}
    </section>
  );
}

function SessionCard({sessions,savedIds,onOpen,onSave,language,location,now}:{
  sessions:Opportunity[];savedIds:string[];onOpen:(item:Opportunity)=>void;onSave:(item:Opportunity)=>void;
  language:LanguageCode;location:Coordinates|null;now?:Date;
}){
  const [chosen,setChosen]=useState("");
  const item=sessions.find(row=>row.id===chosen)??sessions[0];
  const byMonth=useMemo(()=>{
    const months=new globalThis.Map<string,Opportunity[]>();
    if(sessions.length<=1)return months;
    for(const option of sessions) {
      const month=sessionMonth(option.startDate);
      if(!months.has(month))months.set(month,[]);
      months.get(month)!.push(option);
    }
    return months;
  },[sessions]);
  const picker=sessions.length>1?<label className="oe-session-picker" lang="en" dir="ltr">
    <span>Choose a time · {sessions.length} sessions</span>
    <select value={item.id} onChange={e=>setChosen(e.target.value)} aria-label={"Choose a session for "+item.title}>
      {[...byMonth].map(([month,rows])=><optgroup key={month} label={month}>{rows.map(session=><option key={session.id} value={session.id}>
        {scheduleNote(session)??formatDateRange(session.startDate,session.endDate)}
        {savedIds.includes(session.id)?" · Saved":""}
      </option>)}</optgroup>)}
    </select>
  </label>:null;
  return <OpportunityCard item={item} language={language} saved={savedIds.includes(item.id)} onSave={()=>onSave(item)}
    onOpen={()=>onOpen(item)} location={location} now={now} picker={picker}/>;
}

function OpportunityCard({ item, language, saved, onSave, onOpen, location, now, picker }: { picker:React.ReactNode; item: Opportunity; language: LanguageCode; saved: boolean; onSave: () => void; onOpen: () => void; location: Coordinates | null; now?: Date }) {
  const stale = isOpportunityVerificationStale(item.lastVerified, now);
  return <article className="oe-card" data-session={item.id}><div className="oe-card-top"><span className="oe-category"><GtaArtwork role={item.categories.some(c => /Coding|Robotics/.test(c)) ? "code" : item.categories.some(c => /Art|Creat/.test(c)) ? "art" : item.categories.some(c => /Science|STEM|Engineering/.test(c)) ? "science" : "library"} />{translatedCategory(item.categories.find((category) => category !== "STEM") ?? item.categories[0], language)}</span><button data-science-press type="button" className={`oe-bookmark${saved ? " oe-bookmarked" : ""}`} aria-label={`${t(language, saved ? "saved" : "save")}: ${item.title}`} aria-pressed={saved} onClick={onSave}><Bookmark data-science-icon size={20} fill={saved ? "currentColor" : "none"} aria-hidden="true" /></button></div><p className="oe-provider" lang="en">{item.provider}</p><h3 lang="en"><button data-science-press type="button" onClick={onOpen}>{item.title}</button></h3>{picker??<p className="oe-event-date" lang="en"><CalendarDays size={17} aria-hidden="true" />{scheduleNote(item) ?? formatDateRange(item.startDate, item.endDate)}</p>}<p className="oe-summary" lang={originalSummary(item, language) ? "en" : language}>{originalSummary(item, language) ? programExcerpt(item, 256) : translatedSummary(item, language)}</p><ul className="oe-card-facts"><li><MapPin size={16} aria-hidden="true" /><span lang="en">{branchLabel(item)}{location && !item.virtual ? ` · ${Math.round(haversineKm(location, item))} km away` : ""}</span></li><li><UsersRound size={16} aria-hidden="true" /><span>{!generalAudience(item) && t(language, "ages")} <bdi lang="en">{ageRange(item)}</bdi>{item.volunteerHoursEligible ? ` · ${language==="en"?"Check school hours":t(language, "volunteerHours")}` : ""}</span></li></ul><div className="oe-card-bottom"><div><span className="oe-free"><span aria-hidden="true" />{costLabel(item,language)}</span><span className="oe-checked" lang="en">{stale ? "Check latest details" : "Source checked"} · <time className="oe-verified-date" dateTime={item.lastVerified}><bdi lang={language} dir="auto">{shortDate(item.lastVerified, language)}</bdi></time></span></div><button data-science-press type="button" className="oe-details-link" onClick={onOpen} lang="en" aria-label={`View details for ${item.title}`}>Details<ArrowRight data-science-icon size={16} aria-hidden="true" /></button></div></article>;
}

function DetailContent({ item, language, saved, onSave, onClose, now }: { item: Opportunity; language: LanguageCode; saved: boolean; onSave: () => void; onClose: () => void; now?: Date }) {
  const registrationUrl = externalUrl(item.registrationUrl);
  const sourceUrl = externalUrl(item.sourceUrl);
  const downloadCalendar = () => {
    const blob = new Blob([createCalendarFile(item)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = `${item.id.replace(/[^a-z0-9-]/gi, "-")}.ics`;
    document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const facts = [
    ...(item.volunteerHoursEligible ? [["School hours",item.commitment]] : []),
    [t(language, "date"), scheduleNote(item) ?? formatDateRange(item.startDate, item.endDate)],
    [generalAudience(item)?"Audience":t(language, "ages"), ageRange(item)],
    [language==="en" ? "Location" : t(language, "city"), item.virtual ? "Online" : attendanceAddress(item)],
    ...(item.locationDetails ? [["Room or floor", item.locationDetails]] : []),
    ...(alsoOnline(item) ? [["Online option","The library also offers this program online. Check the provider’s registration instructions."]] : []),
    [t(language, "deadline"), item.deadline && Date.parse(item.deadline)!==Date.parse(item.startDate) ? formatDeadline(item.deadline) : ""],
    [t(language, "commitment"), item.volunteerHoursEligible ? "" : item.commitment],
    [t(language, "access"), item.accessibility.join(" · ")],
    [t(language, "equipment"), item.equipment], [t(language, "food"), item.food], [t(language, "capacity"), item.capacity]
  ].filter(([, value]) => value);
  return <div className="oe-detail-content"><div className="oe-detail-top"><span className="oe-category"><GtaArtwork role={item.categories.some(c => /Coding|Robotics/.test(c)) ? "code" : item.categories.some(c => /Art|Creat/.test(c)) ? "art" : item.categories.some(c => /Science|STEM|Engineering/.test(c)) ? "science" : "library"} />{translatedCategory(item.categories.find((category) => category !== "STEM") ?? item.categories[0], language)}</span><button data-science-press type="button" className="oe-dialog-close" onClick={onClose} autoFocus lang="en" aria-label="Close opportunity details"><X size={22} aria-hidden="true" /></button></div><p className="oe-provider" lang="en">{item.provider}</p><h2 id="oe-detail-title" lang="en">{item.title}</h2><p className="oe-detail-summary" lang={originalSummary(item, language) ? "en" : language}>{originalSummary(item, language) ? programExcerpt(item) : translatedSummary(item, language)}</p><div className="oe-detail-description-links"><a className="oe-detail-description-link" href={`/programs/${encodeURIComponent(item.id)}/#provider-description`} hrefLang="en" lang={language}>{t(language, "readFullDescription")}</a>{sourceUrl && sourceUrl!==registrationUrl && <a className="oe-detail-description-link" href={sourceUrl || registrationUrl} target="_blank" rel="noopener noreferrer" lang="en" aria-label={`Read the source at ${item.provider}`}>{item.provider}<ExternalLink size={14} aria-hidden="true" /></a>}</div>{language !== "en" && (originalSummary(item, language) ? <p className="oe-hint" lang="en">This is a preview of the provider’s original description. Full translations are not available yet. Confirm the program language with the provider.</p> : <p className="oe-hint">{t(language, "translationNote")}</p>)}<div className="oe-detail-free" lang="en"><Check size={19} aria-hidden="true" /><div><strong lang={language}>{costLabel(item,language)}</strong><p>{freeProgramNote(item)}</p></div></div><dl className="oe-detail-facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd lang="en">{value}</dd></div>)}</dl><p className="oe-detail-verified" lang="en">{isOpportunityVerificationStale(item.lastVerified, now) ? "Details need a fresh check." : "Source last checked"} <bdi lang={language} dir="auto">{shortDate(item.lastVerified, language)}</bdi>. Registration, spaces, and any changes are confirmed by the provider.</p><div className="oe-detail-actions">{registrationUrl ? <a data-science-press href={registrationUrl} target="_blank" rel="noopener noreferrer" className="oe-primary">{language==="en" && item.id.includes("-rss-")?"View provider listing":t(language, "registerApply")}<ExternalLink size={16} aria-hidden="true" /></a> : <p lang="en">Registration link unavailable. Visit the official source for details.</p>}<button data-science-press type="button" className="oe-secondary" onClick={onSave} aria-pressed={saved}><Bookmark data-science-icon size={18} fill={saved ? "currentColor" : "none"} aria-hidden="true" />{saved ? t(language, "saved") : t(language, "saveOnThisDevice")}</button></div><div className="oe-detail-links">{!scheduleNote(item) && <button data-science-press type="button" onClick={downloadCalendar}><CalendarPlus size={16} aria-hidden="true" />{t(language, "calendar")}</button>}{!item.virtual && <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(attendanceAddress(item))}`} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" />{t(language, "directions")}</a>}<a href={listingReportUrl(item.id)} aria-haspopup="dialog">{t(language, "report")}</a></div></div>;
}
