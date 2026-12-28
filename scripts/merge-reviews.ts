// Trust a real removal even during a network outage. A mass transport failure
// carries no new information about the individual pages we couldn't reach.
export function transient(check:{state:string}) {
  return check.state==="unavailable" || check.state==="restricted";
}
export function usableUpdates<T extends {url:string;state:string;checkedAt:string}>(rows:T[], previous:T[], limit=.2) {
  const widespread=rows.length>0 && rows.filter(transient).length>rows.length*limit;
  const existing=new Map(previous.map(item=>[item.url,item]));
  const changes=rows.filter(item=>!widespread || !transient(item));
  const effective=rows.map(item=>{
    const old=existing.get(item.url);
    if(old && (widespread && transient(item) || Date.parse(item.checkedAt)<Date.parse(old.checkedAt)))return old;
    return item;
  });
  return {effective,widespread,changed:changes.length>0};
}
