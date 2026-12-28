import test from 'node:test';
import assert from 'node:assert/strict';
import {createReview,priorIds,screenPublication} from './listing-review';
import type {Opportunity} from '../lib/types';

const date='2026-12-28T20:30:00Z';
const index=(provider:'tpl'|'markham')=>({provider,checkedAt:date,url:'https://'+provider+'.bibliocommons.com/events/sitemap',events:new Set<string>()});
const indexes=[index('tpl'),index('markham')];
const session=(n:number,endDate='2026-12-29T00:00:00Z')=>({
 id:'tpl-rss-'+String(n).padStart(24,'0'),startDate:'2026-12-28T20:00:00Z',endDate
} as Opportunity);

test('Drop ended sessions, elapsed registration deadlines and withdrawn IDs before creating either feed',()=>{
 const kept=session(1),dead=session(2),ended=session(3,date);
 const closed={...session(4),deadline:'2026-12-28T19:00:00Z'};
 const multi={...session(5),deadline:kept.startDate};
 const result=screenPublication([kept,dead,ended,closed,multi],new Set([dead.id]),new Date(date));
 assert.deepEqual(result,[kept,multi]);
});
test('An event missing entirely from a later feed still withdraws from every old client',()=>{
 const kept=session(1),removed=session(2),held=session(3);
 const previous=priorIds(JSON.stringify([kept,removed]));
 const review=createReview(indexes,[kept],previous,[held.id]);
 assert.deepEqual(review.withdrawnIds,[removed.id,held.id]);
 assert.deepEqual(createReview(indexes,[kept,removed],new Set(),[],review).withdrawnIds,[held.id]);
 assert.throws(()=>createReview([],[],new Set(),[]));
});
