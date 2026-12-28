"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, CalendarPlus, ChevronDown, CircleCheck, UsersRound } from "lucide-react";
import { currentProgram, type OrganizerProgram } from "@/lib/community";
import { createCalendarFile } from "@/lib/utils";
import { GtaArtwork } from "./GtaArtwork";
import { isGuideEntryActive, useListingStatus } from "./useListingStatus";
import "./OrganizerPicks.css";

const zone="America/Toronto";
const day=new Intl.DateTimeFormat("en-CA",{timeZone:zone,month:"short",day:"numeric"});
const date=new Intl.DateTimeFormat("en-CA",{timeZone:zone,weekday:"short",month:"short",day:"numeric"});
const clock=new Intl.DateTimeFormat("en-US",{timeZone:zone,hour:"numeric",minute:"2-digit"});
function shortTime(value:string) {return clock.format(new Date(value)).replace(":00 "," ").toLowerCase();}
function when(row:OrganizerProgram) {
  return date.format(new Date(row.startDate))+" · "+shortTime(row.startDate)+" – "+shortTime(row.endDate);
}

export function usePrograms() {
  const [programs,setPrograms]=useState<OrganizerProgram[]>([]);
  const [status,setStatus]=useState<"loading"|"ready"|"unavailable">("loading");
  const [retry,setRetry]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    const limit=window.setTimeout(()=>controller.abort("timeout"),8000);
    let live=true;
    const url=process.env.NEXT_PUBLIC_STEM_LOCAL==="1"?"/api/community":"/organizer-programs.json";
    setStatus("loading");
    fetch(url,{cache:"no-store",credentials:"omit",signal:controller.signal}).then(async r=>{
      if(!r.ok)throw new Error();
      const data=await r.json();
      if(!Array.isArray(data.programs))throw new Error();
      if(live) {
        setPrograms(data.programs.filter((p:OrganizerProgram)=>p.id?.startsWith("community-") &&
          /^https:\/\/(?:guild\.host\/events|rascto\.ca\/events|blackboyscode\.ca\/programs)\/[a-z0-9-]+\/?$/.test(p.sourceUrl) &&
          (!p.postUrl || /^https:\/\/bsky\.app\/profile\/[\w.-]+\/post\/[a-z2-7]{13}$/.test(p.postUrl))));
        setStatus("ready");
      }
    }).catch(()=>{ if(live) {setPrograms([]);setStatus("unavailable");} }).finally(()=>window.clearTimeout(limit));
    return ()=>{live=false;controller.abort();window.clearTimeout(limit);};
  },[retry]);
  const review = useListingStatus();
  const active = useMemo(() => programs.filter(row => isGuideEntryActive(row.id, review)
    && review.now !== null && currentProgram(row, review.now)), [programs,review]);
  return { programs:active,status,retry:()=>setRetry(n=>n+1) };
}

function calendar(row:OrganizerProgram) {
  const file=createCalendarFile({...row,address:row.where,registrationUrl:row.sourceUrl,
    summary:row.description+" "+row.nextStep,freeStatusProof:"Free admission listed on the organizer page."});
  const url=URL.createObjectURL(new Blob([file],{type:"text/calendar;charset=utf-8"}));
  const link=document.createElement("a");
  link.href=url;link.download=row.id+".ics";
  document.body.append(link);link.click();link.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}

type Props={items:OrganizerProgram[];saved?:string[];onSave?:(item:OrganizerProgram)=>void};
function Rows({items,saved,onSave}:Props){
  return <div className="org-grid">
    {items.map(item=>{
      const kept=saved?.includes(item.id)??false;
      return <article className="org-row" key={item.id} data-program={item.id}>
        <div className="org-top">
          <GtaArtwork role={item.artwork} illustration />
          <div>
            <p className="org-date"><time dateTime={item.startDate}>{when(item)}</time></p>
            <h3>{item.title}</h3>
            <p className="org-provider">{item.provider}</p>
          </div>
          {onSave && <button className="org-save" data-science-press type="button" aria-label={"Save "+item.title} aria-pressed={kept} onClick={()=>onSave(item)}>
            <Bookmark size={20} fill={kept?"currentColor":"none"} aria-hidden />
          </button>}
        </div>
        <p className="org-place"><b>{item.format}</b> · {item.where}</p>
        <p className="org-who">{item.audience}</p>
        {item.applyBy && <p className="org-close">Register by <time dateTime={item.applyBy}>{day.format(new Date(item.applyBy))} at {shortTime(item.applyBy)}</time></p>}
        <details className="org-more">
          <summary>What you’ll do <ChevronDown size={17} aria-hidden /></summary>
          <p>{item.description}</p>
          {item.series && <p><strong>{item.series}</strong></p>}
          <p>{item.nextStep}</p>
          <div className="org-proof"><CircleCheck aria-hidden size={17} /><span>Organizer page checked {day.format(new Date(item.checkedAt))}.{item.postUrl && <> Found through <a href={item.postUrl} rel="noreferrer" target="_blank">the organizer’s Bluesky post</a>.</>}</span></div>
          <div className="org-actions">
            <a href={item.sourceUrl} target="_blank" rel="noreferrer" aria-label={"Open "+item.provider+" page for "+item.title}>Organizer page <ArrowUpRight size={17} aria-hidden /></a>
            <button type="button" onClick={()=>calendar(item)}><CalendarPlus size={17} aria-hidden />{item.series?"Add first session":"Add to calendar"}</button>
          </div>
        </details>
      </article>;
    })}
  </div>;
}

export function OrganizerPicks({expand,...props}: Props&{expand:boolean}) {
  const [open,setOpen]=useState(expand);
  useEffect(()=>{setOpen(expand);},[expand]);
  if(!props.items.length)return null;
  return <div className="org-panel" lang="en" dir="ltr">
    <button type="button" className="org-toggle" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-controls="org-items">
      <UsersRound size={19} aria-hidden />
      {props.items.length} community {props.items.length===1?"program":"programs"}
      <ChevronDown aria-hidden size={18} />
    </button>
    <div id="org-items" hidden={!open}>
      <p>Free to join. Times are local to Toronto. The map shows library locations.</p>
      <Rows {...props} />
    </div>
  </div>;
}

export function HomePrograms() {
  const {programs:items}=usePrograms();
  if(!items.length)return null;
  return <section className="org-home" aria-labelledby="org-heading" lang="en" dir="ltr">
    <div className="org-heading"><h2 id="org-heading">From local organizers</h2>
      <a href="/opportunities/#community">Browse &amp; save <ArrowUpRight size={17} aria-hidden /></a></div>
    <p>Free to join. Times are local to Toronto. Check with the organizer for available spots.</p>
    <Rows items={items} />
  </section>;
}
