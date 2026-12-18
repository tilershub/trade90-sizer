const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {readFileSync}=require("node:fs");
const snapshot=JSON.parse(readFileSync("src/data/trade90-policy-snapshot.json","utf8"));
const outlook=JSON.parse(readFileSync("public/data/policy-outlook.json","utf8"));
const bank=c=>snapshot.banks.find(x=>x.code===c);
const base="http://127.0.0.1:4321";
(async()=>{
 const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 try{
  const page=await browser.newPage({viewport:{width:1366,height:850}});
  await page.goto(base+"/",{waitUntil:"networkidle"});
  await page.getByRole("heading",{name:/Forex Fundamental Analysis Dashboard/i}).waitFor();
  assert.ok(await page.getByRole("heading",{name:"Latest macroeconomic research"}).isVisible());
  assert.equal(await page.locator('section[aria-labelledby="latest-research-heading"] a[href="/learn/why-gold-falls-during-war/"]').count(),1);
  assert.equal((await page.locator(".topbar .brand").innerText()).replace(/\s/g,""),"TRADE90");
  assert.equal(await page.locator("#trade90-pair-search").count(),1);
  assert.equal(await page.locator(".outlook-summary strong").count(),4,"Four coverage counters must be visible");
  assert.ok(await page.locator(".outlook-grid a").count()>0,"Show available research pairs");
  assert.equal(await page.locator(".hero .data-status").count(),0,"Large data-refresh notice should be off the homepage");
  assert.ok(await page.locator('.home-resources a[href="/data-policy/"]').count()===1,"Keep a concise source-status link");
  const currentCount=Number(await page.locator('[data-filter-count="all"]').innerText());
  assert.ok(currentCount>=0&&currentCount<=28,"Only valid pair assessments can appear");
  for(const [category,countKey] of [["widening","widening"],["narrowing","narrowing"],["unclear","unclear"],["all","all"]]){
   const filter=page.locator('[data-outlook-filter="'+category+'"]');
   await filter.click();
   assert.equal(await filter.getAttribute("aria-pressed"),"true","Selected filter must be announced");
   const expected=Number(await page.locator('[data-filter-count="'+countKey+'"]').innerText());
   const visible=await page.locator('.outlook-grid [data-outlook-card]:visible').count();
   assert.equal(visible,expected,"Filter must show the correct pairs: "+category);
   const categories=await page.locator('.outlook-grid [data-outlook-card]:visible').evaluateAll(cards=>cards.map(x=>x.dataset.outlookState));
   assert.ok(category==="all"||categories.every(state=>state===category),"Wrong pairs shown for "+category);
   assert.ok((await page.locator('#outlook-filter-result').innerText()).includes(String(expected)));
  }

  const yieldShowcase=page.locator('.yield-showcase');
  assert.equal(await yieldShowcase.count(),1,"Yield Curve Intelligence needs a dedicated homepage section");
  assert.ok(await yieldShowcase.getByRole('heading',{name:'Yield Curve Intelligence'}).isVisible());
  assert.equal(await yieldShowcase.locator('.yield-country').count(),4,"Show four source-dated currency previews");
  assert.equal(await yieldShowcase.locator('.yield-figure svg').count(),1,"Use historical Treasury yield data, not a decorative placeholder");
  assert.ok((await yieldShowcase.locator('.yield-country-heading').innerText()).includes("of 8"));
  assert.ok(await yieldShowcase.locator('a[href="/yield-curves/?currency=USD"]').count()===1);
  const yieldLink=yieldShowcase.locator('a.yield-primary');
  assert.equal(await yieldLink.getAttribute('href'),'/yield-curves/');
  assert.equal(await page.locator(".board tbody tr").count(),0,"Do not embed full rate terminal on homepage");
  assert.equal(await page.locator('.desktop-links a[href="/tools/position-size-calculator/"]').count(),1);
  for(const theme of ["light","dark"]){
   await page.locator("#trade90-theme").selectOption(theme);
   assert.equal(await page.locator("html").getAttribute("data-theme"),theme);
  }
  await page.locator("#trade90-pair-search").fill("eurusd");
  const eurLink=page.locator('#trade90-pair-results a[href="/pairs/eur-usd/"]').first();
  await eurLink.waitFor();
  await eurLink.click();
  await page.waitForURL("**/pairs/eur-usd/");
  await page.getByRole("heading",{name:/EUR\/USD Interest Rate Differential/i}).waitFor();
  assert.ok(await page.getByRole("heading",{name:/EUR\/USD fundamental analysis: what matters now/i}).isVisible());
  const hero=page.locator(".outlook-hero");
  assert.equal(await hero.count(),1);
  assert.match(await hero.locator("[data-outlook-label]").innerText(),/WIDENING|NARROWING|UNCERTAIN|UNCHANGED BIAS|UNAVAILABLE/);
  assert.equal(await page.locator(".comparison .bank-card").count(),2);
  assert.equal(await page.locator('#research-pair option').count(),28,"All pair routes in quick selector");
  assert.equal(await page.locator('.macro-snapshot tbody tr').count(),3,"Three economic indicators at a glance");
  assert.equal(await page.locator('.macro-history').getAttribute('open'),null,"Long macro charts collapsed by default");
  assert.equal(await page.locator('.driver-summary[open]').count(),0,"Detailed model evidence collapsed by default");
  const ordered=await page.evaluate(()=>['policy-outlook','policy-rates','yield-curve','decisions','economy','gap-history','sources'].map(id=>document.getElementById(id).getBoundingClientRect().top+scrollY));
  assert.ok(ordered.every((v,i)=>!i||v>ordered[i-1]),"Dashboard order must prioritize yields and events");

  const positions=await page.evaluate(()=>({hero:document.querySelector(".outlook-hero").getBoundingClientRect().top+scrollY,rates:document.querySelector(".comparison").getBoundingClientRect().top+scrollY}));
  assert.ok(positions.hero<positions.rates,"Policy conclusion should precede rate details");
  const displayedGap=Number((await page.locator(".gap-value").innerText()).replace(/[^0-9+.-]/g,""));
  assert.ok(Math.abs(displayedGap-(bank("EUR").rate-bank("USD").rate)*100)<0.05,"Rate gap must equal verified benchmark difference");
  assert.equal(await page.locator(".bank-card a[href^='https://']").count(),2,"Both bank cards need official sources");
  assert.equal(await page.locator('#policy-evidence').count(),1,"Evidence deep link must resolve");
  assert.equal(await page.locator('.outlook-hero a[href="#policy-evidence"]').count(),1);
  await page.locator("#policy-evidence > summary").click();
  assert.equal(await page.locator("#policy-evidence .bank").count(),2,"Evidence details should include both banks");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://tradeninety.com/pairs/eur-usd/");
  assert.ok((await page.locator('script[type="application/ld+json"]').count())>=2);
  for(const route of ["/pairs/usd-jpy/","/pairs/aud-chf/","/pairs/nzd-cad/","/pairs/chf-jpy/"]){
   await page.goto(base+route,{waitUntil:"networkidle"});
   const symbol=route.split("/")[2].replace("-","").toUpperCase();
   assert.equal(await page.locator(".outlook-hero").count(),1,route);
   assert.equal(await page.locator(".comparison .bank-card").count(),2,route);
   assert.equal(await page.locator("#policy-evidence").count(),1,route);
   assert.ok(outlook.pairs[symbol],"Missing model output "+symbol);
  }
  await page.goto(base+"/yield-curves/",{waitUntil:"networkidle"});
  assert.ok(await page.getByRole("heading",{name:"Yield Curve Intelligence"}).isVisible());
  await page.locator('select[aria-label="Yield curve country"]').selectOption("AUD");
  assert.ok((await page.locator('.dashboard .market-note').innerText()).includes("Australia"));
  await page.locator('select[aria-label="Compare country"]').selectOption("USD");
  assert.ok((await page.locator('.dashboard .cross h3').innerText()).includes("AUD − USD"));
  await page.locator('select[aria-label="Historical window"]').selectOption("30");
  assert.ok((await page.locator('.dashboard .trend').innerText()).includes("30 days"));
  await page.goto(base+"/pairs/eur-usd/",{waitUntil:"networkidle"});
  assert.equal(await page.locator('.yield-mini').count(),1);
  assert.equal(await page.locator('.yield-mini a[href^="/yield-curves/"]').count(),1);
  await page.goto(base+"/rate-gaps/",{waitUntil:"networkidle"});
  assert.equal(await page.locator(".full-table tbody tr").count(),28);
  await page.goto(base+"/pairs/",{waitUntil:"networkidle"});
  assert.equal(await page.locator("section .grid a").count(),28);
  await page.goto(base+"/central-banks/",{waitUntil:"networkidle"});
  assert.equal(await page.locator(".banktiles a").count(),8);
  await page.goto(base+"/decisions/",{waitUntil:"networkidle"});
  assert.ok(await page.getByRole("heading",{name:/Next Major Interest Rate Decisions/}).isVisible());
  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  for(const route of ["/","/yield-curves/","/rate-gaps/","/pairs/eur-usd/","/central-banks/","/decisions/","/learn/","/learn/why-gold-falls-during-war/"]){
   await mobile.goto(base+route,{waitUntil:"networkidle"});
   const size=await mobile.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:window.innerWidth}));
   assert.ok(size.scroll<=size.viewport+4,"Mobile overflow: "+route+" "+JSON.stringify(size));
  }
  await mobile.goto(base+"/",{waitUntil:"networkidle"});
  assert.ok(await mobile.locator('.yield-showcase').isVisible(),"Yield Curve Intelligence must remain visible on mobile");
  assert.equal(await mobile.locator('.yield-showcase .yield-country').count(),4);
  await mobile.locator('[data-outlook-filter="narrowing"]').click();
  const mobileNarrowing=Number(await mobile.locator('[data-filter-count="narrowing"]').innerText());
  assert.equal(await mobile.locator('.outlook-grid [data-outlook-card]:visible').count(),mobileNarrowing);
  assert.equal(await mobile.locator('[data-outlook-filter="narrowing"]').getAttribute("aria-pressed"),"true");
  assert.ok((await mobile.evaluate(()=>document.documentElement.scrollWidth))<=390+4,"Mobile status filters must not overflow");
  await mobile.locator(".mobile-menu summary").click();
  assert.ok(await mobile.locator('.mobile-menu nav a[href="/pairs/"]').isVisible());
  console.log("Current V3 browser passed: actual homepage, policy evidence, benchmark math, 28 pairs, eight bank hubs, mobile and theme.");
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
