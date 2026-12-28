"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bookmark, BookOpenCheck, CalendarDays, ChevronDown, CircleHelp, GraduationCap, HandHeart, Lightbulb, NotebookPen, ArrowUpRight } from "lucide-react";
import { Neighbourhood } from "../SeasonalScene";
import { StudentArtwork } from "./StudentArtwork";
import { PlanFeedback, StudentPlan, useStudentService } from "./StudentPlan";
import { evaluateYouthListing, type Pathway } from "@/lib/highSchool/model";
import { isGuideEntryActive, retryListingStatus, useListingStatus } from "../useListingStatus";
import type { LanguageCode } from "@/lib/types";

import { HighSchoolDiscovery } from "./HighSchoolDiscovery";
import { HoursNotebook } from "./HoursNotebook";
import "./HighSchool.css";
import "./Student.css";

const pathways = [
  { id:"volunteer", label:"Volunteering", icon:HandHeart },
  { id:"funding", label:"Scholarships", icon:GraduationCap },
  { id:"plan", label:"My plan", icon:Bookmark },
  { id:"learning", label:"Learn & create", icon:Lightbulb },
  { id:"leadership-careers", label:"Leadership & careers", icon:BookOpenCheck },
] as const;
type View = Pathway | "hours" | "guidance" | "plan";
const intro:Record<View,[string,string]> = {
  volunteer:["Volunteering","Find a local role and track your school hours."],
  funding:["Scholarships & awards","Check eligibility, award amounts and deadlines."],
  learning:["Learn & create","Try a new skill with projects, workshops and tutoring."],
  "leadership-careers":["Leadership & careers","Explore career paths and connect with a mentor."],
  guidance:["What counts?","Check your school’s requirements before you volunteer."],
  hours:["Hours notebook","Log the time you volunteered and export your own record."],
  plan:["My plan","Keep your favourite opportunities and follow-up dates together."]
};
export function HighSchoolHub({ initialPathway = "volunteer", context, language = "en" }: { initialPathway?: "volunteer" | "leadership-careers"; context?: "coop-shsm"; language?: LanguageCode }) {
  const [view, setView] = useState<View>(initialPathway);
  const planDirty = () => !!document.querySelector(".student-plan-item form[data-unsaved=true]");
  const listingStatus = useListingStatus();
  const now = listingStatus.now === null ? null : new Date(listingStatus.now).toISOString();
  const [offline, setOffline] = useState(false);
  const [draftDirty, setDraftDirty] = useState(false);
  const [notebookBusy, setNotebookBusy] = useState(false);
  const [pendingView, setPendingView] = useState<View | "activities" | null>(null);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => { if (leaving) window.location.assign("/high-school/activities/"); }, [leaving]);
  const service = useStudentService();
  const currentListings = useMemo(() => service.catalogue.listings.filter(row => {
    if (!now || !isGuideEntryActive(row.id, listingStatus)) return false;
    const decision = evaluateYouthListing(row, { now });
    return decision.reviewed && !["closed", "conflicting"].includes(decision.effectiveStatus);
  }), [service.catalogue.listings, listingStatus, now]);
  const [dates,setDates] = useState(false);
  const [more,setMore] = useState(false);
  const sectionHeading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const discardPrompt = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => { if (pendingView) discardPrompt.current?.focus(); }, [pendingView]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("pathway");
    if ([...pathways.map(p => p.id), "hours", "guidance"].includes(requested as View)) setView(requested as View);
    const connection = () => setOffline(!navigator.onLine);
    connection();
    window.addEventListener("online", connection);
    window.addEventListener("offline", connection);
    return () => {
      window.removeEventListener("online", connection);
      window.removeEventListener("offline", connection);
    };
  }, []);
  useEffect(() => { if (focusNext.current) { sectionHeading.current?.focus(); focusNext.current = false; } }, [view]);
  const dirtyChanged = useCallback((dirty: boolean) => setDraftDirty(dirty), []);
  const busyChanged = useCallback((busy: boolean) => setNotebookBusy(busy), []);
  const activate = (next: View) => {
    focusNext.current = true; setMore(false); setDates(false); setView(next); setPendingView(null); setDraftDirty(false);
    const url = new URL(window.location.href); url.searchParams.set("pathway", next); url.searchParams.delete("find"); url.hash = ""; window.history.replaceState(window.history.state, "", url);
  };
  const navigate = (next: View) => {
    if (next === view || notebookBusy) return;
    if (draftDirty || planDirty()) { lastTrigger.current = document.activeElement as HTMLElement; setPendingView(next); return; }
    activate(next);
  };
  useEffect(() => {
    if ((!draftDirty && view !== "plan") || leaving) return;
    const warn = (event:BeforeUnloadEvent) => { if (!draftDirty && !planDirty()) return; event.preventDefault(); event.returnValue = true; };
    window.addEventListener("beforeunload",warn);
    return () => window.removeEventListener("beforeunload",warn);
  },[draftDirty,view,leaving]);
  const [title,description] = intro[view];
  const status = listingStatus.loading ? "preparing" : service.catalogue.state;
  return <section className="hs-hub" id="discover" aria-labelledby="hs-title" lang="en" dir="ltr">
    <nav className="student-paths" aria-label="Student pathways" data-expanded={more}>
      {pathways.map(({id,label,icon:Icon}) =>
        <Fragment key={id}><button type="button" className={"path-"+id} disabled={notebookBusy} aria-pressed={view === id}
          onClick={()=>navigate(id)}><Icon aria-hidden size={20}/><span>{label}</span>
          {id==="plan" && !!service.items.length && <b>{service.items.length}</b>}</button>
          {id==="plan" && <button type="button" className="more-paths" aria-expanded={more} onClick={()=>setMore(!more)}>More<ChevronDown size={16} aria-hidden /></button>}
        </Fragment>)}

      <a href="/high-school/activities/" onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (notebookBusy) { event.preventDefault(); return; }
        if (draftDirty || planDirty()) { event.preventDefault(); lastTrigger.current = event.currentTarget; setPendingView("activities"); }
      }}>Teen activities <ArrowUpRight aria-hidden size={17}/></a>
    </nav>
    <header className="student-intro">
      <Neighbourhood />
      <StudentArtwork kind={view}/>
      <div className="student-copy">
        <h1 ref={sectionHeading} tabIndex={-1} id="hs-title">{title}</h1>
        <p>{description}</p>
        <div className="student-actions">
          {view === "funding" ? <>
            <button type="button" onClick={() => navigate("plan")}><Bookmark size={18} aria-hidden/>My plan</button>
            <button type="button" onClick={()=>setDates(v=>!v)} aria-pressed={dates}><CalendarDays size={18} aria-hidden/>{dates ? "All awards" : "Key dates"}</button>
          </> : <>
            {view !== "hours" && <button type="button" disabled={notebookBusy} onClick={()=>navigate("hours")}><NotebookPen size={18} aria-hidden/>Hours notebook</button>}
            {view === "guidance" || view === "hours" ? <button type="button" disabled={notebookBusy} onClick={()=>navigate("volunteer")}><HandHeart size={18} aria-hidden/>Volunteering</button> :
              <button type="button" onClick={()=>navigate(view==="volunteer" ? "guidance":"funding")}>{view==="volunteer" ? <><CircleHelp size={18} aria-hidden/>What counts?</> : <><GraduationCap size={18} aria-hidden/>Scholarships</>}</button>}
          </>}
        </div>
      </div>
    </header>
    {context === "coop-shsm" && <p className="hs-notice">Co-op and SHSM are school-coordinated pathways. Ask your school about eligible placements and credits before applying.</p>}
    <PlanFeedback service={service}/>
    {pendingView && <div className="hs-notice" ref={discardPrompt} tabIndex={-1} role="group" aria-label="Leave unsaved changes"><p>{view==="plan" ? "Your plan has unsaved changes." : "Your notebook draft is not saved."} Discard changes and switch sections?</p><div className="hs-actions"><button className="soft-button" type="button" onClick={() => { if (pendingView === "activities") { setDraftDirty(false); setLeaving(true); } else activate(pendingView); }}>Discard draft and continue</button><button className="soft-button" type="button" onClick={() => { setPendingView(null); lastTrigger.current?.focus(); }}>Keep editing</button></div></div>}
    {offline && <p className="hs-notice" role="status">You appear to be offline. These are previously reviewed source details; current openings and provider links cannot be confirmed online. Saved notebook entries can still work when browser storage is available.</p>}
    {listingStatus.unavailable && view !== "hours" && view !== "guidance" &&
      <div className="hs-notice" role="status">
        <p>We couldn’t confirm current listings. Your plan and hours are safe.</p>
        <button type="button" className="hs-clear" onClick={retryListingStatus}>Check again</button>
      </div>}
    <div className="hs-current-section">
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
      </div> : now && view === "plan" ? <StudentPlan service={service} status={listingStatus} now={now} explore={()=>navigate("volunteer")} /> :
       now && view !== "plan" ? <HighSchoolDiscovery key={view} dates={dates} listings={currentListings} service={service} catalogueState={status} pathway={view} now={now} /> : <p role="status">Checking source review dates…</p>}
    </div>
  </section>;
}
