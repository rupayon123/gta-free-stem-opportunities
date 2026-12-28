"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Languages, Menu, Moon, Sun, X } from "lucide-react";
import dynamic from "next/dynamic";
import { GtaArtwork } from "./GtaArtwork";
import { LegalFooter } from "./LegalFooter";
import { SeasonPicker } from "./SeasonalScene";
import { DiscoveryLanding } from "./DiscoveryLanding";
import { languageMeta, t } from "@/lib/i18n";
import { languagePreferenceOrder } from "@/lib/filterOptions";
import { websiteCopy } from "@/lib/websiteCopy";
import { legalConfig } from "@/lib/legal";
import { hasLegacyTeenFilterParams, preserveTeenActivityView } from "@/lib/explorerFilterParams";
import type { Filters, LanguageCode } from "@/lib/types";
import { PlayfulSurface, SaveSpark } from "./ScienceMotion";
import "./PlayfulUI.css";
import "./SearchHelp.css";

const OpportunityExplorer = dynamic(() => import("./OpportunityExplorer").then(module => module.OpportunityExplorer), {
  loading: () => <p role="status" lang="en">Loading activities…</p>
});

const HighSchoolHub = dynamic(() => import("./high-school/HighSchoolHub").then(module => module.HighSchoolHub), { loading: () => <p role="status" lang="en">Loading the student hub…</p> });

const homeLabels: Record<LanguageCode, string> = {
  en: "Home", fr: "Accueil", zh: "首页", yue: "首頁", pa: "ਮੁੱਖ ਪੰਨਾ", ur: "ہوم", ta: "முகப்பு",
  tl: "Simula", es: "Inicio", ar: "الرئيسية", fa: "خانه", hi: "होम", pt: "Início", gu: "મુખ્ય પૃષ્ઠ",
  bn: "হোম", ja: "ホーム", ko: "홈", hu: "Kezdőlap"
};

type Surface = "home" | "opportunities" | "high-school" | "support" | "community-hosts" | "legal" | "error";

export function HomePage({ initialSurface = "home", initialFilterOverrides = {}, highSchoolMode = "hub", highSchoolPathway = "volunteer", highSchoolContext, children }: { children?: React.ReactNode; initialSurface?: Surface; initialFilterOverrides?: Partial<Filters>; highSchoolMode?: "hub" | "activities"; highSchoolPathway?: "volunteer" | "leadership-careers"; highSchoolContext?: "coop-shsm" } = {}) {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [dark, setDark] = useState(false);
  const [themePreference, setThemePreference] = useState<"light" | "dark" | "system">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const [ready, setReady] = useState(false);
  const [legacyTeenFilters, setLegacyTeenFilters] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const c = websiteCopy[language];
  const copyLanguage = language;
  const DiscoveryHeading = initialSurface === "home" && !savedOnly ? "h2" : "h1";
  const browseSurface = initialSurface === "home" || initialSurface === "opportunities" || initialSurface === "high-school";
  const landing = initialSurface === "home" && !savedOnly;
  const teenActivityView = initialSurface === "high-school" && (highSchoolMode === "activities" || legacyTeenFilters);

  useEffect(() => {
    try {
      const storedLanguage = localStorage.getItem("gta-stem-opportunities-language");
      if (storedLanguage && storedLanguage in languageMeta) setLanguage(storedLanguage as LanguageCode);
      setDark(document.documentElement.dataset.theme === "dark");
      const preference = document.documentElement.dataset.themePreference;
      if (preference === "light" || preference === "dark" || preference === "system") setThemePreference(preference);
    } catch { /* Browsing remains available when browser storage is disabled. */ }
    const syncSaved = () => {
      const params = new URLSearchParams(location.search);
      setSavedOnly(params.get("saved") === "1");
      const legacy = hasLegacyTeenFilterParams(location.search);
      setLegacyTeenFilters(legacy);
      // Retain the activity view after legacy-only criteria are cleared by the explorer.
      if (initialSurface === "high-school" && highSchoolMode === "hub" && legacy && params.get("view") !== "activities") {
        const url = new URL(location.href);
        url.search = preserveTeenActivityView(location.search);
        window.history.replaceState(window.history.state, "", url);
      }
    };
    syncSaved();
    window.addEventListener("popstate", syncSaved);
    setReady(true);
    return () => window.removeEventListener("popstate", syncSaved);
  }, []);

  useEffect(() => {
    if (!landing && browseSurface && initialSurface !== "high-school") return;
    const readCount = () => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem("gta-stem-opportunities-saved-anonymous") ?? "[]");
        setSavedCount(Array.isArray(saved) ? new Set(saved.filter(id => typeof id === "string")).size : 0);
      } catch { setSavedCount(0); }
    };
    readCount();
    window.addEventListener("storage", readCount);
    return () => window.removeEventListener("storage", readCount);
  }, [landing]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = language;
    document.documentElement.dir = languageMeta[language].dir;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.dataset.themePreference = themePreference;
    try {
      localStorage.setItem("gta-stem-opportunities-language", language);
      localStorage.setItem("gta-stem-opportunities-theme", themePreference);
    } catch { /* Preferences are optional. */ }
  }, [language, dark, ready, themePreference]);

  useEffect(() => {
    if (!ready || themePreference !== "system") return;
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => setDark(preference.matches);
    syncTheme();
    preference.addEventListener("change", syncTheme);
    return () => preference.removeEventListener("change", syncTheme);
  }, [ready, themePreference]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <PlayfulSurface>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header gta-site-header">
        <div className="header-inner">
          <div className="gta-masthead">
            <a data-science-press className="brand" href="/" aria-label={`GTA Free STEM · ${homeLabels[language]}`}>
              <img className="site-wordmark gta-wordmark-light" src="/artwork/v4/wordmark.svg" width={617} height={72} alt="" />
              <img className="site-wordmark gta-wordmark-dark" src="/artwork/v4/wordmark-dark.svg" width={617} height={72} alt="" />
            </a>
          </div>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="/" aria-current={landing ? "page" : undefined}><GtaArtwork role="home" /><span>{homeLabels[language]}</span></a>
            <a href="/opportunities/#discover" aria-current={initialSurface === "opportunities" && !savedOnly ? "page" : undefined}><GtaArtwork role="explore" /><span>{language === "en" ? "Browse" : t(language, "navOpportunities")}</span></a>
            <a href="/high-school/#discover" aria-current={initialSurface === "high-school" ? "page" : undefined}><GtaArtwork role="school" /><span>{t(language, "highSchool")}</span></a>
            <a href="/support/" aria-current={initialSurface === "support" ? "page" : undefined}><GtaArtwork role="support" /><span>{t(language, "navSupport")}</span></a>
          </nav>
          <div className="site-tools">
            <a data-science-press className={`saved-link ${savedOnly ? "is-active" : ""}`} href="/opportunities/?saved=1#discover" lang={copyLanguage} aria-label={`${c.saved} (${savedCount})`}><GtaArtwork role="saved" /><span>{c.saved}</span>{savedCount > 0 && <b key={savedCount}>{savedCount}</b>}</a>
            <label className="language-tool"><Languages size={18} aria-hidden="true" /><span className="sr-only">{t(language, "siteLanguage")}</span><select value={language} onChange={e => setLanguage(e.target.value as LanguageCode)}>{languagePreferenceOrder.map(code => <option key={code} value={code}>{languageMeta[code].native}</option>)}</select></label>
            <SeasonPicker />
            <button data-science-press className="icon-button" type="button" lang="en" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => { setThemePreference(dark ? "light" : "dark"); setDark(!dark); }}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
            <button data-science-press ref={menuButtonRef} className="icon-button mobile-menu-button" type="button" lang="en" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </div>
        {menuOpen && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
          <a href="/" aria-current={landing ? "page" : undefined}><GtaArtwork role="home" /><span>{homeLabels[language]}</span></a>
          <a href="/opportunities/#discover" aria-current={initialSurface === "opportunities" && !savedOnly ? "page" : undefined}><GtaArtwork role="explore" /><span>{language === "en" ? "Browse" : t(language, "navOpportunities")}</span></a>
          <a href="/high-school/#discover" aria-current={initialSurface === "high-school" ? "page" : undefined}><GtaArtwork role="school" /><span>{t(language, "highSchool")}</span></a>
          <a href="/volunteer-hours/" lang="en"><GtaArtwork role="volunteer" />Volunteering</a>
          <a href="/high-school/?pathway=funding" lang="en"><GtaArtwork role="school" />Scholarships</a>
          <a href="/opportunities/?saved=1#discover" aria-current={savedOnly ? "page" : undefined}><GtaArtwork role="saved" /><span>{c.saved} ({savedCount})</span></a>
          <a href="/#how-it-works"><GtaArtwork role="about" /><span>{c.about}</span></a>
          <a href="/support/" aria-current={initialSurface === "support" ? "page" : undefined}><GtaArtwork role="support" /><span>{t(language, "navSupport")}</span></a>
        </nav>}
      </header>
      <main id="main-content" className={landing ? "gta-landing" : undefined}>
        <noscript><section className="noscript-note" lang="en"><h2>Explore the library calendars</h2><p>The interactive search and map need JavaScript. You can also browse free programs directly through <a href="https://tpl.bibliocommons.com/v2/events">Toronto Public Library</a> and <a href="https://markham.bibliocommons.com/v2/events">Markham Public Library</a>, or <a href="/support/">get help</a>.</p></section></noscript>
        {landing && <DiscoveryLanding language={language} />}
        {children ?? (initialSurface === "high-school" && highSchoolMode === "hub" && !ready ? <section className="discovery-section"><h1>High school</h1><p role="status">Loading your student view…</p></section> : initialSurface === "high-school" && highSchoolMode === "hub" && !legacyTeenFilters ? <HighSchoolHub initialPathway={highSchoolPathway} context={highSchoolContext} language={language} /> : landing ? null : browseSurface ? <section className={`discovery-section${landing ? " discovery-landing" : ""}`} id="discover" aria-label="Explore opportunities">
          {!landing && <div className="section-heading"><div><DiscoveryHeading lang={teenActivityView ? "en" : undefined}>{savedOnly ? c.saved : teenActivityView ? "Teen activities" : t(language, "navOpportunities")}</DiscoveryHeading></div>{(savedOnly || teenActivityView) && <p lang="en">{savedOnly ? "Your shortlist, kept in this browser." : "Attending a teen activity does not automatically count for school hours."}</p>}</div>}
          <SaveSpark><OpportunityExplorer language={language} landing={landing} highSchool={initialSurface === "high-school"} initialFilters={initialFilterOverrides} savedOnly={savedOnly} onSavedCountChange={setSavedCount} /></SaveSpark>
        </section> : <section className="information-section" lang="en">
          <p className="eyebrow">GTA FREE STEM</p>
          <h1>{initialSurface === "support" ? "A little help getting started." : "Bring more learning into the community."}</h1>
          <p>{initialSurface === "support" ? "Browse without an account. Use the search and filters to find a program, then check the full details and registration on the provider’s website." : "Know a free program we should include? Share a public provider link through the project support form. Suggestions are reviewed before they appear."}</p>
          <div className="hero-actions">
            <a data-science-press className="primary-button" href="/opportunities/#discover">Browse opportunities <ArrowRight size={18} aria-hidden="true" /></a>
            <a data-science-press className="soft-button" href="/support/">Get support</a>
          </div>
          <p className="quiet-note">Keep sensitive information and children’s details out of reports.</p>
          <a href={legalConfig.reportUrl} aria-haspopup="dialog">
            {initialSurface === "support" ? "Report an accessibility issue" : "Suggest a program"}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </section>)}
        {landing && <section className="how-section gta-home-how" lang="en" id="how-it-works" aria-labelledby="how-heading">
          <div className="how-intro"><h2 id="how-heading">How it works</h2><p>Browse and save without an account.</p></div>
          <ol className="how-steps">
            <li><div><h3>Find an activity</h3><p>Pick a topic or use the city and age filters.</p></div></li>
            <li><div><h3>Check the details</h3><p>See the date, place and age range. Save activities you want to revisit.</p></div></li>
            <li><div><h3>Register with the provider</h3><p>Open the source link to check availability and sign up.</p></div></li>
          </ol>
        </section>}
        {landing && <section className="community-note" lang="en"><GtaArtwork role="library" /><div><h2>Know a free activity?</h2></div><a data-science-press className="text-link" href="/community-hosts/">Suggest an opportunity <ArrowRight size={18} aria-hidden="true" /></a></section>}
      </main>
      <LegalFooter />
    </PlayfulSurface>
  );
}
