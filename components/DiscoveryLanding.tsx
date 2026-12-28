"use client";
import { HomePrograms } from "./OrganizerPicks";

import { useEffect, useState } from "react";
import { readSavedFilters, savedFilterHref, SAVED_FILTERS_CHANGED, type SavedFilter } from "@/lib/savedFilters";
import { ArrowRight, ChevronRight, SlidersHorizontal } from "lucide-react";
import { cityOptions } from "@/lib/filterOptions";
import { t, translatedCategory } from "@/lib/i18n";
import { websiteCopy } from "@/lib/websiteCopy";
import type { LanguageCode } from "@/lib/types";
import { Neighbourhood } from "./SeasonalScene";
import { ScienceBrandScene } from "./ScienceBrandScene";
import { GtaArtwork } from "./GtaArtwork";
import "./DiscoveryLanding.css";

const browseHref = "/opportunities/#discover";
const categoryHref = (category: Parameters<typeof translatedCategory>[0]) =>
  `/opportunities/?category=${encodeURIComponent(category)}#discover`;

// Library art events carry the Library & Community category. Search their titles and descriptions too.
const topics = [
  { role: "science", href: categoryHref("Science & Engineering") },
  { role: "code", href: categoryHref("Coding & Robotics") },
  { role: "engineering", href: categoryHref("Makerspace & Fabrication") },
  { role: "art", href: "/opportunities/?q=art#discover" },
  { role: "nature", href: "/opportunities/?q=nature#discover" },
  { role: "library", href: categoryHref("Library & Community") },
  { role: "music", href: "/opportunities/?q=music#discover" },
  { role: "school", href: "/high-school/#discover" }
] as const;

type TopicLabels = readonly [science: string, code: string, making: string, art: string, nature: string, library: string, music: string, teens: string, all: string];
const topicLabels: Record<LanguageCode, TopicLabels> = {
  en: ["Science", "Coding", "Making", "Art", "Nature", "Library", "Music", "Teens", "See all"],
  fr: ["Sciences", "Code", "Création", "Art", "Nature", "Bibliothèque", "Musique", "Ados", "Tout voir"],
  zh: ["科学", "编程", "动手制作", "艺术", "自然", "图书馆", "音乐", "青少年", "查看全部"],
  yue: ["科學", "編程", "動手做", "藝術", "自然", "圖書館", "音樂", "青少年", "睇晒全部"],
  pa: ["ਵਿਗਿਆਨ", "ਕੋਡਿੰਗ", "ਬਣਾਉਣਾ", "ਕਲਾ", "ਕੁਦਰਤ", "ਲਾਇਬ੍ਰੇਰੀ", "ਸੰਗੀਤ", "ਕਿਸ਼ੋਰ", "ਸਭ ਵੇਖੋ"],
  ur: ["سائنس", "کوڈنگ", "دستکاری", "فن", "قدرت", "لائبریری", "موسیقی", "نوجوان", "سب دیکھیں"],
  ta: ["அறிவியல்", "நிரலாக்கம்", "உருவாக்கம்", "கலை", "இயற்கை", "நூலகம்", "இசை", "இளையோர்", "அனைத்தும்"],
  tl: ["Agham", "Coding", "Paglikha", "Sining", "Kalikasan", "Aklatan", "Musika", "Kabataan", "Tingnan lahat"],
  es: ["Ciencia", "Código", "Creación", "Arte", "Naturaleza", "Biblioteca", "Música", "Jóvenes", "Ver todo"],
  ar: ["العلوم", "البرمجة", "التصنيع", "الفن", "الطبيعة", "المكتبة", "الموسيقى", "المراهقون", "عرض الكل"],
  fa: ["علوم", "کدنویسی", "ساختن", "هنر", "طبیعت", "کتابخانه", "موسیقی", "نوجوانان", "نمایش همه"],
  hi: ["विज्ञान", "कोडिंग", "निर्माण", "कला", "प्रकृति", "पुस्तकालय", "संगीत", "किशोर", "सभी देखें"],
  pt: ["Ciência", "Código", "Criação", "Arte", "Natureza", "Biblioteca", "Música", "Jovens", "Ver tudo"],
  gu: ["વિજ્ઞાન", "કોડિંગ", "નિર્માણ", "કળા", "પ્રકૃતિ", "પુસ્તકાલય", "સંગીત", "કિશોરો", "બધું જુઓ"],
  bn: ["বিজ্ঞান", "কোডিং", "তৈরি", "শিল্প", "প্রকৃতি", "গ্রন্থাগার", "সংগীত", "কিশোর", "সব দেখুন"],
  ja: ["科学", "プログラミング", "ものづくり", "アート", "自然", "図書館", "音楽", "中高生", "すべて見る"],
  ko: ["과학", "코딩", "만들기", "미술", "자연", "도서관", "음악", "청소년", "모두 보기"],
  hu: ["Tudomány", "Kódolás", "Alkotás", "Művészet", "Természet", "Könyvtár", "Zene", "Tinik", "Összes"]
};

export function DiscoveryLanding({ language }: { language: LanguageCode }) {
  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([]);
  const [savedFilterError, setSavedFilterError] = useState("");
  useEffect(() => {
    const sync = () => {
      try { setSavedFilters(readSavedFilters(window.localStorage)); setSavedFilterError(""); }
      catch (error) { setSavedFilterError(error instanceof Error ? error.message : "Saved filters could not load. You can still browse."); }
    };
    sync(); window.addEventListener("storage", sync); window.addEventListener(SAVED_FILTERS_CHANGED, sync);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener(SAVED_FILTERS_CHANGED, sync); };
  }, []);
  const c = websiteCopy[language];
  const title = language === "en" ? "Free activities\nacross the GTA" : c.title;
  const labels = topicLabels[language];
  return <>
    <section className="welcome welcome-simple discovery-welcome" aria-labelledby="welcome-title">
      <Neighbourhood home />
      <div className="welcome-copy" lang={language}>
        <h1 id="welcome-title">{title.split("\n").map(line => <span key={line}>{line}</span>)}</h1>
        <p className="welcome-intro">{language === "en" ? "Science workshops, library events and more for every age." : c.intro}</p>
        <div className="hero-actions">
          <a className="primary-button" data-science-press href={browseHref}>{language === "en" ? "Explore activities" : c.browse}<ArrowRight size={20} aria-hidden="true" /></a>
          <a className="soft-button" data-science-press href="#home-quick-filters"><SlidersHorizontal size={18} aria-hidden="true" />{t(language, "filters")}</a>
        </div>
      </div>
      <div className="discovery-art"><ScienceBrandScene language={language} /></div>
    </section>
    <nav aria-label="For high school students" className="home-students" lang="en">
      <h2>For high school students</h2>
      <a href="/volunteer-hours/"><GtaArtwork role="volunteer" illustration />Volunteering<ChevronRight size={18} aria-hidden /></a>
      <a href="/high-school/?pathway=funding"><GtaArtwork role="school" illustration />Scholarships<ChevronRight size={18} aria-hidden /></a>
      <a href="/high-school/?pathway=hours"><GtaArtwork role="calendar" illustration />Hours notebook<ChevronRight size={18} aria-hidden /></a>
    </nav>
    <section className="landing-topics" aria-labelledby="topics-title" lang={language}>
      <div className="home-section-heading">
        <h2 id="topics-title">{language === "en" ? "Explore by topic" : c.interests}</h2>
        <a href={browseHref}>{labels[8]}<ChevronRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="home-topic-links">{topics.map((topic, index) =>
        <a className="home-topic" key={topic.role} data-topic={topic.role} data-science-press href={topic.href}>
          <GtaArtwork role={topic.role} illustration />
          <span>{labels[index]}</span>
        </a>
      )}</div>
    </section>
    <section className="home-quick-filters" id="home-quick-filters" tabIndex={-1} aria-labelledby="home-quick-filters-title" lang={language}>
      <form action={browseHref} method="get" className="home-quick-filter-form">
        <h2 id="home-quick-filters-title">{language === "en" ? "Find your fit" : t(language, "filters")}</h2>
        <div className="home-quick-filter-field">
          <label htmlFor="home-city">{t(language, "city")}</label>
          <select id="home-city" name="city" defaultValue="">
            <option value="">{t(language, "allCities")}</option>
            {cityOptions.map(city => <option key={city} value={city}>{city}</option>)}
          </select>
        </div>
        <div className="home-quick-filter-field">
          <label htmlFor="home-age">{language === "en" ? "Age in years" : t(language, "age")}</label>
          <input id="home-age" name="age" type="number" min="0" max="99" step="0.01" inputMode="decimal" placeholder={t(language, "any")} />
        </div>
        <button className="soft-button" type="submit" data-science-press>{language === "en" ? "Show activities" : t(language, "applyFilters")}<ArrowRight size={18} aria-hidden="true" /></button>
      </form>
    </section>
    <HomePrograms />
    {(savedFilters.length>0 || !!savedFilterError) && <section className="home-saved-filters" aria-labelledby="home-saved-filters-heading" lang="en">
      <h2 id="home-saved-filters-heading">Your saved filters</h2>
      <p>{savedFilterError || (savedFilters.length ? "Saved in this browser." : "Save a filter in Browse to return to it here.")}</p>
      <div className="home-saved-filter-links">
        {savedFilters.map(item => <a key={item.id} href={savedFilterHref(item)}><GtaArtwork role={item.highSchool ? "school" : "filters"} /><bdi>{item.name}</bdi><ArrowRight size={18} aria-hidden="true" /></a>)}
        <a href={browseHref}><GtaArtwork role="filters" /><span>Browse & set filters</span><ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>}
    <section className="home-next-steps" aria-label="More ways to explore" lang="en">
      <a className="home-next-step" href="/high-school/#discover" data-science-press><GtaArtwork role="school" illustration /><div><h2 lang={language}>{t(language, "highSchool")}</h2><p>Find teen programs, mentors and scholarships.</p></div><ArrowRight size={20} aria-hidden="true" /></a>
      <a className="home-next-step" href="/volunteer-hours/" data-science-press><GtaArtwork role="volunteer" illustration /><div><h2 lang={language}>{t(language, "volunteerHours")}</h2><p>Explore roles and track your community hours.</p></div><ArrowRight size={20} aria-hidden="true" /></a>
      <a className="home-next-step" href={categoryHref("AI & Digital Media")} data-science-press><GtaArtwork role="ideas" illustration /><div><h2 lang={language}>{translatedCategory("AI & Digital Media", language)}</h2><p>Try a digital art or technology workshop.</p></div><ArrowRight size={20} aria-hidden="true" /></a>
      <a className="home-next-step" href="/support/" data-science-press><GtaArtwork role="support" illustration /><div><h2>Get help</h2><p>Learn how to find and save activities.</p></div><ArrowRight size={20} aria-hidden="true" /></a>
    </section>
  </>;
}
