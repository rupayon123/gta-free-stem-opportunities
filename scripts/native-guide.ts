/** Build an offline student supplement without changing either published feed. */
import {writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {previousReview} from './listing-review';
import raw from '../lib/highSchool/curatedListings.json';
import extras from '../lib/highSchool/supportingPages.json';
import checks from '../server/source-status.json';
import organizers from '../server/community-status.json';
import {communityCatalogue} from '../server/community';
import {evaluateYouthListing,parseYouthCatalogue} from '../lib/highSchool/model';
import {listingAdvice,adviceGroup} from '../lib/highSchool/advice';

const now=Date.now();
const iso=(t:number)=>new Date(t).toISOString().replace(/\.\d{3}Z$/,'Z');
const local=(d:string)=>new Date(d.length===10?d+'T12:00:00Z':d).toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric',timeZone:'America/Toronto'});
const stamp=new Intl.DateTimeFormat('en-CA',{dateStyle:'medium',timeStyle:'short',timeZone:'America/Toronto'});
function seasonEnd(day:string) {
  const offset=new Intl.DateTimeFormat('en-US',{timeZone:"America/Toronto",timeZoneName:"longOffset"})
    .formatToParts(Date.parse(day+"T23:59:59Z")).find(p=>p.type==="timeZoneName")?.value.replace(/^GMT/,"");
  if(!offset)throw new Error("Cannot compute Toronto offset");
  return Date.parse(day+"T23:59:59"+offset)+1000;
}
const rows=[];
const labels:Record<string,string>={match:"Volunteer matching",group:"Group volunteering",inquiry:"Check for openings",guide:"Guide",admission:"Entrance award",aid:"Program fee aid",competition:"Competition"};
for(const r of parseYouthCatalogue(raw)){
  const evaluated=evaluateYouthListing(r,{now:new Date(now).toISOString()});
  if(!evaluated.reviewed || ["closed","conflicting"].includes(evaluated.effectiveStatus))continue;
  const links=extras.filter(e=>e.id===r.id).map(({label,url})=>({label,url}));
  if(![r.sourceUrl,...links.map(l=>l.url)].every(u=>checks.some(c=>c.url===u && c.ids.includes(r.id) && c.status===200 && c.state==='matched' && Date.parse(c.checkedAt)<=now && now-Date.parse(c.checkedAt)<=30*86400000)))continue;
  const advice=listingAdvice(r);
  const group=adviceGroup(r),a=r.availability;
  const dates=a.milestones?.map(m=>m.label+' · '+local(m.date))??[];
  if(a.closesAt&&!dates.length)dates.push("Deadline · "+stamp.format(Date.parse(a.closesAt))+" Toronto time");
  const expires=Math.min(Date.parse(r.checkedAt)+30*86400000,a.closesAt?Date.parse(a.closesAt):Infinity,
    a.seasonEndsOn?seasonEnd(a.seasonEndsOn):Infinity);
  if(expires<=now)continue;
  const summary=advice?.note||r.commitmentOriginal||r.audience.original;
  const prefix=r.fundingSummary && !summary.includes(r.fundingSummary)?r.fundingSummary+" · ":"";
  const id=r.id;
  rows.push({id,title:r.title,provider:r.provider,pathway:r.pathway,summary:prefix+summary,
    ageMin:r.audience.ageMin,ageMax:r.audience.ageMax,grades:r.audience.grades,regions:r.regions,delivery:r.delivery,
    eligibility:[r.audience.original,...(r.audience.restrictions??[])].join(' '),
    nextStep:[r.commitmentOriginal!==summary?r.commitmentOriginal:null,a.original].filter(Boolean).join(" "),
    cost:r.cost.original,status:labels[group]??(evaluated.effectiveStatus==="upcoming"?"Check opening date":evaluated.statusLabel),
    sourceUrl:r.sourceUrl,checkedAt:iso(Date.parse(r.checkedAt)),expiresAt:iso(expires),
    ...(dates.length?{dateLabel:dates.join(' · ')}:{}),...(r.hours.original?{hours:r.hours.original}:{}),...(links.length?{extraLinks:links}:{})});
}
for(const p of communityCatalogue(now).programs){
  const when=p.series??(stamp.formatRange(Date.parse(p.startDate),Date.parse(p.endDate))+" Toronto time");
  rows.push({id:p.id,title:p.title,provider:p.provider,pathway:'community',summary:p.description,
    eligibility:p.audience,nextStep:p.nextStep,cost:'No participation fee. Check the organizer’s instructions for supplies or equipment.',
    status:p.format,sourceUrl:p.sourceUrl,checkedAt:iso(Date.parse(p.checkedAt)),
    expiresAt:iso(Math.min(Date.parse(p.expiresAt),Date.parse(p.startDate),p.applyBy?Date.parse(p.applyBy):Infinity)),
    dateLabel:p.where+' · '+when+(p.applyBy?' Register by '+stamp.format(Date.parse(p.applyBy))+' Toronto time.':''),
    ...(p.postUrl?{postUrl:p.postUrl}:{})});
}
if(new Set(rows.map(r=>r.id)).size!==rows.length)throw new Error('No usable guide or duplicate IDs');
const folder=resolve(process.argv[2]||'.local-review/native');
mkdirSync(folder,{recursive:true});
writeFileSync(join(folder,'guide.json'),JSON.stringify(rows,null,2)+'\n');
if(resolve('public')!==folder)copyFileSync('public/opportunities.json',join(folder,'opportunities.json'));
const sourceReview=previousReview();
if(!sourceReview)throw Error('A checked listing review is required');
// A guide-only review may follow a library check. Older cached manifests
// must not override its removals, nor can it extend the library review lease.
const checkedAt=iso(Math.max(Date.parse(sourceReview.checkedAt),...[...checks,...organizers].map(c=>Date.parse(c.checkedAt))));
const validUntil=iso(Math.min(...Object.values(sourceReview.indexCheckedAt).map(t=>Date.parse(t)+48*3600_000)));
const status={
 schemaVersion:1,checkedAt,validUntil,
 withdrawnIds:sourceReview.withdrawnIds,
 activeGuideIds:rows.map(x=>x.id).sort(),
 revision:createHash('sha256').update(JSON.stringify([rows,sourceReview])).digest('hex').slice(0,24)
};
writeFileSync(join(folder,'listing-status.json'),JSON.stringify(status)+'\n');
for(const path of ['volunteer','funding','learning','leadership-careers','community'])console.log(path,rows.filter(r=>r.pathway===path).length);
