"use client";
import { useCallback, useEffect, useState } from "react";
import { loadLibraryCatalog } from "@/lib/libraryCatalog";
import type { Opportunity } from "@/lib/types";

const local = process.env.NEXT_PUBLIC_STEM_LOCAL === "1";
type IndexReview = { held: Set<string>; checkedAt: string | null };
const unmodified: IndexReview = { held: new Set(), checkedAt: null };

async function readReview(signal: AbortSignal): Promise<IndexReview> {
  if (!local) return unmodified;
  const response = await fetch("/api/library/review", { cache: "no-store", signal });
  if (!response.ok) throw new Error("Library review unavailable");
  const review = await response.json();
  if (!Array.isArray(review?.held) || !review.held.every((id:unknown) =>
      typeof id === "string" && /^(?:tpl|markham)-rss-[a-f0-9]{24}$/.test(id)) ||
      !(review.checkedAt === null || (typeof review.checkedAt === "string" && Number.isFinite(Date.parse(review.checkedAt))))) {
    throw new Error("Invalid library review");
  }
  return { held: new Set<string>(review.held), checkedAt: review.checkedAt };
}

export function useLibraryCatalog() {
  const [catalog, setCatalog] = useState<{ events: Opportunity[]; revision?: string }>({ events: [] });
  const [review, setReview] = useState<IndexReview | undefined>(local ? undefined : unmodified);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    const reviewReady = readReview(controller.signal).then(snapshot => {
      if (!controller.signal.aborted) setReview(snapshot);
    });
    const catalogReady = loadLibraryCatalog(controller.signal).then(snapshot => {
      if (!controller.signal.aborted) setCatalog(snapshot);
    });
    Promise.all([reviewReady, catalogReady]).then(() => {
      if (!controller.signal.aborted) setStatus("ready");
    }).catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, [attempt]);
  const retry = useCallback(() => setAttempt(value => value + 1), []);
  return { events: catalog.events, revision: status === "ready" ? catalog.revision : undefined, status, retry, review };
}
