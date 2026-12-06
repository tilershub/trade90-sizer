// Return only a coarse programme suggestion; never expose or store an IP address.
// The reader's chosen country of residence always takes precedence over location.
export function onRequestGet({request}) {
  const country = request.cf?.country;
  const region = country === "US" ? "us" :
    (typeof country === "string" && /^[A-Z]{2}$/.test(country) && !["XX","T1","ZZ","EU","AP","A1","A2"].includes(country) ? "global" : "unknown");
  return new Response(JSON.stringify({region}), {headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "private, no-store, max-age=0",
    "X-Robots-Tag": "noindex",
    "X-Content-Type-Options": "nosniff"
  }});
}
