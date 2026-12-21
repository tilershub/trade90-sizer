// Curated and source-checked statements as of 2026-12-21.
// These are ANALYST SUMMARIES of official communications, NOT projected rates,
// market-implied pricing, trading signals or promises about future policy.
export const policyGuidanceReviewedAt = "2026-12-21";
export const policyGuidance = {
  USD: {
    currency: "USD",
    bank: "Federal Reserve",
    short: "Fed",
    publishedDate: "2026-12-09",
    stance: "Higher target range",
    headline: "Fed raises its target range to 4.00%–4.25%",
    guidance: "The FOMC voted unanimously to raise its target range by a quarter point. It reported strong activity and elevated inflation and linked the increase to bringing inflation back toward 2%.",
    watch: "US inflation releases, employment and the next FOMC statement",
    source: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
    evidence: "Official FOMC statement",
    notMarketPricing: true
  },
  EUR: {
    currency: "EUR",
    bank: "European Central Bank",
    short: "ECB",
    publishedDate: "2026-12-17",
    stance: "Higher rates from 23 December",
    headline: "ECB announces a 2.75% deposit facility rate",
    guidance: "The Governing Council raised its three rates by 25 basis points, effective 23 December. It cited the persistence of the energy shock and will reassess the inflation outlook at each meeting.",
    watch: "Euro-area inflation, energy costs and the next ECB projections",
    source: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
    evidence: "Official ECB monetary policy decisions",
    notMarketPricing: true
  },
  GBP: {
    currency: "GBP",
    bank: "Bank of England",
    short: "BoE",
    publishedDate: "2026-12-17",
    stance: "Divided vote to hold",
    headline: "Bank of England keeps Bank Rate at 4%",
    guidance: "Five MPC members voted to hold Bank Rate and four preferred 4.25%. The committee said a February increase was possible and identified wages, pricing behaviour and economic slack as important evidence.",
    watch: "UK pay growth, services inflation and the February MPC vote",
    source: "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026",
    evidence: "MPC summary and minutes",
    notMarketPricing: true
  },
  JPY: {
    currency: "JPY",
    bank: "Bank of Japan",
    short: "BoJ",
    publishedDate: "2026-12-18",
    stance: "Higher rates from 21 December",
    headline: "BoJ announces a 1.50% deposit facility rate",
    guidance: "The Policy Board voted 7–2 for the change. Both the overnight call-rate guideline and the deposit facility rate rise on 21 December. The pace of further adjustment depends on activity, inflation and financial conditions.",
    watch: "Japanese underlying inflation, wages and the January BoJ outlook",
    source: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf#page=1",
    evidence: "Official BoJ monetary policy decision",
    notMarketPricing: true
  },
  AUD: {
    currency: "AUD",
    bank: "Reserve Bank of Australia",
    short: "RBA",
    publishedDate: "2026-12-08",
    stance: "Restrictive conditions maintained",
    headline: "RBA keeps the cash rate target at 4.85%",
    guidance: "The Board voted unanimously to hold. Broad price pressures persisted while labour demand eased. The Board judged restrictive financial conditions appropriate for a time.",
    watch: "Australian inflation, labour demand and the next Board decision",
    source: "https://www.rba.gov.au/media-releases/2026/mr-26-33.html",
    evidence: "Official RBA monetary policy decision",
    notMarketPricing: true
  },
  NZD: {
    currency: "NZD",
    bank: "Reserve Bank of New Zealand",
    short: "RBNZ",
    publishedDate: "2026-12-09",
    stance: "Conditional further tightening",
    headline: "RBNZ raises the Official Cash Rate to 3.00%",
    guidance: "The committee raised the OCR by 25 basis points. It judged further increases likely, with their timing and size depending on the medium-term inflation outlook.",
    watch: "New Zealand inflation expectations, demand and the next OCR review",
    source: "https://www.rbnz.govt.nz/-/media/project/sites/rbnz/files/publications/monetary-policy-statements/2026/dec-0912/monetary-policy-statement-dec-2026.pdf#page=2",
    evidence: "Official RBNZ December Monetary Policy Statement",
    notMarketPricing: true
  },
  CAD: {
    currency: "CAD",
    bank: "Bank of Canada",
    short: "BoC",
    publishedDate: "2026-12-09",
    stance: "Higher overnight target",
    headline: "Bank of Canada raises the overnight target to 2.75%",
    guidance: "The Governing Council raised the target by 25 basis points. It cited resilient activity and the risk of costs feeding into persistent inflation. Future decisions depend on growth, inflation and the balance of risks.",
    watch: "Canadian core inflation, import prices and the January policy report",
    source: "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/",
    evidence: "Official Bank of Canada rate decision",
    notMarketPricing: true
  },
  CHF: {
    currency: "CHF",
    bank: "Swiss National Bank",
    short: "SNB",
    publishedDate: "2026-12-10",
    stance: "Policy rate held at zero",
    headline: "SNB holds its policy rate at 0%",
    guidance: "The SNB kept the rate at zero while reporting early signs that price rises were broadening. It said medium-term inflation pressure had risen only slightly and retained the option of intervening in currency markets.",
    watch: "Swiss inflation breadth, second-round price effects and the franc",
    source: "https://www.snb.ch/en/publications/communication/press-releases-restricted/pre_20261210",
    evidence: "Official SNB monetary policy assessment",
    notMarketPricing: true
  }
};

export const guidanceCurrencies = ["USD","EUR","GBP","JPY","AUD","NZD","CAD","CHF"];
export function getGuidanceForPair(pair){
  const base=pair?.base || (typeof pair==="string"?pair.slice(0,3):"");
  const quote=pair?.quote || (typeof pair==="string"?pair.slice(3,6):"");
  return base!==quote && policyGuidance[base] && policyGuidance[quote] ? [policyGuidance[base],policyGuidance[quote]] : [];
}
export function validatePolicyGuidance(){
  const codes=Object.keys(policyGuidance);
  if(codes.length!==8 || guidanceCurrencies.some(c=>!codes.includes(c)))return {valid:false,reason:"Missing bank guidance"};
  for(const c of codes){
    const item=policyGuidance[c];
    if(item.currency!==c||!/^20\d{2}-\d\d-\d\d$/.test(item.publishedDate)||item.publishedDate>policyGuidanceReviewedAt)return {valid:false,reason:"Invalid guidance date"};
    if(!/^https:\/\//.test(item.source)||item.guidance.length<65||item.headline.length<20||item.watch.length<25||item.notMarketPricing!==true)return {valid:false,reason:"Incomplete sourced guidance"};
  }
  return {valid:true,count:codes.length};
}
