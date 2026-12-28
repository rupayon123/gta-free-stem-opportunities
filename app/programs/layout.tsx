import { Menu, Moon, Sun } from "lucide-react";
import { GtaArtwork } from "@/components/GtaArtwork";
import { LegalFooter } from "@/components/LegalFooter";
import { opportunityVerificationMaximumAgeDays } from "@/lib/opportunityStatus";
import "@/components/SeasonalScene.css";
import "./programs.css";

function Destinations() {
  return <nav aria-label="Main navigation">
    <a href="/"><GtaArtwork role="home" />Home</a>
    <a href="/opportunities/#discover"><GtaArtwork role="explore" />Browse</a>
    <a href="/high-school/#discover"><GtaArtwork role="school" />High school</a>
    <a href="/support/"><GtaArtwork role="support" />Support</a>
    <a href="/opportunities/?saved=1#discover"><GtaArtwork role="saved" />Saved</a>
  </nav>;
}

// The same HTML is used by Next and the lightweight local detail exporter.
// Native disclosures and ordinary links keep navigation available without JS.
export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="programs-site" lang="en" dir="ltr" data-local-review={process.env.NEXT_PUBLIC_STEM_LOCAL === "1" ? "yes" : undefined} data-review-days={opportunityVerificationMaximumAgeDays}>
      <a className="skip-link" href="#program-content">Skip to program information</a>
      <header className="programs-header">
        <div className="programs-masthead">
          <a className="programs-brand" href="/" aria-label="GTA Free STEM home">
            <img src="/artwork/v4/wordmark.svg" width="617" height="72" alt="" />
            <img src="/artwork/v4/wordmark-dark.svg" width="617" height="72" alt="" />
          </a>
          <Destinations />
          <button type="button" className="programs-theme" aria-label="Dark theme" aria-pressed="false" hidden suppressHydrationWarning>
            <Moon size={19} aria-hidden /><Sun size={19} aria-hidden />
          </button>
          <details className="programs-menu">
            <summary aria-label="Main menu"><Menu size={22} aria-hidden /></summary>
            <Destinations />
          </details>
        </div>
      </header>
      {children}
      <LegalFooter />
      <script src="/directory.js" defer />
    </div>
  );
}
