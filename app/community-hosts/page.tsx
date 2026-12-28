import { HomePage } from "@/components/HomePage";
import { Neighbourhood } from "@/components/SeasonalScene";
import { GtaArtwork } from "@/components/GtaArtwork";
import { legalConfig } from "@/lib/legal";
import { metadataForPage } from "../seoPages";
import "../support/support.css";
import "../support/guides.css";

export const metadata = metadataForPage("communityHosts");

export default function CommunityHostsPage() {
  const localPreview = process.env.STEM_LOCAL_BUILD === "1";
  return <HomePage initialSurface="community-hosts">
    <div className="guide-help support-guide" lang="en" dir="ltr">
      <section className="help-scene" aria-labelledby="hosts-title">
        <Neighbourhood />
        <GtaArtwork role="ideas" illustration />
        <div className="help-text">
          <h1 id="hosts-title">Share an activity</h1>
          <p>Hosting a free workshop, volunteer role or mentoring program for GTA youth? Help families decide if it’s a good fit.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#host-preview">{localPreview ? "Try a sample suggestion" : "Suggest an activity"}</a>
            <a className="soft-button" href="/opportunities/#discover">Browse current listings</a>
          </div>
        </div>
      </section>

      <section className="guide-questions" aria-labelledby="listing-checklist">
        <h2 id="listing-checklist">What to put on your program page</h2>
        <ol className="guide-steps">
          <li><strong>A public source.</strong> Link to your organization’s current program page. Include the activity name, what participants will do and the registration or application steps.</li>
          <li><strong>Who can join.</strong> List ages or grades, any eligibility rules and whether a parent or caregiver must stay. Give the GTA venue or explain how local students can join online.</li>
          <li><strong>Dates and costs.</strong> Include the schedule, deadline, time zone and waitlist status. Confirm that joining is free. List any required materials, membership, screening or travel expenses separately.</li>
          <li><strong>Access and support.</strong> Describe the actual room or online session, available accommodations and how early to request them. Include a public contact for questions.</li>
        </ol>
        <details>
          <summary>What should a student volunteer know?</summary>
          <p>Describe specific tasks, shift length, minimum commitment, training and supervision. Explain who can verify completed hours. Students should confirm eligibility with their school before accepting a role.</p>
          <a href="/high-school/?pathway=guidance">Read the school hours guide</a>
        </details>
        <details>
          <summary>What about mentoring, co-op or SHSM?</summary>
          <p>Explain whether you offer career exploration, mentoring or a placement arranged through a school. Give the coordinator a way to confirm supervision, duties and dates. Leave credit decisions to the school.</p>
          <a href="/coop-shsm/">See co-op and SHSM guidance</a>
        </details>
        <details>
          <summary>How can I describe accessibility clearly?</summary>
          <p>Give details families can check. For example, name the step-free entrance and say whether captions are provided or need to be requested. Mention any limits or extra costs.</p>
          <a href="/accessibility-support/">See the family accessibility guide</a>
        </details>
      </section>

      <section className="guide-questions" aria-labelledby="host-preview">
        <h2 id="host-preview" tabIndex={-1}>{localPreview ? "Try a sample suggestion" : "Suggest an activity"}</h2>
        <p>Choose <b>Suggestion</b> as the issue type. {localPreview
          ? <>Use a made-up example like the one below and a sample address such as <b>host@example.org</b>.</>
          : "Include your public program page, the dates and the age range. Use an email you check for updates."}</p>
        {localPreview && <blockquote className="guide-example">
          <strong>Build a paper circuit</strong>
          <p>Example Library, Toronto · Ages 10–14 · Saturday, January 23, 2027, 2–3 pm ET. Free materials. Register by January 20. Step-free entry on the east side. Details at example.org/circuits.</p>
        </blockquote>}
        <p id="host-warning" className="preview-note">{localPreview
          ? "Local preview only. Use sample details. Nothing will be sent or published."
          : "Suggestions go to Rupayon’s private inbox for review. Submission does not guarantee a listing."} Leave children’s names and personal details out of the description and screenshots.</p>
        <a href={legalConfig.reportUrl} aria-haspopup="dialog" aria-describedby="host-warning">{localPreview ? "Preview the suggestion form" : "Open the suggestion form"}</a>
        <a href="/support/">Get help with a listing</a>
      </section>
    </div>
  </HomePage>;
}
