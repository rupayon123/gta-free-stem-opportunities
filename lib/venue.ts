import type { Opportunity } from "./types";

export function attendanceAddress(row:Pick<Opportunity,"address"|"city">) {
  const address=row.address.trim();
  if(!address) return row.city;
  if(address.toLocaleLowerCase("en-CA").includes(row.city.toLocaleLowerCase("en-CA")))return address;
  return address+", "+row.city+", ON";
}

export function alsoOnline(row:Pick<Opportunity,"virtual"|"description">) {
  return !row.virtual && /\bin[- ]person and online\b/i.test(row.description);
}

export function branchLabel(row:Pick<Opportunity,"virtual"|"address"|"city"|"id">){
  if(row.virtual) return "Online";
  const branch=row.address.split(",")[0]?.trim().replace(/ Branch$/i,"");
  if(!/^(tpl|markham)-rss-/.test(row.id)||!branch||branch===row.city)return row.city;
  return branch+" · "+row.city;
}
