import { HomePage } from "@/components/HomePage";
import "./legal.css";
import { legalConfig } from "@/lib/legal";
import { metadataForPage } from "../seoPages";

export const metadata = metadataForPage("privacy");

const privacyEffectiveDate = "December 28, 2026";
const privacyEffectiveDateIso = "2026-12-28";

const appData = [
  {
    item: "Optional local Profile name",
    handling:
      "Stored in Apple UserDefaults on that device. It is not an online account, is not sent to the publisher, and cannot be recovered from another device.",
    retention: "Until you delete the Profile in Settings or uninstall the app."
  },
  {
    item: "Saved opportunities",
    handling:
      "Stored locally with SwiftData. A saved record contains a copy of the public listing and the date it was saved; it is not sent to the publisher. When a paired Apple Watch companion is installed, the iPhone can share up to 48 saved opportunities and their saved dates with that paired Watch through Apple WatchConnectivity. That transfer stays between the user's paired devices and is not delivered to the publisher.",
    retention: "Until you remove the save, delete the local Profile and saves, or uninstall the app."
  },
  {
    item: "Student guide plan",
    handling: "The guide keeps each saved listing ID, progress stage and optional follow-up date in Apple UserDefaults on this device. The app does not send your plan to the publisher or sync it with the website.",
    retention: "Until you remove the item from the plan or uninstall the app."
  },
  {
    item: "Search and hunt state",
    handling:
      "The latest query, filters, seen-listing identifiers, alert timing, and—if nearby search is used—the selected coordinates can be kept locally so the last hunt and new-find alerts work.",
    retention:
      "The latest hunt remains until it is replaced or deleted. Seen records are pruned after about 120 days and known identifiers are capped at 2,500."
  },
  {
    item: "Language and theme preferences",
    handling: "Stored in Apple UserDefaults and never sent to the publisher.",
    retention: "Until changed, cleared with operating-system controls, or the app is uninstalled."
  },
  {
    item: "Public opportunity cache",
    handling:
      "A validated copy of the public opportunity feed is stored locally for faster and offline browsing. The Watch companion retains the transferred saved opportunities described above, not the whole public feed. These caches are on-device and are not a publisher-operated profile.",
    retention: "Replaced by newer feed data or removed when the app is uninstalled."
  }
] as const;

const localPreview = process.env.STEM_LOCAL_BUILD === "1";

const websiteData = [
  ...(localPreview ? [{
    item: "My plan in this local prototype",
    handling: "The local server uses an HttpOnly browser cookie to retrieve your saved listing IDs, progress and follow-up dates. It stores these in an unencrypted SQLite file on this Mac. No ticket or traffic data is sent to Mission Control in this preview.",
    control: "Remove entries from My plan. Clearing browser cookies removes access. After 180 days without use, expired plans are removed the next time the server handles a plan request."
  }] : [{
    item: "My plan for high school",
    handling: "Your browser keeps saved listing IDs, progress stages and optional follow-up dates in local storage. Your plan stays in this browser on this device. The website does not upload it, sync it with the apps, send reminders or submit applications. Anyone who uses this browser profile can see the plan.",
    control: "Remove individual items from My plan or clear this site’s data in your browser settings. If you download a calendar event, delete that file and any event you import separately."
  }]),
  {
    item: "Browser preferences",
    handling: "Theme, language, and local saved-state features use browser local storage.",
    control: "Clear this site's data in browser settings."
  },
  {
    item: "Personal volunteering-hours notebook",
    handling: "The optional High School notebook stores activity dates, organisation and activity labels, actual completed minutes and optional notes in this browser’s IndexedDB storage. It is a personal, self-recorded notebook; it does not approve school hours, collect signatures or sync to an online account or another device. CSV exports are prepared on your device and saved to your browser’s download location.",
    control: "Edit or delete individual entries in the notebook, or clear this site’s browser data. Clearing site data can remove the notebook. Keep your own exported copies; deleting a notebook entry does not remove a CSV you already downloaded. Leave student identity details, private contact information and signatures out of notes."
  },
  {
    item: "New event summaries",
    handling:
      "If you opt in, this browser remembers public listing IDs from recent catalog releases and compares them with the latest available catalog. Saved filter names and any matches are calculated locally. Updates appear on the website. The website does not send push notifications or sync this history to other devices.",
    control: "Turn off updates in Browse to clear the update history, or clear this site's data in browser settings."
  },
  {
    item: "Named saved filters",
    handling:
      "Filter names, search criteria, optional age and city or postal area, and creation/update dates stay in this browser's local storage. They are not an online account and do not sync across browsers or devices. A saved filter does not retain your device's location coordinates. Normal browsing URLs can include the search criteria you apply; sharing such a URL shares those criteria with the recipient and requested pages are visible to the host. Saving a filter does not enable notifications.",
    control: "Use Delete filter in Filters to remove an individual filter, or clear this site's data in browser settings. Resetting the current search does not delete saved filters."
  },
  {
    item: "Optional website location",
    handling:
      "If you choose Near me, the browser supplies an approximate location for the current session so results can be sorted by distance. It is not sent to GTA FREE STEM.",
    control: "Deny or revoke location permission in the browser."
  }
] as const;

export default function PrivacyPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "PrivacyPolicy",
    name: `${legalConfig.appDisplayName} Privacy Policy`,
    url: legalConfig.privacyUrl,
    dateModified: privacyEffectiveDateIso,
    publisher: {
      "@type": "Person",
      name: legalConfig.publisherName,
      address: legalConfig.publisherRegion
    },
    isPartOf: {
      "@type": "WebSite",
      name: legalConfig.appDisplayName,
      url: legalConfig.siteUrl
    }
  };

  return (
    <HomePage initialSurface="legal">
      <div className="seo-page legal-page" lang="en" dir="ltr">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <section className="seo-hero" aria-labelledby="privacy-title">
          <p className="beta-pill">Privacy in plain language</p>
          <h1 id="privacy-title" tabIndex={-1}>Privacy Policy</h1>
          <p>
            The Apple and Android apps do not require an online account or include advertising or an analytics SDK.
            Profiles, saves, student plans and searches are processed locally. Services that deliver the public feed, website, and
            interactive maps receive network request information, including an IP address. Map requests also identify
            the map areas being viewed. These services have their own privacy and logging practices, described below.
          </p>
          <p>
            {localPreview && "This local preview disables ticket delivery and traffic counts. "}The public website counts page loads and ticket form openings without identifying visitors. See{" "}
            <a href="#website">website data and privacy controls</a> for details.
          </p>
          <p>
            Effective: {privacyEffectiveDate} · Publisher: {legalConfig.publisherName}, {legalConfig.publisherRegion}
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="/support/">
              Privacy choices and support
            </a>
            <a className="soft-button" href="/terms/">
              Terms of Use
            </a>
          </div>
        </section>

        <nav className="legal-links" aria-label="Jump to a section">
          <a href="#apple-app">Apple devices</a>
          <a href="#android-app">Android devices</a>
          <a href="#website">Website data</a>
          <a href="#external-links">Links and tickets</a>
          <a href="#choices">Your choices</a>
          <a href="#children">Children and families</a>
          <a href="#changes-contact">Contact</a>
        </nav>

        <article className="legal-document" aria-label="Full privacy policy">
          <section id="scope">
            <h2>1. Scope and who is responsible</h2>
            <p>
              This policy covers the GTA FREE STEM Android, iPhone, iPad, Mac, and Apple Watch apps and the public website at{" "}
              <a href={legalConfig.siteUrl}>{legalConfig.siteUrl}</a>. {legalConfig.publisherName} is the publisher of
              GTA FREE STEM Opportunities. The Android app, Apple apps, and website have different storage,
              location, and map data flows, which are described separately below.
            </p>
          </section>

          <section id="apple-app">
            <h2>2. What the Apple app stores on your device</h2>
            <p>
              Browsing does not require a login. The publisher does not receive the following on-device information.
              Under Apple's App Privacy definition, information processed only on the device is not collected by the
              developer.
            </p>
            <dl className="legal-data-list">
              {appData.map((entry) => (
                <div key={entry.item}>
                  <dt>{entry.item}</dt>
                  <dd>{entry.handling}</dd>
                  <dd><strong>Retention:</strong> {entry.retention}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="permissions">
            <h2>3. Apple location, maps, notifications, and background refresh</h2>
            <ul>
              <li>
                <strong>Location is optional.</strong> The app requests when-in-use permission only after you choose
                nearby search. It asks Apple for a one-shot, kilometre-level location, uses it locally to calculate
                distance, and may keep those coordinates in the latest local hunt. It does not send your coordinates
                to the GTA FREE STEM feed or publisher.
              </li>
              <li>
                <strong>Maps are optional to use.</strong> Apple MapKit may process map requests under Apple's privacy
                practices. The publisher does not receive MapKit account or location data.
              </li>
              <li>
                <strong>Alerts are optional.</strong> If you enable alerts, Apple grants notification permission and
                the app may use an operating-system background refresh to create a local alert for new public listings.
                There is no remote push token, push provider, or notification analytics.
              </li>
            </ul>
          </section>

          <section id="android-app">
            <h2>4. Android storage, Nearby, maps, and alerts</h2>
            <p>
              The optional local Profile name, saved opportunity snapshots, searches and filters, language and theme
              choices, and alert preferences and history are stored on the Android device. They do not create an online
              account and are not attached to public feed or map-resource requests. Public feed data is cached locally
              for offline browsing and replaced by validated newer data. Clear individual saves or the local Profile
              using the app's controls, or clear app storage in Android settings to remove its local data.
            </p>
            <p>
              The Android student guide keeps saved listing IDs, progress stages and optional follow-up dates in
              private app preferences on the device. Named searches also stay there, without nearby coordinates
              or a distance limit. The app does not send these details to the publisher or sync them with the
              website. Use the app’s data deletion controls or clear app storage in Android settings to remove them.
            </p>
            <p>
              Nearby is optional and requests approximate location only when you choose it. The foreground location fix
              is used in memory to calculate distances. Latitude, longitude, and distance limits are removed before
              browse filters are saved. The app does not attach that fix to requests to the publisher, feed providers,
              or map service. This differs from the Apple app's locally retained hunt coordinates described above.
            </p>
            <p>
              When an interactive Android map is displayed, MapLibre requests OpenFreeMap styles, map tiles, fonts,
              and sprites over HTTPS. Those requests expose an IP address, ordinary network request metadata, and the
              requested map areas to the services delivering those resources. Viewed map areas can reveal an area of
              interest even though the app does not upload the Nearby fix. Public opportunity pins are assembled on
              the device. Map resources may be cached locally by the map SDK; this cache is separate from the Nearby
              location fix. The offline schematic view and list do not require a downloaded interactive basemap.
            </p>
            <p>
              OpenFreeMap says its regular access logs omit IP addresses, while error and security logs may include
              them. Provider handling and retention are governed by the{" "}
              <a href="https://openfreemap.org/privacy/">OpenFreeMap Privacy Policy</a>, including its description of
              infrastructure providers. GTA FREE STEM does not operate those providers' logs.
            </p>
            <p>
              Android new-match alerts are optional local notifications. When enabled, Android may periodically
              refresh the public feed through WorkManager and compare it with locally saved search preferences.
              Notification permission can be revoked in Android settings. There is no remote push subscription or
              publisher-operated notification server. Turning alerts off cancels their scheduled work.
            </p>
          </section>

          <section id="network-services">
            <h2>5. Public feed services and technical request data</h2>
            <p>
              The Apple and Android apps request public listings, guide content and listing status over HTTPS from
              the GTA FREE STEM website on Cloudflare Pages. Public program data can also come from GitHub and its
              jsDelivr mirror. Those providers receive and may retain the
              request IP address, request time, and available network, operating-system, app, or device headers. They may
              infer a coarse location from the IP address and use request records for content delivery, routing,
              security, troubleshooting, performance, service analytics, and improvement. For the Apple app only, the
              App Privacy disclosure conservatively lists <strong>Coarse Location</strong> and{" "}
              <strong>Other Diagnostic Data</strong> for App Functionality and Analytics, linked to the user through request information, and not
              used for tracking.
            </p>
            <p>
              GTA FREE STEM does not attach the local Profile name, searches, saves, student plan, device location, advertising
              identifier, or a GTA FREE STEM user ID to those requests, and the publisher cannot view provider-level raw
              request logs. The providers determine their own log retention and privacy-request procedures. The relevant
              notices are the{" "}
              <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a>,{" "}
              <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub Privacy Statement
              </a>,{" "}
              <a href="https://www.jsdelivr.com/terms/privacy-policy">jsDelivr Privacy Policy</a>, the{" "}
              <a href="https://www.jsdelivr.com/terms/sub-processors">jsDelivr Sub-Processors notice</a>, and the{" "}
              <a href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</a>. Where a provider acts on the
              publisher's behalf, its applicable service terms also apply. The publisher does not instruct a provider to sell request data or use it for advertising or cross-app tracking.
            </p>
          </section>

          <section id="website">
            <h2>6. Public website data</h2>
            <p>
              You can browse without an account. Each time a page loads or you open the ticket form, your browser
              sends the website identifier and the type of event to Rupayon’s Mission Control. Reloading a page
              counts again. Changing a filter without loading a new page does not add a page load.
            </p>
            <p>
              Mission Control keeps site totals in five-minute intervals for 30 days. These counters use no
              cookies, visitor identifiers, profiles or advertising trackers. They exclude page paths, referring
              pages, searches, filters, location, sign-in details and ticket contents. The host receives ordinary
              network information, including the IP address and browser headers, to handle the request.
              The counters store no IP addresses or device details. See the{" "}
              <a href="https://rupayon-mission-control.rupayon123.chatgpt.site/traffic-privacy.html">Mission Control traffic privacy notice</a>.
            </p>
            <p>
              If your browser signals Global Privacy Control or Do Not Track, it skips both counts.
              You can still browse and submit tickets. The following features keep data in your browser.
            </p>
            <dl className="legal-data-list">
              {websiteData.map((entry) => (
                <div key={entry.item}>
                  <dt>{entry.item}</dt>
                  <dd>{entry.handling}</dd>
                  <dd><strong>Your control:</strong> {entry.control}</dd>
                </div>
              ))}
            </dl>
            <p>
              The primary website is hosted on Cloudflare Pages, with a GitHub Pages backup. Hosting providers receive
              ordinary request information such as IP address, request time, requested page, and available browser or
              device headers. Their handling is described in the{" "}
              <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a> and the{" "}
              <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub Privacy Statement
              </a>. When an interactive website map is displayed, MapLibre loads OpenFreeMap styles, tiles, fonts, and
              sprites. These requests expose IP and technical request metadata and identify the visible map areas.
              Browser map resources may also be cached locally. See the{" "}
              <a href="https://openfreemap.org/privacy/">OpenFreeMap Privacy Policy</a>. These providers control their
              own log retention and privacy-request procedures. The publisher will update this policy and the
              relevant controls before adding website accounts or cloud saves.
            </p>
          </section>

          <section id="external-links">
            <h2>7. Provider websites and other external links</h2>
            <p>
              Listings link to independent program providers for official details and registration. Directions may
              open Apple Maps or Google Maps. Once you follow an external link, that service—not GTA FREE STEM—controls
              its own collection, cookies, accounts, registration data, and privacy practices. Review the provider's
              policy before giving it personal information, especially information about a child.
            </p>
            <p>
              Opening the form does not send your report. When you submit a report through the project support form,
              the publisher receives your report, the selected project and platform, your contact email and any
              name or screenshots you add. A listing correction also includes the public listing link.
              Mission Control stores these tickets in the publisher’s private project inbox, separately from the website counts. You can submit a ticket without an account.
              The form requires an email address for one-way updates about your ticket. The publisher sends those
              updates through AgentMail only when the publisher initiates them. The publisher uses reports to answer
              requests, troubleshoot the service, and correct the directory. Do not send sensitive information,
              including information about a child. Use your ticket reference when contacting the publisher about a report.
            </p>
            <p>
              If you choose GitHub's public issue tracker instead, the ticket's text, attachments,
              timestamps, and the GitHub profile that submits it are public and are received by the publisher. The
              publisher uses that information only to answer the request, correct the directory, troubleshoot the
              Service, address safety or abuse, and maintain a support record. GitHub stores and processes the ticket
              under its own policy. The publisher may close or delete a ticket when appropriate, but cannot promise that
              search indexes, notifications, forks, screenshots, or other copies will disappear. Do not submit sensitive
              information. To request removal of a ticket, open a new general support ticket that identifies the ticket
              URL without repeating its private contents.
            </p>
            <p>
              When a direct support email is displayed on the Support page and you choose to use it, the publisher and
              the email services involved receive your email address, message, delivery metadata, and any attachment you
              send. The publisher uses that information only to answer the request, troubleshoot, address safety or
              abuse, correct the directory, and keep a reasonable support record. It is retained only as long as needed
              for those purposes or a legal obligation, then deleted where reasonably possible. You may ask for access,
              correction, or deletion by replying to the same support address. Never email passwords or unnecessary
              information about a child.
            </p>
          </section>

          <section id="purposes">
            <h2>8. Purposes, sharing, and tracking</h2>
            <ul>
              <li>The publisher uses site totals to measure website activity and demand for support. These counts include repeat visits and do not measure unique visitors.</li>
              <li>On-device information supports preferences, saves, student plans, the hours notebook, nearby search, hunt history, offline browsing and local alerts.</li>
              <li>The publisher uses no feed-request logs. Feed, map, and hosting providers may use technical request data for delivery, security, troubleshooting, performance, service analytics, and improvement under their own notices.</li>
              <li>Information voluntarily sent through a support ticket or direct support email is used only to provide support, maintain the directory, and address safety, security, or abuse.</li>
              <li>GTA FREE STEM does not sell personal information, share it for behavioural advertising, build advertising profiles, or track people across apps and websites.</li>
              <li>No advertising network, third-party analytics SDK, crash-reporting SDK, payment SDK, or data broker is included in the Apple or Android apps.</li>
            </ul>
          </section>

          <section id="choices">
            <h2>9. Your choices, consent withdrawal, and deletion</h2>
            <ul>
              <li>To stop future website counts, enable Global Privacy Control or Do Not Track in a browser that supports either signal.</li>
              <li>Use city and region filters instead of location. Revoke location permission in Apple, Android, or browser settings at any time.</li>
              <li>On Apple devices, clear nearby coordinates from the app's filters. Deleting the Apple local Profile in Settings removes the Profile name, saved opportunities, latest hunt, seen-listing history, and local alert history.</li>
              <li>Turn notifications off in Apple or Android system settings. This prevents future app alerts.</li>
              <li>Delete individual opportunities from Saved or your student plan. Clear this site’s data in your browser to remove website saves, preferences, your plan and your hours notebook. Browser data and app data are separate.</li>
              <li>The public opportunity cache contains no Profile data and may remain after Profile deletion until it is replaced or the app is uninstalled.</li>
            </ul>
            <p>
              Because the publisher does not operate an online app user database, it normally has no
              personal app record to access, correct, export, or delete. For a privacy question or a request involving a
              support ticket or email, use the <a href="/support/">Support page</a>. If a direct email is displayed there,
              use it for a private request. If none is displayed, post only a general, non-sensitive request for a private
              contact channel. Never put private information in a public GitHub ticket. A ticket author can edit their own
              issue content through GitHub; the publisher can also be asked to close or delete a ticket, subject to
              GitHub's controls and retention practices. Requests concerning feed, hosting, or map-provider service logs must be
              directed to that provider because the publisher cannot access or delete those logs.
            </p>
          </section>

          <section id="children">
            <h2>10. Children and families</h2>
            <p>
              GTA FREE STEM is designed for students, families, caregivers, educators, and community groups. The Apple
              and Android apps do not ask for a birth date, school, email address, phone number, or online child account. A parent
              or guardian should manage device permissions and external registrations for a child who cannot provide
              meaningful consent. Do not include a child's private information in a public support ticket. If the
              publisher learns that personal information from a child was received through a publisher-controlled
              support channel without valid consent, it will be deleted where reasonably possible.
            </p>
          </section>

          <section id="security-transfers">
            <h2>11. Security and international processing</h2>
            <p>
              The apps use HTTPS for public feed requests, validate remote feed size and freshness, and use operating
              system protections for local app storage. Interactive maps make separate HTTPS resource requests as
              described above. No system is perfectly secure. GitHub, jsDelivr, Cloudflare, Apple, OpenFreeMap, and
              external program providers may process technical data outside Canada under their own privacy notices.
              This policy does not promise a particular provider log-retention period or independently certify those
              providers' security practices.
            </p>
          </section>

          <section id="changes-contact">
            <h2>12. Changes and contact</h2>
            <p>
              This policy will be updated before a release adds off-device profiles, account services, submissions,
              analytics, advertising, remote notifications, or another material data use. The effective date above will
              change when the policy changes. Privacy and support requests can be started through the{" "}
              <a href="/support/">Support page</a>. Use its direct email contact for a private request if one is
              displayed. Otherwise, request a private contact channel without including private details. Its GitHub
              issue route is public, so never include passwords, precise location, a home address, a child's details,
              or other sensitive data in a ticket.
            </p>
          </section>
        </article>

        <a className="legal-return" href="#privacy-title">Back to the top</a>
      </div>
    </HomePage>
  );
}
