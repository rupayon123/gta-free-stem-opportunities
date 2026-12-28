"use client";

import { useSyncExternalStore } from "react";

export type ListingStatus = {
  now: number | null;
  loading: boolean;
  unavailable: boolean;
  withdrawnIds: ReadonlySet<string>;
  activeGuideIds: ReadonlySet<string> | null;
};

declare global {
  interface Window {
    GTAListingStatus?: {
      subscribe(listener: () => void): () => void;
      getSnapshot(): ListingStatus;
      retry(): Promise<void>;
    };
  }
}

const initial: ListingStatus = {
  now: null, loading: true, unavailable: false, withdrawnIds: new Set(), activeGuideIds: null
};
let fallback = initial;

function subscribe(listener: () => void) {
  if (window.GTAListingStatus) return window.GTAListingStatus.subscribe(listener);
  let remove: (() => void) | undefined;
  const ready = () => {
    clearTimeout(timeout);
    remove = window.GTAListingStatus?.subscribe(listener);
    listener();
  };
  const timeout = window.setTimeout(() => { fallback = { ...initial, loading: false, unavailable: true, now: Date.now() }; listener(); }, 10000);
  document.addEventListener("gta-listing-status-ready", ready, { once: true });
  return () => {
    clearTimeout(timeout);
    document.removeEventListener("gta-listing-status-ready", ready);
    remove?.();
  };
}

const server = () => initial;
const read = () => window.GTAListingStatus?.getSnapshot() ?? fallback;

export function useListingStatus(): ListingStatus {
  return useSyncExternalStore(subscribe, read, server);
}

export function retryListingStatus() {
  if (window.GTAListingStatus) void window.GTAListingStatus.retry();
  else window.location.reload();
}

export function isGuideEntryActive(id: string, status: ListingStatus) {
  return !status.loading && !status.unavailable && !status.withdrawnIds.has(id)
    && (status.activeGuideIds === null || status.activeGuideIds.has(id));
}
