import { HomePage } from "@/components/HomePage";
import { Neighbourhood } from "@/components/SeasonalScene";
import { GtaArtwork } from "@/components/GtaArtwork";
import { legalConfig } from "@/lib/legal";
import { metadataForPage } from "../seoPages";
import "../support/support.css";
import "../support/guides.css";

export const metadata = metadataForPage("accessibilitySupport");

export default function AccessibilitySupportPage() {
  const localPreview = process.env.STEM_LOCAL_BUILD === "1";
  return <HomePage initialSurface="support">
    <div className="guide-help support-guide" lang="en" dir="ltr">
      <section className="help-scene" aria-labelledby="access-title">
        <Neighbourhood />
        <GtaArtwork role="access" illustration />
        <div className="help-text">
          <h1 id="access-title">Plan your visit</h1>
          <p>Find activities with the accessibility supports you need and check the details with the organizer.</p>
          <div className="hero-actions">
            <a className="primary-button" href="/opportunities/#accessibility">Open accessibility filters</a>
            <a className="soft-button" href="#site-help">Get help using the site</a>
          </div>
        </div>
      </section>

      <section className="guide-questions" aria-labelledby="find-support">
        <h2 id="find-support">Find support for an activity</h2>
        <ol className="guide-steps">
          <li><strong>Choose your supports.</strong> In Browse, open Filters and find <b>Special needs &amp; accessibility</b>. Select options such as captions or sensory-friendly activities. Each result needs recent provider information for every option you select.</li>
          <li><strong>Check what needs booking.</strong> Select <b>Include support you can request</b> to see options you may need to arrange in advance. Ask how much notice the organizer needs and whether there’s a fee.</li>
          <li><strong>Confirm the details.</strong> Open the listing and follow the provider link. For example, ask which entrance has a step-free route to the activity room and washroom, or whether a support person needs a separate spot.</li>
        </ol>
        <details>
          <summary>What if there are no matches?</summary>
          <p>Some providers have yet to publish details about access. Try one support at a time, or start with your region and ask the organizer directly.</p>
          <nav aria-label="Browse activities by region">
            {["Toronto", "Peel", "York", "Durham", "Halton"].map(region =>
              <a key={region} href={`/opportunities/?region=${region}#discover`}>{region}</a>
            )}
          </nav>
        </details>
        <details>
          <summary>Can I use the same filters next time?</summary>
          <p>In Filters, name your selection and choose <b>Save filter</b>. Pick it under <b>Saved filters</b> to apply it again in this browser. Choose <b>Update filter</b> to keep any changes.</p>
        </details>
      </section>

      <section className="guide-questions" aria-labelledby="site-help">
        <h2 id="site-help" tabIndex={-1}>Help using the site</h2>
        <details>
          <summary>How do I browse without using a map or sharing my location?</summary>
          <p>Browse shows activities in a list. Use the city or region filter to narrow it down. You can leave your postal code blank and skip device location.</p>
          <a href="/opportunities/#discover">Browse the activity list</a>
        </details>
        <details>
          <summary>How do I pause snow or hearts?</summary>
          <p>Open <b>Seasonal theme</b> in the top navigation, turn off <b>Animate snow and hearts</b> and choose <b>Done</b>. The animation also pauses when your device is set to reduce motion.</p>
        </details>
        <details>
          <summary>Who can help with a school placement?</summary>
          <p>Ask your school coordinator and the host about the tasks, schedule, supervision and supports before you start. Your school decides which activities qualify.</p>
          <a href="/high-school/?pathway=guidance">Check volunteer hour requirements</a>
          <a href="/coop-shsm/">Plan for co-op or SHSM</a>
        </details>
        <details>
          <summary>How do I describe a problem with the site?</summary>
          <p>Choose <b>Accessibility</b> as the issue type. Describe the page, the step where you got stuck and what you expected. Leave out medical details and personal information.</p>
          <p id="access-preview" className="preview-note">{localPreview
            ? "Local preview only. Use sample details and a sample email address. Nothing will be sent."
            : "Reports go to Rupayon’s private inbox. Enter your email to receive updates about your ticket."}</p>
          <a href={legalConfig.reportUrl} aria-haspopup="dialog" aria-describedby="access-preview">{localPreview ? "Preview an accessibility report" : "Report an accessibility issue"}</a>
        </details>
        <a href="/support/">More support options</a>
      </section>
    </div>
  </HomePage>;
}
