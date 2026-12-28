import { HomePage } from "@/components/HomePage";
import { Neighbourhood } from "@/components/SeasonalScene";
import { GtaArtwork } from "@/components/GtaArtwork";
import { legalConfig } from "@/lib/legal";
import { metadataForPage } from "../seoPages";
import "./support.css";
import "./guides.css";

export const metadata = metadataForPage("support");

export default function SupportPage() {
  const localPreview = process.env.STEM_LOCAL_BUILD === "1";
  const ticketUrl = localPreview ? "/support/#ticket" : legalConfig.reportUrl;
  // Public App Store release is blocked until a monitored support email is configured.
  // The web FAQ gives families a contact route even when the direct email is unavailable.
  const email = localPreview ? "" : legalConfig.supportContactEmail;

  return <HomePage initialSurface="support">
    <div className="guide-help support-guide" lang="en" dir="ltr">
      <section className="help-scene" aria-labelledby="support-title">
        <Neighbourhood />
        <GtaArtwork role="support" illustration />
        <div className="help-text">
          <h1 id="support-title">How can we help?</h1>
          <p>{localPreview ? "Try a sample report about a broken link, a missing program or a barrier you ran into." :
            "Report a broken link, suggest a program or tell us what made the site hard to use."}</p>
          {localPreview && <p className="support-preview" id="ticket-notice">
            <strong>Local preview only.</strong> Use sample details. Nothing will be sent.
          </p>}
          <div className="hero-actions">
            <a className="primary-button" id="ticket" href={ticketUrl} aria-haspopup="dialog"
              aria-describedby={localPreview ? "ticket-notice" : undefined}>Submit a ticket</a>
            <a className="soft-button" href="/accessibility-support/">Accessibility guide</a>
          </div>
          {localPreview && <noscript><p>The sample form needs JavaScript. You can still read the answers below.</p></noscript>}
        </div>
      </section>
      <section className="guide-questions" aria-labelledby="questions">
        <h2 id="questions">Common questions</h2>
        <details><summary>How do I register or request accommodations?</summary>
          <p>Open an activity and follow the provider link to check the time, available spaces, costs and accommodations. The organizer handles registration.</p>
          <a href="/opportunities/">Find an activity</a>
          <a href="/opportunities/#accessibility">Open accessibility filters</a>
        </details>
        <details><summary>Will volunteering count toward my school hours?</summary>
          <p>Ask your school before you sign up. Confirm who can sign your school form and record the time you actually volunteered.</p>
          <a href="/high-school/?pathway=guidance">Check the steps for school hours</a></details>
        <details><summary>Where are my bookmarks and applications?</summary>
          <p>Look under Saved for activities. The student section has a separate plan for volunteering and scholarships. Use the same browser where you saved them. You apply on the organizer’s site. GTA Free STEM doesn’t receive your application.</p>
          <a href="/opportunities/?saved=1">Saved activities</a> <a href="/high-school/?pathway=plan">My plan</a></details>
        <details><summary>What should I include in a ticket?</summary>
          <p>For a listing correction, include the public source link. For a technical problem, describe the steps, what you expected and what happened. Include your device, operating system and app version if relevant.</p>
          <p>Leave out passwords, login codes, exact locations, phone numbers, birth dates, medical details and children’s identifying information. Check your screenshots for private details.</p>
          {localPreview && <p>Use a sample email like <b>student@example.org</b>. You can preview the confirmation without creating a ticket.</p>}
          <a href="/community-hosts/">Suggest a free activity</a>
        </details>
        <details><summary>Where can I get help with the apps or source code?</summary>
          <p>In the app, use Settings to manage your local profile, saved opportunities and history. On the web, use the notebook’s CSV export before clearing browser data.</p>
          <p>If you choose GitHub, your ticket and GitHub profile are public. Anyone can see the attachments too.</p>
          <a href={legalConfig.sourceUrl}>Source code</a>
          {!localPreview && <a href={legalConfig.supportIssueUrl}>Open a public GitHub issue</a>}
        </details>
        <details><summary>How do I contact the publisher privately?</summary>
          {localPreview ? <p>This preview can’t contact the publisher. On the public site, use the support form to request a private reply. Describe the topic in general terms and leave out personal details.</p>
            : email ? <p>Email <a href={`mailto:${email}`}>{email}</a>. Keep private information out of the first message.</p>
            : <p>Use the ticket form to request a private contact channel. Include your reply email and a brief description of the topic. Keep sensitive information out of tickets and attachments.</p>}
          {!email && <a href={ticketUrl} aria-haspopup="dialog"
            aria-describedby={localPreview ? "ticket-notice" : undefined}>{localPreview ? "Preview the ticket form" : "Open the support form"}</a>}
          <a href="/privacy/#choices">Privacy choices</a><a href="/terms/">Terms of use</a><a href={legalConfig.appleStandardEulaUrl}>Apple Standard EULA</a>
        </details>
      </section>
      <p className="publisher">Published by {legalConfig.publisherName} · {legalConfig.publisherRegion}</p>
    </div>
  </HomePage>;
}
