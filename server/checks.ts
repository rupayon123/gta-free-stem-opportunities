import type { DatabaseSync } from "node:sqlite";
import type { Check } from "./community";

/** Local evidence can withdraw an already approved URL. It never extends a human review. */
export type ProviderCheck={url:string;ids:string[];state:string;status:number;checkedAt:string};
export type IndexReport={checkedAt:string;total:number;held:string[]};
export type Batch={students:ProviderCheck[];community:Check[];libraries:IndexReport};
export function latest<K extends keyof Batch>(db:DatabaseSync,scope:K):Batch[K]|undefined {
  const row=db.prepare("SELECT report FROM link_checks WHERE scope=?").get(scope);
  if(row)return JSON.parse(String(row.report)) as Batch[K];
}
export function recordReport<K extends keyof Batch>(db:DatabaseSync,scope:K,report:Batch[K]){
  db.prepare("INSERT OR REPLACE INTO link_checks (scope,report) VALUES (?,?)").run(scope,JSON.stringify(report));
}
export function publishedIndex(db:DatabaseSync) {
  const saved=latest(db,"libraries");
  return { checkedAt:saved?.checkedAt??null,held:saved?.held??[] };
}
export function startReview(db:DatabaseSync,at:number) {
  // One manual run per 15 min on this copy. Do not retry a throttled provider.
  const result=db.prepare(`INSERT INTO link_checks(scope,report) VALUES ('started',?)
    ON CONFLICT (scope) DO UPDATE SET report=excluded.report WHERE CAST(report AS INTEGER) <= ?`)
    .run(String(at),at-900000);
  return result.changes===1;
}
export function applyBatch(db:DatabaseSync, batch:Partial<Batch>) {
  db.exec("BEGIN IMMEDIATE");
  try {
    if(batch.students?.length)recordReport(db,"students",batch.students);
    if(batch.community?.length)recordReport(db,"community",batch.community);
    if(batch.libraries)recordReport(db,"libraries",batch.libraries);
    db.exec("COMMIT");
  }catch(error){db.exec("ROLLBACK");throw error;}
}
