"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getCuratedYouthCatalogue } from "@/lib/highSchool/curatedCatalogue";
import type { Pathway } from "@/lib/highSchool/model";
import type { LanguageCode } from "@/lib/types";
import { GtaArtwork } from "../GtaArtwork";
import { HighSchoolDiscovery } from "./HighSchoolDiscovery";
import { HoursNotebook } from "./HoursNotebook";
import "./HighSchool.css";

const pathways = [
  { id: "volunteer", title: "Volunteer", text: "Local roles and school hours", role: "volunteer" },
  { id: "learning", title: "Learn & create", text: "Projects, tutoring and events", role: "library" },
  { id: "leadership-careers", title: "Leadership & careers", text: "Mentors and career talks", role: "ideas" },
  { id: "funding", title: "Scholarships & support", text: "Awards, bursaries and grants", role: "school" }
] as const;
type View = Pathway | "hours" | "guidance";
const catalogue = getCuratedYouthCatalogue();
export function HighSchoolHub({ initialPathway = "volunteer", context, language = "en" }: { initialPathway?: "volunteer" | "leadership-careers"; context?: "coop-shsm"; language?: LanguageCode }) {
  const [view, setView] = useState<View>(initialPathway);
  const [now, setNow] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  const [draftDirty, setDraftDirty] = useState(false);
  const [notebookBusy, setNotebookBusy] = useState(false);
  const [pendingView, setPendingView] = useState<View | "activities" | null>(null);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => { if (leaving) window.location.assign("/high-school/activities/"); }, [leaving]);
  const sectionHeading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const discardPrompt = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => { if (pendingView) discardPrompt.current?.focus(); }, [pendingView]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("pathway");
    if ([...pathways.map(p => p.id), "hours", "guidance"].includes(requested as View)) setView(requested as View);
    const clock = () => setNow(new Date().toISOString());
    const connection = () => setOffline(!navigator.onLine);
    clock(); connection();
    const timer = window.setInterval(clock, 60000);
    window.addEventListener("online", connection); window.addEventListener("offline", connection); document.addEventListener("visibilitychange", clock);
    return () => { window.clearInterval(timer); window.removeEventListener("online", connection); window.removeEventListener("offline", connection); document.removeEventListener("visibilitychange", clock); };
  }, []);
  useEffect(() => { if (focusNext.current) { sectionHeading.current?.focus(); focusNext.current = false; } }, [view]);
  const dirtyChanged = useCallback((dirty: boolean) => setDraftDirty(dirty), []);
  const busyChanged = useCallback((busy: boolean) => setNotebookBusy(busy), []);
  const activate = (next: View) => {
    focusNext.current = true; setView(next); setPendingView(null); setDraftDirty(false);
    const url = new URL(window.location.href); url.searchParams.set("pathway", next); window.history.replaceState(window.history.state, "", url);
  };
  const navigate = (next: View) => {
    if (next === view || notebookBusy) return;
    if (draftDirty) { lastTrigger.current = document.activeElement as HTMLElement; setPendingView(next); return; }
    activate(next);
  };
  const title = view === "hours" ? "Hours notebook" : view === "guidance" ? "Before you begin volunteering" : pathways.find(p => p.id === view)!.title;
  return <section className="hs-hub" id="discover" aria-labelledby="hs-title" lang="en">
    <header className="hs-intro"><GtaArtwork role="school" illustration /><div><h1 id="hs-title">High school</h1><p>Find a role, learn a skill or plan for college and university.</p></div></header>
    {context === "coop-shsm" && <p className="hs-notice">Co-op and SHSM are school-coordinated pathways. These are related programmes and guidance, not confirmed co-op placements or SHSM credit. Ask your school coordinator about eligible placements and requirements.</p>}
    <nav className="hs-pathways" aria-label="Student pathways"><ul>{pathways.map(path => <li key={path.id}><button type="button" disabled={notebookBusy} aria-pressed={view === path.id} onClick={() => navigate(path.id)}><GtaArtwork role={path.role} illustration /><span><strong>{path.title}</strong><span>{path.text}</span></span></button></li>)}</ul></nav>
    <div className="hs-utility-links"><button className="soft-button" type="button" disabled={notebookBusy} aria-pressed={view === "hours"} onClick={() => navigate("hours")}><GtaArtwork role="calendar" />Hours notebook</button><button className="soft-button" type="button" disabled={notebookBusy} aria-pressed={view === "guidance"} onClick={() => navigate("guidance")}><GtaArtwork role="about" />What counts?</button><a href="/high-school/activities/" onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (notebookBusy) { event.preventDefault(); return; }
        if (draftDirty) { event.preventDefault(); lastTrigger.current = event.currentTarget; setPendingView("activities"); }
      }}>Teen activities</a></div>
    {pendingView && <div className="hs-notice" ref={discardPrompt} tabIndex={-1} role="group" aria-label="Leave unsaved notebook draft"><p>Your notebook draft is not saved. Discard it and change sections?</p><div className="hs-actions"><button className="soft-button" type="button" onClick={() => { if (pendingView === "activities") setLeaving(true); else activate(pendingView); }}>Discard draft and continue</button><button className="soft-button" type="button" onClick={() => { setPendingView(null); lastTrigger.current?.focus(); }}>Keep editing</button></div></div>}
    {offline && <p className="hs-notice" role="status">You appear to be offline. These are previously reviewed source details; current openings and provider links cannot be confirmed online. Saved notebook entries can still work when browser storage is available.</p>}
    <div className="hs-current-section"><h2 ref={sectionHeading} tabIndex={-1}>{title}</h2>
      {language !== "en" && <p className="hs-language-note" lang="en">This student content is currently available in English.</p>}
      {leaving ? <p role="status">Opening teen activities…</p> : view === "hours" ? <HoursNotebook onDirtyChange={dirtyChanged} onBusyChange={busyChanged} /> : view === "guidance" ? <div className="hs-guidance">
        <p>Ontario high school students usually need 40 hours of community involvement to graduate. You can start in the summer before Grade 9.</p>
        <ol>
          <li><strong>Before you sign up</strong>, ask your school if the activity counts and get its form.</li>
          <li><strong>Ask the organizer</strong> what you’ll do, how long each shift is and who can confirm your hours. Check travel, equipment and screening costs.</li>
          <li><strong>After each shift</strong>, record the time you actually worked. Get the required signatures, including a parent or guardian’s if you’re under 18. Submit your school’s form.</li>
        </ol>
        <div className="hs-actions">
          <button type="button" className="primary-button" onClick={() => navigate("hours")}>Open hours notebook</button>
          <a href="https://www.ontario.ca/page/get-your-high-school-volunteer-hours">Read Ontario’s requirements</a>
        </div>
      </div> : now ? <HighSchoolDiscovery key={view} listings={catalogue.listings} catalogueState={catalogue.state} pathway={view} now={now} /> : <p role="status">Checking source review dates…</p>}
    </div>
  </section>;
}
