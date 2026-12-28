import { setTimeout as wait } from "node:timers/promises";
import { publicDocument } from "./source-http";

type Group={ agents:string[]; delay:number; rules:{allow:boolean;pattern:string}[] };

// Match literal paths and robots wildcards without evaluating remote text as a regex.
function matches(path:string, rule:string) {
  const exact=rule.endsWith("$");
  const parts=(exact?rule.slice(0,-1):rule).split("*");
  const first=parts.shift()??"";
  if(!path.startsWith(first))return false;
  let i=first.length;
  const suffix=exact?parts.pop():undefined;
  for(const piece of parts) {
    const index=path.indexOf(piece,i);
    if(index<0)return false;
    i=index+piece.length;
  }
  return !exact || (suffix===undefined?i===path.length:path.slice(i).endsWith(suffix));
}

export function providerPolicy(raw:string,path:string) {
  const groups:Group[]=[];
  let current:Group|undefined,globalDelay=0,hasRules=false;
  for(const line of raw.split(/[\n\r]+/)) {
    const pair=line.split("#",1)[0].trim().match(/^([\w-]+)\s*:\s*(.*)$/);
    if(!pair)continue;
    const name=pair[1].toLowerCase();
    const value=pair[2].trim();
    if(name==="user-agent") {
      if(!current || hasRules)groups.push(current={agents:[],delay:0,rules:[]});
      hasRules=false;
      current.agents.push(value.toLowerCase());
    } else if(name==="crawl-delay") {
      const seconds=Number(value);
      if(!Number.isFinite(seconds) || seconds<0)continue;
      if(current){current.delay=Math.max(seconds,current.delay);hasRules=true;}
      else globalDelay=Math.max(seconds,globalDelay);
    } else if(current && (name==="allow" || name==="disallow")) {
      hasRules=true;
      if(value)current.rules.push({allow:name==="allow",pattern:value});
    }
  }
  const named=groups.filter(g=>g.agents.includes("gtafreestem"));
  const applicable=named.length?named:groups.filter(g=>g.agents.includes("*"));
  let seconds=globalDelay,allowed=true,longest=-1;
  for(const group of applicable) {
    seconds=Math.max(seconds,group.delay);
    for(const {allow,pattern} of group.rules) {
      if(pattern.length<longest || !matches(path,pattern))continue;
      if(pattern.length>longest || allow)allowed=allow;
      longest=pattern.length;
    }
  }
  return {allowed,delay:Math.max(1600,Math.ceil(seconds*1000)+100)};
}

/** Scheduled checks only. The collectors already serialize requests per host. */
export function approvedPageReader(read=publicDocument):typeof publicDocument {
  const hosts=new Map<string,{rules:string;last:number;status:number}>();
  return async (url,approved,mode="page")=>{
    if(!approved(url) || mode!=="page")throw new Error("Unapproved provider page");
    const target=new URL(url);
    if(target.protocol!=="https:" || target.port || target.username || target.password ||
        /(^|\.)bibliocommons\.com$/.test(target.hostname))throw new Error("Unexpected provider host");
    let host=hosts.get(target.origin);
    if(!host) {
      const policy=target.origin+"/robots.txt";
      const res=await read(policy,v=>v===policy,"robots").catch(()=>({status:0,body:""}));
      host={rules:res.body,last:Date.now(),status:res.status};
      hosts.set(target.origin,host);
    }
    if(![200,404,410].includes(host.status))throw new Error("Provider access rules unavailable");
    const {allowed,delay}=providerPolicy(host.rules,target.pathname+target.search);
    // Skip over-budget hosts instead of truncating their requested pause.
    if(!allowed || delay>180_000)throw new Error("Provider access deferred");
    const due=host.last+delay;
    if(due>Date.now())await wait(due-Date.now());
    try {return await read(url,approved);}
    finally {host.last=Date.now();}
  };
}
