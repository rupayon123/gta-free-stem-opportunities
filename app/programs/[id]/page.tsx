import { directoryDates } from "../schedule";
import { attendanceAddress, alsoOnline } from "@/lib/venue";
import { scheduleNote } from "@/lib/scheduleReview";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listingReportUrl } from "@/lib/legal";
import {
  formatProgramDate,
  formatProgramDateTime,
  programAgeRange,
  programBreadcrumbs,
  programCategory,
  programMetadataTitle,
  programSearchPath,
  programSiteUrl,
  programSourceUrl,
  programSummary,
  programUrl,
  publicProgramById,
  publicProgramPages,
  serializeProgramStructuredData
} from "@/lib/programPages";

type ProgramPageProps = { params: Promise<{ id: string }> };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  // The standalone exporter uses one Next page to resolve hashed styles, then writes
  // every detail page directly from this component without RSC duplicates.
  const pages = process.env.STEM_LOCAL_BUILD === "1" || process.env.STEM_STANDALONE === "1" ? publicProgramPages.slice(0, 1) : publicProgramPages;
  return pages.map((program) => ({ id: program.id }));
}

function findProgram(id: string) {
  const program = publicProgramById.get(id);
  if (!program) notFound();
  return program;
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const program = findProgram((await params).id);
  const title = programMetadataTitle(program);
  const description = programSummary(program);
  const url = programUrl(program);
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: { en: url, "en-CA": url, "x-default": url } },
    openGraph: { type: "website", title, description, url, locale: "en_CA" },
    twitter: { card: "summary", title, description }
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const program = findProgram((await params).id);
  const advisory = scheduleNote(program);
  const sourceUrl = programSourceUrl(program.sourceUrl);
  const registrationUrl = programSourceUrl(program.registrationUrl) ?? sourceUrl;
  const description = programSummary(program);
  const dates = directoryDates(program);
  const distinctDeadline = dates["data-deadline"];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${programUrl(program)}#page`, url: programUrl(program),
        name: program.title, description, inLanguage: "en-CA",
        isPartOf: { "@id": `${programSiteUrl}/#website` },
        breadcrumb: { "@id": `${programUrl(program)}#breadcrumb` },
        significantLink: sourceUrl,
        about: { "@type": "Thing", name: programCategory(program) }
      },
      programBreadcrumbs(program)
    ]
  };

  return (
    <main className="programs-main programs-leaf" id="program-content" tabIndex={-1}>
      <script id="program-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeProgramStructuredData(structuredData) }} />
      <nav className="programs-breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/programs/">Programs</a></li><li aria-current="page">{program.title}</li></ol></nav>
      <article {...dates} suppressHydrationWarning>
        <header className="programs-intro programs-leaf-intro">
          <p className="programs-eyebrow">{programCategory(program)} · {program.virtual ? "Online" : program.city}</p>
          <h1>{program.title}</h1>
          <p className="programs-leaf-provider">{program.provider}</p>
          <p className="programs-status" role="status" tabIndex={-1} suppressHydrationWarning />
          <a href="#provider-description">Read the full description <span aria-hidden>↓</span></a>
        </header>
        <div className="programs-detail-grid">
          <section className="programs-fact-panel" aria-labelledby="program-details-title">
            <h2 id="program-details-title">Schedule and location</h2>
            <dl className="programs-detail-facts">
              {advisory ? <div><dt>When</dt><dd>{advisory}</dd></div> : <div><dt>Starts</dt><dd><time dateTime={program.startDate}>{formatProgramDateTime(program.startDate)}</time></dd></div>}
              {!advisory && program.endDate && <div><dt>Ends</dt><dd><time dateTime={program.endDate}>{formatProgramDateTime(program.endDate)}</time></dd></div>}
              <div><dt>Audience</dt><dd>{programAgeRange(program)}</dd></div>
              <div><dt>Location</dt><dd>{program.virtual ? "Online" : attendanceAddress(program)}</dd></div>
              {program.locationDetails && <div><dt>Room or floor</dt><dd>{program.locationDetails}</dd></div>}
              {alsoOnline(program) && <div><dt>Online option</dt><dd>Also offered online. Check the library’s registration instructions.</dd></div>}
              <div><dt>Cost</dt><dd>{program.id.includes("-rss-") ? "No participation fee listed. Confirm any materials costs." : program.cost}</dd></div>
              {distinctDeadline && <div><dt>Registration deadline</dt><dd><time dateTime={distinctDeadline}>{formatProgramDateTime(distinctDeadline)}</time></dd></div>}
              {program.volunteerHoursEligible && <div><dt>School pathway</dt><dd>{program.commitment} Confirm requirements with your school.</dd></div>}
              {program.coopEligible && <div><dt>School pathway</dt><dd>Co-op eligibility is listed. Confirm placement requirements with the provider and your school.</dd></div>}
            </dl>
            <p className="programs-fact-note">Times are local to Toronto. Confirm any changes with {program.provider}.</p>
          </section>
          <aside className="programs-next-step" aria-labelledby="program-next-title">
            <h2 id="program-next-title">Provider information</h2>
            <p className="programs-source-check programs-current">Source checked on <time dateTime={program.lastChecked}>{formatProgramDate(program.lastChecked)}</time>. Check the provider’s page for updates and available spaces.</p>
            {registrationUrl && registrationUrl !== sourceUrl && <a className="programs-primary programs-current" data-destination={registrationUrl} rel="external" suppressHydrationWarning>Registration details <span aria-hidden>↗</span></a>}
            {sourceUrl && <a className={registrationUrl === sourceUrl ? "programs-primary programs-current" : "programs-source-link programs-current"} data-destination={sourceUrl} rel="external" suppressHydrationWarning>View provider listing <span aria-hidden>↗</span></a>}
            <a className="programs-secondary programs-current" href={programSearchPath(program)}>Find in Browse <span aria-hidden>→</span></a>
            <button className="programs-secondary programs-retry" hidden type="button" suppressHydrationWarning>Check again</button>
            <a className="programs-secondary programs-alternative" href="/programs/#provider-calendars">Check provider calendars <span aria-hidden>→</span></a>
            <a className="programs-source-link" href={listingReportUrl(program.id)} aria-haspopup="dialog">Report a listing issue</a>
          </aside>
        </div>
        <section className="programs-full-description" id="provider-description" aria-labelledby="program-description-title" tabIndex={-1}>
          <h2 id="program-description-title">Full description</h2>
          <p className="programs-fact-note">The provider’s original text. Confirm any changes with {program.provider}.</p>
          <div className="programs-original-description" lang="und" dir="auto">{program.description}</div>
        </section>
        <section className="programs-before-you-go" aria-labelledby="program-before-title">
          <h2 id="program-before-title">Planning a visit?</h2>
          <p>Check any booking, equipment or accommodation requirements with {program.provider}. Registration and program delivery are handled by the provider.</p>
          <a href="/accessibility-support/">Accessibility guide</a>
          <a href="/opportunities/#discover">Browse more activities <span aria-hidden>→</span></a>
        </section>
      </article>
    </main>
  );
}
