"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Heart, Leaf, Snowflake, Sparkles, X } from "lucide-react";
import { isLook, localSeason, looks, type Look } from "@/lib/seasons";
import "./SeasonalScene.css";

const icons = { auto: Sparkles, winter: Snowflake, valentine: Heart, classic: Leaf };
const labels = { auto: "Follow the calendar", winter: "Winter", valentine: "Valentine’s", classic: "Classic" };

export function SeasonPicker() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [look, setLook] = useState<Look>("auto");
  const [season, setSeason] = useState<ReturnType<typeof localSeason>>("classic");
  const [motion, setMotion] = useState(true);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const param = new URLSearchParams(location.search).get("season");
    let preview: string | null = null;
    try {
      preview = sessionStorage.getItem("stem-season");
      setMotion(localStorage.getItem("stem-weather") !== "off");
    } catch { /* Session-only controls remain available. */ }
    if (isLook(param)) {
      preview = param;
      const url = new URL(location.href);
      url.searchParams.delete("season");
      history.replaceState(history.state, "", url);
    }
    if (isLook(preview)) setLook(preview);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change",sync);
    return () => mq.removeEventListener("change",sync);
  }, []);
  useEffect(() => {
    const refresh = () => {
      const next = localSeason(new Date(),look);
      setSeason(next);
      document.documentElement.dataset.season = next;
    };
    refresh();
    try { sessionStorage.setItem("stem-season",look); } catch {}
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener("visibilitychange",refresh);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange",refresh); };
  }, [look]);
  useEffect(() => {
    document.documentElement.dataset.weather = motion && !reduce ? "on" : "off";
  }, [motion,reduce]);
  const Icon = icons[season];
  return <>
    <button type="button" className="icon-button weather-button" aria-label="Seasonal theme" lang="en" title="Seasonal theme" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Icon size={21} aria-hidden /></button>
    <dialog ref={dialog} className="weather-dialog" aria-labelledby="weather-title" lang="en">
      <div><h2 id="weather-title">Seasonal theme</h2><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X aria-hidden /></button></div>
      <p>Winter starts in December. Valentine’s takes over for February, then the classic look returns in March.</p>
      <fieldset><legend className="sr-only">Choose a look for this tab</legend>
        {looks.map(id => {
          const Symbol = icons[id];
          return <label key={id}><input name="look" type="radio" checked={id === look} onChange={() => setLook(id)} /><Symbol size={19} aria-hidden />{labels[id]}{id === look && <Check size={18} aria-hidden />}</label>;
        })}
      </fieldset>
      <label><input type="checkbox" checked={motion && !reduce} disabled={reduce} onChange={e => {
        setMotion(e.target.checked);
        try { localStorage.setItem("stem-weather",e.target.checked ? "on" : "off"); } catch {}
      }}/>Animate snow and hearts</label>
      <p>{reduce ? "Your device has reduced motion on. " : ""}Theme previews last for this tab only.</p>
      <button className="primary-button" type="button" onClick={() => dialog.current?.close()}>Done</button>
    </dialog>
  </>;
}

function Pine({x,y,s}:{x:number;y:number;s:number}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M0-3v-25" stroke="#476179" strokeWidth="5"/>
    <path d="M0-94 -19-58l9-2-17 28 11-2-18 24Q0-1 34-10L16-34l11 2-17-28 9 2Z" fill="var(--pine)"/>
    <path d="M0-90 18-59l-9-2 17 28-11-2 17 24Q19-7 0-8Z" fill="#132949" opacity=".19"/>
    <path className="snowcap" d="m0-95-16 30q4 4 11-2 5 9 12 2 5 3 10 1Zm-13 41-12 20q7 5 14-3 10 8 17-2 9 7 18 3l-10-18q-9 5-15-1-6 5-12 1ZM-20-27-33-10q8 5 16 0 9 6 17 1 9 5 18-1 9 5 15 0L20-27q-6 6-12 1-7 7-14 1-8 4-14-2Z" fill="#f4fdff"/>
  </g>;
}

// The CN Tower, streetcar, pines and shoreline share the original topic art's ink and rounded shapes.
export function Neighbourhood({home = false}:{home?: boolean}) {
  return <div aria-hidden className={home ? "shore shore-home" : "shore"}>
    <svg className="shoreline" viewBox="0 0 680 245" preserveAspectRatio="xMaxYMax meet">
      <g fill="var(--snow)">
        <path d="M31 128q2-13 19-11c4-21 38-26 48-3q20-3 24 14ZM438 72q0-10 14-11c7-27 41-24 46-2q17 0 19 13Z" opacity=".8"/>
        <circle cx="570" cy="75" r="45" fill="var(--sun)"/>
        <path d="M554 89q3-12 20-12 9-23 32-13 8 4 9 11 18-4 23 14Z"/>
      </g>
      <g fill="var(--city)">
        {[[55,48,31],[84,69,20],[111,56,49],[175,77,38],[210,109,26],[232,75,20],[266,65,33],[296,88,35],[380,80,32],[421,64,38],[458,102,24],[489,77,31],[516,89,21],[546,65,35],[590,58,42],[648,86,30]].map(([x,h,w])=>
          <g key={x}><rect x={x} y={210-h} width={w} height={h} rx="2"/><rect x={x+4} y={205-h} width={w/2} height="8" rx="1"/><path d={`M${x+7} ${220-h}v${h-16}m8 0v-${h-16}`} stroke="var(--sky)" strokeWidth="4" strokeDasharray="4 5" opacity=".7"/></g>)}
        <g transform="translate(159 0)">
          <path d="M-14 196Q-3 122-4 91h8Q2 122 14 196Z"/><path d="M-4 84l1-35h6l1 35Z"/><path stroke="var(--city)" strokeWidth="3" d="M0 52V12"/>
          <path d="M-14 81l4-5h20l4 5v7l-9 8h-10l-9-8Z"/><rect x="-17" y="82" width="34" height="5" rx="2"/><rect x="-6" y="48" width="12" height="8" rx="3"/><path stroke="var(--sky)" strokeWidth="2" d="M-14 85h28m-24 5h21M0 106v60"/>
        </g>
        <path d="M163 190q5-30 50-30t51 30Z" fill="var(--snow)"/><path d="M173 187q5-16 28-20" fill="none" stroke="var(--city)" strokeWidth="3"/>
      </g>
      <path d="M0 234Q115 149 298 191T680 157v88H0Z" fill="var(--bank)"/>
      <Pine x={91} y={224} s={.95}/><Pine x={54} y={230} s={.62}/><Pine x={614} y={205} s={1.18}/><Pine x={660} y={199} s={.75}/>
      <path d="M0 245Q120 180 259 216T680 181V247H0Z" fill="var(--snow)"/>
      <g transform="translate(185 189) rotate(-3)" stroke="#234761" strokeWidth="2.6" strokeLinejoin="round">
        <path fill="none" d="M24 0 40-12 57 0m-25-12h16"/><path d="M0 22V8q0-9 8-9h72q8 0 8 9v14Z" fill="#fff9dd"/>
        <path fill="#f7695f" d="M0 16h88v11H0z"/><path d="M7 6h10v7H7ZM24 6h10v7H24ZM41 6h10v7H41ZM58 6h10v7H58ZM75 6h7v7h-7Z" fill="#91d5e1" strokeWidth="2"/>
        <path d="M-2 29h92" strokeLinecap="round" /><path d="M9 32h10m46 0h10" strokeWidth="4"/>
      </g>
      <path d="M0 245q104-24 226-14t250-10q93-19 204 8v16Z" fill="var(--bank)"/>
      <Pine x={578} y={238} s={.78}/><Pine x={638} y={253} s={1.24}/>
    </svg>
    <div className="weather-fall">
      {Array.from({length:26},(_,i) => {
        const Flake = i%4 ? "i" : Snowflake;
        const size = i%4 ? 4+i%5 : 16+i%7;
        return <span key={i} style={{left:(i*37+4)%99+"%",top:(i*53+7)%81+"%",animationDelay:-i*1.34+"s",animationDuration:7+(i%7)+"s"}}>
          <Flake className="crystal" style={{width:size,height:size}} /><Heart className="paper-heart" size={size+3} />
        </span>;
      })}
    </div>
  </div>;
}
