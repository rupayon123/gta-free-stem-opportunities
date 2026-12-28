/** Read a bounded public document selected by a maintained registry, never a user supplied redirect. */
export async function publicDocument(url:string, approved:(url:string)=>boolean, mode:"page"|"json"|"rss"|"robots"="page") {
  if (!approved(url)) throw new Error("Unreviewed destination");
  const target=new URL(url);
  if (target.protocol!=="https:" || target.port || target.username || target.password || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(target.hostname))
    throw new Error("Expected a public HTTPS destination");
  const response=await fetch(target,{signal:AbortSignal.timeout(18_000),redirect:"manual",credentials:"omit",
    headers:{"User-Agent":"GTAFreeSTEM/1.0 public organizer link review", Accept:mode==="robots"?"text/plain":mode==="json"?"application/json":mode==="rss"?"application/rss+xml, application/xml":"text/html, application/xhtml+xml"}});
  const checkedAt=new Date().toISOString();
  const contentType=response.headers.get("content-type")||"";
  const expectedType=mode==="robots"?/text\/plain/i:mode==="json"?/json/i:mode==="rss"?/xml/i:/html/i;
  if (mode==="robots" && response.status===200 && !expectedType.test(contentType)) {
    await response.body?.cancel();
    throw new Error("Unexpected provider policy format");
  }
  if (response.status!==200 || !response.body || !expectedType.test(contentType)) {
    await response.body?.cancel();
    return {status:response.status,checkedAt,body:""};
  }
  const decoder=new TextDecoder();
  let body="",bytes=0;
  const reader=response.body.getReader();
  while(true) {
    const {done,value:part}=await reader.read();
    if(done)break;
    bytes+=part.byteLength;
    if(bytes>4_000_000) { await reader.cancel(); throw new Error("Response exceeds review size"); }
    body+=decoder.decode(part,{stream:true});
  }
  return {status:response.status,checkedAt,body:body+decoder.decode()};
}
export function plainText(raw:string) {
  const entities:Record<string,string>={amp:"&",quot:'"',nbsp:" ",lt:"<",gt:">",apos:"'",rsquo:"’",lsquo:"‘",mdash:"—",ndash:"–"};
  return raw.replace(/<!--[\s\S]*?-->/g," ").replace(/<(script|style|noscript|svg|template)\b[^>]*>[\s\S]*?<\/\1>/gi," ")
    .replace(/<[^>]{1,8192}>/g," ").replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi,(m,key:string)=>{
      if(key[0]!=="#")return entities[key]||" ";
      const n=Number(key.substring(1).replace(/^x/i,"0x"));
      return n>0 && n<=0x10ffff ? String.fromCodePoint(n) : " ";
    }).replace(/\s+/g," ").trim();
}
export function foldText(raw:string) {
  return raw.normalize("NFKD").toLowerCase().replace(/['’]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
// Anchor closures to an application, class or event. Do not mistake a future
// deadline or a phrase like "after the deadline has passed" for a closure.
export const closedIntake=/\b(?:(?:applications?|registration|recruitment|enrol(?:l)?ment|intake|position|opportunity|program|event|class|session|sign[ -]?ups?) (?:(?:is|are|has|have|been|now|temporarily|currently|already|officially) ){0,4}(?:closed|full|filled|ended|paused|sold out|cancelled|canceled|no longer available)|no longer accepting (?:any |new )?(?:applications?|registrations?|volunteers?|participants?)|(?:not|no longer) (?:currently )?recruiting(?: volunteers)?|fully booked|wait[ -]?list only|sold out)\b/i;

export function pageStatus(status:number,body:string,signals:readonly string[],checkIntake=true){
  if([404,410].includes(status))return "removed";
  if([301,302,303,307,308].includes(status))return "redirect-review";
  if([401,403,429].includes(status))return "restricted";
  if(status===200 && !body)return "manual-review";
  if(status!==200)return "unavailable";
  const heading=plainText((body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]||"")+" "+(body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||""));
  if(/\b(?:access denied|verify (?:you are|that you.re) human|just a moment|sign in to continue)\b/i.test(heading))return "restricted";
  if(/\b(?:404|410|page (?:not found|doesn.t exist)|not found|no longer available|page removed|event cancelled|link expired)\b/i.test(heading))return "error-page";
  // The old title can survive a provider returning a generic error as HTTP 200.
  // No title, navigation-only element or embedded script can prove relevance.
  const content=body.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i," ").replace(/<(title|nav|footer)\b[^>]*>[\s\S]*?<\/\1>/gi," ");
  const visible=plainText(content);
  const primary=plainText(content.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || content);
  const first=primary.slice(0,1000);
  if(/\b(?:access denied|verify (?:you are|that you.re) human|just a moment|sign in to continue)\b/i.test(first))return "restricted";
  if(/(?:^|\s)(?:error\s*[:#-]?\s*)?(?:404|410)(?:\s*[-.:|!]|\s+(?:page|not|gone|error))|\b(?:(?:we |sorry )?(?:can(?:not|.t)|couldn.t|could not) find (?:the |this |that )?(?:page|event|listing)|(?:page|event|listing) (?:was |is )?(?:not found|no longer (?:exists|available)|removed)|this domain is for sale)\b/i.test(first))return "error-page";
  if(checkIntake && closedIntake.test(primary))return "availability-review";
  const text=foldText(visible);
  return signals.length && signals.every(term=>foldText(term) && text.includes(foldText(term))) ? "matched" : "manual-review";
}

// Scheduled science activities and open research tasks need different checks.
// The provider publishes these project and workflow fields on its public page.
export function liveGalaxyProject(html:string) {
  try {
    const embedded=html.match(/<script\b[^>]*\bid=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
    if(!embedded)return false;
    const details=JSON.parse(embedded[1])?.props?.pageProps;
    const project=details?.initialState?.project;
    const incomplete=(value:unknown)=>typeof value==="number" && value>=0 && value<1;
    return project?.slug==="vitorms/looking-for-strange-galaxies" && project.id==="31271" &&
      project.live===true && incomplete(project.completeness) &&
      Number.isSafeInteger(project.subjects_count) && Number.isSafeInteger(project.retired_subjects_count) &&
      project.retired_subjects_count>=0 && project.subjects_count>project.retired_subjects_count &&
      Array.isArray(details.workflows) && details.workflows.some((w:{id?:string;links?:{project?:string};completeness?:number})=>
        w?.id==="32332" && w.links?.project===project.id && incomplete(w.completeness));
  }catch{return false;}
}
