// Offline reviewer view. Render inert evidence as text, including feed titles.
export const template=String.raw`<!doctype html>
<html lang="en-CA"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; font-src data:; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Source review · GTA Free STEM</title>
<style>
@font-face{font-family:Fredoka;src:url(data:font/woff2;base64,@@heading@@);font-weight:300 700}
@font-face{font-family:Nunito;src:url(data:font/woff2;base64,@@body@@);font-weight:300 950}
*{box-sizing:border-box}body{margin:0;background:#fff;color:#10304a;font:1.03rem/1.5 Nunito,system-ui,sans-serif}
header,main,footer{width:min(1100px,92%);margin:auto}header{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.4rem 0}
header img{width:min(46%,217px)}header span{font-size:.9rem;font-weight:800;color:#43617a;text-align:right}
section{padding:clamp(1.25rem,4vw,2.6rem);background:#e1f4ff;border-radius:23px;display:grid;grid-template-columns:1fr 16%;gap:1rem;align-items:center}
section img{width:100%;max-width:134px;justify-self:center}h1,h2,h3{font-family:Fredoka,system-ui,sans-serif;line-height:1.12;letter-spacing:-.02em;font-weight:650;margin:0}h1{font-size:clamp(2rem,4vw,3.25rem)}
h2{font-size:1.55rem}h3{font-size:1.25rem}p{margin:.45rem 0}section p{max-width:68ch}
a{color:#006572;font-weight:800;text-underline-offset:3px}a:hover{color:#0e3c54;text-decoration-thickness:2px}
details{border-bottom:1px solid #cae1ef;padding:.7rem 0}summary{font-weight:850;cursor:pointer;color:#005b69;padding:.7rem .15rem}
:focus-visible{outline:3px solid #065f95;outline-offset:4px}
label{display:grid;gap:.35rem;font-weight:850;align-content:start}
input,select,button{max-width:100%;width:100%;font:inherit;font-size:1rem;border:1px solid #54728c;border-radius:.8rem;background:#fff;color:#10304a;min-height:49px;padding:.58rem .8rem;min-width:0}
select,button{cursor:pointer}button{font-weight:850;color:white;border-color:#006574;background:#006574;width:auto;box-shadow:0 3px #003945}button:hover{background:#004d58}button:disabled{cursor:auto;color:#43617a;background:#eef4f8;border-color:#b8ccdb;box-shadow:none}
.tools{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr) auto;gap:1rem;align-items:end;margin:1.45rem 0}
nav,.heading{display:flex;align-items:center;justify-content:space-between;gap:.65rem}.heading{padding:.85rem 0;border-bottom:2px solid #b7d6e7}
article{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:1.7rem;padding:1.3rem 0;border-bottom:1px solid #cfe1ed;overflow-wrap:anywhere}
.meta{font-size:.93rem;font-weight:750;color:#46627b;margin:0 0 .38rem}article p:last-child{margin-bottom:0}
.state{background:#d7f7ea;color:#00543d;padding:.22rem .59rem;width:fit-content;border-radius:.65rem;font-weight:850;font-size:.9rem;display:block}
.review{color:#6b3800;background:#fff1ca}.quiet{color:#274b68;background:#e7f2fb}article a{display:block;min-height:38px;padding:.45rem 0}
nav{margin:1.4rem 0}nav span{font-weight:800;text-align:center}footer{margin:2.3rem auto;color:#435e74;font-size:.94rem}#warnings{color:#713000;font-weight:800}
[hidden]{display:none!important}@media(max-width:760px){.tools{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.tools label:first-child,.tools button{grid-column:1/-1}
article,section{grid-template-columns:1fr;gap:.8rem}section img{display:none}article a{min-height:44px}
.heading{flex-wrap:wrap}header{padding:1rem 0}header span{font-size:.83rem}header img{max-width:54%}nav button{padding:.5rem .7rem}}
@media(max-width:455px){.tools{grid-template-columns:minmax(0,1fr)}}
@media(prefers-color-scheme:dark){body{background:#102636;color:#edf7ff}header img{background:white;padding:6px;border-radius:7px}section{background:#14384b}a,summary,a:hover{color:#7be4e4}.meta,header span,footer{color:#c9dfea}#warnings{color:#ffde8f}:focus-visible{outline-color:#ffe180}button{border-color:#7be4e4}}
@@controls@@
</style></head><body class="source-guide">
<header><img src="data:image/svg+xml;base64,@@logo@@" alt="GTA Free STEM"><span id="asof"></span></header>
<main>
<section aria-labelledby="title"><div><h1 id="title">Source review</h1>
<p id="summary"></p><p id="library"></p><p id="warnings" role="status"></p></div><img src="data:image/svg+xml;base64,@@icon@@" alt=""></section>
<details><summary>What did we check?</summary>
<p>A page match means the provider returned HTTP 200 and the expected details were present. A library index match means the publisher listed the exact event URL. We also opened a sample of library event pages. The results distinguish those checks.</p>
<p id="feeds"></p><p>Only approved records can appear in the preview. An open page does not guarantee a seat, eligibility, free materials or school credit. An inquiry, a volunteer pool and an open placement are different.</p>
<p id="due"></p><p>Run <strong>Recheck-Sources.command</strong> to refresh this report and reload the site. Rechecking can withdraw a linked listing. It cannot renew human reviews or add new programs by itself. Times use Toronto’s calendar.</p>
</details>
<div class="tools" role="search" aria-label="Find a source">
<label>Search<input type="search" id="q" placeholder="Program, provider, URL or ID" autocomplete="off"></label>
<label>Section<select id="section"></select></label>
<label>Show<select id="state"><option value="">All records</option><option value="held">Needs review</option><option value="direct">Page matches</option><option value="index">Index matches</option><option value="closed">Past or closed</option></select></label>
<button id="reset">Reset</button></div>
<div class="heading"><h2 id="results" tabindex="-1">Source records</h2><span id="count" role="status"></span></div>
<div id="rows"></div>
<nav aria-label="Source pages"><button id="prev">Previous</button><span id="page"></span><button id="next">Next</button></nav>
</main>
<footer>Local review of the bundled listings. No student records are included. Links open the provider or public post in a new tab.</footer>
<noscript>Please enable JavaScript to filter these offline records.</noscript>
<script type="application/json" id="data">@@data@@</script>
<script>
"use strict";
const el=id=>document.getElementById(id);
const data=JSON.parse(el("data").textContent);
["asof","summary","library","warnings","feeds","due"].forEach(k=>el(k).textContent=data[k]);
const all=data.rows;
const pageSize=14;
let page=0, filtered=[];
function text(tag,label,cls){
 const node=document.createElement(tag);node.textContent=label;if(cls)node.className=cls;return node;
}
for(const val of ["",...new Set(all.map(r=>r[0]))]){
 const option=text("option",val||"All sections");option.value=val;el("section").append(option);
}
function draw(move) {
 const start=page*pageSize, end=Math.min(filtered.length,start+pageSize);
 const fragment=document.createDocumentFragment();
 for(const [group,title,provider,flag,decision,note,evidence,links,id] of filtered.slice(start,end)){
   const article=document.createElement("article");
   const left=document.createElement("div"),right=document.createElement("div");
   left.append(text("p",group+" · "+provider,"meta"),text("h3",title));
   if(note)left.append(text("p",note));
   if(id)left.append(text("p",id,"meta"));
   right.append(text("span",decision,"state "+(flag==="held"?"review":flag==="direct"?"":"quiet")),text("p",evidence));
   for(const [label,url] of links){
     if(!url.startsWith("https://"))continue;
     const a=text("a",label+" ↗");a.href=url;a.target="_blank";a.rel="noopener noreferrer";right.append(a);
   }
   article.append(left,right);fragment.append(article);
 }
 if(!filtered.length)fragment.append(text("p","No matching sources. Try a shorter search or reset the filters."));
 el("rows").replaceChildren(fragment);
 el("count").textContent=filtered.length?(start+1)+"–"+end+" of "+filtered.length.toLocaleString("en-CA"):"No results";
 el("prev").disabled=page===0;el("next").disabled=end===filtered.length;
 el("page").textContent="Page "+(page+1)+" of "+Math.max(1,Math.ceil(filtered.length/pageSize));
 el("page").parentElement.hidden=filtered.length<=pageSize;
 if(move){el("results").focus();el("results").scrollIntoView({block:"start"});}
}
const fold=s=>s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"");
const terms=all.map(r=>fold(r.join(" ")));
function filter(){
 const q=fold(el("q").value.trim()).split(/\s+/).filter(Boolean);
 const section=el("section").value, state=el("state").value;
 filtered=all.filter((r,i)=>(!section||r[0]===section)&&(!state||r[3]===state)&&q.every(w=>terms[i].includes(w)));
 page=0;draw(false);
}
el("q").oninput=el("section").onchange=el("state").onchange=filter;
el("reset").onclick=()=>{el("q").value=el("section").value=el("state").value="";filter();el("q").focus()};
el("prev").onclick=()=>{page--;draw(true)};el("next").onclick=()=>{page++;draw(true)};
filter();
</script>
<template id="font-licenses">@@licenses@@</template>
</body></html>`;
