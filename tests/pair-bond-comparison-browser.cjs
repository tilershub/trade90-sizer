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
   if(pair==='eur-usd'){
    const de=source.comparisonBenchmarks?.EUR,us=source.currencies?.USD;
    const byDate=new Map((us?.history||[]).map(r=>[r.date,r]));
    const common=(de?.history||[]).filter(r=>byDate.has(r.date)).at(-1);
    if(de?.verified&&us?.verified&&common&&Date.now()-Date.parse(common.date)<7*86400000){
     const expected=Math.round((common['2Y']-byDate.get(common.date)['2Y'])*1000)/10;
     assert.match(await chart.locator('.stats>div').nth(2).locator('strong').innerText(),/bp$/,'Recent common-date spread must be visible');
     assert.ok(Math.abs(parseFloat(await chart.locator('.stats>div').nth(2).locator('strong').innerText())-expected)<.11,'Correct base minus quote spread');
    }
   }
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
