// Source-verified, date-specific decisions. Announcements are not current rates.
export const reviewedDecemberHikes = Object.freeze({
 JPY: Object.freeze({
  code: "JPY", previousRate: 1.25, rate: 1.50, decisionDate: "2026-12-18",
  effectiveDate: "2026-12-21", source: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf#page=1",
  effectiveDateSource: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/mpr261218a.pdf#page=2",
 }),
 EUR: Object.freeze({
  code: "EUR", previousRate: 2.50, rate: 2.75, decisionDate: "2026-12-17",
  effectiveDate: "2026-12-23", source: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
 }),
});

export function unappliedDecemberHike(bank) {
 const decision = reviewedDecemberHikes[bank.code];
 return decision && bank.decisionDate < decision.decisionDate && bank.rate === decision.previousRate ? decision : null;
}

// Only the published snapshot supplies an in-force rate. Announcements may
// be visible for several days between the decision and the effective date.
export function outstandingAnnouncement(bank, coverage = [], failures = []) {
 if (failures.some(row=>row.code===bank.code && row.state.startsWith("conflicting"))) return null;
 const checked = coverage.find(row => row.code === bank.code);
 if (checked?.state === "Verified announcement awaiting effective date" &&
     checked.decisionDate > bank.decisionDate && checked.previousRate === bank.rate)
   return checked;
 return unappliedDecemberHike(bank);
}
