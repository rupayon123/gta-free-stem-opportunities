import status from "./source-status.json";
import supporting from "../lib/highSchool/supportingPages.json";
import type { ProviderCheck } from "./checks";
const initial = new Map(status.map(result=>[result.url,result]));
const required=new Map<string,string[]>();
for(const page of supporting)required.set(page.main,[...(required.get(page.main)??[]),page.url]);

export function providerLookup(updates?:ProviderCheck[]) {
  const changed=new Map(updates?.map(item=>[item.url,item]));
  const checked=(url:string)=>{
    const original=initial.get(url);
    if(!original)return null;
    const next=changed.get(url);
    const review=next && Date.parse(next.checkedAt)>Date.parse(original.checkedAt) ? next:original;
    return review.status===200 && review.state==="matched" && Number.isFinite(Date.parse(review.checkedAt)) ? review.checkedAt : null;
  };
  return (url:string)=>{
    let oldest=checked(url);
    if(!oldest)return null;
    for(const evidence of required.get(url)??[]) {
      const verified=checked(evidence);
      if(!verified)return null;
      if(verified<oldest)oldest=verified;
    }
    return oldest;
  };
}
export const linkCheck=providerLookup();
