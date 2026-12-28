import type { Metadata } from "next";
import { GtaArtwork } from "@/components/GtaArtwork";
import {
  formatProgramDate, programAgeRange, programBreadcrumbs, programCategory, programCityAnchor,
  programDirectoryPage, programDirectoryPageCount, programDirectoryPath,
  programPath, programSchedule, programSiteUrl, programUrl, publicProgramPages, serializeProgramStructuredData
} from "@/lib/programPages";
import { branchLabel } from "@/lib/venue";
import { directoryDates } from "./schedule";

const directoryName = "Free STEM and library programs";

export function programDirectoryMetadata(page: number): Metadata {
  const title = `${directoryName}${page > 1 ? ` · Page ${page}` : ""} | GTA Free STEM`;
  const description = `Browse free STEM and library programs by city. Page ${page} of ${programDirectoryPageCount}, with schedules, listed ages and original provider links.`;
  const url = `${programSiteUrl}${programDirectoryPath(page)}`;
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: { en: url, "en-CA": url, "x-default": url } },
    openGraph: { type: "website", title, description, url, locale: "en_CA" },
    twitter: { card: "summary", title, description }
  };
}

function DirectoryPagination({ page, bottom = false }: { page: number; bottom?: boolean }) {
  if (programDirectoryPageCount === 1) return null;
  return <nav className="programs-pagination" aria-label={bottom ? "Pages after results" : "Pages before results"}>
    {page > 1 && <a href={programDirectoryPath(page - 1)} rel="prev">Previous</a>}
    <details>
      <summary>Page {page} of {programDirectoryPageCount}</summary>
      <div>{Array.from({ length: programDirectoryPageCount }, (_, index) => index + 1).map((number) =>
        number === page ? <strong key={number} aria-current="page">{number}</strong> :
          <a key={number} href={programDirectoryPath(number)} aria-label={`Directory page ${number}`}>{number}</a>
      )}</div>
    </details>
    {page < programDirectoryPageCount && <a href={programDirectoryPath(page + 1)} rel="next">Next</a>}
  </nav>;
}

export function ProgramDirectory({ page }: { page: number }) {
  const programs = programDirectoryPage(page);
  const cities = [...new Set(programs.map((program) => program.city))].sort();
  const listedPrograms = cities.flatMap((city) => programs.filter((program) => program.city === city));
  const latestCheck = publicProgramPages.map((program) => program.lastChecked).sort().at(-1);
  const url = `${programSiteUrl}${programDirectoryPath(page)}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "CollectionPage", "@id": `${url}#page`, url,
      name: `${directoryName}${page > 1 ? ` · Page ${page}` : ""}`, inLanguage: "en-CA",
      description: `Provider schedules and listed ages by city. Page ${page} of ${programDirectoryPageCount}.`,
      isPartOf: { "@id": `${programSiteUrl}/#website` }, breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList", numberOfItems: listedPrograms.length,
        itemListElement: listedPrograms.map((program, index) => ({
          "@type": "ListItem", position: index + 1, name: program.title, url: programUrl(program)
        }))
      }
    }, programBreadcrumbs(undefined, page)]
  };
  return <main className="programs-main" id="program-content" tabIndex={-1}>
    <script id="programs-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeProgramStructuredData(structuredData) }} />
    <section className="programs-intro programs-cover" aria-labelledby="programs-title">
      <GtaArtwork role="library" illustration />
      <div>
        <h1 id="programs-title">Program directory</h1>
        <p>Free STEM and library activities by city. Times are local to Toronto.</p>
        <a href="/opportunities/#discover">Search by interest, city or age <span aria-hidden>→</span></a>
      </div>
    </section>
    <p className="programs-withdrawn" role="status" hidden suppressHydrationWarning>
      The library no longer lists this session. <a href="/opportunities/#discover">Find another activity</a>
    </p>
    <p className="programs-link-warning" role="status" hidden suppressHydrationWarning>
      The latest listing checks could not load. <button className="programs-retry" type="button">Check again</button>
    </p>
    {programs.length ? <>
      <a className="skip-link" href="#program-results" suppressHydrationWarning>Skip to listings</a>
      <div className="programs-controls">
        <nav className="programs-city-nav" aria-label="Cities on this page" suppressHydrationWarning>
          {cities.map(city => <a key={city} href={`#${programCityAnchor(city)}`} suppressHydrationWarning>{city}</a>)}
        </nav>
        <DirectoryPagination page={page} />
      </div>
      <noscript><p>These schedules are a snapshot. Check the provider calendars for current availability.</p></noscript>
      <div className="programs-summary">
        <p role="status" tabIndex={-1} suppressHydrationWarning>Schedules can change. Check dates with the provider.</p>
      </div>
      <section className="programs-empty" aria-labelledby="empty-title" hidden suppressHydrationWarning>
        <h2 id="empty-title">No current listings on this page</h2>
        <p>These dates have passed or need a fresh check. Explore the latest listings or check the provider calendars below.</p>
        {page < programDirectoryPageCount && <a href={programDirectoryPath(page + 1)}>Try the next page</a>}
        <a href="/opportunities/#discover">Browse activities</a>
        <a href="#provider-calendars">Provider calendars</a>
      </section>
      <div id="program-results" tabIndex={-1}>
        {cities.map(city => <section className="programs-city-section" key={city} aria-labelledby={programCityAnchor(city)} suppressHydrationWarning>
          <h2 id={programCityAnchor(city)} tabIndex={-1}>{city}</h2>
          <ul className="programs-grid">{programs.filter(program => program.city === city).map(program =>
            <li key={program.id} {...directoryDates(program)} suppressHydrationWarning>
              <article className="programs-card">
                <p className="programs-category">{programCategory(program)}</p>
                <p className="programs-status" suppressHydrationWarning />
                <h3><a href={programPath(program)}>{program.title}<span aria-hidden> →</span></a></h3>
                <p className="programs-provider">{program.provider}</p>
                <dl className="programs-card-facts">
                  <div><dt>When</dt><dd>{programSchedule(program)}</dd></div>
                  <div><dt>Audience</dt><dd>{programAgeRange(program)}</dd></div>
                  <div><dt>Where</dt><dd>{branchLabel(program)}</dd></div>
                </dl>
              </article>
            </li>
          )}</ul>
        </section>)}
      </div>
      <DirectoryPagination page={page} bottom />
    </> : <section className="programs-empty">
      <h2>No schedules are available yet</h2>
      <a href="/opportunities/#discover">Browse activities</a>
    </section>}
    <section className="programs-provider-calendars" id="provider-calendars" aria-labelledby="provider-calendars-title">
      <h2 id="provider-calendars-title">Provider calendars</h2>
      <p>Check dates, fees, ages and available spaces with each provider.</p>
      <ul>
        <li><a href="https://tpl.bibliocommons.com/v2/events" rel="external">Toronto Public Library calendar</a></li>
        <li><a href="https://markham.bibliocommons.com/v2/events" rel="external">Markham Public Library calendar</a></li>
        <li><a href="https://uhnstempathways.ca/upcoming" rel="external">UHN STEM Pathways events</a></li>
        <li><a href="https://engineering.ontariotechu.ca/outreach/high-school-programs/index.php" rel="external">Ontario Tech high school outreach</a></li>
      </ul>
      {latestCheck && <p className="programs-snapshot">Latest source check in this directory on <time dateTime={latestCheck}>{formatProgramDate(latestCheck)}</time>. Each listing has its own review date.</p>}
      <a href="#program-content">Back to top ↑</a>
    </section>
  </main>;
}
