#!/usr/bin/env node
// Official-source monitor: find and retain official publication links, NEVER change rates.
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {pathToFileURL} from "node:url";
export const SOURCES=[
 {code:"USD",bank:"Fed",url:"https://www.federalreserve.gov/feeds/press_monetary.xml",domain:"federalreserve.gov"},
 {code:"EUR",bank:"ECB",url:"https://www.ecb.europa.eu/rss/press.html",domain:"ecb.europa.eu"},
 {code:"GBP",bank:"BoE",url:"https://www.bankofengland.co.uk/news/latest-and-upcoming",domain:"bankofengland.co.uk"},
 {code:"JPY",bank:"BoJ",url:"https://www.boj.or.jp/en/whatsnew/",domain:"boj.or.jp"},
 {code:"AUD",bank:"RBA",url:"https://www.rba.gov.au/media-releases/",domain:"rba.gov.au"},
 {code:"NZD",bank:"RBNZ",url:"https://www.rbnz.govt.nz/feeds/news",domain:"rbnz.govt.nz"},
 {code:"CAD",bank:"BoC",url:"https://www.bankofcanada.ca/press/press-releases/",domain:"bankofcanada.ca"},
 {code:"CHF",bank:"SNB",url:"https://www.snb.ch/en/news-publications/media-releases",domain:"snb.ch"}
];
const relevant=/monetary|policy|guideline for money market operations|interest.rate|cash.rate|bank.rate|official.cash.rate|fomc|governing.council|minutes|inflation.report|assessment|overnight.rate|target.rate/i;
const file=resolve("public/data/official-source-monitor.json");
const decode=s=>s.replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">");

const unwrapCdata=s=>s.trim().replace(/^<!\[CDATA\[/i,"").replace(/\]\]>$/,"").trim();
const publicationPath=(url,source)=>{
 const p=new URL(url).pathname;
 const dated=/(?:20[2-3]\d|pre_20[2-3]\d)/i.test(p);
 // Evergreen landing pages do not constitute a newly published decision.
 if(!dated)return false;
 if(source.code==="USD")return /\/newsevents\/pressreleases\/monetary20\d{6}[a-z]\.htm$/i.test(p);
 if(source.code==="AUD")return /\/media-releases\/20\d\d\/mr-/i.test(p);
 if(source.code==="GBP")return /monetary-policy-summary-and-minutes|monetary-policy-report|\/news\/20\d\d/i.test(p);
 if(source.code==="CAD")return /\/20\d\d\//.test(p);
 return true;
};

const plain=s=>decode(s.replace(/<!\[CDATA\[|\]\]>/g,"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()).slice(0,220);
export function verifiedSourceUrl(href,source){
 try{
  const clean=unwrapCdata(decode(href));
  if(!clean||/[<>\[\]]/.test(clean)||/%(?:3c|3e|5b|5d)/i.test(clean))return null;
  const u=new URL(clean,source.url);
  if(u.protocol!=="https:"||u.username||u.password||u.port||u.hostname!==new URL(source.url).hostname)return null;
  u.hash="";u.pathname=u.pathname.replace(/\/{2,}/g,"/");
  if(!publicationPath(u.href,source))return null;
  return u.href;
 }catch{return null;}
}
export function extractOfficialLinks(body,source){
 if(typeof body!=="string"||body.length>3000000)throw Error("Invalid official source body");
 const links=[];
 const add=(name,href)=>{
  const url=verifiedSourceUrl(href,source);
  if(!url||url===source.url)return;
  let title=plain(name);
  // Official ECB decision listings can use only a date as anchor text.
  // Exact, approved decision URLs identify the document type; rates still require verification.
  if(source.code==="EUR" && /\/press\/pr\/date\/20\d{2}\/html\/ecb\.mp\d{6}~[^/]+\.en\.html$/i.test(new URL(url).pathname))title="Monetary policy decisions";
  if(title.length<16||!relevant.test(title))return;
  if(new URL(url).pathname==="/")return;
  links.push({title,url});
 };
 for(const [,item] of body.matchAll(/<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi)){
  const title=item.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const link=item.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?>/i)?.[1]||item.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i)?.[1];
  if(title&&link)add(title,link);
 }
 if(!links.length){
  for(const [,attrs,anchorText] of body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)){
   const href=attrs.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
   if(href)add(anchorText,href);
  }
 }
 const priority=l=> /\/ecb\.mp\d{6}~|\/news\/20\d{2}\/\d{2}\/(?:ocr-|official-cash-rate)|\/mopo\/mpmdeci\/mpr_20\d{2}\/k\d{6}a\.pdf/i.test(new URL(l.url).pathname)?0:1;
 return [...new Map(links.map(l=>[l.url,l])).values()].sort((a,b)=>priority(a)-priority(b)).slice(0,16);
}
export function nextSnapshot(previous,results,stamp){
 const old=new Map((previous?.sources||[]).map(x=>[x.code,x]));
 const changes=[],failed=[];
 const sources=SOURCES.map(s=>{
  const existing=old.get(s.code),r=results[s.code];
  if(!r?.ok){failed.push({code:s.code,error:String(r?.error||"No data").slice(0,160)});return {...s,status:"unavailable",lastSuccessAt:existing?.lastSuccessAt||null,items:existing?.items||[]};}
  const before=new Set((existing?.items||[]).map(x=>x.url));
  // First run is the baseline: do not open issues for historical headlines.
  if(existing?.lastSuccessAt)for(const item of r.items)if(!before.has(item.url)){
   // Older scans accidentally kept feed CDATA wrappers inside relative URLs.
   const legacyMatch=(existing.items||[]).some(prior=>{
     try {return decodeURIComponent(prior.url).includes(item.url+"]]>" );}catch{return false;}
   });
   if(!legacyMatch)changes.push({...item,code:s.code,bank:s.bank});
  }
  return {...s,status:"available",lastSuccessAt:stamp,items:r.items};
 });
 return {snapshot:{schemaVersion:1,status:failed.length===SOURCES.length?"unavailable":failed.length?"partial":"monitored",lastScanAt:stamp,
 explanation:"Auto-detected links to central-bank publications. NOT verified rate changes or current live rates.",
 sources},changes,failed};
}

// Independently maintain a source-linked publication archive. "First seen" is
// discovery time, never asserted to be the official publication date.
export function nextPublicFeed(previous,monitor,stamp,max=160){
 const existing=Array.isArray(previous?.items)?previous.items:[];
 const old=new Map(existing.filter(x=>typeof x.url==="string").map(x=>[x.url,x]));
 const collected=[];
 for(const source of monitor.sources||[]){
  if(source.status!=="available")continue;
  for(const item of source.items||[]){
   const url=verifiedSourceUrl(item.url,source);
   if(!url||!relevant.test(item.title||""))continue;
   collected.push({code:source.code,bank:source.bank,title:String(item.title).slice(0,220),url,
     firstSeenAt:old.get(url)?.firstSeenAt||stamp});
  }
 }
 const combined=[...new Map([...existing,...collected].map(x=>[x.url,x])).values()]
 .filter(item=>SOURCES.some(source=>source.code===item.code&&verifiedSourceUrl(item.url,source)))
 .sort((a,b)=>b.firstSeenAt.localeCompare(a.firstSeenAt)||a.code.localeCompare(b.code)).slice(0,max);
 return {schemaVersion:1,kind:"official_discovered_publications",lastCompiledAt:stamp,
   lastSourceScanAt:monitor.lastScanAt,items:combined,
   explanation:"Automatically collected links on official central-bank domains. First seen is when TRADE90 discovered the link, not its publication date; content summaries and rate decisions have separate verification."};
}

export async function scanOne(source,fetcher=fetch){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),12500);
 try{
  const res=await fetcher(source.url,{redirect:"follow",signal:c.signal,headers:{"user-agent":"TRADE90OfficialSourceWatch/1.0 (+https://tradeninety.com/data-policy/)","accept":"application/rss+xml, application/atom+xml, text/xml, text/html"}});
  if(!res.ok)throw Error("HTTP "+res.status);
  const final=new URL(res.url||source.url);
  if(final.hostname!==new URL(source.url).hostname)throw Error("Unexpected redirect");
  const items=extractOfficialLinks(await res.text(),source);
  if(!items.length)throw Error("No relevant links extracted");
  return {ok:true,items};
 }catch(e){return {ok:false,error:String(e.message||e)};}
 finally{clearTimeout(timer);}
}
export async function runMonitor({fetcher=fetch,now=()=>new Date().toISOString()}={}){
 let prior={schemaVersion:1,status:"awaiting_first_scan",sources:[]};
 try{prior=JSON.parse(readFileSync(file,"utf8"));}catch{}
 const results={};
 const year=Number(now().slice(0,4));
 const supplemental={
   EUR:["https://www.ecb.europa.eu/press/govcdec/mopo/html/index.en.html"],
   JPY:[year,year-1].map(y=>"https://www.boj.or.jp/en/mopo/mpmdeci/state_"+y+"/"),
   NZD:["https://www.rbnz.govt.nz/monetary-policy/monetary-policy-decisions","https://www.rbnz.govt.nz/monetary-policy/about-monetary-policy/the-official-cash-rate","https://www.rbnz.govt.nz/hub/home"]
 };
 for(const s of SOURCES){
   results[s.code]=await scanOne(s,fetcher);
   // Some general news RSS feeds omit the very policy-rate announcements we
   // need. Combine a second primary-source policy release index when supplied.
   for(const extraUrl of supplemental[s.code]||[]){
     const alt=await scanOne({...s,url:extraUrl},fetcher);
     if(alt.ok){
       const entries=[...(results[s.code].ok?results[s.code].items:[]),...alt.items];
       results[s.code]={ok:true,items:[...new Map(entries.map(item=>[item.url,item])).values()].slice(0,32)};
     }
   }
   console.log(s.code+": "+(results[s.code].ok?"found "+results[s.code].items.length+" links":results[s.code].error));
 }
 const {snapshot,changes,failed}=nextSnapshot(prior,results,now());
 // Build the archive from current-source discoveries even when the official
 // rate publication engine does not recognize or support a rate decision.
 const feedPath=resolve("public/data/official-release-feed.json");
 let priorFeed=null;try{priorFeed=JSON.parse(readFileSync(feedPath,"utf8"))}catch{}
 const feed=nextPublicFeed(priorFeed,snapshot,snapshot.lastScanAt);
 const previousLinks=JSON.stringify((priorFeed?.items||[]).map(x=>x.url).sort());
 const newLinks=JSON.stringify(feed.items.map(x=>x.url).sort());
 const feedElapsed=Date.parse(feed.lastCompiledAt)-Date.parse(priorFeed?.lastCompiledAt||"");
 {
  mkdirSync(dirname(feedPath),{recursive:true});
  writeFileSync(feedPath,JSON.stringify(feed,null,2)+"\n");
 }
 if(failed.length===SOURCES.length && !(prior.sources||[]).length)throw Error("All initial source checks failed");
 const previousTime=Date.parse(prior.lastScanAt||"");
 const elapsed=Date.parse(snapshot.lastScanAt)-previousTime;
 const healthChanged=(prior.sources||[]).some(old=>old.status!==snapshot.sources.find(x=>x.code===old.code)?.status);
 const publish=true;
 // Persist every attempted scan so downstream verification uses this run, not yesterday's cached feed.
 if(publish){mkdirSync(dirname(file),{recursive:true});writeFileSync(file,JSON.stringify(snapshot,null,2)+"\n");}
 const report=changes.length?"Automatically detected "+changes.length+" official publication link(s):\n\n"+changes.slice(0,16).map(x=>"- "+x.code+" "+x.bank+": ["+x.title+"]("+x.url+")").join("\n")+"\n\nLINK DISCOVERY ONLY. Do not change policy rates without verified benchmark and effective date.":"";
 writeFileSync("/tmp/trade90-source-alert.md",report);
 writeFileSync("/tmp/trade90-source-monitor-result.json",JSON.stringify({changes,failed}));
 console.log("New links: "+changes.length+"; failed sources: "+failed.length+"; public status published: "+publish+"; NO policy rates modified.");
 return {snapshot,changes,failed,feed};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)runMonitor().catch(e=>{console.error(e);process.exitCode=1;});
