"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bookmark, BookmarkCheck, CalendarPlus, Trash2 } from "lucide-react";
import { parseYouthCatalogue, type YouthListing } from "@/lib/highSchool/model";
import { planKey, readBrowserPlan, readPlanItems, updateBrowserPlan } from "@/lib/highSchool/browserPlan";
import { isGuideEntryActive, type ListingStatus } from "@/components/useListingStatus";
import { calendarFile, datesFor, prettyDay, torontoDay, type PlanItem } from "@/lib/highSchool/planning";
import { studentResults, blankStudentFilters, followUpNote } from "@/lib/highSchool/studentResults";

const localPreview = process.env.NEXT_PUBLIC_STEM_LOCAL === "1";
const url = "/api/student/plan";
async function json(path:string, init?:RequestInit) {
  const r = await fetch(path,{ cache:"no-store", signal:AbortSignal.timeout(8000), ...init });
  if (r.status === 428) throw new Error("Allow cookies for this site, then reload to save your plan.");
  if (!r.ok) throw new Error("We couldn’t reach your student plan. Check your connection and try again.");
  return r.json();
}
async function loadCatalogue() {
  const rows = localPreview
    ? (await json("/api/student/catalogue")).listings
    : await json("/student-opportunities.json", { credentials: "omit" });
  const now = Date.now();
  return parseYouthCatalogue(rows).filter(row => row.reviewStatus === "approved" && Date.parse(row.checkedAt) <= now);
}
async function loadPlan() {
  return localPreview ? readPlanItems((await json(url)).items) : readBrowserPlan(window.localStorage);
}

export function useStudentService() {
  const [catalogue,setCatalogue] = useState<{state:"preparing"|"ready"|"error";listings:YouthListing[]}>({state:"preparing",listings:[]});
  const [items,setItems] = useState<PlanItem[]>([]);
  const [ready,setReady] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const lock = useRef(false);
  const last = useRef(0);
  const load = useCallback(async () => {
    if (lock.current) return;
    const id = ++last.current;
    setError(""); setNotice("");
    await Promise.all([
      loadCatalogue().then(listings => {
        if (id === last.current) setCatalogue({state:"ready",listings});
      }).catch(() => {
        if (id === last.current) setCatalogue({state:"error",listings:[]});
      }),
      loadPlan().then(plan => {
        if (id === last.current) { setItems(plan); setReady(true); }
      }).catch(() => {
        if (id === last.current) { setReady(false); setError(localPreview ? "Your plan couldn’t load. You can still browse." : "Your plan couldn’t load. Check that this browser allows site storage. You can still browse."); }
      })
    ]);
  },[]);
  useEffect(() => {
    void load();
    const sync = () => {
      if (!document.hidden && !document.querySelector(".student-plan-item form[data-unsaved=true]")) void load();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === planKey || event.key === null) sync();
    };
    if (!localPreview) window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange",sync);
    return () => {
      ++last.current;
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange",sync);
    };
  },[load]);
  async function update(id: string, change: Omit<PlanItem,"id"> | null) {
    if (lock.current || !ready) return;
    lock.current = true;
    ++last.current;
    setBusy(true); setError(""); setNotice("");
    const existing = items.find(item=>item.id === id);
    try {
      if (localPreview) {
        const data = await json(url+"/"+encodeURIComponent(id), change ?
          {method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(change)} : {method:"DELETE"});
        setItems(readPlanItems(data.items));
      } else {
        setItems(updateBrowserPlan(window.localStorage, id, change, existing));
      }
      setNotice(!change ? "Removed from My plan." : existing ? "Plan updated." : "Saved to My plan.");
    } catch(e) {
      if (e instanceof Error && /^(Allow cookies|Your plan changed in another tab)/.test(e.message)) setError(e.message);
      else setError(localPreview ? "We couldn’t save that change. Reload your plan and try again." : "This browser couldn’t save that change. Check available space and site storage permissions, then try again.");
    } finally { lock.current = false; setBusy(false); }
  }
  return {catalogue,items,ready,busy,notice,error,load,update};
}
export type StudentService = ReturnType<typeof useStudentService>;

export function PlanFeedback({service}:{service:StudentService}) {
  return <>{(service.error || service.catalogue.state === "error") &&
    <div className="hs-notice" role="alert">{service.error || "Student listings couldn’t load."} <button type="button" className="hs-clear" onClick={service.load}>Try again</button></div>}
    <span className="sr-only" role="status">{service.notice}</span></>;
}

export function PlanButton({row,service,full=false}:{row:YouthListing;service:StudentService;full?:boolean}) {
  const current = service.items.find(item=>item.id === row.id);
  const Icon = current ? BookmarkCheck : Bookmark;
  const label = current ? "Saved in My plan" : "Save to My plan";
  return <button type="button" className={"student-save"+(full?" save-wide":"")} aria-label={label+" · "+row.title}
    title={current?"Remove from My plan":label} aria-pressed={!!current} disabled={!service.ready || service.busy}
    onClick={()=>service.update(row.id,current ? null : {stage:"saved",reminder:null})}>
    <Icon size={21} aria-hidden />{full && (current ? "Saved in My plan" : label)}
  </button>;
}

function PlanRow({item,row,service,now}:{item:PlanItem;row?:YouthListing;service:StudentService;now:string}) {
  const [confirm,setConfirm] = useState(false);
  const [date,setDate] = useState(item.reminder ?? "");
  const [stage,setStage] = useState(item.stage);
  const dirty = (date||null) !== item.reminder || stage !== item.stage;
  const intakeEnded = row?.availability.closesAt && Date.parse(row.availability.closesAt)<=Date.parse(now);
  const next = row && datesFor(row).find(day=>day.date>=torontoDay(now) &&
    (!intakeEnded || day.date > torontoDay(row.availability.closesAt!)));
  const download = () => {
    if (!row || !item.reminder) return;
    const href = URL.createObjectURL(new Blob([calendarFile(row,item.reminder,new Date(now))],{type:"text/calendar;charset=utf-8"}));
    const link = document.createElement("a");
    link.href=href; link.download="GTA-Free-STEM-follow-up.ics"; link.click();
    setTimeout(()=>URL.revokeObjectURL(href),1000);
  };
  return <li className="student-plan-item">
    <div>
      <p className="hs-provider">{row?.provider ?? "No current listing"}</p>
      <h3>{row ? <a href={row.sourceUrl}>{row.title} <ArrowUpRight size={18} aria-hidden /></a> : "This saved listing needs review or has closed."}</h3>
      {intakeEnded && row && <p>{followUpNote(row)}</p>}
      {next && <p>{next.label} · {prettyDay(next.date)}</p>}
      {!row && <p>Check with the provider before making plans. Your saved progress is still here.</p>}
    </div>
    <form data-unsaved={dirty} onSubmit={event=>{event.preventDefault(); void service.update(item.id,{stage,reminder:date||null});}}>
      <label>Progress<select value={stage} onChange={e=>setStage(e.target.value as PlanItem["stage"])} disabled={service.busy || !row}>
        <option value="saved">Saved</option><option value="preparing">Preparing</option><option value="applied">Applied</option>
      </select></label>
      <label>Follow-up date<input type="date" value={date} min="1900-01-01" max="9999-12-31" disabled={service.busy || !row} onChange={e=>setDate(e.target.value)} /></label>
      <button type="submit" className="primary-button" disabled={!dirty || service.busy || !row}>Update plan</button>
    </form>
    <div className="plan-tools">
      {row && item.reminder && <button type="button" className="hs-clear" onClick={download} disabled={dirty}><CalendarPlus size={18} aria-hidden />Download calendar event</button>}
      {!confirm ? <button type="button" className="hs-clear" disabled={service.busy} onClick={()=>setConfirm(true)}><Trash2 size={17} aria-hidden />Remove</button> :
        <><span>Remove this item?</span><button type="button" className="hs-clear" onClick={()=>service.update(item.id,null)} disabled={service.busy}>Yes, remove</button>
        <button type="button" className="hs-clear" onClick={()=>setConfirm(false)}>Cancel</button></>}
    </div>
  </li>;
}
export function StudentPlan({service,now,explore,status}:{service:StudentService;now:string;explore:()=>void;status?:ListingStatus}) {
  if (status?.loading) return <p role="status">Checking saved items…</p>;
  const listings = service.catalogue.listings.filter(row => !status || isGuideEntryActive(row.id, status));
  const checkedAt = status?.now ? new Date(status.now).toISOString() : now;
  const current = new Map<string, YouthListing>();
  for (const path of ["volunteer","learning","leadership-careers","funding"] as const) {
    const {matches,followUps} = studentResults(listings,path,checkedAt,blankStudentFilters);
    for (const {row} of [...matches,...followUps]) current.set(row.id,row);
  }
  if (!service.ready || service.catalogue.state !== "ready") return service.error || service.catalogue.state === "error" ? null : <p role="status">Checking saved items…</p>;
  return <section className="student-plan">
    <h2>{service.items.length ? "Saved opportunities" : "Your plan is empty"}</h2>
    {!service.items.length ? <><p>Use the bookmark beside a role, scholarship or guide to save it here.</p>
      <button type="button" className="primary-button" onClick={explore}>Explore volunteering</button></> :
      <><p>Choose a follow-up date and update your plan to download a calendar event. The site won’t send reminders or submit applications.</p>
        <ul>{[...service.items].sort((a,b)=>(a.reminder ?? "z").localeCompare(b.reminder ?? "z")).map(item=>
          <PlanRow key={[item.id,item.stage,item.reminder].join(":")} {...{service,item}} now={checkedAt} row={current.get(item.id)} />)}</ul></>}
    <p className="plan-privacy">{localPreview
      ? "Your plan is saved on this Mac and linked to this browser by a cookie. Clearing cookies removes access. Hours notebook entries stay in your browser."
      : "Your plan and hours notebook stay in this browser on this device. Clearing this site’s data removes them."}</p>
  </section>;
}
