const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const pairs=fs.readdirSync('dist/pairs',{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name);
assert.equal(pairs.length,28);
const source=JSON.parse(fs.readFileSync('src/data/trade90-yield-curves.json','utf8'));
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}});
  for(const pair of pairs){
   const res=await page.goto('http://127.0.0.1:4321/pairs/'+pair+'/',{waitUntil:'domcontentloaded'});
   assert.equal(res.status(),200,pair);
   const chart=page.getByRole('region',{name:'Government bond yield comparison'});
   await chart.scrollIntoViewIfNeeded();
   await chart.waitFor();
   const island=chart.locator('xpath=ancestor::astro-island[1]');
   await page.waitForFunction(el=>!el.hasAttribute('ssr'),await island.elementHandle(),{timeout:15000});
   assert.equal(await chart.getByLabel('Maturity').inputValue(),'2Y',pair);
   await chart.getByLabel('Maturity').selectOption('10Y');
   await chart.getByLabel('Period').selectOption('365');
   await chart.getByLabel('View').selectOption('spread');
   assert.match(await chart.innerText(),/spread|differential/i);
   await chart.getByLabel('View').selectOption('yields');
   const [a,b]=pair.toUpperCase().split('-');
   const get=c=>c==='EUR'?source.comparisonBenchmarks?.EUR:source.currencies?.[c];
   const recent=c=>get(c)?.history?.some(r=>Date.parse(r.date)>=Date.now()-365*86400000);
   if(recent(a)||recent(b))assert.equal(await chart.locator('svg').count(),1,pair);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),pair+' mobile overflow');
   console.log(pair+' comparison verified');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
