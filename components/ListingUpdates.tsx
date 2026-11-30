"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Bell, ChevronDown } from "lucide-react";
import { publicationSnapshotAt } from "@/lib/data";
import copy from "@/lib/listingUpdateCopy.json";
import {
  LISTING_UPDATES_KEY, listingUpdateMatches, nextListingUpdateSettings,
  readListingUpdates, trustedListingRevision, type ListingUpdateSettings
} from "@/lib/listingUpdates";
import type { SavedFilter } from "@/lib/savedFilters";
import type { LanguageCode, Opportunity } from "@/lib/types";
import "./ListingUpdates.css";

const pageSize = 8;

type ListingUpdatesProps = {
  language: LanguageCode;
  items: Opportunity[];
  revision?: string;
  savedFilters: SavedFilter[];
  onOpenOpportunity: (item: Opportunity) => void;
};

export function ListingUpdates({ language, items, revision, savedFilters, onOpenOpportunity }: ListingUpdatesProps) {
  const strings = copy[language];
  const summaryRef = useRef<HTMLElement>(null);
  const introductionId = useId();
  const [settings, setSettings] = useState<ListingUpdateSettings | null>(null);
  const [storageError, setStorageError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(pageSize);
  const checkedRevision = trustedListingRevision(revision, publicationSnapshotAt, Date.now());
  const currentIds = useMemo(() => items.map(item => item.id), [items]);

  useEffect(() => {
    const reconcile = () => {
      try {
        const storage = window.localStorage;
        const previous = readListingUpdates(storage);
        const next = previous && checkedRevision
          ? nextListingUpdateSettings(previous, checkedRevision, currentIds)
          : previous;
        if (next !== previous) storage.setItem(LISTING_UPDATES_KEY, JSON.stringify(next));
        setSettings(next);
        setStorageError(false);
      } catch { setStorageError(true); }
      setLoaded(true);
    };
    reconcile();
    const storageChanged = (event: StorageEvent) => {
      if (event.key === LISTING_UPDATES_KEY || event.key === null) reconcile();
    };
    window.addEventListener("storage", storageChanged);
    return () => window.removeEventListener("storage", storageChanged);
  }, [checkedRevision, currentIds]);

  function follow(enabled: boolean) {
    try {
      const storage = window.localStorage;
      if (!enabled) {
        storage.removeItem(LISTING_UPDATES_KEY);
        setSettings(null);
      } else {
        const initial = readListingUpdates(storage) ?? { version: 1, snapshot: null };
        const next = checkedRevision ? nextListingUpdateSettings(initial, checkedRevision, currentIds) : initial;
        storage.setItem(LISTING_UPDATES_KEY, JSON.stringify(next));
        setSettings(next);
      }
      setVisible(pageSize);
      setStorageError(false);
    } catch { setStorageError(true); }
  }

  function clearUpdates() {
    try {
      const storage = window.localStorage;
      const latest = readListingUpdates(storage);
      // Another tab may have advanced while this summary was open. Only
      // dismiss the events from the publication the person actually saw.
      if (!latest?.snapshot || latest.snapshot.revision !== settings?.snapshot?.revision) return;
      const next: ListingUpdateSettings = { version: 1, snapshot: { ...latest.snapshot, newIds: [] } };
      storage.setItem(LISTING_UPDATES_KEY, JSON.stringify(next));
      setSettings(next);
      setVisible(pageSize);
      setStorageError(false);
      summaryRef.current?.focus();
    } catch { setStorageError(true); }
  }

  const ready = Boolean(checkedRevision && settings?.snapshot?.revision === checkedRevision);
  const newItems = useMemo(() => {
    if (!ready || !settings?.snapshot?.newIds.length) return [];
    const ids = new Set(settings.snapshot.newIds);
    return items.filter(item => ids.has(item.id));
  }, [ready, settings, items]);
  const namesById = useMemo(() => listingUpdateMatches(newItems, savedFilters, language), [newItems, savedFilters, language]);
  const prioritized = useMemo(() => [...newItems].sort((a, b) => (
    Number(namesById.has(b.id)) - Number(namesById.has(a.id)) || Date.parse(a.startDate) - Date.parse(b.startDate)
  )), [newItems, namesById]);
  const count = strings.count.replace("{count}", new Intl.NumberFormat(language).format(prioritized.length));
  const listFormatter = new Intl.ListFormat(language, { type: "conjunction" });
  const dateFormatter = new Intl.DateTimeFormat(language, {
    month: "short", day: "numeric", year: "numeric", timeZone: "America/Toronto"
  });
  const status = storageError ? strings.storageError : (settings ? (ready ? strings.empty : strings.waiting) : "");

  return (
    <details className="listing-updates">
      <summary ref={summaryRef}>
        <Bell aria-hidden="true" />
        <span>{prioritized.length ? count : strings.heading}</span>
        <ChevronDown className="listing-updates-chevron" aria-hidden="true" />
      </summary>
      <div className="listing-updates-body">
        <p id={introductionId}>{strings.explanation}</p>
        <label className="listing-updates-follow">
          <input type="checkbox" checked={settings !== null} disabled={!loaded}
            aria-describedby={introductionId} onChange={event => follow(event.target.checked)} />
          {strings.follow}
        </label>
        <p role="status" className={(storageError || (status && !prioritized.length)) ? undefined : "sr-only"}>
          {storageError || !prioritized.length ? status : count}
        </p>
        {prioritized.length > 0 && (
          <>
            <ul className="listing-updates-list">
              {prioritized.slice(0, visible).map(item => {
                const names = namesById.get(item.id);
                const start = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(item.startDate) ? `${item.startDate}T12:00:00Z` : item.startDate);
                return (
                  <li key={item.id}>
                    <button type="button" className="listing-updates-event" onClick={() => onOpenOpportunity(item)}>
                      <bdi dir="auto">{item.title}</bdi>
                    </button>
                    <p>
                      <bdi dir="auto">{item.provider}</bdi>
                      {Number.isFinite(start) && <> · <time dateTime={item.startDate}>{dateFormatter.format(start)}</time></>}
                    </p>
                    {names?.length ? <p className="listing-updates-matches">{strings.matches.replace("{filters}", listFormatter.format(names))}</p> : null}
                  </li>
                );
              })}
            </ul>
            <div className="listing-updates-actions">
              {visible < prioritized.length && (
                <button type="button" onClick={() => {
                  setVisible(current => current + pageSize);
                  if (visible + pageSize >= prioritized.length) summaryRef.current?.focus();
                }}>{strings.more}</button>
              )}
              <button type="button" onClick={clearUpdates}>{strings.clear}</button>
            </div>
          </>
        )}
      </div>
    </details>
  );
}
