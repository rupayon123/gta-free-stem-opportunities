"use client";

import { X, ArrowUpRight } from "lucide-react";
import { PlanButton, PlanFeedback, type StudentService } from "./StudentPlan";
import supporting from "@/lib/highSchool/supportingPages.json";
import { listingAdvice } from "@/lib/highSchool/advice";
import { displayGrades, torontoDay } from "@/lib/highSchool/planning";
import { useEffect, useRef } from "react";
import { evaluateYouthListing, type YouthListing } from "@/lib/highSchool/model";

export function YouthListingDetail({ listing, now, onBack, service }: { service?:StudentService; listing: YouthListing; now: string; onBack: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal(); heading.current?.focus({preventScroll:true});
    return () => element.close();
  }, [listing.id]);
  const advice = listingAdvice(listing);
  const references = supporting.filter(page=>page.id===listing.id && page.main===listing.sourceUrl);
  const result = evaluateYouthListing(listing, { now });
  const directory = listing.listingKind === "provider-directory";
  const resource = listing.listingKind === "resource";
  const detailedEligibility = !directory && !resource;
  const hasAge = listing.audience.ageMin !== undefined || listing.audience.ageMax !== undefined;
  const ageLabel = listing.audience.ageMin !== undefined && listing.audience.ageMax !== undefined ? `${listing.audience.ageMin}–${listing.audience.ageMax}` : listing.audience.ageMin !== undefined ? `${listing.audience.ageMin}+ (maximum age not stated)` : listing.audience.ageMax !== undefined ? `Up to ${listing.audience.ageMax} (minimum age not stated)` : "Not stated by the provider";
  const applicationDate = (value: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", dateStyle: "long", timeStyle: "short" }).format(new Date(value));
  return <dialog ref={dialog} onCancel={event=>{event.preventDefault();onBack();}} className="hs-detail" aria-labelledby="hs-detail-title" lang="en">
    <div className="student-detail-top"><button type="button" className="hs-clear" aria-label="Close and return to results" onClick={onBack}><X size={20} aria-hidden/>Close</button>
      {service && <PlanButton row={listing} service={service} full/>}
    </div>
    {service && <PlanFeedback service={service}/>}
    <p className="hs-provider">{listing.provider}</p>
    <h2 id="hs-detail-title" ref={heading} tabIndex={-1}>{listing.title}</h2>
    <p className="hs-kind">{advice?.group==="admission" ? "Automatic entrance consideration" : advice?.group==="aid" ? "Financial aid for a paid program" : advice?.group==="competition" ? "Competition or prize" : directory ? "Organizer directory" : resource ? "Information guide" : listing.listingKind === "role" ? (["earth-rangers-teen-community-science","zooniverse-strange-galaxies"].includes(listing.id) ? "Self-guided volunteer project" : "Volunteer role") : listing.listingKind === "event" ? "Learning event" : listing.pathway === "funding" ? "Award or financial support" : "Program · Placement depends on the provider"}</p>
    {listing.fundingSummary && <p className="fund-value">{listing.fundingSummary}</p>}
    {advice && <p className="student-next">{advice.note}</p>}
    <a className="primary-button hs-organizer" href={listing.sourceUrl}>{advice?.action ?? (directory ? "Visit provider directory" : resource ? "Open the guide" : result.applyNow ? "View sign-up details" : "Check with the organizer")} <ArrowUpRight size={19} aria-hidden /></a>
    <p className="student-source">{new URL(listing.sourceUrl).hostname.replace(/^www\./,"")} · Reviewed {new Intl.DateTimeFormat("en-CA",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Toronto"}).format(new Date(listing.checkedAt))}</p>
    {references.length>0 && <div className="hs-references" aria-label="More from the organizer" role="group">
      {references.map(page=><a key={page.url} href={page.url}>{page.label}<ArrowUpRight aria-hidden size={17}/></a>)}
    </div>}
    <dl className="hs-facts">
      {!!listing.regions?.length && <div><dt>Region</dt><dd>{listing.regions.length === 5 ? "Across the GTA" : listing.regions.join(", ")}</dd></div>}
      <div><dt>Who it is for</dt><dd>{listing.audience.original}</dd></div>
      {hasAge && <div><dt>Ages</dt><dd>{ageLabel}</dd></div>}
      {!!listing.audience.grades?.length && <div><dt>Grades</dt><dd>{displayGrades(listing.audience.grades)}</dd></div>}
      {listing.audience.residency && <div><dt>Residency</dt><dd>{listing.audience.residency || "Not stated by the provider"}</dd></div>}
      {!!listing.audience.restrictions?.length && <div><dt>Other requirements</dt><dd><ul>{listing.audience.restrictions.map(text => <li key={text}>{text}</li>)}</ul></dd></div>}
      {(!resource || !!listing.cost.requiredCosts.length || listing.cost.status === "no-fee-evidence") && <div><dt>Cost information</dt><dd>{listing.cost.original}{!!listing.cost.requiredCosts.length && <ul>{listing.cost.requiredCosts.map((cost, index) => <li key={index}>{cost.description}{cost.mandatory ? " (required)" : " (optional)"}</li>)}</ul>}</dd></div>}
      {!directory && <div><dt>{resource ? "About this guidance" : "Availability"}</dt><dd>{!resource && <strong>{result.statusLabel}</strong>}<p>{listing.availability.original}</p>{!result.evidenceCurrent && <p>Source review needs refreshing. Current availability is not confirmed.</p>}</dd></div>}
      {listing.availability.opensAt && <div><dt>Applications open</dt><dd><time dateTime={listing.availability.opensAt}>{applicationDate(listing.availability.opensAt)} (Toronto time)</time></dd></div>}
      {listing.availability.closesAt && <div><dt>{listing.listingKind === "event" ? "Event starts" : listing.availability.milestones?.find(step=>step.date===torontoDay(listing.availability.closesAt!))?.label || "Application deadline"}</dt><dd><time dateTime={listing.availability.closesAt}>{applicationDate(listing.availability.closesAt)} (Toronto time)</time></dd></div>}
      {(detailedEligibility || listing.commitmentOriginal) && <div><dt>{resource ? "How to use it" : listing.pathway === "funding" ? "How to apply" : "Commitment"}</dt><dd>{listing.commitmentOriginal || "Not stated by the provider"}</dd></div>}
      {detailedEligibility && listing.pathway !== "funding" && <div><dt>Delivery</dt><dd>{listing.delivery === "virtual" ? "Online" : listing.delivery === "hybrid" ? "Online and in person. Confirm the attendance requirements with the provider." : listing.delivery === "in-person" ? "In person" : "Confirm with provider"}</dd></div>}
      {(listing.listingKind === "role" || listing.hours.status === "provider-stated") && <div><dt>Provider-stated hours</dt><dd>{listing.hours.original || "Not stated. Scheduled time is not completed volunteering."}</dd></div>}
    </dl>
    {listing.pathway === "volunteer" && <p className="hs-notice">Ask your school if the activity counts before you start. Record only completed hours.</p>}
    <p>Check the organizer’s page for changes before you go.</p>
    <button type="button" className="soft-button" onClick={onBack}>Return to your results</button>
  </dialog>;
}
