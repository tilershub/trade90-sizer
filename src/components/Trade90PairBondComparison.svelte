<script>
 import {curveAt,normalizeYieldHistory} from '../lib/trade90-yield-research.js';
 export let baseCode;
 export let quoteCode;
 export let baseData;
 export let quoteData;
 export let asOf;
 let tenor='2Y', range=90, mode='yields';
 const names={EUR:'Germany',USD:'USA',GBP:'UK',JPY:'Japan',CAD:'Canada',AUD:'Australia',NZD:'New Zealand',CHF:'Switzerland'};
 const day=86400000;
 const sovereignKinds=new Set(["sovereign_benchmark_yield","sovereign_par_yield","sovereign_constant_maturity","sovereign_assessed_yield","fitted_sovereign_spot"]);
 const fmt=(v,spread=false)=>Number.isFinite(v)?(spread&&v>0?'+':'')+v.toFixed(spread?1:2)+(spread?' bp':'%'):'Unavailable';
 const dateMs=d=>Date.parse(d+'T00:00:00Z');
 $: a=curveAt(baseData,asOf);
 $: b=curveAt(quoteData,asOf);
 $: current=a.status==='current'&&b.status==='current';
 $: compatible=Boolean(baseData?.kind&&quoteData?.kind&&baseData.kind===quoteData.kind&&baseData.kind!=='unclassified');
 $: canSpread=sovereignKinds.has(baseData?.kind)&&sovereignKinds.has(quoteData?.kind)&&baseData?.frequency!=='monthly'&&quoteData?.frequency!=='monthly';
 $: end=dateMs(asOf.slice(0,10));
 $: start=end-range*day;
 $: ah=normalizeYieldHistory(baseData?.history).filter(r=>dateMs(r.date)>=start&&dateMs(r.date)<=end);
 $: bh=normalizeYieldHistory(quoteData?.history).filter(r=>dateMs(r.date)>=start&&dateMs(r.date)<=end);
 function matchedHistory(baseRows,quoteRows,maturity,allowed){
  if(!allowed)return [];
  const quoteByDate=new Map(quoteRows.map(r=>[r.date,r[maturity]]));
  return baseRows.filter(r=>quoteByDate.has(r.date)).map(r=>({date:r.date,value:Math.round((r[maturity]-quoteByDate.get(r.date))*1000)/10}));
 }
 $: allMatched=matchedHistory(normalizeYieldHistory(baseData?.history),normalizeYieldHistory(quoteData?.history),tenor,canSpread);
 $: matched=allMatched.filter(r=>dateMs(r.date)>=start&&dateMs(r.date)<=end);
 $: latest=allMatched.filter(r=>dateMs(r.date)<=end).at(-1);
 $: liveSpread=current&&latest&&end-dateMs(latest.date)<=7?latest.value:null;
 $: series=mode==='spread'?[{name:baseCode+' − '+quoteCode,color:'#a78bfa',rows:matched}]:[{name:names[baseCode],color:'#22c55e',rows:ah.map(r=>({date:r.date,value:r[tenor]}))},{name:names[quoteCode],color:'#60a5fa',rows:bh.map(r=>({date:r.date,value:r[tenor]}))}];
 $: values=series.flatMap(s=>s.rows.map(r=>r.value));
 $: min=values.length?Math.min(...values):0;
 $: max=values.length?Math.max(...values):1;
 $: pad=Math.max((max-min)*.12,mode==='spread'?1:.025);
 $: lo=min-pad;
 $: hi=max+pad;
 const x=(d,s,e)=>58+(dateMs(d)-s)/(e-s)*564;
 const y=(v,l,h)=>194-(v-l)/(h-l)*168;
 function path(rows,s,e,l,h){
  return rows.map((r,i)=>(i?'L':'M')+x(r.date,s,e).toFixed(2)+' '+y(r.value,l,h).toFixed(2)).join(' ');
 }
 $: change=matched.length>1?matched.at(-1).value-matched[0].value:null;
</script>
<section class="pair-bond-comparison" aria-label="Government bond yield comparison">
 <h3>Government Bond Yield Comparison</h3>
 <p class="intro">Historical sovereign yields · {names[baseCode]} vs {names[quoteCode]} · percent per annum</p>
 <div class="controls">
  <label>Maturity <select bind:value={tenor}><option value="2Y">2-year</option><option value="10Y">10-year</option></select></label>
  <label>Period <select bind:value={range}><option value={7}>7D</option><option value={30}>30D</option><option value={90}>90D</option><option value={365}>1Y</option></select></label>
  <label>View <select bind:value={mode}><option value="yields">Yield comparison</option><option value="spread">Yield differential</option></select></label>
 </div>
 <div class="stats">
  <div><small>{names[baseCode]} {tenor}</small><strong class="base">{a.status==='current'?fmt(a.yields[tenor]):'Unavailable'}</strong><small>{a.date||'No observations'} · {a.status}</small></div>
  <div><small>{names[quoteCode]} {tenor}</small><strong class="quote">{b.status==='current'?fmt(b.yields[tenor]):'Unavailable'}</strong><small>{b.date||'No observations'} · {b.status}</small></div>
  <div><small>{!compatible?'Indicative ':''}Base − quote spread</small><strong>{fmt(liveSpread,true)}</strong><small>{Number.isFinite(liveSpread)?latest.date:'No verified recent matched date'}</small></div>
 </div>
 {#if mode==='spread'&&!canSpread}
  <p class="note">Spread withheld because comparable dated observations are unavailable. Select yield comparison to view the individual histories.</p>
 {:else if values.length}
  <div class="legend">{#each series as s}<span><i style:background={s.color}></i>{s.name} {tenor}</span>{/each}</div>
  <svg viewBox="0 0 640 225" role="img" aria-label={mode==='spread'?'Historical matched-date yield differential':'Historical government bond yields'}>
   {#each [0,1,2,3,4] as i}
    {@const v=lo+(hi-lo)*i/4}
    <line x1="58" x2="622" y1={y(v,lo,hi)} y2={y(v,lo,hi)} stroke="currentColor" opacity=".16"/>
    <text x="51" y={y(v,lo,hi)+4} text-anchor="end">{v.toFixed(mode==='spread'?0:2)}{mode==='spread'?'':'%'}</text>
   {/each}
   {#each series as s}
    <path d={path(s.rows,start,end,lo,hi)} fill="none" stroke={s.color} stroke-width="2" stroke-linejoin="round"/>
    {#each s.rows as r}
     <circle cx={x(r.date,start,end)} cy={y(r.value,lo,hi)} r={s.rows.length>120?1.2:2} fill={s.color}><title>{r.date}: {fmt(r.value,mode==='spread')}</title></circle>
    {/each}
   {/each}
   <text x="58" y="214">{new Date(start).toISOString().slice(0,10)}</text>
   <text x="622" y="214" text-anchor="end">{asOf.slice(0,10)}</text>
  </svg>
  {#if mode==='spread'&&Number.isFinite(change)}<p class="note">Change over available matched observations: <strong>{fmt(change,true)}</strong> ({matched[0].date} to {matched.at(-1).date}).</p>{/if}
 {:else}
  <p class="note">No observations in the selected period. Try a longer period. Missing data is never estimated.</p>
 {/if}
 {#if !current}<p class="note">Historical observations may be displayed, but stale or unverified series are not treated as current. {#if a.status!=='current'&&baseData?.error}{names[baseCode]}: source unavailable or permission pending. {/if}{#if b.status!=='current'&&quoteData?.error}{names[quoteCode]}: source unavailable or permission pending.{/if}</p>{/if}
 {#if canSpread&&!compatible}<p class="note">Indicative comparison only: sovereign yield definitions, compounding, issuer and calculation conventions differ. Not an identical-instrument spread.</p>{:else if !canSpread}<p class="note">Spread unavailable: missing series, unclassified instruments or monthly observations cannot be matched as daily observations.</p>{/if}
 <p class="note">Sources: {#if baseData?.source}<a href={baseData.source}>{baseData.provider||names[baseCode]}</a>{:else}{names[baseCode]} data unavailable{/if} · {#if quoteData?.source}<a href={quoteData.source}>{quoteData.provider||names[quoteCode]}</a>{:else}{names[quoteCode]} data unavailable{/if}. Lines connect observed dates only; no missing yields are imputed. Germany is a sovereign proxy for EUR, not the euro-area aggregate. This evidence does not change the 90-day policy model.</p>
</section>
<style>
 .pair-bond-comparison{margin:16px 0;padding:14px;border:1px solid #475569;border-radius:10px;color:inherit}
 h3{font-size:1rem;margin:0;color:inherit}.intro,.note,small{font-size:.75rem;line-height:1.5;color:inherit;opacity:.85}
 .controls,.stats{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
 label{display:flex;flex-direction:column;gap:4px;font-size:.75rem;flex:1;min-width:95px}
 select{width:100%;padding:7px;color:inherit;background:transparent;border:1px solid #64748b;border-radius:6px}
 option{color:#0f172a;background:#fff}
 .stats>div{flex:1;min-width:115px;border:1px solid #475569;border-radius:8px;padding:9px}
 small,strong{display:block}strong{font-size:1.05rem;margin:4px 0}.note strong{display:inline;font-size:inherit}
 .base{color:#16a34a}.quote{color:#3b82f6}.legend{display:flex;gap:12px;flex-wrap:wrap;font-size:.75rem}
 .legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px}
 svg{width:100%;height:auto;display:block;overflow:visible}svg text{font-size:10px;fill:currentColor}a{color:inherit;text-decoration:underline}
</style>
