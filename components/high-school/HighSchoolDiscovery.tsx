"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import { volunteerInterests, type Pathway, type YouthListing } from "@/lib/highSchool/model";
import { blankStudentFilters, studentRegions, studentResults, type StudentFilters } from "@/lib/highSchool/studentResults";
import { YouthListingDetail } from "./YouthListingDetail";

function location(row: YouthListing) {
  const place = row.regions?.length === studentRegions.length ? "Across the GTA" : row.regions?.join(", ");
  const format = row.delivery === "virtual" ? "Online" : row.delivery === "in-person" ? "In person" : row.delivery === "hybrid" ? "Online & in person" : "";
  return [place, format].filter(Boolean).join(" · ");
}

export function HighSchoolDiscovery({ listings, pathway, now, catalogueState }: { listings: YouthListing[]; pathway: Pathway; now: string; catalogueState: "preparing" | "ready" | "error" }) {
  const [filters, setFilters] = useState(blankStudentFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<YouthListing | null>(null);
  const resultButtons = useRef(new Map<string, HTMLButtonElement>());
  const results = useRef<HTMLDivElement>(null);
  const isVolunteer = pathway === "volunteer";
  const { validAge, matches, totals, previous } = useMemo(() => studentResults(listings, pathway, now, filters), [listings, pathway, now, filters]);
  const update = (patch: Partial<StudentFilters>) => setFilters(old => ({ ...old, ...patch }));
  const count = matches.length;
  const active = Object.entries(filters).filter(([key, value]) => key !== "query" && value).length;
  const reset = () => { setFilters(blankStudentFilters); document.getElementById("hs-query")?.focus(); };
  const goToResults = () => { setFiltersOpen(false); requestAnimationFrame(() => results.current?.focus()); };
  if (selected && matches.some(item => item.row.id === selected.id)) return <YouthListingDetail listing={selected} now={now} onBack={() => {
    setSelected(null);
    requestAnimationFrame(() => (resultButtons.current.get(selected.id) ?? results.current)?.focus());
  }} />;

  const upcoming = matches.filter(({ decision }) => decision.effectiveStatus === "upcoming");
  const grouping = matches.filter(item => !upcoming.includes(item));
  const roles = grouping.filter(({row}) => row.listingKind === "role");
  const programs = grouping.filter(({row}) => row.listingKind === "program" || row.listingKind === "event");
  const references = grouping.filter(({row}) => row.listingKind === "resource" || row.listingKind === "provider-directory");
  const noFee = programs.filter(({decision}) => decision.verifiedFreePrograms);
  function group(title: string, rows: typeof matches) {
    if (!rows.length) return null;
    return <section className="hs-result-group" aria-label={title}>
      <h3>{title} <span>({rows.length})</span></h3>
      <ul className="hs-result-list">{rows.map(({ row, decision }) => {
        const resource = row.listingKind === "resource" || row.listingKind === "provider-directory";
        const cost = decision.costLabel === "Required cost" ? "Cost required" :
          decision.costLabel === "Cost unknown" ? "Check costs" : isVolunteer ? "No fee" : "Free";
        const place = location(row);
        const status = decision.effectiveStatus === "open" ? (isVolunteer ? "Taking applications" : "Open") :
          decision.effectiveStatus === "upcoming" ? decision.statusLabel : "Check availability";
        return <li key={row.id} data-listing-id={row.id}>
          <p className="hs-provider">{row.provider}</p>
          <h4><button type="button" ref={element => { if (element) resultButtons.current.set(row.id, element); else resultButtons.current.delete(row.id); }}
            onClick={() => setSelected(row)}>{row.title}<ChevronRight aria-hidden="true" size={21} /></button></h4>
          {!resource && <p className="hs-result-meta">
            {place && <span className="hs-place">{place}</span>}
            <span>{status} · {cost}</span>
          </p>}
          <p>{row.audience.original}</p>
          {row.commitmentOriginal && <p>{row.commitmentOriginal}</p>}
          {row.hours.status === "provider-stated" && <p className="hs-hours-note">{row.hours.original}</p>}
        </li>;
      })}</ul>
    </section>;
  }
  return <div className="hs-discovery" lang="en">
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
          placeholder={isVolunteer ? "Search roles" : "Search"} />
      </label>
      <button type="button" className="soft-button hs-filter-toggle" aria-expanded={filtersOpen}
        aria-controls="hs-filters" onClick={() => setFiltersOpen(value => !value)}><SlidersHorizontal size={18} aria-hidden="true" />Filters{active ? " (" + active + ")" : ""}</button>
    </div>
    <div className="hs-discovery-layout">
      <aside id="hs-filters" className={filtersOpen ? "hs-filters hs-filters-open" : "hs-filters"} aria-label="Student opportunity filters">
        <h3>Filters</h3>
        <div className="hs-age-grade">
          <label>Age <span className="sr-only">(optional)</span><input id="hs-age" placeholder="Any" type="number" min="0" max="99" step="1" inputMode="numeric" value={filters.age} onChange={e => update({age:e.target.value})} aria-invalid={!validAge} aria-describedby="hs-age-help" /></label>
          <label>Grade <span className="sr-only">(optional)</span><select id="hs-grade" value={filters.grade} onChange={e => update({grade:e.target.value})}><option value="">Any</option>{[7, 8, 9, 10, 11, 12].map(g => <option key={g} value={g}>Grade {g}</option>)}</select></label>
        </div>
        <p id="hs-age-help">{validAge ? "If a listing gives no age or grade, we keep it in view. Check before applying." : "Enter a whole age from 0 to 99."}</p>
        <label>Region<select id="hs-region" value={filters.region} onChange={e => update({region:e.target.value})}><option value="">All regions</option>{studentRegions.map(r => <option key={r}>{r}</option>)}</select></label>
        <label>Where<select id="hs-delivery" value={filters.delivery} onChange={e => update({delivery:e.target.value})}><option value="">Any format</option><option value="in-person">In person</option><option value="virtual">Online</option></select></label>
        {filters.delivery && <p>Some options combine online and in-person work.</p>}
        {isVolunteer && <label className="hs-check"><input type="checkbox" id="hs-accepting" checked={filters.accepting} onChange={e => update({accepting:e.target.checked})} />Taking applications</label>}
        {isVolunteer && <label className="hs-check"><input type="checkbox" id="hs-hours-only" checked={filters.hoursOnly} onChange={e => update({hoursOnly:e.target.checked})} />Mentions volunteer hours</label>}
        <label className="hs-check"><input type="checkbox" id="hs-free-only" checked={filters.freeOnly} onChange={e => update({freeOnly:e.target.checked})} />Confirmed free only</label>
        <button type="button" className="primary-button hs-show" onClick={goToResults}>Show {count} {count === 1 ? "result" : "results"}</button>
        <button type="button" className="hs-clear" disabled={!active && !filters.query} onClick={reset}>Clear all filters</button>
      </aside>
      <div className="hs-results" tabIndex={-1} ref={results}>
        {catalogueState === "preparing" && <p role="status">Loading student opportunities…</p>}
        {catalogueState === "error" && <p className="hs-notice" role="alert">We couldn’t load the listings. You can still use your hours notebook and school guidance.</p>}
        {catalogueState === "ready" && <div className={count && !active && !filters.query ? "hs-summary sr-only" : "hs-summary"}>
          <p role="status" aria-atomic="true">{!validAge ? "Check your age filter." : count ? count + (count === 1 ? " result" : " results") + (upcoming.length ? " · " + upcoming.length + (upcoming.length === 1 ? " upcoming programme" : " upcoming programmes") : "") : active || filters.query ? "No matches. Try a different search or remove a filter." : "No current listings in this section."}</p>
          {!!(active || filters.query) && <button type="button" className="hs-clear" onClick={reset}>Reset</button>}
        </div>}
        {group("Volunteer roles", roles)}
        {group(isVolunteer ? "Volunteer programs" : "Free programs & events", noFee)}
        {group("Upcoming applications", upcoming)}
        {group(isVolunteer ? "Programs to check" : "Check dates or costs", programs.filter(item => !noFee.includes(item)))}
        {group("Guides & directories", references)}
        {!!previous.length && <details className="hs-previous" open={!count}><summary>Past organizer contacts ({previous.length})</summary>
          <p>These sources need a fresh review. Ask the organizer about dates, costs and eligibility.</p>
          <ul>{previous.map(([url, label]) => <li key={url}><a href={url}>{label} <ArrowUpRight aria-hidden="true" size={15} /></a></li>)}</ul>
        </details>}
      </div>
    </div>
  </div>;
}
