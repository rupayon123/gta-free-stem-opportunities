import { closedIntake, pageStatus, plainText } from "./source-http";
import type { ReviewedProgram } from "../lib/community";
import type { Lead } from "./social-discovery";

/** Site-specific proof: cost, day, time, audience and venue must still occur together. */
export const communityRegistry = new Map<string,{url:string; signals:string[]}>([
  ["community-rasc-sundial",{
    url:"https://rascto.ca/events/recreational-astronomy-night-january-6-2027",
    signals:["Recreational Astronomy Night","January 6 2027 7 30pm to 9 30pm","in person and on line",
      "Who can attend Everyone Fee Free Registration Not required","York University 4700 Keele St North York Petrie Science Building Room 317","RASC Toronto"]
  }],
  ["community-robots-brampton",{
    url:"https://blackboyscode.ca/programs/robots-that-decide/",
    signals:["Robots That Decide","hands on LEGO robotics experience","January 30 2027 AGES 8 17 COST FREE",
      "Brampton Sheridan College Davis Campus 7899 McLaughlin Road Brampton ON Robots That Decide January 30 2027 11 AM 03 PM IN PERSON FREE REGISTER","LEGO SPIKE Prime"]
  }],
  ["community-technology-after-school",{
    url:"https://blackboyscode.ca/programs/technology-after-school/",
    signals:["Technology After School","Black boys ages 8 14","February 3 March 17 2027 Wednesdays","Time 5 7 pm your local time",
      "Registration closes January 27 2027 at 5 pm","COST FREE FORMAT VIRTUAL","Toronto","Brampton","a computer or laptop is required","Tablets and mobile devices are not suitable"]
  }],
  ["community-civic-574",{
    url:"https://guild.host/events/civic-meetup-574-predicting-owkf0c",
    signals:["Civic Meetup 574","Predicting Toronto","Election","Civic Tech Toronto"]
  }]
]);

type EventData = {
  "@type"?:string;name?:string; url?:string; startDate?:string; endDate?:string; eventStatus?:string; eventAttendanceMode?:string;
  organizer?:{name?:string;url?:string};
  offers?:{"@type"?:string;name?:string;price?:unknown;url?:string;availability?:string}[];
};
export function eventSchema(html:string) {
  const events:EventData[]=[];
  for(const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data=JSON.parse(m[1]);
      for(const item of (Array.isArray(data) ? data : [data])) if(item?.["@type"]==="Event") events.push(item);
    } catch { /* Invalid markup cannot substantiate an event. */ }
  }
  return events;
}

export function verifyGuild(html:string,item:ReviewedProgram) {
  const events=eventSchema(html).filter(e=>e.url===item.sourceUrl);
  if(events.length!==1)return false;
  const e=events[0],o=e.offers;
  return e.organizer?.name==="Civic Tech Toronto" && e.organizer.url==="https://guild.host/civic-tech-toronto" &&
    e.eventStatus==="https://schema.org/EventScheduled" && e.eventAttendanceMode==="https://schema.org/MixedEventAttendanceMode" &&
    e.name?.startsWith("Civic Meetup #574: Predicting Toronto") && Date.parse(e.startDate??"")===Date.parse(item.startDate) &&
    Date.parse(e.endDate??"")===Date.parse(item.endDate) && Array.isArray(o) && o.length===1 &&
    o[0]?.["@type"]==="Offer" && o[0].name==="Free" && (o[0].price===0 || o[0].price==="0") &&
    o[0].url===item.sourceUrl && o[0].availability==="https://schema.org/InStock";
}

export function checkCommunityPage(item:ReviewedProgram, res:{status:number;body:string;checkedAt:string}, leads:Lead[]) {
  const rule=communityRegistry.get(item.id),now=Date.parse(res.checkedAt);
  if(!rule || rule.url!==item.sourceUrl || !Number.isFinite(now)) return "manual-review";
  const state=pageStatus(res.status,res.body,rule.signals,false);
  if(state!=="matched")return state;
  if(item.id==="community-robots-brampton" && !/<title[^>]*>[^<]*Free Robotics Workshop for Boys/i.test(res.body))return "audience-review";
  if(!(Date.parse(item.startDate)>now && Date.parse(item.endDate)>Date.parse(item.startDate)) ||
      (item.applyBy && !(Date.parse(item.applyBy)>now)))return "past";
  const text=plainText(res.body);
  if(closedIntake.test(text) || /\b(?:event has passed|event is over|sold out|registration (?:has )?(?:closed|ended)|fully booked|postponed|cancelled|canceled|rescheduled|waitlist only)\b/i.test(text))return "availability-review";
  if(item.id==="community-civic-574" && (!item.postUrl || !verifyGuild(res.body,item)))return "check-event";
  if(item.postUrl && !leads.some(l=>l.organizer===item.provider && l.url===item.sourceUrl &&
      [l,...(l.alsoPosted??[])].some(ref=>ref.postUrl===item.postUrl && Date.parse(ref.postedAt)<=now))) return "missing-provenance";
  return "matched";
}
