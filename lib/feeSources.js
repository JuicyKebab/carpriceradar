// Where each fee figure in AIRPORT_FEES comes from, per component.
//   airport  = the airport operator's own document (schedule, ordinance, report)
//   study    = the Tax Foundation rental car study (April 2026), built from quoted rates
//   estimate = a commonly quoted figure we have not yet matched to the airport's
//              own schedule; shown as "about" and flagged in the CSV
// Anything not listed here is an estimate.
const TF = {
  kind: "study",
  label: "Tax Foundation rental car taxes and fees study (April 2026)",
  url: "https://taxfoundation.org/blog/rental-car-taxes-fees/",
};
const EST = {
  kind: "estimate",
  label: "widely quoted figure, not yet checked against the airport's own schedule",
};
const airport = (label, url) => ({ kind: "airport", label, ...(url ? { url } : {}) });

export const FEE_SOURCES = {
  nashville: { cfc: airport("Metropolitan Nashville Airport Authority, FY2026 rates and charges") },
  "seattle-tacoma": { cfc: airport("Port of Seattle, 2025 annual disclosure (June 2026)", "https://www.portseattle.org/sites/default/files/2026-06/2025%20Annual%20Disclosure%20Final.pdf") },
  "houston-intercontinental": { cfc: airport("City of Houston, annual financial report FY2026", "https://houstontx.gov/council/2026/acfr-fy2026.pdf") },
  denver: { cfc: airport("Denver International Airport rules, Part 125") },
  "salt-lake-city": { cfc: airport("Salt Lake City International Airport, consolidated fee schedule") },
  "los-angeles-lax": { cfc: airport("Los Angeles World Airports, published facility charge schedule (in force since 1 Sep 2019)"), concession: TF },
  "san-diego": { cfc: airport("San Diego County Regional Airport Authority, Resolution 2025-0087 (in force since 4 Feb 2026)"), concession: TF },
  "san-jose": { cfc: airport("San Jose Mineta International Airport, FY2025 annual facility charge report", "https://www.flysanjose.com/rental-cars"), concession: TF },
  sacramento: { concession: TF },
  "new-york-jfk": { concession: TF },
  "new-york-lga": { concession: TF },
  newark: { concession: TF },
};

// part: "concession" or "cfc".
export function feeSource(slug, part) {
  return FEE_SOURCES[slug]?.[part] || EST;
}

// How well the figures in one AIRPORT_FEES entry are sourced, for the index.
export function basis(slug, f) {
  const kinds = [];
  if (typeof f.concessionPct === "number") kinds.push(feeSource(slug, "concession").kind);
  if (typeof f.cfcPerDay === "number" || typeof f.cfcPerContract === "number" || f.cfcNone) kinds.push(feeSource(slug, "cfc").kind);
  const est = kinds.filter((k) => k === "estimate").length;
  return est === 0 ? "Sourced" : est === kinds.length ? "Estimate" : "Partly sourced";
}
