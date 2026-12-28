import { HomePage } from "@/components/HomePage";
import { GtaArtwork } from "@/components/GtaArtwork";
import { Neighbourhood } from "@/components/SeasonalScene";
import "./support/support.css";
import "./support/guides.css";

export const metadata = {
  title: "Page not found",
  robots: { index: false }
};

export default function NotFound() {
  return <HomePage initialSurface="error">
    <div className="guide-help support-guide" lang="en" dir="ltr">
      <section className="help-scene" aria-labelledby="missing-title">
        <Neighbourhood />
        <GtaArtwork role="map" illustration />
        <div className="help-text">
          <h1 id="missing-title">Page not found</h1>
          <p>This link may be out of date. Search by the activity name, provider or city to find a current listing.</p>
          <div className="hero-actions">
            <a className="primary-button" href="/opportunities/#discover">Browse activities</a>
            <a className="soft-button" href="/">Go home</a>
          </div>
        </div>
      </section>
      <section className="guide-questions" aria-labelledby="missing-help">
        <h2 id="missing-help">Looking for a student opportunity?</h2>
        <a href="/volunteer-hours/">Volunteer roles</a>
        <a href="/high-school/?pathway=funding">Scholarships</a>
        <a href="/high-school/?pathway=plan">My plan</a>
        <a href="/support/">Get help with a link</a>
      </section>
    </div>
  </HomePage>;
}
