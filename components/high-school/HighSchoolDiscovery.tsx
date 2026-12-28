"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Search, SlidersHorizontal, CalendarDays, MapPin, Users, Clock, CircleCheck, GraduationCap, X } from "lucide-react";
import { volunteerInterests, type Pathway, type YouthListing } from "@/lib/highSchool/model";
import { blankStudentFilters, followUpNote, studentRegions, studentResults, type StudentFilters } from "@/lib/highSchool/studentResults";
import { adviceGroup, groupsFor, listingAdvice } from "@/lib/highSchool/advice";
import { PlanButton, type StudentService } from "./StudentPlan";
import { GtaArtwork } from "../GtaArtwork";
import { datesFor, displayGrades, prettyDay, torontoDay } from "@/lib/highSchool/planning";
import { YouthListingDetail } from "./YouthListingDetail";

function location(row: YouthListing) {
  const place = row.regions?.length === studentRegions.length ? "Across the GTA" : row.regions?.join(", ");
  const format = row.delivery === "virtual" ? "Online" : row.delivery === "in-person" ? "In person" : row.delivery === "hybrid" ? "Online & in person" : "";
  return [place, format].filter(Boolean).join(" · ");
}

function topicFor(row:YouthListing) {
  if (row.listingKind === "resource" || row.listingKind === "provider-directory") return "library";
  if (row.pathway === "funding") return row.id.startsWith("explora") ? "science" : row.id.startsWith("shad") ? "engineering" : "school";
  switch (row.interests?.[0]) {
    case "Nature & animals": return "nature";
    case "Art & media": return "art";
    case "Technology": return "code";
    case "Tutoring": return "library";
    case "Leadership": return "ideas";
    default: return row.pathway === "learning" ? "science" : "volunteer";
  }
}

export function HighSchoolDiscovery({ listings, pathway, now, catalogueState, service, dates=false }: { service?:StudentService; dates?:boolean; listings: YouthListing[]; pathway: Pathway; now: string; catalogueState: "preparing" | "ready" | "error" }) {
  const [filters, setFilters] = useState(blankStudentFilters);
  useEffect(()=>{
    const params=new URLSearchParams(window.location.search);
    const query=params.get("find")?.slice(0,120).trim();
    if(query && params.get("pathway")===pathway)setFilters(old=>({...old,query}));
  },[pathway]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  function show(row:YouthListing, button:HTMLButtonElement) {
    trigger.current = button;
    setSelected(row.id);
  }
  function close() {
    setSelected(null);
    requestAnimationFrame(()=>trigger.current?.isConnected ? trigger.current.focus({preventScroll:true}) : results.current?.focus());
  }
  const funding = pathway === "funding";
  const results = useRef<HTMLDivElement>(null);
  const isVolunteer = pathway === "volunteer";
  const { validAge, matches, totals, previous, followUps } = useMemo(() => studentResults(listings, pathway, now, filters), [listings, pathway, now, filters]);
  const update = (patch: Partial<StudentFilters>) => setFilters(old => ({ ...old, ...patch }));
  const count = matches.length;
  const active = Object.entries(filters).filter(([key, value]) => key !== "query" && value).length;
  const reset = () => { setFilters(blankStudentFilters); document.getElementById("hs-query")?.focus(); };
  const goToResults = () => { setFiltersOpen(false); requestAnimationFrame(() => results.current?.focus()); };
  const detail = matches.find(item=>item.row.id === selected)?.row;
  useEffect(() => {
    if (selected && !detail) {
      setSelected(null);
      results.current?.focus({ preventScroll: true });
    }
  }, [selected, detail]);
  const today = torontoDay(now);
  const calendar = matches.flatMap(({row}) => datesFor(row).filter(d=>d.date >= today).map(d=>({...d,row})))
    .sort((a,b)=>a.date.localeCompare(b.date));
  const upcoming = matches.filter(({ decision }) => decision.effectiveStatus === "upcoming");
  const grouping = matches.filter(item => !upcoming.includes(item));
  const shortLabels: Record<string,string> = {
    direct:"Roles & projects", match:"Volunteer matching", group:"Group roles", inquiry:"Ask about openings", guide:funding?"Funding guides":"Guides & directories",
    scholarship:"Awards & bursaries", admission:"Entrance awards", competition:"Contests & prizes", aid:"Program fee aid"
  };
  const sections = groupsFor(pathway).map(([key, label]) =>
    [key, key === "direct" ? "Volunteer roles & projects" : label] as const);
  const sectionRows = (name:string) => {
    const rows = grouping.filter(({row})=>adviceGroup(row)===name);
    if (funding && !filters.query) {
      const nextDate=(row:YouthListing)=>datesFor(row).find(day=>day.date>=today)?.date ?? "z";
      rows.sort((a,b)=>nextDate(a.row).localeCompare(nextDate(b.row)));
    }
    return rows;
  };
  const programs = grouping.filter(({row}) => row.listingKind === "program" || row.listingKind === "event");
  const references = grouping.filter(({row}) => row.listingKind === "resource" || row.listingKind === "provider-directory");
  const noFee = programs.filter(({decision}) => decision.verifiedFreePrograms);
  function group(title: string, rows: typeof matches) {
    if (!rows.length) return null;
    return <section className="hs-result-group" aria-label={title}>
      <h2>{title} <span>{rows.length}</span></h2>
      <ul className="hs-result-list">{rows.map(({ row, decision }) => {
        const advice = listingAdvice(row);
        const resource = row.listingKind === "resource" || row.listingKind === "provider-directory";
        const cost = decision.costLabel === "Required cost" ? (funding ? "Paid program" : "Cost required") :
          decision.costLabel === "Cost unknown" ? "Check costs" : isVolunteer ? "No fee" : funding ? "Free entry" : "Free";
        const place = location(row);
        const openLabel = !isVolunteer ? "Open" : advice?.group === "match" ? "Volunteer pool" :
          advice && ["earth-rangers-teen-community-science","zooniverse-strange-galaxies"].includes(row.id) ? "Self-guided project" :
          row.listingKind === "program" ? "Registration open" : "Taking applications";
        const status = decision.effectiveStatus === "open" ? openLabel :
          decision.effectiveStatus === "upcoming" ? decision.statusLabel : "Check availability";
        const topic = topicFor(row);
        const milestone = datesFor(row).find(d=>d.date >= today);
        const info = row.audience;
        const age = info.ageMin != null ? (info.ageMax != null ? "Ages "+info.ageMin+"–"+info.ageMax : "Ages "+info.ageMin+"+") : "";
        const grade = displayGrades(info.grades);
        return <li key={row.id} data-listing-id={row.id}>
          <div className="student-topic" data-topic={topic}><GtaArtwork role={topic} illustration /></div>
          <div className="student-row-copy">
            <p className="hs-provider">{row.provider}</p>
            <h3><button type="button"
              onClick={event => show(row,event.currentTarget)}>{row.title}<ChevronRight aria-hidden size={19} /></button></h3>
            <div className="student-meta">
              {!funding && place && <span><MapPin aria-hidden size={16}/>{place}</span>}
              {(grade || age) && <span><Users aria-hidden size={16}/>{[age,grade].filter(Boolean).join(" · ")}</span>}
              {funding && row.fundingSummary && <span className="fund-value"><GraduationCap aria-hidden size={18}/>{row.fundingSummary}</span>}
              {milestone && <span className="fund-date"><CalendarDays aria-hidden size={16}/>{milestone.label} · {prettyDay(milestone.date)}</span>}
            </div>
            {advice && isVolunteer ? <p className="student-audience">{advice.note}</p> :
              <p className="student-audience">{info.original}</p>}
            {row.id==="tvo-mathify-ontario" && Date.parse(now)<Date.parse("2027-01-04T09:00:00-05:00") &&
              <p className="student-audience">Question bank available now. Live tutoring returns January 4 at 9 am ET.</p>}
            <div className="student-tags">
              {!resource && advice?.group!=="admission" && <span className={decision.freeBadge ? "is-free" : ""}>
                {decision.freeBadge && <CircleCheck size={15} aria-hidden/>}{status} · {cost}
              </span>}
              {row.hours.status === "provider-stated" && <span><Clock size={15} aria-hidden/>School hours mentioned</span>}
            </div>
          </div>
          {service && <PlanButton row={row} service={service}/>}
        </li>;
      })}</ul>
    </section>;
  }
  const timeline = dates && funding;
  return <div className="hs-discovery" lang="en">
    {detail && <YouthListingDetail listing={detail} now={now} service={service} onBack={close}/>}
    <div className="hs-search-row">
      {isVolunteer && <label className="hs-interest">
        <span>Interest</span>
        <select id="hs-interest" value={filters.interest} onChange={event => update({interest:event.target.value as StudentFilters["interest"]})}>
          <option value="">All interests</option>
          {volunteerInterests.map(topic => <option key={topic} value={topic}>{topic} ({totals.get(topic) ?? 0})</option>)}
        </select>
      </label>}
      <label className="hs-search"><Search size={19} aria-hidden="true" />
        <span className="sr-only">Search this section</span>
        <input id="hs-query" type="search" value={filters.query} onChange={event => update({query:event.target.value})}
          placeholder={isVolunteer ? "Search roles" : funding ? "Search awards or schools" : "Search programs"} />
      </label>
      <button type="button" className="soft-button hs-filter-toggle" aria-expanded={filtersOpen}
        aria-controls="hs-filters" onClick={() => setFiltersOpen(value => !value)}><SlidersHorizontal size={18} aria-hidden="true" />Filters{active ? " (" + active + ")" : ""}</button>
    </div>
    <div className="hs-discovery-layout">
      <aside id="hs-filters" className={filtersOpen ? "hs-filters hs-filters-open" : "hs-filters"} aria-label="Student opportunity filters">
        <div className="filters-heading"><h2><SlidersHorizontal size={18} aria-hidden /> Filters</h2>
          <button type="button" className="hs-clear" disabled={!active && !filters.query} onClick={reset}>Clear all</button>
          <button type="button" className="hs-clear close-student-filters" aria-label="Close filters" onClick={goToResults}><X size={20} aria-hidden/></button>
        </div>
        {sections.length>0 && <label>{funding ? "Funding type" : "Opportunity type"}
          <select id="hs-kind" value={filters.group} onChange={event=>update({group:event.target.value})}>
            <option value="">All types</option>
            {sections.map(([value,label])=><option key={value} value={value}>{shortLabels[value] ?? label}</option>)}
          </select>
        </label>}
        <div className="hs-age-grade">
          <label>Age <span className="sr-only">(optional)</span><input id="hs-age" placeholder="Any" type="number" min="0" max="99" step="1" inputMode="numeric" value={filters.age} onChange={e => update({age:e.target.value})} aria-invalid={!validAge} aria-describedby="hs-age-help" /></label>
          <label>Grade <span className="sr-only">(optional)</span><select id="hs-grade" value={filters.grade} onChange={e => update({grade:e.target.value})}><option value="">Any</option>{[7, 8, 9, 10, 11, 12].map(g => <option key={g} value={g}>Grade {g}</option>)}</select></label>
        </div>
        <p id="hs-age-help">{validAge ? "If a listing gives no age or grade, we keep it in view. Check before applying." : "Enter a whole age from 0 to 99."}</p>
        {!funding && <label>Region<select id="hs-region" value={filters.region} onChange={e => update({region:e.target.value})}><option value="">All regions</option>{studentRegions.map(r => <option key={r}>{r}</option>)}</select></label>}
        {!funding && <label>Where<select id="hs-delivery" value={filters.delivery} onChange={e => update({delivery:e.target.value})}><option value="">Any format</option><option value="in-person">In person</option><option value="virtual">Online</option></select></label>}
        {filters.delivery && <p>Some options combine online and in-person work.</p>}
        {(isVolunteer || funding) && <label className="hs-check"><input type="checkbox" id="hs-accepting" checked={filters.accepting} onChange={e => update({accepting:e.target.checked})} />{isVolunteer ? "Open for sign-up" : "Taking applications"}</label>}
        {isVolunteer && <label className="hs-check"><input type="checkbox" id="hs-hours-only" checked={filters.hoursOnly} onChange={e => update({hoursOnly:e.target.checked})} />Mentions volunteer hours</label>}
        <label className="hs-check"><input type="checkbox" id="hs-free-only" aria-describedby="hs-free-help" checked={filters.freeOnly} onChange={e => update({freeOnly:e.target.checked})} />Free with confirmed intake</label>
        <p id="hs-free-help">Shows free options open now or with a confirmed opening date. Excludes guides and unconfirmed openings.</p>
        {funding && <p>Check each award for residency rules and required costs. A free application can still be for a paid program.</p>}
        <button type="button" className="primary-button hs-show" onClick={goToResults}>Show {timeline ? calendar.length + followUps.length : count} {timeline ? "dates" : count === 1 ? "result" : "results"}</button>

      </aside>
      <div className="hs-results" tabIndex={-1} ref={results}>
        {catalogueState === "preparing" && <p role="status">Loading student opportunities…</p>}
        {catalogueState === "error" && <p className="hs-notice" role="alert">We couldn’t load the listings. You can still use your hours notebook and school guidance.</p>}
        {catalogueState === "ready" && !timeline && <div className={count && !active && !filters.query ? "hs-summary sr-only" : "hs-summary"}>
          <p role="status" aria-atomic="true">{!validAge ? "Check your age filter." : count ? count + (count === 1 ? " result" : " results") + (upcoming.length ? " · " + upcoming.length + (upcoming.length === 1 ? " upcoming programme" : " upcoming programmes") : "") : active || filters.query ? "No matches. Try a different search or remove a filter." : "No current listings in this section."}</p>
          {!!(active || filters.query) && <button type="button" className="hs-clear" onClick={reset}>Reset</button>}
        </div>}
        {timeline ? <section id="award-dates" className="hs-result-group">
          <h2>Upcoming dates <span>{calendar.length + followUps.length}</span></h2>
          {!!(active || filters.query) && <button type="button" className="hs-clear" onClick={reset}>Reset</button>}
          <p role="status">{!validAge ? "Check your age filter." : calendar.length || followUps.length ? "Times with a stated zone are shown in Toronto time. Check other cutoffs with the organizer." : "No confirmed dates match your search. Choose All awards to see listings without a deadline."}</p>
          <ul className="award-calendar">{calendar.map(({date,row,label},i)=><li key={i}>
            <time dateTime={date}>{prettyDay(date)}</time>
            <button type="button" onClick={event => show(row,event.currentTarget)}><span>{label}</span>{row.title}</button>
            {service && <PlanButton row={row} service={service} />}
          </li>)}</ul>
          {followUps.length > 0 && <>
            <h3>After the first deadline</h3>
            <ul className="award-calendar">{followUps.map(({row,label,date})=><li key={row.id+date+label}>
              <div style={{gridColumn:"1 / -1"}}>
                <time dateTime={date}>{prettyDay(date)}</time><br/>
                <a href={row.sourceUrl}>{label} · {row.title} <ArrowUpRight aria-hidden size={16}/></a>
                <p>{followUpNote(row)}</p>
              </div>
            </li>)}</ul>
          </>}
        </section> : <>
          {sections.length ? <>
            {sections.map(([key,label])=><div key={key}>{group(label,sectionRows(key))}</div>)}
            {group("Other opportunities",sectionRows("other"))}
          </> : <>
            {group("Free programs & events", noFee)}
            {group("Programs to check", programs.filter(item => !noFee.includes(item)))}
            {group("Guides & directories", references)}
          </>}
          {group("Upcoming applications", upcoming)}
        </>}
        {!!previous.length && <details className="hs-previous" open={!count}><summary>Check directly with organizers ({previous.length})</summary>
          <p>These sources are due for review. Check each organizer’s page for current dates, eligibility and fees.</p>
          <ul>{previous.map(([url, label]) => <li key={url}><a href={url}>{label} <ArrowUpRight aria-hidden="true" size={15} /></a></li>)}</ul>
        </details>}
      </div>
    </div>
  </div>;
}
