import { publicDocument } from "./source-http";

/** Registry entries are reviewed by hand. A public profile link alone is never a listing. */
export const sources = [
  { name:"Civic Tech Toronto", handle:"civictechto.bsky.social", did:"did:plc:icuv4md5bt6zpqtk52dr7dln",
    allowed:[["guild.host","/events/"], ["civictech.ca","/events/"]] },
  { name:"RASC Mississauga", handle:"rasc-mississauga.bsky.social", did:"did:plc:5cu75lbbrmtxkaor6xcjnaxw",
    allowed:[["mississauga.rasc.ca","/event/"]] },
  { name:"Ontario Tech University", handle:"ontariotechu.bsky.social", did:"did:plc:aci7me24dfuhgvq6yvr4zteo",
    allowed:[["ontariotechu.ca","/"],["events.ontariotechu.ca","/"],["olympiad.ontariotechu.ca","/"]] },
  { name:"Vaughan Public Libraries", handle:"vaughanpl.bsky.social", did:"did:plc:agmszzup5l4liah64grpzfgh",
    allowed:[["www.vaughanpl.info","/programs/"],["vaughanpl.info","/programs/"]] },
  {name:"Zooniverse",handle:"zooniverse.bsky.social",did:"did:plc:gddzkvcskrvhva3usx25camd",
    allowed:[["www.zooniverse.org","/projects/"]]},
  {name:"Universities Canada",handle:"univcan.ca",did:"did:plc:znqgx53ckbtbqnu4ipl57dt7",
    allowed:[["univcan.ca","/program-scholarship/"]]}
] as const;
type Source = typeof sources[number];
type Feature = { uri?: unknown; $type?:string };
type FeedEntry = {
  reason?: unknown; reply?:unknown;
  post?: {
    author?:{did?:string; handle?:string}; uri?:string;
    record?:{text?:unknown; createdAt?:string; $type?:string; facets?:{features?:Feature[]}[]; reply?:unknown};
    embed?:{external?:Feature};
  };
};
type PostReference = { postUrl:string; postedAt:string };
export type Lead = PostReference & { organizer:string; url:string; directory?:boolean; alsoPosted?:PostReference[] };

// A reminder may replace the most recent link in the review queue, but it
// must never invalidate the original post that was reviewed for this event.
function addLead(leads:Map<string,Lead>,lead:Lead) {
  const previous=leads.get(lead.url);
  if(!previous){leads.set(lead.url,lead);return;}
  const refs=[previous,...(previous.alsoPosted??[])];
  if(refs.some(row=>row.postUrl===lead.postUrl))return;
  const ordered=[lead,...refs].map(({postUrl,postedAt})=>({postUrl,postedAt}))
    .sort((a,b)=>b.postedAt.localeCompare(a.postedAt));
  leads.set(lead.url,{...lead,...ordered[0],alsoPosted:ordered.slice(1)});
}
const relevant = /\b(?:meetup|workshop|register|rsvp|session|talk|event|lecture|camp|program|volunteering|volunteer|scholarships?|bursaries|bursary|projects?|awards?|competition|hacknight|hackathon|applications?|speaker|join us|admission|robotics|astronomy|coding|stem|science|technolog(?:y|ies)|tech|engineering|math|data)\b/i;

function canonical(raw:unknown, source: Source) {
  if(typeof raw!=="string" || raw.length>650 || /[\s\\]/.test(raw)) return;
  try {
    const url=new URL(raw);
    const directory=source.name==="Zooniverse" && url.hostname==="www.zooniverse.org" && /^\/projects\/?$/.test(url.pathname);
    if(url.protocol!=="https:" || url.username || url.password || url.port ||
      (!directory && !source.allowed.some(([host,path])=>url.hostname===host && url.pathname.startsWith(path) && url.pathname.length>path.length)) ||
      !/^\/[\w./~-]+$/.test(url.pathname)) return;
    // Keep only a public direct page. Drop advertising tags, tracking IDs and fragments.
    if([...url.searchParams.keys()].some(key=>!/^(?:utm_\w+|fbclid|gclid|ref)$/i.test(key)))return;
    return url.origin+url.pathname;
  } catch { return; }
}

/** No post text, user profiles, attendance or contact information leaves this function. */
export function scanPosts(raw:unknown,source:Source,now:number) {
  if (!raw || typeof raw!=="object" || !("feed" in raw) || !Array.isArray(raw.feed)) throw new Error("Unexpected feed");
  const leads=new Map<string,Lead>();
  const entries:FeedEntry[]=raw.feed.slice(0,30);
  const prefix="at://"+source.did+"/app.bsky.feed.post/";
  let original=0;
  for (const row of entries) {
    const post=row?.post, r=post?.record, uri=post?.uri;
    if(!post || row.reason || row.reply || !r || r.reply || r.$type!=="app.bsky.feed.post" ||
      post.author?.did!==source.did || post.author?.handle!==source.handle || typeof uri!=="string" ||
      !uri.startsWith(prefix) || !/^[a-z2-7][a-z2-7]{12}$/.test(uri.slice(prefix.length))) continue;
    const epoch=Date.parse(r.createdAt||"");
    if(!Number.isFinite(epoch) || epoch>now || now-epoch>60*86400000)continue;
    original++;
    if(typeof r.text!=="string" || !relevant.test(r.text))continue;
    const urls:unknown[]=[post.embed?.external?.uri];
    if(Array.isArray(r.facets)) for(const facet of r.facets) if(Array.isArray(facet?.features)) {
      for (const f of facet.features) if(f?.$type==="app.bsky.richtext.facet#link") urls.push(f.uri);
    }
    for(const rawUrl of urls){
      const url=canonical(rawUrl,source);
      if(!url) continue;
      const lead={ organizer:source.name,...(/^https:\/\/www\.zooniverse\.org\/projects\/?$/.test(url)?{directory:true}:{}),postUrl:"https://bsky.app/profile/"+source.handle+"/post/"+uri.slice(prefix.length),postedAt:new Date(epoch).toISOString(),url };
      addLead(leads,lead);
    }
  }
  return {read:entries.length,original,leads:Array.from(leads.values())};
}

export async function scanSource(source:Source) {
  const path="/xrpc/app.bsky.feed.getAuthorFeed?actor="+encodeURIComponent(source.did)+"&filter=posts_no_replies&limit=24";
  const endpoints=["https://public.api.bsky.app"+path,"https://api.bsky.app"+path];
  for(const endpoint of endpoints) {
    try {
      const res=await publicDocument(endpoint,value=>endpoints.includes(value),"json");
      if(res.status===429||res.status===401||res.status===403) break;
      if(res.status!==200) continue;
      return { name:source.name, endpoint:new URL(endpoint).hostname, state:"checked", checkedAt:res.checkedAt,
        ...scanPosts(JSON.parse(res.body),source,Date.parse(res.checkedAt)) };
    } catch { /* only try the official alternate public endpoint on a transport or document failure */ }
  }
  return { name:source.name, endpoint:null, state:"unavailable", checkedAt:new Date().toISOString(),read:0,original:0,leads:[] };
}

const mastodon="https://mastodon.social/@rasc_toronto";
const rasc="RASC Toronto";
export function scanMastodon(xml:string,now:number) {
  if(!xml.includes("<channel>") || !xml.split("<item>")[0].includes("<link>"+mastodon+"</link>") || !xml.includes("</rss>"))
    throw new Error("Unexpected Mastodon feed");
  const items=xml.match(/<item>[\s\S]*?<\/item>/g)?.slice(0,30)??[];
  const leads=new Map<string,Lead>();
  let original=0;
  for(const item of items) {
    const postUrl=item.match(/<link>([^<>]+)<\/link>/)?.[1];
    const date=Date.parse(item.match(/<pubDate>([^<>]+)<\/pubDate>/)?.[1]??"");
    if(!postUrl || !/^https:\/\/mastodon\.social\/@rasc_toronto\/\d{10,25}$/.test(postUrl) ||
       !Number.isFinite(date) || date>now || now-date>60*86400000) continue;
    original++;
    const body=(item.match(/<description>([\s\S]*?)<\/description>/)?.[1]??"")
      .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"');
    for(const [,url] of body.matchAll(/<a\s+[^>]*?\bhref=["'](https:\/\/rascto\.ca\/events\/[a-z0-9_-]+\/?)["']/gi)) {
      const lead={organizer:rasc,postedAt:new Date(date).toISOString(),postUrl,url};
      addLead(leads,lead);
    }
  }
  return {read:items.length,original,leads:Array.from(leads.values())};
}
export async function scanAstronomy() {
  const url=mastodon+".rss";
  try{
    const res=await publicDocument(url,value=>value===url,"rss");
    if(res.status===200) return {name:rasc,endpoint:"mastodon.social",state:"checked",checkedAt:res.checkedAt,
      ...scanMastodon(res.body,Date.parse(res.checkedAt))};
  }catch{/* preserve the previous manually verified events on a failed scan */}
  return { name:rasc,endpoint:null,state:"unavailable",checkedAt:new Date().toISOString(),read:0,original:0,leads:[] };
}

import { setTimeout as delay } from "node:timers/promises";
export async function socialReport() {
  const streams=await Promise.all(sources.map(async (source,index)=>{
    await delay(1200*index);
    return scanSource(source);
  }));
  const report=[...streams,await scanAstronomy()];
  return report;
}
